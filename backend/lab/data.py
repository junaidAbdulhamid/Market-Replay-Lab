"""Versioned market events stored in Parquet and cataloged in PostgreSQL."""

import hashlib
import os
import re
from dataclasses import asdict, dataclass
from datetime import datetime, timedelta, timezone
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from tempfile import NamedTemporaryFile

import duckdb
import psycopg
from psycopg.rows import dict_row
from psycopg.types.json import Jsonb

ROOT = Path(os.environ.get("MARKET_REPLAY_DATA", "var/data"))
DATABASE = os.environ.get("DATABASE_URL", "postgresql://replay:replay@127.0.0.1:54329/replay")


@dataclass(frozen=True)
class MarketEvent:
    time_ms: int
    symbol: str
    kind: str
    open: int = 0
    high: int = 0
    low: int = 0
    close: int = 0
    size: int = 0
    bid: int = 0
    ask: int = 0
    bid_size: int = 0
    ask_size: int = 0
    source_id: str = ""
    exchange_timestamp: str | None = None
    venue: str | None = None
    bid_venue: str | None = None
    ask_venue: str | None = None
    receive_timestamp: str | None = None

    def valid(self) -> bool:
        if not 0 <= self.time_ms <= 253_402_300_799_999 or not valid_symbol(self.symbol):
            return False
        if self.kind == "bar":
            return 0 < self.low <= min(self.open, self.close) <= max(self.open, self.close) <= self.high and self.size >= 0
        if self.kind == "trade":
            return self.close > 0 and self.size > 0
        return self.kind == "quote" and 0 < self.bid <= self.ask and min(self.bid_size, self.ask_size) >= 0


def valid_symbol(value: str) -> bool:
    return re.fullmatch(r"[A-Z][A-Z0-9.\-]{0,11}", value) is not None


def connect():
    return psycopg.connect(DATABASE, row_factory=dict_row, connect_timeout=5)


def migrate() -> None:
    migrations = Path(__file__).resolve().parents[1] / "migrations"
    with connect() as db:
        db.execute("SELECT pg_advisory_xact_lock(14079)")
        db.execute("CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY)")
        applied = {row["name"] for row in db.execute("SELECT name FROM schema_migrations")}
        for path in sorted(migrations.glob("*.sql")):
            if path.name not in applied:
                db.execute(path.read_text())
                db.execute("INSERT INTO schema_migrations (name) VALUES (%s)", (path.name,))


def store(events: list[MarketEvent], provenance: dict, malformed: int = 0) -> dict:
    unique = set()
    latest_by_symbol = {}
    out_of_order = 0
    invalid = malformed
    duplicates = 0
    for event in events:
        if event.time_ms < latest_by_symbol.get((event.symbol, event.kind), 0):
            out_of_order += 1
        latest_by_symbol[event.symbol, event.kind] = max(event.time_ms, latest_by_symbol.get((event.symbol, event.kind), 0))
        if not event.valid():
            invalid += 1
        elif event in unique:
            duplicates += 1
        else:
            unique.add(event)
    ordered = sorted(unique, key=lambda event: (event.time_ms, event.source_id, repr(event)))
    if not ordered:
        raise ValueError("No valid market events")
    symbols = sorted({event.symbol for event in ordered})
    bar_times: dict[str, list[int]] = {symbol: [] for symbol in symbols}
    for event in ordered:
        if event.kind == "bar":
            bar_times[event.symbol].append(event.time_ms)
    gaps = {
        symbol: sum(b - a > 60_000 for a, b in zip(times, times[1:]))
        for symbol, times in bar_times.items()
    }
    quality = {"events": len(ordered), "invalid": invalid, "duplicates": duplicates, "bar_gaps": gaps,
               "gap_definition": "Adjacent minute bars separated by more than one minute, including session breaks"}
    if provenance.get("mode") == "historical":
        quality["out_of_order"] = out_of_order
        quality["coverage_status"] = "unverified against exchange calendar"
        if provenance.get("provider") == "Alpaca" and "bars" in provenance.get("event_types", "").split(","):
            import exchange_calendars as calendars
            import pandas as pd

            start, end = (pd.Timestamp(provenance[key]) for key in ("start", "end"))
            calendar = calendars.get_calendar("XNYS", start=start.date() - timedelta(days=7),
                                              end=end.date() + timedelta(days=7), side="left")
            expected = {int(minute.timestamp() * 1000) + 60_000 for minute in
                        calendar.minutes_in_range(start.ceil("min"), end.floor("min"))}
            quality["bar_gaps"] = {symbol: len(expected.difference(times)) for symbol, times in bar_times.items()}
            quality["coverage_status"] = "XNYS regular sessions"
            quality["expected_regular_minutes"] = len(expected)
            quality["gap_definition"] = "Regular-session minutes without a reported bar; a minute without eligible trades may have no bar."
        quality["locked_quotes"] = sum(e.kind == "quote" and e.bid == e.ask for e in ordered)
    version = hashlib.sha256(repr((ordered, sorted(provenance.items()), quality)).encode()).hexdigest()
    ROOT.mkdir(parents=True, exist_ok=True)
    target = ROOT / (version + ".parquet")
    if not target.exists():
        with NamedTemporaryFile(dir=ROOT, suffix=".parquet", delete=False) as temporary:
            temporary_path = Path(temporary.name)
        try:
            _write_parquet(ordered, temporary_path)
            os.replace(temporary_path, target)
        finally:
            temporary_path.unlink(missing_ok=True)
    digest = hashlib.sha256()
    with target.open("rb") as artifact:
        for chunk in iter(lambda: artifact.read(1024 * 1024), b""):
            digest.update(chunk)
    with connect() as db:
        db.execute("INSERT INTO datasets VALUES (%s,%s,%s,%s,%s,%s) ON CONFLICT DO NOTHING",
                   (version, Jsonb(provenance), Jsonb(quality), symbols, ordered[0].time_ms, ordered[-1].time_ms))
        db.execute("""INSERT INTO dataset_manifests(dataset_id,checksum_sha256,bytes,schema_version)
                      VALUES (%s,%s,%s,2) ON CONFLICT DO NOTHING""",
                   (version, digest.hexdigest(), target.stat().st_size))
    return dataset(version)


