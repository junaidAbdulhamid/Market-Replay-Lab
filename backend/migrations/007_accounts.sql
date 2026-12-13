CREATE TABLE users (
    id uuid PRIMARY KEY,
    email text NOT NULL UNIQUE,
    password_hash text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE sessions (
    token_hash text PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT now(),
    expires_at timestamptz NOT NULL
);
CREATE INDEX sessions_user_idx ON sessions (user_id);

-- Dataset files are content-addressed and may be shared by identical imports,
-- so visibility is granted per user rather than stored on the dataset row.
CREATE TABLE dataset_access (
    dataset_id text NOT NULL REFERENCES datasets(id),
    user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    granted_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (dataset_id, user_id)
);
CREATE INDEX dataset_access_user_idx ON dataset_access (user_id);

ALTER TABLE runs ADD COLUMN owner_id uuid REFERENCES users(id) ON DELETE CASCADE;
CREATE INDEX runs_owner_idx ON runs (owner_id, created_at DESC);

ALTER TABLE optimization_studies ADD COLUMN owner_id uuid REFERENCES users(id) ON DELETE CASCADE;
CREATE INDEX optimization_studies_owner_idx ON optimization_studies (owner_id, created_at DESC);
ALTER TABLE optimization_trials DROP CONSTRAINT optimization_trials_study_id_fkey,
    ADD CONSTRAINT optimization_trials_study_id_fkey FOREIGN KEY (study_id)
        REFERENCES optimization_studies(id) ON DELETE CASCADE;

ALTER TABLE market_ingestions ADD COLUMN owner_id uuid REFERENCES users(id) ON DELETE CASCADE;
CREATE INDEX market_ingestions_owner_idx ON market_ingestions (owner_id, updated_at DESC);
