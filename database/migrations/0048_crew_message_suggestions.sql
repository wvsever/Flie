-- Migration 0048: translations suggested by the sender's browser translator (BC20, ADR 0034
-- amendment). The sender's browser may suggest a translation with its built-in, on-device
-- translator; the sender reads and corrects it, confirms having checked it, and sends. Flie keeps
-- only that the version started as a suggestion, so a worker reading it knows. The original is
-- always what the sender wrote. Messages sent before this migration hold no suggestion.
ALTER TABLE crew_message_versions
  ADD COLUMN suggested INTEGER NOT NULL DEFAULT 0 CHECK (suggested IN (0, 1) AND (suggested = 0 OR position > 0));
