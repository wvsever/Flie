-- Migration 0015: erasure of one person (ticket REL1, privacy gate).
-- An erased worker or member keeps its row, so approved weeks and other people's records still
-- resolve, but its name becomes a neutral label and erased_at records when that happened.
ALTER TABLE workers ADD COLUMN erased_at TEXT;
ALTER TABLE users ADD COLUMN erased_at TEXT;
