"""Onboarding and Copilot endpoints. Progress and Copilot data access are scoped to the signed-in account."""

import psycopg
from fastapi import APIRouter, Depends, HTTPException
from pydantic import ValidationError

from . import copilot, onboarding
from .accounts import User
from .auth_api import current_user

router = APIRouter(prefix="/api/v1/onboarding")


def call(operation, *args):
    try:
        return operation(*args)
    except KeyError as error:
        raise HTTPException(404, "Not found") from error
    except (ValueError, ValidationError) as error:
        raise HTTPException(422, str(error)) from error
    except psycopg.OperationalError as error:
        raise HTTPException(503, "PostgreSQL unavailable. Start the local database and restart the API.") from error


@router.get("/registry")
def registry(user: User = Depends(current_user)):
    return onboarding.registry()


@router.get("/state")
def state(user: User = Depends(current_user)):
    current = call(onboarding.read_state, user)
    return {"state": current.model_dump(mode="json"), "recommendation": onboarding.recommend(current),
            "ai_configured": copilot.assistant.configured()}


@router.put("/state")
def save(body: onboarding.OnboardingState, user: User = Depends(current_user)):
    saved = call(onboarding.write_state, user, body)
    return {"state": saved.model_dump(mode="json"), "recommendation": onboarding.recommend(saved),
            "ai_configured": copilot.assistant.configured()}


@router.post("/reset")
def reset(user: User = Depends(current_user)):
    saved = call(onboarding.reset_state, user)
    return {"state": saved.model_dump(mode="json"), "recommendation": onboarding.recommend(saved),
            "ai_configured": copilot.assistant.configured()}


@router.post("/tutorial-dataset", status_code=201)
def tutorial_dataset(user: User = Depends(current_user)):
    dataset = call(onboarding.create_tutorial_dataset, user)
    return {"id": dataset["id"], "symbols": dataset["symbols"], "provenance": dataset["provenance"]}


@router.post("/events", status_code=204)
def event(body: onboarding.TelemetryEvent, user: User = Depends(current_user)):
    call(onboarding.record, body)


@router.get("/metrics")
def metrics(user: User = Depends(current_user)):
    return call(onboarding.metrics)


@router.get("/help")
def help_search(q: str = "", user: User = Depends(current_user)):
    if len(q) > 200:
        raise HTTPException(422, "Query too long")
    return onboarding.search_topics(q, limit=8) if q.strip() else []


@router.post("/copilot")
def ask(body: copilot.Question, user: User = Depends(current_user)):
    return call(copilot.ask, body, user)
