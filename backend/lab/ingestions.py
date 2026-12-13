"""Durable historical imports. One active downloader per database, with resumable pages."""

import gzip
import hashlib
import json
import os
import logging

import psycopg
from datetime import datetime
from threading import Thread
from urllib.error import HTTPError, URLError

from psycopg.types.json import Jsonb

from . import data, provider
from .market_sources import sources


def status(job_id: str, user=None):
    with data.connect() as db:
        if user is None:
            row = db.execute("SELECT * FROM market_ingestions WHERE id=%s", (job_id,)).fetchone()
        else:
            row = db.execute("SELECT * FROM market_ingestions WHERE id=%s AND owner_id=%s", (job_id, user.id)).fetchone()
    if row is None:
        raise KeyError(job_id)
    return row


def submit(request: dict, user):
    request = {**request, "symbols": sorted(request["symbols"]), "kinds": sorted(request["kinds"])}
    # Jobs are scoped to their owner; identical requests from different users download independently.
    job_id = hashlib.sha256(f"{user.id}:{json.dumps(request, sort_keys=True)}".encode()).hexdigest()
    with data.connect() as db:
        db.execute("""INSERT INTO market_ingestions(id,request,status,owner_id) VALUES (%s,%s,'queued',%s)
                      ON CONFLICT (id) DO UPDATE SET status='queued', error=NULL, updated_at=now()
                      WHERE market_ingestions.status IN ('failed','cancelled')""", (job_id, Jsonb(request), user.id))
    return status(job_id, user)


def cancel(job_id, user):
    with data.connect() as db:
        db.execute("""UPDATE market_ingestions SET status='cancelled', updated_at=now()
                      WHERE id=%s AND owner_id=%s AND status IN ('running','queued')""", (job_id, user.id))
    return status(job_id, user)


class Cancelled(Exception):
    pass


def process(db, job):
    job_id = job["id"]

    def load(request, kind):
        key = hashlib.sha256(request.full_url.encode()).hexdigest()
        if status(job_id)["status"] != "running":
            raise Cancelled()
        cached = db.execute("SELECT payload FROM market_ingestion_pages WHERE job_id=%s AND page_key=%s",
                            (job_id, key)).fetchone()
        if cached:
            return provider.decode_page(gzip.decompress(bytes(cached["payload"])), kind)
        raw = provider.fetch_bytes(request)
        page = provider.decode_page(raw, kind)
        count = sum(len(rows) for rows in page[kind].values())
        compressed = gzip.compress(raw)
        with db.transaction():
            used = db.execute("SELECT coalesce(sum(octet_length(payload)),0) AS size FROM market_ingestion_pages").fetchone()["size"]
            if used + len(compressed) > int(os.getenv("MARKET_CHECKPOINT_MAX_BYTES", "268435456")):
                raise ValueError("Ingestion checkpoint storage budget reached")
            db.execute("INSERT INTO market_ingestion_pages VALUES (%s,%s,%s)", (job_id, key, compressed))
            db.execute("""UPDATE market_ingestions SET pages=pages+1, records=records+%s,
                          updated_at=now() WHERE id=%s""", (count, job_id))
        return page

    def publish(events, provenance, invalid):
        with db.transaction():
            state = db.execute("SELECT status FROM market_ingestions WHERE id=%s FOR UPDATE", (job_id,)).fetchone()
            if state["status"] != "running":
                raise Cancelled()
            dataset = data.store(events, provenance, invalid)
            if job.get("owner_id"):
                db.execute("""INSERT INTO dataset_access (dataset_id,user_id) VALUES (%s,%s)
                              ON CONFLICT DO NOTHING""", (dataset["id"], job["owner_id"]))
            db.execute("""UPDATE market_ingestions SET status='completed',dataset_id=%s,updated_at=now()
                          WHERE id=%s""", (dataset["id"], job_id))
            db.execute("DELETE FROM market_ingestion_pages WHERE job_id=%s", (job_id,))
            return dataset

    try:
        params = job["request"]
        source = sources[params.get("provider", "alpaca")]
        source.ingest(params["symbols"], datetime.fromisoformat(params["start"]),
                      datetime.fromisoformat(params["end"]), params["feed"], params["kinds"], load, publish)
    except Cancelled:
        pass
    except Exception as error:
        message = (f"Provider HTTP {error.code}" if isinstance(error, HTTPError) else
                   "Provider connection failed" if isinstance(error, (URLError, TimeoutError)) else
                   str(error) if isinstance(error, ValueError) else "Historical import failed")
        db.execute("""UPDATE market_ingestions SET status='failed',error=%s,updated_at=now()
                      WHERE id=%s AND status='running'""", (message, job_id))


def start(shutdown):
    def loop():
        while not shutdown.wait(1):
            try:
                with data.connect() as db:
                    db.autocommit = True
                    if not db.execute("SELECT pg_try_advisory_lock(14080) AS acquired").fetchone()["acquired"]:
                        continue
                    job = db.execute("""UPDATE market_ingestions SET status='running', updated_at=now()
                                        WHERE id=(SELECT id FROM market_ingestions WHERE status IN ('queued','running')
                                                  ORDER BY updated_at LIMIT 1) RETURNING *""").fetchone()
                    if job:
                        process(db, job)
            except psycopg.OperationalError:
                logging.getLogger(__name__).warning("Ingestion database unavailable; retrying")
                shutdown.wait(4)
    worker = Thread(target=loop, daemon=True, name="historical-ingestion")
    worker.start()
    return worker
