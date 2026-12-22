"""Onboarding: the tour registry, per-account progress, the tutorial dataset and anonymous telemetry.

The registry (onboarding_registry.json) is the single declarative source for pages, tour targets,
tours, learning paths, metric definitions and help topics. The browser's tour engine executes it;
the Copilot's tools validate every page, tour, target and metric identifier against it.
"""

import json
import re
from functools import lru_cache
from pathlib import Path
from typing import Literal

from psycopg.types.json import Jsonb
from pydantic import BaseModel, ConfigDict, Field, ValidationError

from . import accounts, data

REGISTRY_PATH = Path(__file__).with_name("onboarding_registry.json")
STATE_SCHEMA = 2
LEVELS = ("beginner", "developer", "quant", "ml")
CONDITIONS = {"tutorial_dataset", "pressed", "value", "run", "tutorial_runs", "visible", "state",
              "assistant_question", "run_completed", "ai_configured"}
PLACEMENTS = {"top", "bottom", "left", "right"}
IDENTIFIER = re.compile(r"^[a-z0-9][a-z0-9_\-]{0,63}$")


# --- Registry ---------------------------------------------------------------------------------------

def validate_registry(registry: dict) -> list[str]:
    """Every problem in the registry, so a broken tour definition fails tests rather than users."""
    problems = []
    pages, targets = registry["pages"], registry["targets"]
    routes = {page["route"] for page in pages.values() if page.get("route")}
    tour_ids = [tour["id"] for tour in registry["tours"]]
    if len(tour_ids) != len(set(tour_ids)):
        problems.append("Duplicate tour IDs")
    for target_id, target in targets.items():
        if target["page"] != "*" and target["page"] not in pages:
            problems.append(f"Target {target_id} names unknown page {target['page']}")
    for tour in registry["tours"]:
        if "page" in tour and tour["page"] not in pages:
            problems.append(f"Tour {tour['id']} names unknown page {tour['page']}")
        step_ids = [step["id"] for step in tour["steps"]]
        if len(step_ids) != len(set(step_ids)):
            problems.append(f"Tour {tour['id']} has duplicate step IDs")
        for step in tour["steps"]:
            where = f"{tour['id']}/{step['id']}"
            if not IDENTIFIER.match(step["id"]):
                problems.append(f"{where}: invalid step ID")
            if step["route"] not in routes:
                problems.append(f"{where}: unknown route {step['route']}")
            if step["target"] not in targets:
                problems.append(f"{where}: unknown target {step['target']}")
            if step.get("placement", "bottom") not in PLACEMENTS:
                problems.append(f"{where}: invalid placement")
            if step.get("kind", "info") not in ("info", "task", "workflow"):
                problems.append(f"{where}: invalid kind")
            if step.get("kind", "info") != "info" and "complete" not in step:
                problems.append(f"{where}: task without completion condition")
            for key in ("complete", "prerequisite"):
                condition = step.get(key)
                if condition is None:
                    continue
                if condition["kind"] not in CONDITIONS:
                    problems.append(f"{where}: unknown condition {condition['kind']}")
                if "target" in condition and condition["target"] not in targets:
                    problems.append(f"{where}: condition names unknown target {condition['target']}")
            if step.get("action") not in (None, "create_tutorial_dataset"):
                problems.append(f"{where}: unapproved action {step['action']}")
            if not step.get("plain") or not step.get("title"):
                problems.append(f"{where}: missing text")
    for path in registry["paths"]:
        for tour_id in path["tours"]:
            if tour_id not in tour_ids:
                problems.append(f"Path {path['id']} names unknown tour {tour_id}")
    for level in registry["levels"].values():
        for tour_id in level["recommended"]:
            if tour_id not in tour_ids:
                problems.append(f"Level recommends unknown tour {tour_id}")
    for item in registry["checklist"]:
        tour_id, step_id = item["step"].split("/")
        tour = next((tour for tour in registry["tours"] if tour["id"] == tour_id), None)
        if not tour or step_id not in {step["id"] for step in tour["steps"]}:
            problems.append(f"Checklist {item['id']} names unknown step {item['step']}")
    for topic in registry["topics"]:
        if topic.get("tour") and topic["tour"] not in tour_ids:
            problems.append(f"Topic {topic['id']} names unknown tour")
        if topic.get("page") and topic["page"] not in pages:
            problems.append(f"Topic {topic['id']} names unknown page")
        if topic.get("metric") and topic["metric"] not in registry["metrics"]:
            problems.append(f"Topic {topic['id']} names unknown metric")
    return problems


