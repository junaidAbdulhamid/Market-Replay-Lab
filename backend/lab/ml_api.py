"""Model registry endpoints. Every model belongs to the account that trained it."""

import psycopg
from fastapi import APIRouter, Depends, HTTPException

from . import ml
from .accounts import User
from .auth_api import current_user

router = APIRouter(prefix="/api/v1/models")


def call(operation, *args):
    try:
        return operation(*args)
    except KeyError as error:
        raise HTTPException(404, "Model not found") from error
    except ValueError as error:
        raise HTTPException(422, str(error)) from error
    except psycopg.OperationalError as error:
        raise HTTPException(503, "PostgreSQL unavailable. Start the local database and restart the API.") from error


@router.get("")
def list_models(user: User = Depends(current_user)):
    return call(ml.list_models, user)


@router.get("/features")
def feature_definitions(user: User = Depends(current_user)):
    return {"version": ml.FEATURE_VERSION, "lookback": ml.LOOKBACK, "features": ml.FEATURES,
            "splits": dict(zip(("train", "validation", "test"), ml.SPLITS))}


@router.post("", status_code=202)
def train_model(config: ml.ModelConfig, user: User = Depends(current_user)):
    return call(ml.submit, config, user)


@router.get("/{model_id}")
def read_model(model_id: str, user: User = Depends(current_user)):
    return call(ml.read, model_id, user)


@router.post("/{model_id}/cancel")
def cancel_model(model_id: str, user: User = Depends(current_user)):
    return call(ml.cancel, model_id, user)
