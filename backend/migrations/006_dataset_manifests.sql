CREATE TABLE dataset_manifests (
    dataset_id text PRIMARY KEY REFERENCES datasets(id),
    checksum_sha256 text NOT NULL,
    bytes bigint NOT NULL,
    schema_version integer NOT NULL,
    registered_at timestamptz NOT NULL DEFAULT now()
);
