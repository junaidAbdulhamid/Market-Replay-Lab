"""Optimization request, chronological evaluation, and durable study storage."""

import json
from hashlib import sha256
from itertools import product
from statistics import mean
from time import perf_counter, process_time, time
from typing import Literal

from psycopg.types.json import Jsonb
from pydantic import BaseModel, Field, model_validator

from . import data
from .backtest import run
from .config import BacktestConfig, StrategyParameters


class StudyConfig(BaseModel):
    base: BacktestConfig
    search: Literal["grid", "bayesian"] = "grid"
    trials: int = Field(default=12, ge=1, le=64)
    workers: int = Field(default=2, ge=1, le=4)
    folds: int = Field(default=3, ge=2, le=5)
    seed: int = Field(default=42, ge=0, le=2**31 - 1)
    objective: Literal["total_return", "return_minus_drawdown"] = "total_return"
    space: dict[Literal["short", "long", "threshold_bps", "quantity"], list[int]] = Field(min_length=1, max_length=4)

    @model_validator(mode="after")
    def validate_space(self):
        allowed = {
            "moving_average": {"short", "long", "quantity"},
            "momentum": {"long", "threshold_bps", "quantity"},
            "mean_reversion": {"long", "threshold_bps", "quantity"},
            "ml_signal": {"threshold_bps", "quantity"},
        }[self.base.strategy]
        if not self.space.keys() <= allowed:
            raise ValueError("Search parameters must apply to the selected strategy")
        for values in self.space.values():
            if not 1 <= len(values) <= 12 or len(values) != len(set(values)):
                raise ValueError("Each parameter requires 1–12 unique values")
        bounds = StrategyParameters.model_json_schema()["properties"]
        for key, values in self.space.items():
            if any(not bounds[key]["minimum"] <= value <= bounds[key]["maximum"] for value in values):
                raise ValueError(f"{key} candidates are outside strategy parameter bounds")
        if max(self.space.get("short", [self.base.short])) >= min(self.space.get("long", [self.base.long])):
            raise ValueError("Every candidate short window must be below every long window")
        if self.base.stop_at_ms is not None:
            raise ValueError("Optimization requires a base run without a scheduled emergency stop")
        if self.search == "grid" and self.trials != len(grid(self.space)):
            raise ValueError("Grid trial count must equal the number of candidate combinations")
        return self


def grid(space: dict[str, list[int]]) -> list[dict]:
    names = sorted(space)
    return [dict(zip(names, values)) for values in product(*(space[name] for name in names))]


def windows(config: StudyConfig, events: list[dict]) -> dict:
    """Pre-roll partition followed by disjoint scoring windows and a final holdout."""
    times = sorted({event["time_ms"] for event in events if event["kind"] == "bar"})
    stride = len(times) // (config.folds + 2)
    longest = max(config.space.get("long", [config.base.long]))
    if stride <= longest:
        raise ValueError(f"Each fold needs more than {longest} unique bar timestamps")
    boundaries = [times[stride * position] for position in range(1, config.folds + 2)]
    return {
        "initial_train": [config.base.start_ms, boundaries[0] - 1],
        "validation": [[start, end - 1] for start, end in zip(boundaries, boundaries[1:])],
        "holdout": [boundaries[-1], config.base.end_ms],
    }


def evaluate(base: dict, params: dict, events: list[dict], ranges: list[list[int]], objective: str) -> dict:
    started = perf_counter()
    cpu_started = process_time()
    started_ms = int(time() * 1000)
    scores = []
    for start, end in ranges:
        config = BacktestConfig.model_validate(base | params | {"start_ms": start, "end_ms": end})
        selected = [event for event in events if start <= event["time_ms"] <= end]
        trailing = {symbol: [] for symbol in config.symbols}
        for event in reversed(events):
            if event["time_ms"] < start and event["kind"] == "bar":
                buffer = trailing[event["symbol"]]
                if len(buffer) < config.long - 1:
                    buffer.append(event)
        warmup = sorted((bar for rows in trailing.values() for bar in rows),
                        key=lambda bar: (bar["time_ms"], bar["sequence"]))
        metrics = run(config, selected, lambda _: None, warmup=warmup, sink=lambda _: None)["metrics"]
        score = metrics["total_return"]
        if objective == "return_minus_drawdown":
            score -= metrics["max_drawdown"]
        scores.append({"start_ms": start, "end_ms": end, "score": score,
                       "return": metrics["total_return"], "drawdown": metrics["max_drawdown"]})
    return {"score": mean(item["score"] for item in scores), "folds": scores,
            "started_ms": started_ms, "completed_ms": int(time() * 1000),
            "duration_ms": round((perf_counter() - started) * 1000, 2),
            "cpu_ms": round((process_time() - cpu_started) * 1000, 2)}