@lru_cache(maxsize=1)
def registry() -> dict:
    loaded = json.loads(REGISTRY_PATH.read_text())
    problems = validate_registry(loaded)
    if problems:
        raise ValueError("Invalid onboarding registry: " + "; ".join(problems))
    return loaded


def tour(tour_id: str) -> dict:
    found = next((item for item in registry()["tours"] if item["id"] == tour_id), None)
    if found is None:
        raise KeyError(tour_id)
    return found


def tour_versions() -> dict[str, int]:
    return {item["id"]: item["version"] for item in registry()["tours"]}


# --- Progress ---------------------------------------------------------------------------------------

class TourProgress(BaseModel):
    version: int = Field(ge=1)
    step: int = Field(default=0, ge=0)
    completed_steps: list[str] = Field(default_factory=list, max_length=100)
    skipped_steps: list[str] = Field(default_factory=list, max_length=100)
    completed: bool = False


class OnboardingState(BaseModel):
    model_config = ConfigDict(extra="forbid")
    schema_version: int = STATE_SCHEMA
    introduced: bool = False
    welcome_dismissed: bool = False
    level: Literal["beginner", "developer", "quant", "ml"] | None = None
    active_tour: str | None = Field(default=None, max_length=64)
    paused: bool = False
    tours: dict[str, TourProgress] = Field(default_factory=dict)
    last_tour: str | None = Field(default=None, max_length=64)
    tutorial_dataset: str | None = Field(default=None, pattern=r"^[a-f0-9]{64}$")


def migrate_state(raw: dict) -> OnboardingState:
    """Bring a stored document to the current schema and tour versions without losing completions.

    Schema 1 stored a flat list of completed tour IDs. When a tour's definition version changes, a
    completed tour stays completed; an unfinished one restarts at its first step because its step
    positions may no longer mean the same thing.
    """
    raw = dict(raw)
    if raw.get("schema_version", 1) == 1:
        completed = raw.pop("completed_tours", [])
        raw["tours"] = {tour_id: {"version": 1, "completed": True} for tour_id in completed}
        raw["schema_version"] = STATE_SCHEMA
    state = OnboardingState.model_validate(raw)
    versions = tour_versions()
    for tour_id in list(state.tours):
        progress = state.tours[tour_id]
        if tour_id not in versions:
            del state.tours[tour_id]
        elif progress.version != versions[tour_id]:
            state.tours[tour_id] = TourProgress(version=versions[tour_id], completed=progress.completed)
    if state.active_tour not in versions:
        state.active_tour = None
    return state


def validate_state(state: OnboardingState) -> OnboardingState:
    versions = tour_versions()
    for tour_id, progress in state.tours.items():
        if tour_id not in versions:
            raise ValueError(f"Unknown tour {tour_id}")
        steps = {step["id"] for step in tour(tour_id)["steps"]}
        if progress.step >= len(steps) and not progress.completed:
            raise ValueError("Step position outside the tour")
        if not set(progress.completed_steps + progress.skipped_steps) <= steps:
            raise ValueError("Unknown step in progress")
        progress.version = versions[tour_id]
    for tour_id in (state.active_tour, state.last_tour):
        if tour_id is not None and tour_id not in versions:
            raise ValueError(f"Unknown tour {tour_id}")
    return state


def read_state(user: accounts.User) -> OnboardingState:
    with data.connect() as db:
        row = db.execute("SELECT state FROM onboarding_state WHERE user_id=%s", (user.id,)).fetchone()
    if row is None:
        return OnboardingState()
    try:
        return migrate_state(row["state"])
    except (ValidationError, ValueError):
        # A corrupt document must never block the application; start again rather than fail.
        return OnboardingState()


