"""PostgreSQL-backed queue with a bounded single-worker execution loop."""

import hashlib
import json
import logging
import os
from threading import Event, Thread

from psycopg.types.json import Jsonb

from . import data
from .backtest import run
from .config import BacktestConfig

logger = logging.getLogger(__name__)
MAX_QUEUED = 32


class Cancelled(Exception):
    pass


def submit(config: BacktestConfig, key: str | None = None) -> dict:
    metadata = data.dataset(config.dataset_id)
    if set(config.symbols) - set(metadata["symbols"]):
        raise ValueError("Selected instrument is unavailable in this dataset")
    if config.start_ms < metadata["start_ms"] or config.end_ms > metadata["end_ms"]:
        raise ValueError("Run interval is outside dataset coverage")
    if metadata["provenance"].get("mode") == "synthetic" and os.getenv("MARKET_REPLAY_DEMO") != "1":
        raise ValueError("Select a recorded market dataset")
    if metadata["quality"]["events"] > 100_000:
        import duckdb
        with duckdb.connect() as connection:
            count = connection.execute(
                "SELECT count(*) FROM read_parquet(?) WHERE symbol = ANY(?) AND time_ms BETWEEN ? AND ?",
                [str(data.ROOT / (config.dataset_id + ".parquet")), config.symbols, config.start_ms, config.end_ms],
            ).fetchone()[0]
        if count > 100_000:
            raise ValueError(f"Selected window has {count:,} events. Shorten it to at most 100,000.")
    payload = config.model_dump(mode="json")
    digest = hashlib.sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest()
    run_id = hashlib.sha256(key.encode()).hexdigest() if key else digest
    with data.connect() as db:
        db.execute("SELECT pg_advisory_xact_lock(14077)")
        existing = db.execute("SELECT r.* FROM runs r JOIN datasets d ON d.id = r.config->>'dataset_id' WHERE r.id=%s AND (%s OR d.provenance->>'mode' IS DISTINCT FROM 'synthetic')", (run_id, os.getenv("MARKET_REPLAY_DEMO") == "1")).fetchone()
        if existing and existing["config"] != payload:
            raise ValueError("Idempotency key already belongs to a different configuration")
        retry = existing and not key and existing["status"] in ("cancelled", "failed")
        if existing and not retry:
            return {k: v for k, v in existing.items() if k != "result"}
        count = db.execute("SELECT count(*) AS total FROM runs WHERE status IN ('queued','running')").fetchone()
        if count["total"] >= MAX_QUEUED:
            raise ValueError("Backtest queue is full")
        if retry:
            return db.execute("""
                UPDATE runs SET status='queued', progress=0, error=NULL WHERE id=%s
                RETURNING id, config, status, progress, error, created_at
            """, (run_id,)).fetchone()
        return db.execute("""
            INSERT INTO runs (id,config,status) VALUES (%s,%s,'queued')
            RETURNING id, config, status, progress, error, created_at
        """, (run_id, Jsonb(payload))).fetchone()


def read(run_id: str) -> dict:
    with data.connect() as db:
        row = db.execute("SELECT r.* FROM runs r JOIN datasets d ON d.id = r.config->>'dataset_id' WHERE r.id=%s AND (%s OR d.provenance->>'mode' IS DISTINCT FROM 'synthetic')", (run_id, os.getenv("MARKET_REPLAY_DEMO") == "1")).fetchone()
    if row is None:
        raise KeyError(run_id)
    return row


def list_runs() -> list[dict]:
    with data.connect() as db:
        return db.execute("""
            SELECT r.id, r.config, r.status, r.progress, r.error, r.created_at FROM runs r
            JOIN datasets d ON d.id = r.config->>'dataset_id'
            WHERE %s OR d.provenance->>'mode' IS DISTINCT FROM 'synthetic'
            ORDER BY r.created_at DESC LIMIT 50
        """, (os.getenv("MARKET_REPLAY_DEMO") == "1",)).fetchall()


def cancel(run_id: str) -> dict:
    with data.connect() as db:
        db.execute("UPDATE runs SET status='cancelled' WHERE id=%s AND status IN ('queued','running')", (run_id,))
    return read(run_id)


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
        events = data.query(config.dataset_id, config.symbols, config.start_ms, config.end_ms, limit=100_001)
        progress(0)
        result = run(config, events, progress)
        with data.connect() as db:
            db.execute("UPDATE runs SET status='completed', progress=100, result=%s WHERE id=%s AND status='running'",
                       (Jsonb(result), run_id))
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
