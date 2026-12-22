import secrets
import logging
import os
from pathlib import Path
from contextlib import asynccontextmanager
from threading import Event
from urllib.error import URLError

import psycopg
from fastapi import Depends, FastAPI, Header, HTTPException, Query
from pydantic import AwareDatetime, BaseModel, Field
from typing import Literal

from . import accounts, data, ingestions, jobs, ml, provider, run_log
from .accounts import User
from .auth_api import current_user, router as auth_router
from .comparison import compare
from .config import BacktestConfig
from .strategies import catalog
from .paper_ticket import PaperTicket, evaluate as evaluate_ticket
from .optimization_api import router as optimization_router
from .ml_api import router as ml_router
from .assistant_api import router as assistant_router
from .onboarding_api import router as onboarding_router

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
    trainer = None
    try:
        data.migrate()
        worker = jobs.start(shutdown)
        importer = ingestions.start(shutdown)
        trainer = ml.start(shutdown)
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
        if trainer:
            trainer.join(timeout=2)


app = FastAPI(title="Market Replay Lab", lifespan=lifespan)
@app.middleware("http")
async def workspace_access(request, call_next):
    from fastapi.responses import JSONResponse
    # The API is reachable only through the Next.js server. Outside loopback, require its service token.
    if request.url.path == "/health":
        return await call_next(request)
    token = os.getenv("MARKET_API_TOKEN")
    if token and not secrets.compare_digest(request.headers.get("authorization", "").encode(), ("Bearer " + token).encode()):
        return JSONResponse({"detail": "Service authentication required"}, status_code=401)
    if not token and (request.client is None or request.client.host not in ("127.0.0.1", "::1", "testclient")):
        return JSONResponse({"detail": "Set MARKET_API_TOKEN before exposing the API beyond localhost"}, status_code=403)
    return await call_next(request)


app.include_router(auth_router)
app.include_router(optimization_router)
app.include_router(ml_router)
app.include_router(assistant_router)
app.include_router(onboarding_router)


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


@app.get("/api/v1/datasets")
def datasets(user: User = Depends(current_user)):
    return call(data.list_datasets, user)


@app.get("/api/v1/datasets/{version}/events")
def dataset_events(version: str, symbol: str, start: int = Query(ge=0), end: int = Query(ge=0),
                   limit: int = Query(3000, ge=1, le=10_000),
                   kind: Literal["bar", "quote", "trade"] | None = None,
                   offset: int = Query(0, ge=0, le=300_000), user: User = Depends(current_user)):
    if end < start:
        raise HTTPException(422, "End must be at or after start")
    if not data.valid_symbol(symbol):
        raise HTTPException(422, "Select a valid uppercase equity symbol")
    metadata = call(data.dataset, version, user)
    if symbol not in metadata["symbols"]:
        raise HTTPException(404, "Instrument unavailable in this dataset")
    return call(data.query, version, [symbol], start, end, limit, kind, offset)


@app.get("/api/v1/datasets/{version}/count")
def dataset_window_count(version: str, symbols: str, start: int = Query(ge=0), end: int = Query(ge=0),
                         user: User = Depends(current_user)):
    """Events a backtest over this window would replay, with the per-run limit."""
    if end < start:
        raise HTTPException(422, "End must be at or after start")
    selected = [symbol for symbol in symbols.split(",") if symbol]
    if not selected or not all(data.valid_symbol(symbol) for symbol in selected):
        raise HTTPException(422, "Select valid uppercase equity symbols")
    return call(jobs.window_events, version, selected, start, end, user)


@app.post("/api/v1/datasets/import", status_code=201)
def import_history(request: HistoricalImport, user: User = Depends(current_user)):
    validate_import(request)
    dataset = call(provider.ingest, request.symbols, request.start, request.end, request.feed, request.kinds)
    call(accounts.grant_dataset, dataset["id"], user)
    return dataset


def validate_import(request):
    if request.start >= request.end:
        raise HTTPException(422, "End must follow start")
    if len(set(request.symbols)) != len(request.symbols) or not all(map(data.valid_symbol, request.symbols)):
        raise HTTPException(422, "Select unique uppercase equity symbols")


