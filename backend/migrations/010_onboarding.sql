-- Onboarding progress, one document per account. The document is validated by lab.onboarding before
-- it is written, and carries its own schema version so later releases can migrate it in place.
CREATE TABLE IF NOT EXISTS onboarding_state (
    user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    state jsonb NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now()
);

-- Operational onboarding telemetry. Deliberately anonymous: no account, no free text, no conversation
-- content. Only registered tour, step and code identifiers and a duration are stored.
CREATE TABLE IF NOT EXISTS onboarding_events (
    id bigserial PRIMARY KEY,
    kind text NOT NULL,
    tour_id text,
    step_id text,
    code text,
    duration_ms integer,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS onboarding_events_kind ON onboarding_events (kind, created_at DESC);

-- Copilot model requests, counted against the same daily AI allowance as AI Research.
CREATE TABLE IF NOT EXISTS copilot_requests (
    id bigserial PRIMARY KEY,
    owner_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    model text NOT NULL,
    input_tokens integer NOT NULL DEFAULT 0,
    output_tokens integer NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS copilot_requests_owner ON copilot_requests (owner_id, created_at DESC);
