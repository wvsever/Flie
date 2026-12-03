-- Migration 0043: crew messages in each worker's language (BC20, ADR 0033).
-- A message is sent once and never edited. Its recipients are fixed when it is sent: the workers
-- assigned to the site on the message's day. Every version of the text is entered by a person.
CREATE TABLE crew_messages (
  -- The id the browser chose, so a repeated send finds the stored message.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  -- The local date in the company's time zone whose crew received it.
  message_date TEXT NOT NULL CHECK (length(message_date) = 10),
  kind TEXT NOT NULL CHECK (kind IN ('instruction', 'safety')),
  original_language TEXT NOT NULL CHECK (length(original_language) BETWEEN 2 AND 3),
  requires_confirmation INTEGER NOT NULL CHECK (requires_confirmation IN (0, 1)),
  sent_by TEXT NOT NULL REFERENCES users (id),
  sent_at TEXT NOT NULL
) STRICT;

CREATE INDEX crew_messages_site ON crew_messages (worksite_id, message_date);
CREATE INDEX crew_messages_date ON crew_messages (message_date);

-- The original and each translation; one version per language per message.
CREATE TABLE crew_message_versions (
  message_id TEXT NOT NULL REFERENCES crew_messages (id),
  language TEXT NOT NULL CHECK (length(language) BETWEEN 2 AND 3),
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 1000),
  -- 0 for the original, then the translations in the order the sender gave them.
  position INTEGER NOT NULL CHECK (position BETWEEN 0 AND 5),
  PRIMARY KEY (message_id, language)
) STRICT;

-- Who was asked to read it, and when Flie received their confirmation, with the language of the
-- version they were shown. No name is copied here: names are read from workers, so erasure holds.
CREATE TABLE crew_message_recipients (
  message_id TEXT NOT NULL REFERENCES crew_messages (id),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  confirmed_at TEXT,
  confirmed_language TEXT CHECK (confirmed_language IS NULL OR length(confirmed_language) BETWEEN 2 AND 3),
  PRIMARY KEY (message_id, worker_id),
  CHECK ((confirmed_at IS NULL) = (confirmed_language IS NULL))
) STRICT;

CREATE INDEX crew_message_recipients_worker ON crew_message_recipients (worker_id);
