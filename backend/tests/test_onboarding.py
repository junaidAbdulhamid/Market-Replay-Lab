"""Onboarding: registry integrity, the tutorial scenario through the real engine, progress persistence and
migration, telemetry privacy, and the Copilot's tool validation, permissions and fallback (no real API calls)."""

import json
import os
import re
import time
import unittest
from pathlib import Path
from threading import Event
from unittest.mock import patch

from lab import assistant, copilot, data, jobs, onboarding
from lab.config import BacktestConfig
from tests.support import delete_user, make_user, signed_in_client
from tests.test_assistant import FakeClient, Reply, tool

FRONTEND = Path(__file__).resolve().parents[2] / "frontend" / "app"


class RegistryTests(unittest.TestCase):
    def test_registry_is_valid(self):
        self.assertEqual(onboarding.validate_registry(json.loads(onboarding.REGISTRY_PATH.read_text())), [])

    def test_every_page_with_a_route_has_a_tour(self):
        reg = onboarding.registry()
        toured = {item.get("page") for item in reg["tours"]}
        for page_id, page in reg["pages"].items():
            if page.get("route") and page_id != "learn":
                self.assertIn(page_id, toured, page_id)

    def test_unavailable_paper_trading_has_no_tour(self):
        reg = onboarding.registry()
        self.assertTrue(reg["pages"]["paper-trading"]["unavailable"])
        self.assertFalse([item for item in reg["tours"] if item.get("page") == "paper-trading"])

    def test_every_registered_target_exists_in_the_frontend(self):
        source = "\n".join(path.read_text() for path in FRONTEND.rglob("*.tsx"))
        found = set(re.findall(r'data-tour-id=(?:"([^"]+)"|\{`([^`$]+)\$)', source))
        literal = {a for a, _ in found if a} | {b for _, b in found if b}
        missing = [target for target in onboarding.registry()["targets"]
                   if target not in literal and not any(target.startswith(prefix) for prefix in literal if prefix.endswith("-"))]
        self.assertEqual(missing, [])

    def test_routes_exist_as_pages(self):
        for page in onboarding.registry()["pages"].values():
            if page.get("route"):
                folder = FRONTEND / page["route"].strip("/")
                self.assertTrue((folder / "page.tsx").exists(), page["route"])


class StateMigrationTests(unittest.TestCase):
    def test_schema_one_keeps_completions(self):
        state = onboarding.migrate_state({"schema_version": 1, "introduced": True, "completed_tours": ["quick-tour"]})
        self.assertTrue(state.tours["quick-tour"].completed)
        self.assertEqual(state.schema_version, onboarding.STATE_SCHEMA)

    def test_changed_tour_version_restarts_unfinished_and_keeps_finished(self):
        raw = {"schema_version": 2, "tours": {
            "tour-home": {"version": 0 + 99, "step": 3, "completed_steps": ["nav"], "completed": False},
            "quick-tour": {"version": 99, "step": 0, "completed": True},
            "retired-tour": {"version": 1, "completed": True}}, "active_tour": "retired-tour"}
        state = onboarding.migrate_state(raw)
        self.assertEqual(state.tours["tour-home"].step, 0)
        self.assertEqual(state.tours["tour-home"].completed_steps, [])
        self.assertTrue(state.tours["quick-tour"].completed)
        self.assertNotIn("retired-tour", state.tours)
        self.assertIsNone(state.active_tour)

    def test_rejects_unknown_steps(self):
        state = onboarding.OnboardingState(tours={"tour-home": onboarding.TourProgress(version=1, completed_steps=["nope"])})
        with self.assertRaises(ValueError):
            onboarding.validate_state(state)


