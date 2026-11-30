-- A sign-in attempt remembers which configured provider it started with, so
-- the callback is completed against that provider only.
ALTER TABLE auth_flows ADD COLUMN provider_id TEXT NOT NULL DEFAULT 'default';
