CREATE TABLE IF NOT EXISTS datasets (
    id text PRIMARY KEY,
    provenance jsonb NOT NULL,
    quality jsonb NOT NULL,
    symbols text[] NOT NULL,
    start_ms bigint NOT NULL,
    end_ms bigint NOT NULL
);
