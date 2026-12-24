-- Migration 0157: something that happened on a public works contract and starts a period (BC43,
-- ADR 0097). The office records the kind, the day, what happened and the days it reported it. Every
-- deadline is worked out in the browser; none is stored.
--   occurred_on: the day it happened or could have been known; for a record of failure, the day the
--   authority sent it; for a diary entry, the day of the entry.
--   occurred_at: local clock time, only for an oral order.
--   answer_by: only for a record of failure, when the authority set a shorter period.
-- Project data; no person is named. Goes with its contract (ADR 0012).
CREATE TABLE public_events (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES public_contracts (project_id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('circumstance', 'authority', 'oral-order', 'failure-record',
    'diary-entry')),
  occurred_on TEXT NOT NULL CHECK (occurred_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  occurred_at TEXT CHECK (occurred_at IS NULL OR (kind = 'oral-order'
    AND occurred_at GLOB '[0-2][0-9]:[0-5][0-9]')),
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 500),
  effect TEXT CHECK (effect IS NULL OR length(effect) BETWEEN 1 AND 500),
  answer_by TEXT CHECK (answer_by IS NULL OR (kind = 'failure-record' AND answer_by GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]')),
  sent_on TEXT CHECK (sent_on IS NULL OR sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  figures_sent_on TEXT CHECK (figures_sent_on IS NULL OR (kind IN ('circumstance', 'authority')
    AND figures_sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]')),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX public_events_project ON public_events (project_id, occurred_on);