class GuideTests(unittest.TestCase):
    def test_partial_fill_question_finds_topic_and_offers_registered_actions(self):
        answer = onboarding.guide_answer("Why was my order only partially filled?", "replay", "beginner")
        self.assertIn("immediate-or-cancel", answer["answer"])
        self.assertIn({"type": "start_tour", "tour_id": "first-experiment"}, answer["actions"])

    def test_this_page_question_describes_current_page(self):
        answer = onboarding.guide_answer("What does this page do?", "exchange", "quant")
        self.assertTrue(answer["answer"].startswith("Exchange:"))
        self.assertEqual(answer["actions"], [{"type": "start_tour", "tour_id": "tour-exchange"}])

    def test_unregistered_feature_is_not_invented(self):
        answer = onboarding.guide_answer("How do I deploy my strategy to paper trading?", "home", "beginner")
        self.assertIn("not available", answer["answer"])

    def test_advanced_level_adds_technical_detail(self):
        plain = onboarding.guide_answer("What does latency do?", "backtesting", "beginner")["answer"]
        technical = onboarding.guide_answer("What does latency do?", "backtesting", "developer")["answer"]
        self.assertGreater(len(technical), len(plain))


class CopilotValidationTests(unittest.TestCase):
    def context(self, **values):
        return copilot.Context(page_id="replay", **values)

    def test_tool_schemas_enumerate_only_registered_identifiers(self):
        definitions = {item["name"]: item for item in copilot.tool_definitions()}
        tours = definitions["start_tour"]["input_schema"]["properties"]["tour_id"]["enum"]
        self.assertEqual(set(tours), set(onboarding.tour_versions()))
        pages = definitions["navigate_to_page"]["input_schema"]["properties"]["page_id"]["enum"]
        self.assertNotIn("paper-trading", pages)

    def test_invalid_arguments_are_rejected_without_an_action(self):
        for name, raw in (("start_tour", {"tour_id": "rm -rf"}), ("navigate_to_page", {"page_id": "paper-trading"}),
                          ("highlight_element", {"target_id": "body > script"}), ("explain_metric", {"metric_id": "alpha"}),
                          ("get_experiment_summary", {"experiment_id": "../etc"}), ("run_javascript", {"code": "1"})):
            content, failed, action = copilot.execute(name, raw, None, self.context())
            self.assertTrue(failed, name)
            self.assertIsNone(action, name)

    def test_valid_action_tools_only_offer(self):
        content, failed, action = copilot.execute("highlight_element", {"target_id": "order-book"}, None, self.context())
        self.assertFalse(failed)
        self.assertEqual(action, {"type": "highlight", "target_id": "order-book"})
        self.assertIn("nothing happens unless they click", content)

    def test_context_is_allowlisted(self):
        with self.assertRaises(ValueError):
            copilot.Context(page_id="replay", dom="<html>")
        with self.assertRaises(ValueError):
            copilot.Context(page_id="not-a-page")


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires local PostgreSQL")
class OnboardingDatabaseTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data.migrate()
        cls.user, cls.other = make_user(), make_user()

    @classmethod
    def tearDownClass(cls):
        delete_user(cls.user)
        delete_user(cls.other)

    def complete(self, config) -> dict:
        row = jobs.submit(config, self.user)
        shutdown = Event()
        worker = jobs.start(shutdown)
        try:
            for _ in range(200):
                row = jobs.read(row["id"], self.user)
                if row["status"] not in ("queued", "running"):
                    break
                time.sleep(0.05)
        finally:
            shutdown.set()
            worker.join(6)
        self.assertEqual(row["status"], "completed", row.get("error"))
        return row

    def test_tutorial_scenario_fills_100_then_40_through_the_engine(self):
        client = signed_in_client(self.user)
        created = client.post("/api/v1/onboarding/tutorial-dataset")
        self.assertEqual(created.status_code, 201, created.text)
        dataset = created.json()
        self.assertEqual(dataset["provenance"]["mode"], "synthetic")
        self.assertEqual(dataset["provenance"]["purpose"], "tutorial")
        self.assertEqual(client.post("/api/v1/onboarding/tutorial-dataset").json()["id"], dataset["id"])
        self.assertEqual(client.get("/api/v1/onboarding/state").json()["state"]["tutorial_dataset"], dataset["id"])
        listed = [item for item in data.list_datasets(self.user) if item["id"] == dataset["id"]][0]
        base = dict(dataset_id=dataset["id"], symbols=["TUTOR"], start_ms=listed["start_ms"], end_ms=listed["end_ms"], quantity=100)
        fills = {}
        for latency in (0, 250):
            row = self.complete(BacktestConfig(**base, latency_ms=latency))
            orders = row["result"]["orders"]
            self.assertEqual(len(orders), 1)
            fills[latency] = sum(fill["quantity"] for fill in orders[0]["fills"])
            self.assertTrue(all(fill["price_cents"] == 5_000 for fill in orders[0]["fills"]))
        self.assertEqual(fills, {0: 100, 250: 40})
        # The tutorial dataset never reaches another account.
        self.assertFalse([item for item in data.list_datasets(self.other) if item["id"] == dataset["id"]])

    def test_progress_round_trip_is_per_account_and_reset_keeps_dataset(self):
        client, stranger = signed_in_client(self.user), signed_in_client(self.other)
        state = client.get("/api/v1/onboarding/state").json()["state"]
        state.update(introduced=True, level="quant", active_tour="tour-replay",
                     tours={"tour-replay": {"version": 1, "step": 2, "completed_steps": ["run", "transport"]}})
        saved = client.put("/api/v1/onboarding/state", json=state)
        self.assertEqual(saved.status_code, 200, saved.text)
        again = client.get("/api/v1/onboarding/state").json()
        self.assertEqual(again["state"]["tours"]["tour-replay"]["step"], 2)
        self.assertEqual(again["recommendation"]["tour_id"], "tour-replay")
        self.assertFalse(stranger.get("/api/v1/onboarding/state").json()["state"]["tours"])
        bad = dict(state, tours={"tour-replay": {"version": 1, "step": 99}})
        self.assertEqual(client.put("/api/v1/onboarding/state", json=bad).status_code, 422)
        foreign = dict(state, tutorial_dataset="f" * 64)
        self.assertEqual(client.put("/api/v1/onboarding/state", json=foreign).status_code, 422)
        reset = client.post("/api/v1/onboarding/reset").json()["state"]
        self.assertFalse(reset["tours"])
        self.assertFalse(reset["introduced"])

    def test_telemetry_is_anonymous_and_validated(self):
        client = signed_in_client(self.user)
        self.assertEqual(client.post("/api/v1/onboarding/events", json={"kind": "tour_start", "tour_id": "quick-tour"}).status_code, 204)
        self.assertEqual(client.post("/api/v1/onboarding/events", json={"kind": "missing_target", "tour_id": "quick-tour",
                                                                       "step_id": "nav", "code": "timeout"}).status_code, 204)
        for bad in ({"kind": "tour_start", "tour_id": "no-such-tour"}, {"kind": "tour_start", "tour_id": "quick-tour", "step_id": "zzz"},
                    {"kind": "keylogger"}, {"kind": "copilot_answer", "code": "Free text with spaces"}):
            self.assertIn(client.post("/api/v1/onboarding/events", json=bad).status_code, (404, 422), bad)
        with data.connect() as db:
            columns = {row["column_name"] for row in db.execute(
                "SELECT column_name FROM information_schema.columns WHERE table_name='onboarding_events'")}
        self.assertFalse(columns & {"user_id", "owner_id", "email", "text", "question"})
        metrics = client.get("/api/v1/onboarding/metrics").json()
        self.assertGreaterEqual(metrics["counts"]["tour_start"], 1)

    def test_copilot_falls_back_to_registered_help_without_a_key(self):
        client = signed_in_client(self.user)
        with patch.dict(os.environ, {"ANTHROPIC_API_KEY": "", "ANTHROPIC_AUTH_TOKEN": ""}):
            response = client.post("/api/v1/onboarding/copilot", json={
                "question": "What is the difference between Replay and Exchange?", "context": {"page_id": "replay"}})
        self.assertEqual(response.status_code, 200, response.text)
        body = response.json()
        self.assertEqual(body["source"], "guide")
        self.assertFalse(body["ai_available"])
        self.assertIn("Exchange focuses on the venue", body["answer"])

    def test_copilot_rejects_unregistered_context(self):
        client = signed_in_client(self.user)
        response = client.post("/api/v1/onboarding/copilot", json={"question": "hi", "context": {"page_id": "admin"}})
        self.assertEqual(response.status_code, 422)

    def test_copilot_asks_once_for_a_written_answer_after_an_empty_turn(self):
        fake = FakeClient([
            Reply([tool("t1", "start_tour", {"tour_id": "tour-replay"})], "tool_use"),
            Reply([]),
            Reply([{"type": "text", "text": "Replay steps through a run event by event."}]),
        ])
        empty = FakeClient([Reply([tool("t1", "start_tour", {"tour_id": "tour-replay"})], "tool_use"), Reply([]), Reply([])])
        ask = {"question": "What does this page do?", "context": {"page_id": "replay"}}
        with patch.dict(os.environ, {"ANTHROPIC_API_KEY": "test-placeholder"}):
            try:
                assistant._client = fake
                body = signed_in_client(self.user).post("/api/v1/onboarding/copilot", json=ask).json()
                assistant._client = empty
                fallback = signed_in_client(self.user).post("/api/v1/onboarding/copilot", json=ask).json()
            finally:
                assistant._client = None
        self.assertEqual((body["source"], body["answer"]), ("ai", "Replay steps through a run event by event."))
        self.assertEqual(body["actions"], [{"type": "start_tour", "tour_id": "tour-replay"}])
        retry = fake.requests[2]["messages"]
        self.assertEqual(retry[-1]["content"][0]["type"], "tool_result")
        self.assertEqual(retry[-1]["content"][-1], {"type": "text", "text": copilot.NUDGE})
        self.assertEqual(retry[-2]["role"], "assistant")  # the empty turn is not sent back
        self.assertEqual(len(empty.requests), 3)  # one retry, then the built-in help
        self.assertEqual(fallback["source"], "guide")

    def test_copilot_tool_loop_offers_actions_and_scopes_experiments(self):
        run = jobs.submit(BacktestConfig(**self._tutorial_config()), self.user)
        fake = FakeClient([
            Reply([{"type": "text", "text": "Your order filled at the ask."}, tool("t1", "get_current_page_context", {}), tool("t2", "get_experiment_summary", {"experiment_id": run["id"]}),
                   tool("t3", "start_tour", {"tour_id": "tour-replay"}), tool("t4", "highlight_element", {"target_id": "evil"})], "tool_use"),
            Reply([{"type": "text", "text": "Open Replay to see the fill."}]),
        ])
        stranger_fake = FakeClient([
            Reply([tool("s1", "get_experiment_summary", {"experiment_id": run["id"]})], "tool_use"),
            Reply([{"type": "text", "text": "I could not find that run."}]),
        ])
        with patch.dict(os.environ, {"ANTHROPIC_API_KEY": "test-placeholder"}):
            try:
                assistant._client = fake
                body = signed_in_client(self.user).post("/api/v1/onboarding/copilot", json={
                    "question": "Why did my order fill?", "context": {"page_id": "replay", "run_id": run["id"]}}).json()
                assistant._client = stranger_fake
                stranger = signed_in_client(self.other).post("/api/v1/onboarding/copilot", json={
                    "question": "Summarize this run", "context": {"page_id": "replay"}}).json()
            finally:
                assistant._client = None
        self.assertEqual(body["source"], "ai")
        self.assertEqual(body["actions"], [{"type": "start_tour", "tour_id": "tour-replay"}])
        # Text written alongside tool calls is part of the answer, not only the final round's text.
        self.assertEqual(body["answer"], "Your order filled at the ask.\n\nOpen Replay to see the fill.")
        results = fake.requests[1]["messages"][-1]["content"]
        self.assertIn('"page"', results[0]["content"])
        self.assertIn(run["id"], results[1]["content"])
        self.assertTrue(results[3]["is_error"])
        self.assertNotIn("tools", [key for key in fake.requests[0] if key == "tool_choice"])
        leaked = stranger_fake.requests[1]["messages"][-1]["content"][0]
        self.assertTrue(leaked["is_error"])
        self.assertNotIn("capital_cents", leaked["content"])
        self.assertEqual(stranger["answer"], "I could not find that run.")

    def _tutorial_config(self):
        dataset = onboarding.create_tutorial_dataset(self.user)
        listed = [item for item in data.list_datasets(self.user) if item["id"] == dataset["id"]][0]
        return dict(dataset_id=dataset["id"], symbols=["TUTOR"], start_ms=listed["start_ms"], end_ms=listed["end_ms"], quantity=100)