def _write_parquet(events: list[MarketEvent], path: Path) -> None:
    with duckdb.connect() as analytics:
        analytics.execute("""
            CREATE TABLE events (time_ms BIGINT, symbol VARCHAR, kind VARCHAR, open BIGINT, high BIGINT,
            low BIGINT, close BIGINT, size BIGINT, bid BIGINT, ask BIGINT, bid_size BIGINT, ask_size BIGINT,
            source_id VARCHAR, exchange_timestamp VARCHAR, venue VARCHAR, bid_venue VARCHAR, ask_venue VARCHAR, receive_timestamp VARCHAR, sequence BIGINT)
        """)
        analytics.executemany("INSERT INTO events VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                              [(*asdict(event).values(), index) for index, event in enumerate(events)])
        analytics.execute("COPY events TO ? (FORMAT PARQUET)", [str(path)])


def dataset(version: str, user=None) -> dict:
    """Read catalog metadata. With a user, the dataset must have been granted to them."""
    with connect() as db:
        if user is None:
            result = db.execute("SELECT * FROM datasets WHERE id = %s", (version,)).fetchone()
        else:
            result = db.execute("""
                SELECT d.* FROM datasets d JOIN dataset_access a ON a.dataset_id = d.id
                WHERE d.id = %s AND a.user_id = %s
            """, (version, user.id)).fetchone()
    if result is None:
        raise KeyError(version)
    return result


def list_datasets(user) -> list[dict]:
    with connect() as db:
        return db.execute("""
            SELECT d.* FROM datasets d JOIN dataset_access a ON a.dataset_id = d.id
            WHERE a.user_id = %s ORDER BY d.start_ms, d.id
        """, (user.id,)).fetchall()


def query(version: str, symbols: list[str], start: int, end: int, limit: int = 100_000,
          kind: str | None = None, offset: int = 0, *, latest: bool = False) -> list[dict]:
    metadata = dataset(version)
    with duckdb.connect() as analytics:
        order = "time_ms DESC, sequence DESC" if latest else "time_ms, sequence"
        cursor = analytics.execute(f"""
            SELECT * FROM read_parquet(?) WHERE symbol = ANY(?) AND time_ms BETWEEN ? AND ?
            AND (? IS NULL OR kind = ?)
            ORDER BY {order} LIMIT ? OFFSET ?
        """, [str(ROOT / (metadata["id"] + ".parquet")), symbols, start, end, kind, kind, limit, offset])
        fields = [column[0] for column in cursor.description]
        return [dict(zip(fields, row)) for row in cursor.fetchall()]


_WINDOW = "SELECT * FROM read_parquet(?) WHERE symbol = ANY(?) AND time_ms BETWEEN ? AND ?"


def count_events(version: str, symbols: list[str], start: int, end: int) -> int:
    """Number of market events a backtest over this window would replay."""
    metadata = dataset(version)
    with duckdb.connect() as analytics:
        return analytics.execute(f"SELECT count(*) FROM ({_WINDOW})",
                                 [str(ROOT / (metadata["id"] + ".parquet")), symbols, start, end]).fetchone()[0]


def iter_events(version: str, symbols: list[str], start: int, end: int, batch: int = 50_000):
    """Yield the window's market events in replay order, reading the Parquet file in bounded batches."""
    metadata = dataset(version)
    with duckdb.connect() as analytics:
        cursor = analytics.execute(_WINDOW + " ORDER BY time_ms, sequence",
                                   [str(ROOT / (metadata["id"] + ".parquet")), symbols, start, end])
        fields = [column[0] for column in cursor.description]
        while rows := cursor.fetchmany(batch):
            for row in rows:
                yield dict(zip(fields, row))


def synthetic() -> dict:
    base = 1_735_754_400_000
    events = []
    for offset, symbol in enumerate(("SIM", "DEMO")):
        previous = 5000 + 1200 * offset
        for minute in range(180):
            time = base + minute * 60_000
            price = 5000 + 1200 * offset + (minute % 36 if minute % 72 < 36 else 35 - minute % 36) * 8
            size = 30 + minute % 20
            events.extend([
                MarketEvent(time, symbol, "quote", bid=price - 1, ask=price + 1, bid_size=size, ask_size=size),
                MarketEvent(time, symbol, "trade", close=price, size=size),
                MarketEvent(time, symbol, "bar", previous, max(previous, price), min(previous, price), price, size),
            ])
            previous = price
    return store(events, {"provider": "Market Replay Lab", "mode": "synthetic", "interval": "1Min", "generator": 1})


def utc_ms(value: str) -> int:
    time = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if time.tzinfo is None:
        raise ValueError("Timestamp requires an explicit UTC offset")
    return (time.astimezone(timezone.utc) - datetime(1970, 1, 1, tzinfo=timezone.utc)) // timedelta(milliseconds=1)


def cents(value) -> int:
    return int((Decimal(str(value)) * 100).quantize(Decimal("1"), rounding=ROUND_HALF_UP))
