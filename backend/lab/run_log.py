"""Per-run event logs stored as Parquet beside the datasets, read in pages instead of whole.

A completed backtest's event log (market events plus decisions, risk checks, arrivals and fills) can
hold millions of rows, so it is not kept inside the run's database record. The worker streams it to
newline-delimited JSON while the engine runs, then converts it to one Parquet file per run.
Every row keeps its position in the log as ``index``; replay frames and links address events by it.
"""

import json
import os
from pathlib import Path
from uuid import uuid4

import duckdb

from . import data

_COLUMNS = "{idx: 'BIGINT', time_ms: 'BIGINT', kind: 'VARCHAR', symbol: 'VARCHAR', order_id: 'VARCHAR', payload: 'VARCHAR'}"
MAX_PAGE = 5_000


def root() -> Path:
    return Path(os.environ.get("MARKET_REPLAY_RUNS") or data.ROOT.parent / "runs")


def path(run_id: str) -> Path:
    if len(run_id) != 64 or any(character not in "0123456789abcdef" for character in run_id):
        raise ValueError("Invalid run identifier")
    return root() / (run_id + ".parquet")


def exists(run_id: str) -> bool:
    return path(run_id).exists()


def remove(run_id: str) -> None:
    path(run_id).unlink(missing_ok=True)
    for staging in root().glob(run_id + ".*.tmp"):
        staging.unlink(missing_ok=True)


class Writer:
    """Collects one run's events in order. Nothing becomes visible until commit()."""

    def __init__(self, run_id: str):
        self.target = path(run_id)
        self.target.parent.mkdir(parents=True, exist_ok=True)
        unique = uuid4().hex
        self.staging = self.target.with_name(f"{run_id}.{unique}.jsonl.tmp")
        self.converted = self.target.with_name(f"{run_id}.{unique}.parquet.tmp")
        self.file = self.staging.open("w", encoding="utf-8")
        self.count = 0

    def append(self, event: dict) -> None:
        self.file.write(json.dumps({"idx": self.count, "time_ms": event["time_ms"], "kind": event["kind"],
                                    "symbol": event.get("symbol"), "order_id": event.get("order_id"),
                                    "payload": json.dumps(event, default=str, separators=(",", ":"))},
                                   separators=(",", ":")))
        self.file.write("\n")
        self.count += 1

    def commit(self) -> int:
        self.file.close()
        converted = self.converted
        # Rows are written in log order and DuckDB preserves insertion order, so no sort is needed;
        # the memory limit keeps conversion of multi-million-event logs bounded (it spills to disk).
        with duckdb.connect(config={"memory_limit": "256MB", "threads": 2, "preserve_insertion_order": True}) as analytics:
            analytics.execute(f"""
                COPY (SELECT * FROM read_json('{_quote(self.staging)}', format='newline_delimited',
                                              columns={_COLUMNS}))
                TO '{_quote(converted)}' (FORMAT parquet, ROW_GROUP_SIZE 100000)
            """)
        os.replace(converted, self.target)
        self.staging.unlink(missing_ok=True)
        return self.count

    def discard(self) -> None:
        if not self.file.closed:
            self.file.close()
        self.staging.unlink(missing_ok=True)
        self.converted.unlink(missing_ok=True)

    def __enter__(self):
        return self

    def __exit__(self, kind, error, trace):
        if not self.file.closed or self.staging.exists():
            self.discard()


def _quote(location: Path) -> str:
    # COPY targets cannot be bound as parameters; run paths are derived from validated hex identifiers.
    return str(location).replace("'", "''")


def write(run_id: str, events: list[dict]) -> int:
    with Writer(run_id) as writer:
        for event in events:
            writer.append(event)
        return writer.commit()


def _decode(row) -> dict:
    return json.loads(row[1]) | {"index": row[0]}


def _filters(kinds, symbol, order_id, until, before_ms, after_ms):
    clauses, values = [], []
    if kinds:
        clauses.append("kind = ANY(?)"); values.append(list(kinds))
    if symbol:
        clauses.append("symbol = ?"); values.append(symbol)
    if order_id:
        clauses.append("order_id = ?"); values.append(order_id)
    if until is not None:
        clauses.append("idx <= ?"); values.append(until)
    if before_ms is not None:
        clauses.append("time_ms <= ?"); values.append(before_ms)
    if after_ms is not None:
        clauses.append("time_ms >= ?"); values.append(after_ms)
    return (" WHERE " + " AND ".join(clauses) if clauses else ""), values


