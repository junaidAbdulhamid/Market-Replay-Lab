-- AI Research conversations. `messages` is the exact Messages API history (append-only, including
-- thinking blocks, which must be replayed unchanged). Proposals are backtests the assistant suggested;
-- nothing runs until the owner approves one.
CREATE TABLE IF NOT EXISTS assistant_conversations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title text NOT NULL,
    messages jsonb NOT NULL DEFAULT '[]'::jsonb,
    busy_until timestamptz,
    error text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS assistant_conversations_owner ON assistant_conversations (owner_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS assistant_requests (
    id bigserial PRIMARY KEY,
    owner_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    conversation_id uuid NOT NULL REFERENCES assistant_conversations(id) ON DELETE CASCADE,
    model text NOT NULL,
    input_tokens integer NOT NULL,
    output_tokens integer NOT NULL,
    cache_read_tokens integer NOT NULL,
    cache_write_tokens integer NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS assistant_requests_owner ON assistant_requests (owner_id, created_at);

CREATE TABLE IF NOT EXISTS assistant_proposals (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id uuid NOT NULL REFERENCES assistant_conversations(id) ON DELETE CASCADE,
    owner_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    config jsonb NOT NULL,
    rationale text NOT NULL,
    status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    run_id text,
    created_at timestamptz NOT NULL DEFAULT now(),
    decided_at timestamptz
);
CREATE INDEX IF NOT EXISTS assistant_proposals_conversation ON assistant_proposals (conversation_id, created_at);
