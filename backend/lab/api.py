import logging
from contextlib import asynccontextmanager
from threading import Event
from urllib.error import URLError

import psycopg
from fastapi import FastAPI, Header, HTTPException, Query
from pydantic import AwareDatetime, BaseModel, Field
from typing import Literal

from . import data, jobs, provider
from .comparison import compare
from .config import BacktestConfig
from .fixture import compare_fixture, run_fixture
from .strategies import catalog

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app):
    shutdown = Event()
    worker = None
    try:
        data.migrate()
        data.synthetic()
        worker = jobs.start(shutdown)
    except psycopg.OperationalError:
        logger.warning("PostgreSQL unavailable. Historical workspace requires the database.")
    try:
        yield
    finally:
        shutdown.set()
        if worker:
            worker.join(timeout=6)


app = FastAPI(title="Market Replay Lab", lifespan=lifespan)


class FixtureRequest(BaseModel):
    quantity: int = Field(default=100, gt=0, strict=True)
    latency_ms: int = Field(default=0, ge=0, strict=True)


class FixtureComparison(BaseModel):
    quantity: int = Field(default=100, gt=0, strict=True)
    a_ms: int = Field(default=0, ge=0, strict=True)
    b_ms: int = Field(default=250, ge=0, strict=True)


class HistoricalImport(BaseModel):
    symbols: list[str] = Field(min_length=1, max_length=10)
    start: AwareDatetime
    end: AwareDatetime
    feed: Literal["iex", "sip"] = "iex"


def call(operation, *args):
    try:
        return operation(*args)
    except KeyError as error:
        raise HTTPException(404, "Record not found") from error
    except ValueError as error:
        raise HTTPException(422, str(error)) from error
    except URLError as error:
        raise HTTPException(502, f"Market data provider request failed ({getattr(error, 'code', 'connection')})") from error
    except psycopg.OperationalError as error:
        raise HTTPException(503, "PostgreSQL unavailable. Start the local database and restart the API.") from error


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.post("/api/v1/fixture")
def fixture(request: FixtureRequest) -> dict:
    return run_fixture(request.quantity, request.latency_ms)


@app.post("/api/v1/fixture/compare")
def fixture_compare(request: FixtureComparison) -> dict:
    return compare_fixture(request.quantity, request.a_ms, request.b_ms)


@app.get("/api/v1/datasets")
def datasets():
    return call(data.list_datasets)


@app.get("/api/v1/datasets/{version}/events")
def dataset_events(version: str, symbol: str, start: int, end: int,
                   limit: int = Query(3000, ge=1, le=10_000)):
    return call(data.query, version, [symbol], start, end, limit)


@app.post("/api/v1/datasets/import", status_code=201)
def import_history(request: HistoricalImport):
    if request.start >= request.end:
        raise HTTPException(422, "End must follow start")
    if len(set(request.symbols)) != len(request.symbols) or not all(map(data.valid_symbol, request.symbols)):
        raise HTTPException(422, "Select unique uppercase equity symbols")
    return call(provider.ingest, request.symbols, request.start, request.end, request.feed)


@app.get("/api/v1/strategies")
def strategies():
    return catalog()


@app.get("/api/v1/backtests")
def list_backtests():
    return call(jobs.list_runs)


@app.post("/api/v1/backtests", status_code=202)
def submit_backtest(config: BacktestConfig, idempotency_key: str | None = Header(default=None, max_length=200)):
    return call(jobs.submit, config, idempotency_key)


@app.get("/api/v1/backtests/compare")
def compare_runs(a: str, b: str):
    return call(compare, call(jobs.read, a), call(jobs.read, b))


@app.get("/api/v1/backtests/{run_id}")
def read_backtest(run_id: str):
    return call(jobs.read, run_id)


@app.post("/api/v1/backtests/{run_id}/cancel")
def cancel_backtest(run_id: str):
    return call(jobs.cancel, run_id)
