"""Shared helpers for tests that need an account."""

from uuid import uuid4

from fastapi.testclient import TestClient

from lab import accounts, data
from lab.api import app

PASSWORD = "correct horse battery staple"


def make_user() -> accounts.User:
    return accounts.create_user(f"test-{uuid4().hex}@example.test", PASSWORD, enforce_policy=False)


def delete_user(user: accounts.User) -> None:
    with data.connect() as db:
        db.execute("DELETE FROM users WHERE id=%s", (user.id,))


def signed_in_client(user: accounts.User) -> TestClient:
    client = TestClient(app)
    client.headers["X-Session-Token"] = accounts.start_session(user)
    return client


def synthetic_dataset_for(user: accounts.User) -> dict:
    dataset = data.synthetic()
    accounts.grant_dataset(dataset["id"], user)
    return dataset
