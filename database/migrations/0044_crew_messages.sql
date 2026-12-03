-- Migration 0044: multilingual crew messages (BC20, ADR 0034).
-- An administrator, or a supervisor of the site, sends a site instruction or safety note to the
-- crew of one site for one day, in the language it was written in and in any other language a
-- person wrote or checked. Nothing is translated by a machine. The crew is fixed when the message
-- is sent: the workers assigned to the site that day. Each worker reads it in their own language on
-- Today and, when asked, confirms they read it. The text decides nothing statutory.
CREATE TABLE crew_messages (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  message_date TEXT NOT NULL CHECK (message_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  kind TEXT NOT NULL CHECK (kind IN ('instruction', 'safety')),
  original_language TEXT NOT NULL CHECK (original_language IN ('en', 'nl', 'fr')),
  ask_confirmation INTEGER NOT NULL CHECK (ask_confirmation IN (0, 1)),
  sent_by TEXT NOT NULL REFERENCES users (id),
  sent_at TEXT NOT NULL
) STRICT;

CREATE INDEX crew_messages_site_date ON crew_messages (worksite_id, message_date);
CREATE INDEX crew_messages_date ON crew_messages (message_date);

-- One text per language: the original, and each version a person entered or checked.
CREATE TABLE crew_message_texts (
  message_id TEXT NOT NULL REFERENCES crew_messages (id),
  language TEXT NOT NULL CHECK (language IN ('en', 'nl', 'fr')),
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 1000),
  PRIMARY KEY (message_id, language)
) STRICT;

-- Who the message went to, and when each confirmed reading it. The confirmation's mutation id
-- comes from the worker's phone, so a confirmation sent again after a lost answer is a replay.
CREATE TABLE crew_message_recipients (
  message_id TEXT NOT NULL REFERENCES crew_messages (id),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  confirmed_at TEXT,
  confirmation_id TEXT UNIQUE,
  PRIMARY KEY (message_id, worker_id),
  CHECK ((confirmed_at IS NULL) = (confirmation_id IS NULL))
) STRICT;

CREATE INDEX crew_message_recipients_worker ON crew_message_recipients (worker_id);
