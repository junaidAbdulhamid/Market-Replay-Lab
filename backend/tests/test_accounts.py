import os
import unittest
from unittest.mock import patch
from uuid import uuid4

from fastapi.testclient import TestClient

from lab import accounts, data, jobs
from lab.api import app
from lab.config import BacktestConfig
from tests.support import PASSWORD, delete_user, make_user, signed_in_client, synthetic_dataset_for


class PasswordTests(unittest.TestCase):
    def test_hash_round_trip_and_salting(self):
        first, second = accounts.hash_password("a long passphrase"), accounts.hash_password("a long passphrase")
        self.assertNotEqual(first, second)
        self.assertTrue(accounts.verify_password("a long passphrase", first))
        self.assertFalse(accounts.verify_password("a long passphrasE", first))
        self.assertFalse(accounts.verify_password("anything", "not-a-hash"))

    def test_email_normalization(self):
        self.assertEqual(accounts.normalize_email("  Person@Example.COM "), "person@example.com")
        for bad in ("person", "a@b", "two@@example.com", "space @example.com"):
            with self.assertRaises(ValueError):
                accounts.normalize_email(bad)


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires isolated PostgreSQL")
class AccountFlowTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data.migrate()

    def test_register_login_me_logout(self):
        client = TestClient(app)
        email = f"flow-{uuid4().hex}@example.test"
        created = client.post("/api/v1/auth/register", json={"email": email.upper(), "password": PASSWORD})
        self.assertEqual(created.status_code, 201, created.text)
        self.addCleanup(delete_user, accounts.user_by_email(email))
        self.assertEqual(created.json()["user"]["email"], email)
        self.assertEqual(client.post("/api/v1/auth/register", json={"email": email, "password": PASSWORD}).status_code, 422)
        self.assertEqual(client.post("/api/v1/auth/register", json={"email": "x" + email, "password": "short"}).status_code, 422)

        login = client.post("/api/v1/auth/login", json={"email": email, "password": PASSWORD})
        self.assertEqual(login.status_code, 200)
        token = login.json()["token"]
        self.assertEqual(client.get("/api/v1/auth/me", headers={"X-Session-Token": token}).json()["email"], email)
        self.assertEqual(client.post("/api/v1/auth/logout", headers={"X-Session-Token": token}).status_code, 204)
        self.assertEqual(client.get("/api/v1/auth/me", headers={"X-Session-Token": token}).status_code, 401)

    def test_data_endpoints_require_a_session(self):
        client = TestClient(app)
        for path in ("/api/v1/datasets", "/api/v1/backtests", "/api/v1/strategies", "/api/v1/optimization",
                     "/api/v1/datasets/provider-status"):
            self.assertEqual(client.get(path).status_code, 401, path)
            self.assertEqual(client.get(path, headers={"X-Session-Token": "forged"}).status_code, 401, path)

    def test_wrong_password_is_rejected_and_throttled(self):
        user = make_user()
        self.addCleanup(delete_user, user)
        self.addCleanup(accounts._FAILURES.clear)
        client = TestClient(app)
        for _ in range(accounts.MAX_FAILURES):
            response = client.post("/api/v1/auth/login", json={"email": user.email, "password": "wrong password!"})
            self.assertEqual(response.status_code, 401)
        blocked = client.post("/api/v1/auth/login", json={"email": user.email, "password": PASSWORD})
        self.assertEqual(blocked.status_code, 429)
        unknown = client.post("/api/v1/auth/login", json={"email": f"none-{uuid4().hex}@example.test", "password": PASSWORD})
        self.assertEqual(unknown.status_code, 401)

    def test_closed_signup_rejects_new_accounts(self):
        existing = make_user()
        self.addCleanup(delete_user, existing)
        with patch.dict(os.environ, {"MARKET_SIGNUP": "closed"}):
            response = TestClient(app).post("/api/v1/auth/register",
                                            json={"email": f"closed-{uuid4().hex}@example.test", "password": PASSWORD})
        self.assertEqual(response.status_code, 403)

    def test_expired_session_is_rejected(self):
        user = make_user()
        self.addCleanup(delete_user, user)
        token = accounts.start_session(user)
        with data.connect() as db:
            db.execute("UPDATE sessions SET expires_at = now() - interval '1 second' WHERE user_id=%s", (user.id,))
        with self.assertRaises(accounts.AuthError):
            accounts.session_user(token)


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires isolated PostgreSQL")
class OwnershipTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data.migrate()
        cls.owner, cls.other = make_user(), make_user()
        cls.dataset = synthetic_dataset_for(cls.owner)

    @classmethod
    def tearDownClass(cls):
        delete_user(cls.owner)
        delete_user(cls.other)

    def config(self, **changes):
        dataset = self.dataset
        return BacktestConfig(dataset_id=dataset["id"], symbols=dataset["symbols"], start_ms=dataset["start_ms"],
                              end_ms=dataset["end_ms"], **changes)

    def test_other_user_cannot_see_or_use_dataset(self):
        owner, other = signed_in_client(self.owner), signed_in_client(self.other)
        self.assertIn(self.dataset["id"], [item["id"] for item in owner.get("/api/v1/datasets").json()])
        self.assertNotIn(self.dataset["id"], [item["id"] for item in other.get("/api/v1/datasets").json()])
        params = {"symbol": "SIM", "start": self.dataset["start_ms"], "end": self.dataset["end_ms"], "limit": 1}
        self.assertEqual(owner.get(f"/api/v1/datasets/{self.dataset['id']}/events", params=params).status_code, 200)
        self.assertEqual(other.get(f"/api/v1/datasets/{self.dataset['id']}/events", params=params).status_code, 404)
        submitted = other.post("/api/v1/backtests", json=self.config().model_dump(mode="json"))
        self.assertEqual(submitted.status_code, 404)

    def test_other_user_cannot_list_read_compare_or_cancel_runs(self):
        owner, other = signed_in_client(self.owner), signed_in_client(self.other)
        run = owner.post("/api/v1/backtests", json=self.config(capital_cents=4_321_000).model_dump(mode="json"))
        self.assertEqual(run.status_code, 202, run.text)
        run_id = run.json()["id"]
        self.assertIn(run_id, [item["id"] for item in owner.get("/api/v1/backtests").json()])
        self.assertNotIn(run_id, [item["id"] for item in other.get("/api/v1/backtests").json()])
        self.assertEqual(other.get(f"/api/v1/backtests/{run_id}").status_code, 404)
        self.assertEqual(other.get("/api/v1/backtests/compare", params={"a": run_id, "b": run_id}).status_code, 404)
        self.assertEqual(other.post(f"/api/v1/backtests/{run_id}/cancel").status_code, 404)
        self.assertEqual(jobs.read(run_id, self.owner)["status"], "queued")
        owner.post(f"/api/v1/backtests/{run_id}/cancel")

    def test_identical_configurations_from_two_users_do_not_collide(self):
        accounts.grant_dataset(self.dataset["id"], self.other)
        try:
            config = self.config(capital_cents=7_654_000)
            first, second = jobs.submit(config, self.owner), jobs.submit(config, self.other)
            self.assertNotEqual(first["id"], second["id"])
            jobs.cancel(first["id"], self.owner)
            jobs.cancel(second["id"], self.other)
        finally:
            with data.connect() as db:
                db.execute("DELETE FROM dataset_access WHERE dataset_id=%s AND user_id=%s",
                           (self.dataset["id"], self.other.id))
