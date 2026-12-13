"""Sign-up, sign-in, and the per-request user dependency.

The browser never calls FastAPI directly. The Next.js server keeps the session token in an
HttpOnly cookie and forwards it in the X-Session-Token header.
"""

import psycopg
from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

from . import accounts
from .accounts import User

router = APIRouter(prefix="/api/v1/auth", tags=["auth"])


class Credentials(BaseModel):
    email: str = Field(min_length=3, max_length=320)
    password: str = Field(min_length=1, max_length=1024)


async def current_user(x_session_token: str | None = Header(default=None, max_length=200)) -> User:
    try:
        return await run_in_threadpool(accounts.session_user, x_session_token)
    except accounts.AuthError as error:
        raise HTTPException(401, str(error)) from error
    except psycopg.OperationalError as error:
        raise HTTPException(503, "PostgreSQL unavailable. Start the local database and restart the API.") from error


def _public(user: User) -> dict:
    return {"id": str(user.id), "email": user.email}


def _issue(user: User) -> dict:
    return {"user": _public(user), "token": accounts.start_session(user), "max_age": accounts.SESSION_DAYS * 86_400}


@router.post("/register", status_code=201)
def register(credentials: Credentials):
    try:
        return _issue(accounts.create_user(credentials.email, credentials.password))
    except PermissionError as error:
        raise HTTPException(403, str(error)) from error
    except ValueError as error:
        raise HTTPException(422, str(error)) from error


@router.post("/login")
def login(credentials: Credentials):
    try:
        return _issue(accounts.authenticate(credentials.email, credentials.password))
    except accounts.Throttled as error:
        raise HTTPException(429, str(error)) from error
    except accounts.AuthError as error:
        raise HTTPException(401, str(error)) from error


@router.post("/logout", status_code=204)
def logout(x_session_token: str | None = Header(default=None, max_length=200)):
    accounts.end_session(x_session_token)


@router.get("/me")
def me(user: User = Depends(current_user)):
    return _public(user)
