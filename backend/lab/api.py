import secrets
import logging
import os
from pathlib import Path
from contextlib import asynccontextmanager
from threading import Event
from urllib.error import URLError

import psycopg
from fastapi import FastAPI, Header, HTTPException, Query
from pydantic import AwareDatetime, BaseModel, Field
from typing import Literal

from . import data, ingestions, jobs, provider
from .comparison import compare
from .config import BacktestConfig
from .fixture import compare_fixture, run_fixture
from .strategies import catalog
from .paper_ticket import PaperTicket, evaluate as evaluate_ticket
from .optimization_api import router as optimization_router

logger = logging.getLogger(__name__)


def load_backend_environment() -> None:
    env_file = Path(__file__).resolve().parents[1] / ".env"
    if not env_file.is_file():
        return
    for raw_line in env_file.read_text().splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, value = line.split("=", 1)
        os.environ.setdefault(name.strip(), value.strip().strip("\"'"))


load_backend_environment()


@asynccontextmanager
async def lifespan(app):
    shutdown = Event()
    importer = None
    worker = None
    try:
        data.migrate()
        if os.getenv("MARKET_REPLAY_DEMO") == "1":
            data.synthetic()
        worker = jobs.start(shutdown)
        importer = ingestions.start(shutdown)
    except psycopg.OperationalError:
        logger.warning("PostgreSQL unavailable. Historical workspace requires the database.")
    try:
        yield
    finally:
        shutdown.set()
        if importer:
            importer.join(timeout=2)
        if worker:
            worker.join(timeout=6)


app = FastAPI(title="Market Replay Lab", lifespan=lifespan)
@app.middleware("http")
async def workspace_access(request, call_next):
    from fastapi.responses import JSONResponse
    token = os.getenv("MARKET_API_TOKEN")
    if token and not secrets.compare_digest(request.headers.get("authorization", "").encode(), ("Bearer " + token).encode()):
        return JSONResponse({"detail": "Workspace authentication required"}, status_code=401)
    if not token and (os.getenv("MARKET_WORKSPACE_CREDENTIAL") or request.client is None or request.client.host not in ("127.0.0.1", "::1", "testclient")):
        return JSONResponse({"detail": "Configure the private API token"}, status_code=403)
    if request.url.path.startswith("/api/v1/fixture") and os.getenv("MARKET_REPLAY_DEMO") != "1":
        return JSONResponse({"detail": "Unavailable"}, status_code=404)
    return await call_next(request)


app.include_router(optimization_router)


class FixtureRequest(BaseModel):
    quantity: int = Field(default=100, gt=0, strict=True)
    latency_ms: int = Field(default=0, ge=0, strict=True)


class FixtureComparison(BaseModel):
    quantity: int = Field(default=100, gt=0, strict=True)
    a_ms: int = Field(default=0, ge=0, strict=True)
    b_ms: int = Field(default=250, ge=0, strict=True)


class HistoricalImport(BaseModel):
    provider: Literal["alpaca"] = "alpaca"
    symbols: list[str] = Field(min_length=1, max_length=10)
    start: AwareDatetime
    end: AwareDatetime
    kinds: list[Literal["quotes", "trades", "bars"]] = Field(default_factory=lambda: list(provider.KINDS), min_length=1, max_length=3)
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
    except TimeoutError as error:
        raise HTTPException(504, "Market data provider timed out") from error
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
    records = call(data.list_datasets)
    return [item for item in records if os.getenv("MARKET_REPLAY_DEMO") == "1" or item["provenance"].get("mode") != "synthetic"]


@app.get("/api/v1/datasets/{version}/events")
def dataset_events(version: str, symbol: str, start: int = Query(ge=0), end: int = Query(ge=0),
                   limit: int = Query(3000, ge=1, le=10_000),
                   kind: Literal["bar", "quote", "trade"] | None = None,
                   offset: int = Query(0, ge=0, le=300_000)):
    if end < start:
        raise HTTPException(422, "End must be at or after start")
    if not data.valid_symbol(symbol):
        raise HTTPException(422, "Select a valid uppercase equity symbol")
    metadata = call(data.dataset, version)
    if symbol not in metadata["symbols"]:
        raise HTTPException(404, "Instrument unavailable in this dataset")
    return call(data.query, version, [symbol], start, end, limit, kind, offset)


@app.post("/api/v1/datasets/import", status_code=201)
def import_history(request: HistoricalImport):
    validate_import(request)
    return call(provider.ingest, request.symbols, request.start, request.end, request.feed, request.kinds)


def validate_import(request):
    if request.start >= request.end:
        raise HTTPException(422, "End must follow start")
    if len(set(request.symbols)) != len(request.symbols) or not all(map(data.valid_symbol, request.symbols)):
        raise HTTPException(422, "Select unique uppercase equity symbols")


@app.get("/api/v1/datasets/provider-status")
def provider_status():
    def metrics():
        with data.connect() as db:
            counts = db.execute("SELECT status, count(*) AS count FROM market_ingestions GROUP BY status").fetchall()
            recent = db.execute("SELECT id,status,pages,records,error,updated_at FROM market_ingestions ORDER BY updated_at DESC LIMIT 20").fetchall()
            manifests = db.execute("SELECT count(*) AS datasets, coalesce(sum(bytes),0) AS bytes FROM dataset_manifests").fetchone()
        return {"provider": "Alpaca", "configured": bool(os.getenv("ALPACA_KEY_ID") and os.getenv("ALPACA_SECRET_KEY")),
                "supported_types": provider.KINDS, "entitlement": "unverified", "jobs": counts, "recent": recent, "storage": manifests}
    return call(metrics)


@app.post("/api/v1/datasets/ingestions", status_code=202)
def queue_import(request: HistoricalImport):
    validate_import(request)
    return call(ingestions.submit, request.model_dump(mode="json"))


@app.get("/api/v1/datasets/ingestions/{job_id}")
def ingestion_status(job_id: str):
    return call(ingestions.status, job_id)


@app.post("/api/v1/datasets/ingestions/{job_id}/cancel")
def cancel_import(job_id: str):
    return call(ingestions.cancel, job_id)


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



@app.post("/api/v1/paper-ticket")
def paper_ticket(request: PaperTicket):
    return call(evaluate_ticket, request)