def write_state(user: accounts.User, state: OnboardingState) -> OnboardingState:
    state = validate_state(state)
    if state.tutorial_dataset and not _owns_dataset(user, state.tutorial_dataset):
        raise ValueError("Tutorial dataset is not available to this account")
    with data.connect() as db:
        db.execute("""INSERT INTO onboarding_state (user_id, state) VALUES (%s, %s)
                      ON CONFLICT (user_id) DO UPDATE SET state=excluded.state, updated_at=now()""",
                   (user.id, Jsonb(state.model_dump(mode="json"))))
    return state


def reset_state(user: accounts.User) -> OnboardingState:
    """Forget tutorial progress. The tutorial dataset and any runs on it stay with the account."""
    current = read_state(user)
    return write_state(user, OnboardingState(tutorial_dataset=current.tutorial_dataset))


def _owns_dataset(user: accounts.User, dataset_id: str) -> bool:
    with data.connect() as db:
        return db.execute("SELECT 1 FROM dataset_access WHERE dataset_id=%s AND user_id=%s",
                          (dataset_id, user.id)).fetchone() is not None


# --- Tutorial dataset ---------------------------------------------------------------------------------

TUTORIAL_SYMBOL = "TUTOR"
TUTORIAL_START = 1_735_822_800_000  # 2025-01-02 13:00 UTC; the scenario is synthetic, not that day's market
DECISION_MINUTE = 20


def tutorial_events() -> list[data.MarketEvent]:
    """The specification's latency scenario, reproduced through the real engine.

    Bars are flat for 20 minutes, then rise, so the default moving-average crossover (5/15) decides
    to buy exactly once, at minute 20. At that decision the ask is $50.00 for 100 shares; 100 ms later
    only 40 shares remain; at 400 ms the ask moves to $51.00, above the order's $50.00 limit. A
    100-share order with 0 ms latency fills 100 shares; with 250 ms latency it fills 40.
    """
    events = []
    previous = 4_980
    for minute in range(40):
        time = TUTORIAL_START + minute * 60_000
        close = 4_980 if minute < DECISION_MINUTE else 4_999 + (minute - DECISION_MINUTE) * 5
        if minute == DECISION_MINUTE:
            events += [
                data.MarketEvent(time - 1_000, TUTORIAL_SYMBOL, "quote", bid=4_998, ask=5_000, bid_size=100, ask_size=100),
                data.MarketEvent(time + 100, TUTORIAL_SYMBOL, "quote", bid=4_998, ask=5_000, bid_size=100, ask_size=40),
                data.MarketEvent(time + 400, TUTORIAL_SYMBOL, "quote", bid=5_098, ask=5_100, bid_size=100, ask_size=100),
            ]
        else:
            events.append(data.MarketEvent(time - 1_000, TUTORIAL_SYMBOL, "quote", bid=close - 1, ask=close + 1,
                                           bid_size=100, ask_size=100))
        events += [data.MarketEvent(time, TUTORIAL_SYMBOL, "trade", close=close, size=10),
                   data.MarketEvent(time, TUTORIAL_SYMBOL, "bar", previous, max(previous, close),
                                    min(previous, close), close, 50)]
        previous = close
    return events


def create_tutorial_dataset(user: accounts.User) -> dict:
    """Give the account the labelled synthetic tutorial dataset. Idempotent and cheap: the dataset is
    content-addressed, so every account shares one immutable file and receives access to it."""
    dataset = data.store(tutorial_events(), {"provider": "Market Replay Lab", "mode": "synthetic",
                                             "purpose": "tutorial", "interval": "1Min",
                                             "generator": "first-experiment-1",
                                             "notice": "Synthetic educational scenario. Not market history."})
    accounts.grant_dataset(dataset["id"], user)
    state = read_state(user)
    state.tutorial_dataset = dataset["id"]
    write_state(user, state)
    return dataset


# --- Telemetry ----------------------------------------------------------------------------------------

