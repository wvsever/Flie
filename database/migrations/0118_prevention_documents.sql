-- Migration 0118: references to the company's prevention documents (BC37, ADR 0084): the global
-- prevention plan, the yearly action plan and the affiliation with an external prevention service.
-- A reference and dates, never a copy or a person's name. A line is corrected by removing it and
-- recording it again. Company data, kept until an administrator removes it.
CREATE TABLE prevention_documents (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('global-plan', 'action-plan', 'external-service')),
  -- Where the office keeps it, such as a file number.
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  -- The external service; the plans are the company's own.
  organisation TEXT CHECK (organisation IS NULL OR length(organisation) BETWEEN 1 AND 80),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT CHECK (ends_on IS NULL OR (
    ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND ends_on >= starts_on)),
  created_at TEXT NOT NULL,
  CHECK ((kind = 'external-service') = (organisation IS NOT NULL)),
  -- Both plans are made for a period; an affiliation can be open-ended.
  CHECK (kind = 'external-service' OR ends_on IS NOT NULL),
  UNIQUE (kind, starts_on)
) STRICT;
