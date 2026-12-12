CREATE TABLE market_ingestions (
    id text PRIMARY KEY,
    request jsonb NOT NULL,
    status text NOT NULL,
    pages integer NOT NULL DEFAULT 0,
    records integer NOT NULL DEFAULT 0,
    error text,
    dataset_id text REFERENCES datasets(id),
    updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE market_ingestion_pages (
    job_id text NOT NULL REFERENCES market_ingestions(id),
    page_key text NOT NULL,
    payload bytea NOT NULL,
    PRIMARY KEY(job_id, page_key)
);
