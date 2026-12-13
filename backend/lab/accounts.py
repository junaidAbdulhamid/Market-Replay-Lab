"""User accounts, password hashing, and server-side sessions.

Passwords are hashed with scrypt from the standard library. Session tokens are random
256-bit values returned once to the caller; only their SHA-256 digest is stored.
"""

import argparse
import base64
import hashlib
import hmac
import os
import re
import secrets
import time
from dataclasses import dataclass
from threading import Lock
from uuid import UUID, uuid4

from . import data

SESSION_DAYS = 14
MIN_PASSWORD = 10
_SCRYPT = {"n": 2**14, "r": 8, "p": 1}
_EMAIL = re.compile(r"^[^@\s]{1,64}@[^@\s]{1,255}\.[^@\s]{2,63}$")
_FAILURES: dict[str, list[float]] = {}
_FAILURE_LOCK = Lock()
MAX_FAILURES = 5
FAILURE_WINDOW_S = 15 * 60


@dataclass(frozen=True)
class User:
    id: UUID
    email: str


class AuthError(Exception):
    """Credentials or session rejected. The message is safe to show."""


class Throttled(Exception):
    """Too many recent failed sign-in attempts."""


def normalize_email(email: str) -> str:
    value = email.strip().lower()
    if not _EMAIL.fullmatch(value):
        raise ValueError("Enter a valid email address")
    return value


def hash_password(password: str) -> str:
    salt = os.urandom(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, dklen=32, **_SCRYPT)
    encode = lambda raw: base64.b64encode(raw).decode()
    return f"scrypt${_SCRYPT['n']}${_SCRYPT['r']}${_SCRYPT['p']}${encode(salt)}${encode(digest)}"


def verify_password(password: str, stored: str) -> bool:
    try:
        scheme, n, r, p, salt, expected = stored.split("$")
        if scheme != "scrypt":
            return False
        digest = hashlib.scrypt(password.encode(), salt=base64.b64decode(salt), n=int(n), r=int(r), p=int(p),
                                dklen=32)
    except (ValueError, TypeError):
        return False
    return hmac.compare_digest(digest, base64.b64decode(expected))


# A fixed hash so unknown emails cost the same as wrong passwords.
_DUMMY_HASH = hash_password(secrets.token_urlsafe(16))


def _signup_open(db) -> bool:
    policy = os.getenv("MARKET_SIGNUP", "open").lower()
    if policy not in ("open", "closed"):
        raise ValueError("MARKET_SIGNUP must be open or closed")
    if policy == "open":
        return True
    return db.execute("SELECT count(*) AS total FROM users").fetchone()["total"] == 0


def create_user(email: str, password: str, *, enforce_policy: bool = True) -> User:
    email = normalize_email(email)
    if len(password) < MIN_PASSWORD or len(password) > 1024:
        raise ValueError(f"Password must be between {MIN_PASSWORD} and 1,024 characters")
    password_hash = hash_password(password)
    with data.connect() as db:
        db.execute("SELECT pg_advisory_xact_lock(14090)")
        if enforce_policy and not _signup_open(db):
            raise PermissionError("Sign-up is closed on this deployment. Ask the operator for an account.")
        first = db.execute("SELECT count(*) AS total FROM users").fetchone()["total"] == 0
        if db.execute("SELECT 1 FROM users WHERE email=%s", (email,)).fetchone():
            raise ValueError("An account with this email already exists")
        user_id = uuid4()
        db.execute("INSERT INTO users (id,email,password_hash) VALUES (%s,%s,%s)", (user_id, email, password_hash))
        if first:
            _claim_unowned_records(db, user_id)
    return User(user_id, email)


