"""AI Research endpoints. Conversations and proposals belong to the account that created them."""

import psycopg
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from . import assistant
from .accounts import User
from .auth_api import current_user

router = APIRouter(prefix="/api/v1/assistant")


class NewConversation(BaseModel):
    title: str = Field(default="Research", max_length=120)


class Message(BaseModel):
    text: str = Field(min_length=1, max_length=8000)


def call(operation, *args):
    try:
        return operation(*args)
    except KeyError as error:
        raise HTTPException(404, "Conversation or proposal not found") from error
    except PermissionError as error:
        raise HTTPException(503, str(error)) from error
    except ValueError as error:
        raise HTTPException(422, str(error)) from error
    except psycopg.OperationalError as error:
        raise HTTPException(503, "PostgreSQL unavailable. Start the local database and restart the API.") from error


@router.get("/status")
def status(user: User = Depends(current_user)):
    return {"configured": assistant.configured(), "model": assistant.MODEL, "max_rounds": assistant.MAX_ROUNDS,
            "daily_requests": assistant.max_daily_requests(), "conversation_tokens": assistant.max_conversation_tokens()}


@router.get("/conversations")
def conversations(user: User = Depends(current_user)):
    return call(assistant.list_conversations, user)


@router.post("/conversations", status_code=201)
def create_conversation(request: NewConversation, user: User = Depends(current_user)):
    return call(assistant.create, user, request.title)


@router.get("/conversations/{conversation_id}")
def read_conversation(conversation_id: str, user: User = Depends(current_user)):
    return call(assistant.read, conversation_id, user)


@router.post("/conversations/{conversation_id}/messages", status_code=202)
def send_message(conversation_id: str, request: Message, user: User = Depends(current_user)):
    return call(assistant.send, conversation_id, request.text, user)


@router.post("/proposals/{proposal_id}/approve")
def approve(proposal_id: str, user: User = Depends(current_user)):
    return call(assistant.decide, proposal_id, True, user)


@router.post("/proposals/{proposal_id}/reject")
def reject(proposal_id: str, user: User = Depends(current_user)):
    return call(assistant.decide, proposal_id, False, user)