EVENT_KINDS = ("tour_start", "tour_complete", "tour_exit", "step_complete", "step_skip", "missing_target",
               "navigation_failure", "validation_failure", "copilot_answer", "copilot_tool_failure",
               "copilot_fallback", "recommendation_followed")


class TelemetryEvent(BaseModel):
    kind: Literal[EVENT_KINDS]
    tour_id: str | None = Field(default=None, pattern=IDENTIFIER.pattern)
    step_id: str | None = Field(default=None, pattern=IDENTIFIER.pattern)
    code: str | None = Field(default=None, pattern=r"^[a-z0-9_\-]{1,48}$")
    duration_ms: int | None = Field(default=None, ge=0, le=3_600_000)


def record(event: TelemetryEvent) -> None:
    """Store an anonymous event. Identifiers must be registered; nothing about the account is kept."""
    if event.tour_id is not None:
        steps = {step["id"] for step in tour(event.tour_id)["steps"]}
        if event.step_id is not None and event.step_id not in steps:
            raise ValueError("Unknown step")
    elif event.step_id is not None:
        raise ValueError("A step needs its tour")
    with data.connect() as db:
        db.execute("INSERT INTO onboarding_events (kind,tour_id,step_id,code,duration_ms) VALUES (%s,%s,%s,%s,%s)",
                   (event.kind, event.tour_id, event.step_id, event.code, event.duration_ms))


def metrics(days: int = 30) -> dict:
    """Aggregates for System Health: counts by kind, per-tour completion and abandonment points."""
    with data.connect() as db:
        window = "created_at > now() - make_interval(days => %s)"
        kinds = {row["kind"]: row["n"] for row in db.execute(
            f"SELECT kind, count(*) AS n FROM onboarding_events WHERE {window} GROUP BY kind", (days,))}
        tours = db.execute(f"""SELECT tour_id,
                count(*) FILTER (WHERE kind='tour_start') AS starts,
                count(*) FILTER (WHERE kind='tour_complete') AS completions,
                count(*) FILTER (WHERE kind='step_complete') AS steps_completed,
                count(*) FILTER (WHERE kind='step_skip') AS steps_skipped
            FROM onboarding_events WHERE tour_id IS NOT NULL AND {window} GROUP BY tour_id ORDER BY tour_id""",
                           (days,)).fetchall()
        exits = db.execute(f"""SELECT tour_id, step_id, count(*) AS n FROM onboarding_events
            WHERE kind='tour_exit' AND {window} GROUP BY tour_id, step_id ORDER BY n DESC LIMIT 10""", (days,)).fetchall()
        problems = db.execute(f"""SELECT kind, code, count(*) AS n FROM onboarding_events
            WHERE kind IN ('missing_target','navigation_failure','validation_failure','copilot_tool_failure') AND {window}
            GROUP BY kind, code ORDER BY n DESC LIMIT 10""", (days,)).fetchall()
        latency = db.execute(f"""SELECT count(*) AS n, percentile_cont(0.5) WITHIN GROUP (ORDER BY duration_ms) AS p50,
            percentile_cont(0.95) WITHIN GROUP (ORDER BY duration_ms) AS p95 FROM onboarding_events
            WHERE kind='copilot_answer' AND duration_ms IS NOT NULL AND {window}""", (days,)).fetchone()
        followed = kinds.get("recommendation_followed", 0)
    return {"days": days, "counts": kinds, "tours": [dict(row) for row in tours],
            "abandonment": [dict(row) for row in exits], "problems": [dict(row) for row in problems],
            "copilot_latency_ms": {"answers": latency["n"], "p50": latency["p50"], "p95": latency["p95"]},
            "recommendations_followed": followed}


# --- Recommendations and help ------------------------------------------------------------------------

