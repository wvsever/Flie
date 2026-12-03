-- Migration 0047: crew message versions suggested by the browser's translator (BC20, ADR 0034
-- amendment). The sender's browser may suggest a version in another language with its built-in,
-- on-device translator; the sender reads and corrects it, confirms having checked it, and sends.
-- Flie keeps only that the version started as a suggestion, so a worker reading it knows. The
-- original is always what the sender wrote. Messages sent before this migration hold none.
ALTER TABLE crew_message_texts
  ADD COLUMN suggested INTEGER NOT NULL DEFAULT 0 CHECK (suggested IN (0, 1));
