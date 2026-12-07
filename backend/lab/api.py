from fastapi import FastAPI
from pydantic import BaseModel, Field

from .fixture import run_fixture

app = FastAPI(title="Market Replay Lab")


class FixtureRequest(BaseModel):
    quantity: int = Field(default=100, gt=0, strict=True)
    latency_ms: int = Field(default=0, ge=0, strict=True)


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.post("/api/v1/fixture")
def fixture(request: FixtureRequest) -> dict:
    return run_fixture(request.quantity, request.latency_ms)
