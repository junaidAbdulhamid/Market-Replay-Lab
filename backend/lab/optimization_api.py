"""HTTP endpoints for optimization studies. Temporal remains an optional service."""

import asyncio
import os
from datetime import timedelta

import psycopg

from fastapi import APIRouter, Depends, Header, HTTPException
from starlette.concurrency import run_in_threadpool

from . import optimization
from .accounts import User
from .auth_api import current_user

router = APIRouter(prefix="/api/v1/optimization", tags=["optimization"])


def lookup(function, *args):
    try:
        return function(*args)
    except KeyError as error:
        raise HTTPException(404, "Study or dataset not found") from error
    except ValueError as error:
        raise HTTPException(422, str(error)) from error
    except psycopg.OperationalError as error:
        raise HTTPException(503, "Optimization database unavailable") from error


async def client():
    address = os.environ.get("TEMPORAL_ADDRESS")
    if not address:
        raise HTTPException(503, "Set TEMPORAL_ADDRESS and start an optimization worker")
    try:
        from temporalio.client import Client

        return await asyncio.wait_for(Client.connect(address), timeout=5)
    except Exception as error:
        raise HTTPException(503, "Temporal unavailable. Check the optimization service.") from error


@router.get("")
def list_studies(user: User = Depends(current_user)):
    return lookup(optimization.list_studies, user)


@router.get("/{identifier}")
def read(identifier: str, user: User = Depends(current_user)):
    return lookup(optimization.read, identifier, user)


async def schedule(temporal, identifier: str) -> None:
    from temporalio.exceptions import WorkflowAlreadyStartedError
    from temporalio.common import WorkflowIDReusePolicy

    try:
        await temporal.start_workflow(
            "OptimizationWorkflow", identifier, id="optimization-" + identifier,
            task_queue="market-replay-optimization", id_reuse_policy=WorkflowIDReusePolicy.REJECT_DUPLICATE,
            rpc_timeout=timedelta(seconds=5),
        )
    except WorkflowAlreadyStartedError:
        pass


@router.post("", status_code=202)
async def submit(config: optimization.StudyConfig, idempotency_key: str | None = Header(default=None, max_length=200),
                 user: User = Depends(current_user)):
    temporal = await client()
    study = await run_in_threadpool(lookup, optimization.create, config, user, idempotency_key)
    if study["status"] in ("queued", "running"):
        try:
            await schedule(temporal, study["id"])
        except Exception as error:
            raise HTTPException(503, "Scheduling unavailable. The worker will retry the queued study.") from error
    return study


@router.post("/{identifier}/cancel")
async def cancel(identifier: str, user: User = Depends(current_user)):
    await run_in_threadpool(lookup, optimization.read, identifier, user)
    await run_in_threadpool(lookup, optimization.transition, identifier, "cancelled")
    # The database transition immediately fences writes. The activity observes it
    # on its next polling tick, even if Temporal is temporarily unreachable.
    return await run_in_threadpool(lookup, optimization.read, identifier, user)