def _claim_unowned_records(db, user_id: UUID) -> None:
    """Records created before accounts existed belong to the deployment's first account.

    Synthetic datasets and runs on them are test fixtures and are never claimed.
    """
    db.execute("""
        INSERT INTO dataset_access (dataset_id, user_id)
        SELECT d.id, %s FROM datasets d
        WHERE d.provenance->>'mode' IS DISTINCT FROM 'synthetic'
          AND NOT EXISTS (SELECT 1 FROM dataset_access a WHERE a.dataset_id = d.id)
    """, (user_id,))
    db.execute("""
        UPDATE runs r SET owner_id=%s FROM datasets d
        WHERE r.owner_id IS NULL AND d.id = r.config->>'dataset_id'
          AND d.provenance->>'mode' IS DISTINCT FROM 'synthetic'
    """, (user_id,))
    db.execute("""
        UPDATE optimization_studies s SET owner_id=%s FROM datasets d
        WHERE s.owner_id IS NULL AND d.id = s.config->'base'->>'dataset_id'
          AND d.provenance->>'mode' IS DISTINCT FROM 'synthetic'
    """, (user_id,))
    db.execute("UPDATE market_ingestions SET owner_id=%s WHERE owner_id IS NULL", (user_id,))


def _record_failure(email: str) -> None:
    now = time.monotonic()
    with _FAILURE_LOCK:
        attempts = [moment for moment in _FAILURES.get(email, []) if now - moment < FAILURE_WINDOW_S]
        attempts.append(now)
        _FAILURES[email] = attempts


def _throttled(email: str) -> bool:
    now = time.monotonic()
    with _FAILURE_LOCK:
        attempts = [moment for moment in _FAILURES.get(email, []) if now - moment < FAILURE_WINDOW_S]
        _FAILURES[email] = attempts
        return len(attempts) >= MAX_FAILURES


def authenticate(email: str, password: str) -> User:
    try:
        email = normalize_email(email)
    except ValueError as error:
        raise AuthError("Incorrect email or password") from error
    if _throttled(email):
        raise Throttled("Too many failed sign-in attempts. Try again in 15 minutes.")
    with data.connect() as db:
        row = db.execute("SELECT id,email,password_hash FROM users WHERE email=%s", (email,)).fetchone()
    if not verify_password(password, row["password_hash"] if row else _DUMMY_HASH) or row is None:
        _record_failure(email)
        raise AuthError("Incorrect email or password")
    with _FAILURE_LOCK:
        _FAILURES.pop(email, None)
    return User(row["id"], row["email"])


def _digest(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def start_session(user: User) -> str:
    token = secrets.token_urlsafe(32)
    with data.connect() as db:
        db.execute("DELETE FROM sessions WHERE expires_at < now()")
        db.execute("INSERT INTO sessions (token_hash,user_id,expires_at) VALUES (%s,%s,now() + %s * interval '1 day')",
                   (_digest(token), user.id, SESSION_DAYS))
    return token


def session_user(token: str | None) -> User:
    if not token or len(token) > 200:
        raise AuthError("Sign in to continue")
    with data.connect() as db:
        row = db.execute("""
            SELECT u.id, u.email FROM sessions s JOIN users u ON u.id = s.user_id
            WHERE s.token_hash=%s AND s.expires_at > now()
        """, (_digest(token),)).fetchone()
    if row is None:
        raise AuthError("Your session has expired. Sign in again.")
    return User(row["id"], row["email"])


def end_session(token: str | None) -> None:
    if token:
        with data.connect() as db:
            db.execute("DELETE FROM sessions WHERE token_hash=%s", (_digest(token),))


def grant_dataset(dataset_id: str, user: User) -> None:
    with data.connect() as db:
        db.execute("INSERT INTO dataset_access (dataset_id,user_id) VALUES (%s,%s) ON CONFLICT DO NOTHING",
                   (dataset_id, user.id))


def user_by_email(email: str) -> User:
    with data.connect() as db:
        row = db.execute("SELECT id,email FROM users WHERE email=%s", (normalize_email(email),)).fetchone()
    if row is None:
        raise KeyError(email)
    return User(row["id"], row["email"])


def main() -> None:
    parser = argparse.ArgumentParser(description="Manage Market Replay Lab accounts")
    commands = parser.add_subparsers(dest="command", required=True)
    create = commands.add_parser("create", help="Create an account even when sign-up is closed")
    create.add_argument("email")
    args = parser.parse_args()
    data.migrate()
    if args.command == "create":
        password = os.environ.get("MARKET_NEW_PASSWORD") or __import__("getpass").getpass("Password: ")
        user = create_user(args.email, password, enforce_policy=False)
        print(f"Created {user.email}")


if __name__ == "__main__":
    main()
