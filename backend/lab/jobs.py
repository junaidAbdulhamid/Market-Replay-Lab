"""PostgreSQL-backed queue with a bounded single-worker execution loop."""

import hashlib
import json
import logging
import os
from threading import Event, Thread

from psycopg.types.json import Jsonb

from . import data, ml, run_log
from .backtest import run
from .config import BacktestConfig

logger = logging.getLogger(__name__)
MAX_QUEUED = 32


def max_run_events() -> int:
    return int(os.environ.get("MARKET_MAX_RUN_EVENTS", "5000000"))


def window_events(dataset_id: str, symbols: list[str], start_ms: int, end_ms: int, user) -> dict:
    """Event count for a backtest window and the per-run limit, so clients can warn before submitting."""
    metadata = data.dataset(dataset_id, user)
    if not symbols or set(symbols) - set(metadata["symbols"]):
        raise ValueError("Selected instrument is unavailable in this dataset")
    return {"events": data.count_events(dataset_id, symbols, start_ms, end_ms), "limit": max_run_events()}


class Cancelled(Exception):
    pass


def validate(config: BacktestConfig, user) -> int:
    """Checks a backtest the user may run, without queuing it. Returns the window's market event count."""
    metadata = data.dataset(config.dataset_id, user)
    if set(config.symbols) - set(metadata["symbols"]):
        raise ValueError("Selected instrument is unavailable in this dataset")
    if config.start_ms < metadata["start_ms"] or config.end_ms > metadata["end_ms"]:
        raise ValueError("Run interval is outside dataset coverage")
    if config.model_id is not None:
        ml.require_completed(config.model_id, user)
    count = data.count_events(config.dataset_id, config.symbols, config.start_ms, config.end_ms)
    if count == 0:
        raise ValueError("Selected window has no market events")
    if count > max_run_events():
        raise ValueError(f"Selected window has {count:,} events. Shorten it to at most {max_run_events():,}.")
    return count


def submit(config: BacktestConfig, user, key: str | None = None) -> dict:
    validate(config, user)
    payload = config.model_dump(mode="json")
    identity = "key:" + key if key else json.dumps(payload, sort_keys=True)
    # Run identifiers are scoped to their owner so identical configurations never collide across users.
    run_id = hashlib.sha256(f"{user.id}:{identity}".encode()).hexdigest()
    with data.connect() as db:
        db.execute("SELECT pg_advisory_xact_lock(14077)")
        existing = db.execute("SELECT * FROM runs WHERE id=%s AND owner_id=%s", (run_id, user.id)).fetchone()
        if existing and existing["config"] != payload:
            raise ValueError("Idempotency key already belongs to a different configuration")
        retry = existing and not key and existing["status"] in ("cancelled", "failed")
        if existing and not retry:
            return {k: v for k, v in existing.items() if k not in ("result", "owner_id")}
        count = db.execute("SELECT count(*) AS total FROM runs WHERE status IN ('queued','running') AND owner_id=%s",
                           (user.id,)).fetchone()
        if count["total"] >= MAX_QUEUED:
            raise ValueError("Backtest queue is full")
        if retry:
            return db.execute("""
                UPDATE runs SET status='queued', progress=0, error=NULL WHERE id=%s
                RETURNING id, config, status, progress, error, created_at
            """, (run_id,)).fetchone()
        return db.execute("""
            INSERT INTO runs (id,config,status,owner_id) VALUES (%s,%s,'queued',%s)
            RETURNING id, config, status, progress, error, created_at
        """, (run_id, Jsonb(payload), user.id)).fetchone()


def read(run_id: str, user) -> dict:
    with data.connect() as db:
        row = db.execute("""SELECT id, config, status, progress, result, error, created_at FROM runs
                            WHERE id=%s AND owner_id=%s""", (run_id, user.id)).fetchone()
    if row is None:
        raise KeyError(run_id)
    result = row["result"]
    if result is not None and "events" in result:
        # Runs recorded before event logs moved out of the database are migrated on first read.
        count = run_log.write(run_id, result.pop("events"))
        result["event_count"] = count
        with data.connect() as db:
            db.execute("UPDATE runs SET result=%s WHERE id=%s", (Jsonb(result), run_id))
    return row


def list_runs(user) -> list[dict]:
    with data.connect() as db:
        return db.execute("""
            SELECT id, config, status, progress, error, created_at FROM runs
            WHERE owner_id=%s ORDER BY created_at DESC LIMIT 200
        """, (user.id,)).fetchall()


def cancel(run_id: str, user) -> dict:
    with data.connect() as db:
        db.execute("UPDATE runs SET status='cancelled' WHERE id=%s AND owner_id=%s AND status IN ('queued','running')",
                   (run_id, user.id))
    return read(run_id, user)


def _process(row: dict, shutdown: Event) -> None:
    run_id = row["id"]

    def progress(percent: int) -> None:
        if shutdown.is_set():
            raise Cancelled
        with data.connect() as db:
            cursor = db.execute("UPDATE runs SET progress=%s WHERE id=%s AND status='running'",
                                (min(percent, 99), run_id))
            if cursor.rowcount != 1:
                raise Cancelled

    try:
        config = BacktestConfig.model_validate({"engine_version": "1", **row["config"]})
        total = data.count_events(config.dataset_id, config.symbols, config.start_ms, config.end_ms)
        if total > max_run_events():
            raise ValueError(f"Selected window has {total:,} events. Shorten it to at most {max_run_events():,}.")
        progress(0)
        with run_log.Writer(run_id) as log:
            events = data.iter_events(config.dataset_id, config.symbols, config.start_ms, config.end_ms)
            result = run(config, events, progress, total=total, sink=log.append)
            result["event_count"] = log.commit()
        with data.connect() as db:
            cursor = db.execute(
                "UPDATE runs SET status='completed', progress=100, result=%s WHERE id=%s AND status='running'",
                (Jsonb(result), run_id))
            if cursor.rowcount != 1:
                run_log.remove(run_id)
    except Cancelled:
        if shutdown.is_set():
            with data.connect() as db:
                db.execute("UPDATE runs SET status='queued', progress=0 WHERE id=%s AND status='running'", (run_id,))
    except Exception as error:
        logger.exception("Backtest failed (%s)", run_id)
        message = str(error) if isinstance(error, ValueError) else "Backtest execution failed"
        with data.connect() as db:
            db.execute("UPDATE runs SET status='failed', error=%s WHERE id=%s AND status='running'",
                       (message, run_id))


def _loop(shutdown: Event) -> None:
    while not shutdown.is_set():
        try:
            with data.connect() as owner:
                lock = owner.execute("SELECT pg_try_advisory_lock(14078) AS acquired").fetchone()
                if not lock["acquired"]:
                    shutdown.wait(1)
                    continue
                owner.execute("UPDATE runs SET status='queued', progress=0 WHERE status='running'")
                owner.commit()
                while not shutdown.is_set():
                    row = owner.execute("""
                        UPDATE runs SET status='running' WHERE id=(
                            SELECT id FROM runs WHERE status='queued' ORDER BY created_at LIMIT 1
                            FOR UPDATE SKIP LOCKED
                        ) RETURNING id, config
                    """).fetchone()
                    owner.commit()
                    if row:
                        _process(row, shutdown)
                    else:
                        shutdown.wait(0.25)
        except Exception:
            logger.exception("Backtest queue unavailable")
            shutdown.wait(2)


def start(shutdown: Event) -> Thread:
    worker = Thread(target=_loop, args=(shutdown,), daemon=True, name="backtest-worker")
    worker.start()
    return worker