def create(config: StudyConfig, user, key: str | None = None) -> dict:
    dataset = data.dataset(config.base.dataset_id, user)
    if config.base.model_id is not None:
        from . import ml
        ml.require_completed(config.base.model_id, user)
        if any(value >= 5000 for value in config.space.get("threshold_bps", [])):
            raise ValueError("Probability margin candidates must be below 5,000 bps")
    if (set(config.base.symbols) - set(dataset["symbols"]) or config.base.start_ms < dataset["start_ms"]
            or config.base.end_ms > dataset["end_ms"]):
        raise ValueError("Study instruments and interval must be inside the dataset")
    payload = config.model_dump(mode="json")
    identity = "optimization:" + key if key else json.dumps(payload, sort_keys=True, separators=(",", ":"))
    identifier = sha256(f"{user.id}:{identity}".encode()).hexdigest()
    with data.connect() as db:
        db.execute("SELECT pg_advisory_xact_lock(14080)")
        existing = db.execute("SELECT * FROM optimization_studies WHERE id=%s AND owner_id=%s",
                              (identifier, user.id)).fetchone()
        if existing:
            if existing["config"] != payload:
                raise ValueError("Idempotency key already belongs to a different study")
            return existing
        active = db.execute("""SELECT count(*) AS active FROM optimization_studies
                               WHERE status IN ('queued','running') AND owner_id=%s""", (user.id,)).fetchone()
        if active["active"] >= 8:
            raise ValueError("Optimization queue is full")
        return db.execute("INSERT INTO optimization_studies(id,config,owner_id) VALUES (%s,%s,%s) RETURNING *",
                          (identifier, Jsonb(payload), user.id)).fetchone()


def read(identifier: str, user=None) -> dict:
    """Read a study. Workers pass no user; API callers must own the study."""
    with data.connect() as db:
        if user is None:
            study = db.execute("SELECT * FROM optimization_studies WHERE id=%s", (identifier,)).fetchone()
        else:
            study = db.execute("SELECT * FROM optimization_studies WHERE id=%s AND owner_id=%s",
                               (identifier, user.id)).fetchone()
        if not study:
            raise KeyError(identifier)
        study["trials"] = db.execute("""
            SELECT number, params, result FROM optimization_trials WHERE study_id=%s ORDER BY number
        """, (identifier,)).fetchall()
        return study


def list_studies(user) -> list[dict]:
    with data.connect() as db:
        return db.execute("""SELECT s.*, (SELECT count(*) FROM optimization_trials t WHERE t.study_id=s.id) AS completed_trials
                             FROM optimization_studies s WHERE s.owner_id=%s
                             ORDER BY created_at DESC LIMIT 50""", (user.id,)).fetchall()


def transition(identifier: str, status: str, summary: dict | None = None, error: str | None = None) -> None:
    with data.connect() as db:
        db.execute("""
            UPDATE optimization_studies SET status=%s, summary=%s, error=%s,
                started_at=COALESCE(started_at, CASE WHEN %s='running' THEN now() END),
                active_trials=CASE WHEN %s='running' THEN active_trials ELSE '{}' END,
                completed_at=CASE WHEN %s IN ('completed','cancelled','failed') THEN now() END
            WHERE id=%s AND status IN ('queued','running')
        """, (status, Jsonb(summary) if summary else None, error, status, status, status, identifier))


def persist_trial(identifier: str, number: int, params: dict, result: dict) -> None:
    with data.connect() as db:
        active = db.execute("SELECT status FROM optimization_studies WHERE id=%s FOR UPDATE", (identifier,)).fetchone()
        if active and active["status"] == "running":
            db.execute("""
                INSERT INTO optimization_trials(study_id,number,params,result) VALUES (%s,%s,%s,%s)
                ON CONFLICT (study_id,number) DO NOTHING
            """, (identifier, number, Jsonb(params), Jsonb(result)))


def read_status(identifier: str) -> str:
    with data.connect() as db:
        row = db.execute("SELECT status FROM optimization_studies WHERE id=%s", (identifier,)).fetchone()
        return row["status"] if row else "cancelled"



def active_trials(identifier: str, numbers: list[int]) -> None:
    with data.connect() as db:
        db.execute("UPDATE optimization_studies SET active_trials=%s WHERE id=%s AND status='running'",
                   (numbers, identifier))


def queued_ids() -> list[str]:
    with data.connect() as db:
        return [row["id"] for row in db.execute("SELECT id FROM optimization_studies WHERE status='queued'")]
