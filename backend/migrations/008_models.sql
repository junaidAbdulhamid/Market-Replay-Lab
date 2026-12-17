-- Model registry: XGBoost classifiers trained on a user's datasets. Artifacts live on disk under
-- MARKET_REPLAY_MODELS; this table holds configuration, lifecycle and evaluation evidence.
CREATE TABLE IF NOT EXISTS models (
    id text PRIMARY KEY,
    owner_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name text NOT NULL,
    config jsonb NOT NULL,
    status text NOT NULL CHECK (status IN ('queued', 'training', 'completed', 'failed', 'cancelled')),
    error text,
    evaluation jsonb,
    created_at timestamptz NOT NULL DEFAULT now(),
    completed_at timestamptz
);
CREATE INDEX IF NOT EXISTS models_owner ON models (owner_id, created_at DESC);
CREATE INDEX IF NOT EXISTS models_queue ON models (status, created_at) WHERE status IN ('queued', 'training');