def page(run_id: str, *, offset: int = 0, limit: int = 500, kinds=None, symbol=None, order_id=None,
         until: int | None = None, before_ms: int | None = None, after_ms: int | None = None,
         latest: bool = False) -> dict:
    """Matching events in log order. latest=True returns the last `limit` matches, still in log order."""
    source = path(run_id)
    if not source.exists():
        raise KeyError(run_id)
    where, values = _filters(kinds, symbol, order_id, until, before_ms, after_ms)
    limit = max(0, min(limit, MAX_PAGE))
    with duckdb.connect() as analytics:
        total = analytics.execute(f"SELECT count(*) FROM read_parquet(?){where}", [str(source), *values]).fetchone()[0]
        order = "idx DESC" if latest else "idx"
        rows = analytics.execute(f"SELECT idx, payload FROM read_parquet(?){where} ORDER BY {order} LIMIT ? OFFSET ?",
                                 [str(source), *values, limit, offset]).fetchall()
    if latest:
        rows.reverse()
    return {"total": total, "events": [_decode(row) for row in rows]}


def summary(run_id: str) -> dict:
    source = path(run_id)
    if not source.exists():
        raise KeyError(run_id)
    with duckdb.connect() as analytics:
        total, = analytics.execute("SELECT count(*) FROM read_parquet(?)", [str(source)]).fetchone()
        kinds = [row[0] for row in analytics.execute(
            "SELECT kind FROM read_parquet(?) GROUP BY kind ORDER BY min(idx)", [str(source)]).fetchall()]
        symbols = [row[0] for row in analytics.execute(
            "SELECT symbol FROM read_parquet(?) WHERE symbol IS NOT NULL GROUP BY symbol ORDER BY symbol",
            [str(source)]).fetchall()]
    return {"total": total, "kinds": kinds, "symbols": symbols}


def locate(run_id: str, time_ms: int, kind: str | None = None, order_id: str | None = None) -> int:
    """Index of the event at time_ms matching kind and order, else the first event at or after time_ms."""
    source = path(run_id)
    if not source.exists():
        raise KeyError(run_id)
    with duckdb.connect() as analytics:
        exact = analytics.execute("""
            SELECT min(idx) FROM read_parquet(?) WHERE time_ms = ? AND (? IS NULL OR kind = ?)
            AND (? IS NULL OR order_id = ?)
        """, [str(source), time_ms, kind, kind, order_id, order_id]).fetchone()[0]
        if exact is not None:
            return exact
        after = analytics.execute("SELECT min(idx) FROM read_parquet(?) WHERE time_ms >= ?",
                                  [str(source), time_ms]).fetchone()[0]
        if after is not None:
            return after
        last = analytics.execute("SELECT max(idx) FROM read_parquet(?)", [str(source)]).fetchone()[0]
        return last or 0


def frame(run_id: str, index: int, symbol: str) -> dict:
    """Top of book for symbol as of event `index`: the latest quote, reduced by fills consumed since it."""
    source = path(run_id)
    if not source.exists():
        raise KeyError(run_id)
    with duckdb.connect() as analytics:
        event = analytics.execute("SELECT idx, payload FROM read_parquet(?) WHERE idx = ?", [str(source), index]).fetchone()
        if event is None:
            raise IndexError(index)
        quote = analytics.execute("""
            SELECT idx, payload FROM read_parquet(?) WHERE kind = 'quote' AND symbol = ? AND idx <= ?
            ORDER BY idx DESC LIMIT 1
        """, [str(source), symbol, index]).fetchone()
        fills = [] if quote is None else analytics.execute("""
            SELECT idx, payload FROM read_parquet(?) WHERE kind = 'fill' AND symbol = ? AND idx > ? AND idx <= ?
        """, [str(source), symbol, quote[0], index]).fetchall()
    book = None
    if quote is not None:
        book = _decode(quote)
        for fill in map(_decode, fills):
            key = "ask_size" if fill.get("side") == "buy" else "bid_size"
            book[key] = max(0, book[key] - fill["quantity"])
    return {"event": _decode(event), "quote": book}


def decision_positions(run_id: str) -> dict[str, int]:
    with duckdb.connect() as analytics:
        rows = analytics.execute("""
            SELECT order_id, min(idx) FROM read_parquet(?) WHERE kind = 'decision' AND order_id IS NOT NULL
            GROUP BY order_id
        """, [str(path(run_id))]).fetchall()
    return dict(rows)


def evidence(run_id: str, order_id: str, symbol: str) -> list[dict]:
    """The order's events, each preceded by the quote for its instrument that was current at that point."""
    source = str(path(run_id))
    with duckdb.connect() as analytics:
        rows = analytics.execute("SELECT idx, payload FROM read_parquet(?) WHERE order_id = ? ORDER BY idx",
                                 [source, order_id]).fetchall()
        if not rows:
            return []
        quotes = analytics.execute("""
            SELECT DISTINCT q FROM (
                SELECT (SELECT max(idx) FROM read_parquet(?) WHERE kind = 'quote' AND symbol = ? AND idx <= o.idx) AS q
                FROM read_parquet(?) o WHERE o.order_id = ?
            ) WHERE q IS NOT NULL
        """, [source, symbol, source, order_id]).fetchall()
        quote_rows = analytics.execute("SELECT idx, payload FROM read_parquet(?) WHERE idx = ANY(?)",
                                       [source, [row[0] for row in quotes]]).fetchall() if quotes else []
    return [_decode(row) for row in sorted(rows + quote_rows)]