def recommend(state: OnboardingState) -> dict:
    """The next tour to take: the first unfinished one in the level's list, then in path order."""
    done = {tour_id for tour_id, progress in state.tours.items() if progress.completed}
    reg = registry()
    level = state.level or "beginner"
    ordered = reg["levels"][level]["recommended"] + [tour_id for path in reg["paths"] for tour_id in path["tours"]]
    if state.active_tour and state.active_tour not in done:
        return {"tour_id": state.active_tour, "reason": "You have this tutorial in progress."}
    for tour_id in ordered:
        if tour_id not in done:
            reason = ("Recommended first for your experience level." if tour_id in reg["levels"][level]["recommended"]
                      else "Next unfinished tutorial in the learning paths.")
            return {"tour_id": tour_id, "reason": reason}
    return {"tour_id": None, "reason": "You have completed every tutorial."}


def _words(text: str) -> set[str]:
    return set(re.findall(r"[a-z0-9]+", text.lower()))


def _topic_score(query: str, topic: dict) -> int:
    lowered = query.lower()
    return sum(3 for phrase in topic["keywords"] if phrase in lowered) + len(_words(query) & _words(topic["title"]))


def search_topics(query: str, limit: int = 3) -> list[dict]:
    """Keyword search over help topics, metrics and page summaries. Deterministic; no model involved."""
    reg = registry()
    words = _words(query)
    lowered = query.lower()
    scored = []
    for topic in reg["topics"]:
        scored.append((_topic_score(query, topic), {"type": "topic", **topic}))
    for metric_id, item in reg["metrics"].items():
        score = 4 * (item["title"].lower() in lowered) + len(words & _words(item["title"]))
        scored.append((score, {"type": "metric", "id": metric_id, "keywords": [], **item}))
    for page_id, page in reg["pages"].items():
        score = 3 * (page["title"].lower() in lowered) + len(words & _words(page["title"]))
        scored.append((score, {"type": "page", "id": page_id, "plain": page["summary"], "technical": "; ".join(page["capabilities"]), **page}))
    scored.sort(key=lambda item: -item[0])
    return [item for score, item in scored[:limit] if score > 0]


def page_for_route(route: str) -> str | None:
    for page_id, page in registry()["pages"].items():
        if page.get("route") == route:
            return page_id
    return None


def guide_answer(question: str, page_id: str | None, level: str | None, recommended: str | None = None) -> dict:
    """The answer used when the model is unavailable: registered help text and actions, nothing invented."""
    reg = registry()
    technical = level not in (None, "beginner")
    matches = search_topics(question)
    # A topic outranks "this page" only when one of its keyword phrases appears, not on shared filler words.
    strong = bool(matches) and matches[0]["type"] == "topic" and any(phrase in question.lower() for phrase in matches[0]["keywords"])
    asks_page = bool(re.search(r"\b(this page|this screen|what (does|is) this|where am i)\b", question.lower()))
    if ((asks_page and not strong) or not matches) and page_id in reg["pages"]:
        page = reg["pages"][page_id]
        text = f"{page['title']}: {page['summary']}"
        if page["capabilities"]:
            text += " It lets you: " + "; ".join(page["capabilities"]) + "."
        tour_id = next((item["id"] for item in reg["tours"] if item.get("page") == page_id), None)
        actions = [{"type": "start_tour", "tour_id": tour_id}] if tour_id else []
        return {"answer": text, "actions": actions, "sources": [f"page:{page_id}"]}
    if not matches:
        return {"answer": "I could not find a registered help topic for that. Try the Learning Center search, "
                          "or ask about a page, a metric or a tutorial.", "actions": [{"type": "open_page", "page_id": "learn"}],
                "sources": []}
    best = matches[0]
    text = best["plain"] + (" " + best["technical"] if technical and best.get("technical") else "")
    actions = []
    if best["type"] == "topic" and best["id"] == "where-next" and recommended:
        actions.append({"type": "start_tour", "tour_id": recommended})
    if best.get("tour"):
        actions.append({"type": "start_tour", "tour_id": best["tour"]})
    page = best.get("page") if best["type"] == "topic" else best.get("id") if best["type"] == "page" else None
    if page and reg["pages"].get(page, {}).get("route"):
        actions.append({"type": "open_page", "page_id": page})
    source = f"{best['type']}:{best['id']}"
    return {"answer": text, "actions": actions, "sources": [source]}