@app.get("/api/v1/datasets/provider-status")
def provider_status(user: User = Depends(current_user)):
    def metrics():
        with data.connect() as db:
            counts = db.execute("""SELECT status, count(*) AS count FROM market_ingestions
                                   WHERE owner_id=%s GROUP BY status""", (user.id,)).fetchall()
            recent = db.execute("""SELECT id,status,pages,records,error,updated_at FROM market_ingestions
                                   WHERE owner_id=%s ORDER BY updated_at DESC LIMIT 20""", (user.id,)).fetchall()
            manifests = db.execute("""SELECT count(*) AS datasets, coalesce(sum(m.bytes),0) AS bytes
                                      FROM dataset_manifests m JOIN dataset_access a ON a.dataset_id = m.dataset_id
                                      WHERE a.user_id=%s""", (user.id,)).fetchone()
        return {"provider": "Alpaca", "configured": bool(os.getenv("ALPACA_KEY_ID") and os.getenv("ALPACA_SECRET_KEY")),
                "supported_types": provider.KINDS, "entitlement": "unverified", "jobs": counts, "recent": recent, "storage": manifests}
    return call(metrics)


@app.post("/api/v1/datasets/ingestions", status_code=202)
def queue_import(request: HistoricalImport, user: User = Depends(current_user)):
    validate_import(request)
    return call(ingestions.submit, request.model_dump(mode="json"), user)


@app.get("/api/v1/datasets/ingestions/{job_id}")
def ingestion_status(job_id: str, user: User = Depends(current_user)):
    return call(ingestions.status, job_id, user)


@app.post("/api/v1/datasets/ingestions/{job_id}/cancel")
def cancel_import(job_id: str, user: User = Depends(current_user)):
    return call(ingestions.cancel, job_id, user)


@app.get("/api/v1/strategies")
def strategies(user: User = Depends(current_user)):
    return catalog()


@app.get("/api/v1/backtests")
def list_backtests(user: User = Depends(current_user)):
    return call(jobs.list_runs, user)


@app.post("/api/v1/backtests", status_code=202)
def submit_backtest(config: BacktestConfig, idempotency_key: str | None = Header(default=None, max_length=200),
                    user: User = Depends(current_user)):
    return call(jobs.submit, config, user, idempotency_key)


@app.get("/api/v1/backtests/compare")
def compare_runs(a: str, b: str, user: User = Depends(current_user)):
    return call(compare, call(jobs.read, a, user), call(jobs.read, b, user))


@app.get("/api/v1/backtests/{run_id}")
def read_backtest(run_id: str, user: User = Depends(current_user)):
    return call(jobs.read, run_id, user)


def completed_log(run_id: str, user: User) -> dict:
    row = call(jobs.read, run_id, user)
    if row["status"] != "completed" or not run_log.exists(run_id):
        raise HTTPException(409, "The run has no event log until it completes")
    return row


@app.get("/api/v1/backtests/{run_id}/events")
def backtest_events(run_id: str, offset: int = Query(0, ge=0), limit: int = Query(500, ge=0, le=run_log.MAX_PAGE),
                    kinds: str | None = None, symbol: str | None = None, order_id: str | None = Query(None, max_length=120),
                    until: int | None = Query(None, ge=0), before_ms: int | None = Query(None, ge=0),
                    after_ms: int | None = Query(None, ge=0), latest: bool = False,
                    user: User = Depends(current_user)):
    """A page of the run's event log. latest=true returns the final matches (still in log order)."""
    completed_log(run_id, user)
    return call(lambda: run_log.page(run_id, offset=offset, limit=limit, symbol=symbol, order_id=order_id,
                                     kinds=[kind for kind in (kinds or "").split(",") if kind] or None,
                                     until=until, before_ms=before_ms, after_ms=after_ms, latest=latest))


@app.get("/api/v1/backtests/{run_id}/events/summary")
def backtest_event_summary(run_id: str, user: User = Depends(current_user)):
    completed_log(run_id, user)
    return call(run_log.summary, run_id)


@app.get("/api/v1/backtests/{run_id}/events/locate")
def backtest_event_locate(run_id: str, time_ms: int = Query(ge=0), kind: str | None = None,
                          order_id: str | None = Query(None, max_length=120), user: User = Depends(current_user)):
    completed_log(run_id, user)
    return {"index": call(run_log.locate, run_id, time_ms, kind, order_id)}


@app.get("/api/v1/backtests/{run_id}/frame")
def backtest_frame(run_id: str, index: int = Query(ge=0), symbol: str = Query(max_length=20),
                   user: User = Depends(current_user)):
    """Top of book for an instrument as of one event in the run's log."""
    completed_log(run_id, user)
    try:
        return call(run_log.frame, run_id, index, symbol)
    except IndexError as error:
        raise HTTPException(404, "Event index is outside the run's event log") from error


@app.post("/api/v1/backtests/{run_id}/cancel")
def cancel_backtest(run_id: str, user: User = Depends(current_user)):
    return call(jobs.cancel, run_id, user)



@app.post("/api/v1/paper-ticket")
def paper_ticket(request: PaperTicket, user: User = Depends(current_user)):
    return call(evaluate_ticket, request, user)
