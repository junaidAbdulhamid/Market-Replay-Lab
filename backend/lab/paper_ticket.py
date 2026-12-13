"""Isolated paper order against an observed dataset quote or replay frame."""

from typing import Literal

from pydantic import BaseModel, Field, model_validator

from . import data, jobs
from .exchange import Exchange, Quote


class PaperTicket(BaseModel):
    symbol: str
    run_id: str | None = Field(default=None, pattern=r"^[a-f0-9]{64}$")
    event_index: int | None = Field(default=None, ge=0, le=1_000_000)
    dataset_id: str | None = Field(default=None, pattern=r"^[a-f0-9]{64}$")
    start_ms: int | None = Field(default=None, ge=0)
    end_ms: int | None = Field(default=None, ge=0)
    quantity: int | None = Field(default=None, ge=1, le=100_000, strict=True)
    limit_cents: int | None = Field(default=None, ge=1, le=100_000_000, strict=True)

    @model_validator(mode="after")
    def validate_source(self):
        if not data.valid_symbol(self.symbol):
            raise ValueError("Invalid instrument")
        replay = self.run_id is not None and self.event_index is not None
        dataset = self.dataset_id is not None and self.start_ms is not None and self.end_ms is not None
        if replay == dataset or (dataset and self.start_ms > self.end_ms):
            raise ValueError("Select one valid replay frame or dataset range")
        if (self.quantity is None) != (self.limit_cents is None):
            raise ValueError("Quantity and limit must be provided together")
        return self


def evaluate(ticket: PaperTicket, user) -> dict:
    fee = slippage = 0
    if ticket.run_id is not None:
        row = jobs.read(ticket.run_id, user)
        if row["status"] != "completed" or ticket.event_index >= len(row["result"]["events"]):
            raise ValueError("Select a frame in a completed replay")
        events = row["result"]["events"][:ticket.event_index + 1]
        index = next((index for index in range(len(events) - 1, -1, -1)
                      if events[index]["kind"] == "quote" and events[index].get("symbol") == ticket.symbol), None)
        if index is None:
            raise ValueError("No quote available at this replay frame")
        quote = dict(events[index])
        time = events[-1]["time_ms"]
        if time - quote["time_ms"] > row["config"].get("stale_ms", 120_000):
            raise ValueError("Recorded quote is stale at this replay frame")
        for event in events[index + 1:]:
            if event["kind"] == "fill" and event.get("symbol") == ticket.symbol:
                key = "ask_size" if event.get("side") == "buy" else "bid_size"
                quote[key] = max(0, quote[key] - event["quantity"])
        fee = row["config"].get("fee_cents", 0)
        slippage = row["config"].get("slippage_cents", 0)
    else:
        data.dataset(ticket.dataset_id, user)
        quotes = data.query(ticket.dataset_id, [ticket.symbol], ticket.start_ms, ticket.end_ms, 1,
                            kind="quote", latest=True)
        if not quotes:
            raise ValueError("No quote available in this dataset range")
        quote = quotes[0]
        time = quote["time_ms"]

    response = {key: quote[key] for key in ("bid", "ask", "bid_size", "ask_size")}
    response.update(time_ms=time, fee_cents=fee, slippage_cents=slippage)
    if ticket.quantity is None:
        return response
    exchange = Exchange(fee_per_share=fee, slippage_cents=slippage)
    exchange.update_quote(ticket.symbol, Quote(**{key: response[key] for key in ("bid", "ask", "bid_size", "ask_size")}))
    fill = exchange.match("paper-preview", time, ticket.symbol, "buy", ticket.quantity, ticket.limit_cents)
    return response | {"requested": ticket.quantity, "filled": fill.quantity if fill else 0,
                       "price_cents": fill.price_cents if fill else None, "fees_cents": fill.fee_cents if fill else 0}
