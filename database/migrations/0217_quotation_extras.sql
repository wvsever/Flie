-- Migration 0217: extra work the customer approves (BC10, BC18, ADR 0163). A quotation marked as an
-- extra may name the one customer who sees its price in the customer area and may answer it. The
-- answer keeps the version (the revision), the day and, for one given in the customer area, a digest
-- of what was shown. It names the customer by id only: erasing the customer leaves a neutral label,
-- and a customer deleted by the nightly run leaves no link.
CREATE TABLE quotation_extras (
  quotation_id TEXT PRIMARY KEY REFERENCES quotations (id) ON DELETE CASCADE,
  customer_id TEXT REFERENCES customers (id),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX quotation_extras_customer ON quotation_extras (customer_id);

CREATE TABLE quotation_answers (
  revision_id TEXT PRIMARY KEY REFERENCES quotation_revisions (id) ON DELETE CASCADE,
  answer TEXT NOT NULL CHECK (answer IN ('approved', 'refused')),
  way TEXT NOT NULL CHECK (way IN ('account', 'paper')),
  -- Who answered in the customer area; null for paper, and once the customer is deleted.
  customer_id TEXT REFERENCES customers (id),
  answered_on TEXT NOT NULL CHECK (answered_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  shown_digest TEXT CHECK (shown_digest IS NULL OR length(shown_digest) = 64),
  -- Where the signed paper is kept.
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 120),
  recorded_by TEXT REFERENCES users (id),
  created_at TEXT NOT NULL,
  CHECK ((way = 'account') = (shown_digest IS NOT NULL)),
  CHECK ((way = 'paper') = (recorded_by IS NOT NULL)),
  CHECK (way = 'account' OR (answer = 'approved' AND customer_id IS NULL))
) STRICT;

CREATE INDEX quotation_answers_customer ON quotation_answers (customer_id);
