"""AI Research: the tool loop, owner scoping, budgets and approval-gated proposals (no real API calls)."""

import os
import time
import unittest
from unittest.mock import patch

from lab import assistant, data, jobs
from lab.config import BacktestConfig
from tests.support import delete_user, make_user, signed_in_client, synthetic_dataset_for


class Reply:
    def __init__(self, content, stop_reason="end_turn"):
        self.payload = {"model": assistant.MODEL, "content": content, "stop_reason": stop_reason,
                        "usage": {"input_tokens": 100, "output_tokens": 20, "cache_read_input_tokens": 50,
                                  "cache_creation_input_tokens": 0}}

    def to_dict(self):
        return self.payload


class FakeClient:
    """Returns scripted replies and records every request."""

    def __init__(self, replies):
        self.replies = list(replies)
        self.requests = []
        self.beta = self
        self.messages = self

    def create(self, **request):
        self.requests.append(request | {"messages": [dict(m) for m in request["messages"]]})
        return self.replies.pop(0)


def tool(call_id, name, arguments):
    return {"type": "tool_use", "id": call_id, "name": name, "input": arguments}


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires local PostgreSQL")
class AssistantTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data.migrate()
        cls.user, cls.other = make_user(), make_user()
        cls.dataset = synthetic_dataset_for(cls.user)
        config = BacktestConfig(dataset_id=cls.dataset["id"], symbols=cls.dataset["symbols"],
                                start_ms=cls.dataset["start_ms"], end_ms=cls.dataset["end_ms"], capital_cents=4_444_444)
        cls.base_run = jobs.submit(config, cls.user)

    @classmethod
    def tearDownClass(cls):
        delete_user(cls.user)
        delete_user(cls.other)

    def setUp(self):
        self.environment = patch.dict(os.environ, {"ANTHROPIC_API_KEY": "test-placeholder"})
        self.environment.start()
        self.client = signed_in_client(self.user)

    def tearDown(self):
        self.environment.stop()
        assistant._client = None

    def converse(self, replies, text="How did my run do?"):
        fake = FakeClient(replies)
        assistant._client = fake
        conversation = self.client.post("/api/v1/assistant/conversations", json={"title": "Test"}).json()
        response = self.client.post(f"/api/v1/assistant/conversations/{conversation['id']}/messages", json={"text": text})
        self.assertEqual(response.status_code, 202, response.text)
        for _ in range(100):
            state = self.client.get(f"/api/v1/assistant/conversations/{conversation['id']}").json()
            if not state["busy"]:
                return fake, state
            time.sleep(0.05)
        self.fail("assistant turn did not finish")

    def test_tool_loop_reads_owned_records_and_records_a_proposal(self):
        fake, state = self.converse([
            Reply([{"type": "thinking", "thinking": "", "signature": "sig"},
                   tool("t1", "get_run", {"run_id": self.base_run["id"]}),
                   tool("t2", "propose_backtest", {"base_run_id": self.base_run["id"], "changes": {"latency_ms": 250},
                                                   "rationale": "Test latency sensitivity"})], "tool_use"),
            Reply([{"type": "text", "text": "Proposed a 250 ms latency rerun."}]),
        ])
        self.assertIsNone(state["error"])
        first, second = fake.requests
        self.assertEqual(first["model"], "claude-opus-5-5")
        self.assertEqual(first["cache_control"], {"type": "ephemeral"})
        self.assertEqual(first["fallbacks"], "default")
        self.assertEqual([t["name"] for t in first["tools"]], [t["name"] for t in second["tools"]])
        # The assistant turn, thinking block included, is replayed exactly as returned.
        self.assertEqual(second["messages"][1]["content"][0], {"type": "thinking", "thinking": "", "signature": "sig"})
        results = second["messages"][2]["content"]
        self.assertEqual([r["tool_use_id"] for r in results], ["t1", "t2"])
        self.assertNotIn("is_error", results[0])
        self.assertIn(self.base_run["id"], results[0]["content"])
        self.assertEqual(state["messages"][-1], {"role": "assistant", "text": "Proposed a 250 ms latency rerun."})
        proposal = state["proposals"][0]
        self.assertEqual((proposal["status"], proposal["config"]["latency_ms"]), ("pending", 250))
        self.assertEqual(jobs.list_runs(self.user)[0]["id"], self.base_run["id"], "a proposal must not queue a run")

        self.assertEqual(signed_in_client(self.other).post(f"/api/v1/assistant/proposals/{proposal['id']}/approve").status_code, 404)
        approved = self.client.post(f"/api/v1/assistant/proposals/{proposal['id']}/approve").json()
        self.assertEqual(approved["status"], "approved")
        self.assertEqual(jobs.read(approved["run_id"], self.user)["config"]["latency_ms"], 250)
        self.assertEqual(self.client.post(f"/api/v1/assistant/proposals/{proposal['id']}/reject").status_code, 422)

    def test_tools_cannot_reach_another_accounts_records(self):
        intruder = make_user()
        try:
            foreign = synthetic_dataset_for(intruder)
            foreign_run = jobs.submit(BacktestConfig(dataset_id=foreign["id"], symbols=foreign["symbols"],
                                                     start_ms=foreign["start_ms"], end_ms=foreign["end_ms"],
                                                     capital_cents=5_555_555), intruder)
            fake, state = self.converse([
                Reply([tool("t1", "get_run", {"run_id": foreign_run["id"]}),
                       tool("t2", "propose_backtest", {"base_run_id": foreign_run["id"], "rationale": "x"}),
                       tool("t3", "get_run", {"run_id": "not-a-run"}),
                       tool("t4", "delete_everything", {})], "tool_use"),
                Reply([{"type": "text", "text": "I can't see that run."}]),
            ])
            results = fake.requests[1]["messages"][2]["content"]
            self.assertTrue(all(result.get("is_error") for result in results))
            self.assertEqual(results[0]["content"], "Not found in the user's records")
            self.assertIn("Invalid input", results[2]["content"])
            self.assertEqual(state["proposals"], [])
        finally:
            delete_user(intruder)

    def test_round_limit_and_repair_of_unanswered_calls(self):
        replies = [Reply([tool(f"t{i}", "list_runs", {})], "tool_use") for i in range(assistant.MAX_ROUNDS)]
        fake, state = self.converse(replies)
        self.assertEqual(len(fake.requests), assistant.MAX_ROUNDS)
        self.assertIn("Stopped after", state["error"])

        class Broken(FakeClient):
            def create(self, **request):
                raise RuntimeError("network down")
        assistant._client = Broken([])
        conversation = self.client.post("/api/v1/assistant/conversations", json={}).json()
        with patch.object(assistant, "client", lambda: FakeClient([Reply([tool("x", "list_runs", {})], "tool_use")])):
            with patch.object(assistant, "execute", side_effect=RuntimeError("boom")):
                self.client.post(f"/api/v1/assistant/conversations/{conversation['id']}/messages", json={"text": "hi"})
                for _ in range(100):
                    if not self.client.get(f"/api/v1/assistant/conversations/{conversation['id']}").json()["busy"]:
                        break
                    time.sleep(0.05)
        with data.connect() as db:
            history = db.execute("SELECT messages FROM assistant_conversations WHERE id=%s", (conversation["id"],)).fetchone()["messages"]
        self.assertEqual(history[-1]["content"][0]["tool_use_id"], "x")
        self.assertTrue(history[-1]["content"][0]["is_error"])

    def test_unconfigured_budgets_and_privacy(self):
        conversation = self.client.post("/api/v1/assistant/conversations", json={}).json()
        path = f"/api/v1/assistant/conversations/{conversation['id']}"
        self.assertEqual(signed_in_client(self.other).get(path).status_code, 404)
        self.assertEqual(signed_in_client(self.other).get("/api/v1/assistant/conversations").json(), [])
        with patch.dict(os.environ, {"ANTHROPIC_API_KEY": "", "ANTHROPIC_AUTH_TOKEN": ""}):
            self.assertFalse(self.client.get("/api/v1/assistant/status").json()["configured"])
            self.assertEqual(self.client.post(path + "/messages", json={"text": "hi"}).status_code, 503)
        with patch.dict(os.environ, {"MARKET_AI_DAILY_REQUESTS": "0"}):
            response = self.client.post(path + "/messages", json={"text": "hi"})
            self.assertEqual(response.status_code, 422)
            self.assertIn("Daily AI request limit", response.json()["detail"])
