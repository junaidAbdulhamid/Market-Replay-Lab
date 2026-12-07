CREATE TABLE IF NOT EXISTS runs (
    id text PRIMARY KEY,
    config jsonb NOT NULL,
    status text NOT NULL,
    progress integer NOT NULL DEFAULT 0,
    result jsonb,
    error text,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS runs_pending_idx ON runs (created_at) WHERE status = 'queued';
