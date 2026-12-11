CREATE TABLE optimization_studies (
    id text PRIMARY KEY,
    config jsonb NOT NULL,
    status text NOT NULL DEFAULT 'queued',
    error text,
    summary jsonb,
    created_at timestamptz NOT NULL DEFAULT now(),
    started_at timestamptz,
    completed_at timestamptz
);

CREATE TABLE optimization_trials (
    study_id text NOT NULL REFERENCES optimization_studies(id),
    number integer NOT NULL,
    params jsonb NOT NULL,
    result jsonb NOT NULL,
    PRIMARY KEY (study_id, number)
);
