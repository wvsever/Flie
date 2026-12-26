-- Migration 0199: files about a subcontractor or supplier who does not deliver (BC86, ADR 0146).
-- One file per site for a recorded employer or a purchase order. `proof` is what the office or the
-- site's supervisor picked from Flie when it was saved, as JSON: planned days with a number of
-- people, open snags and undelivered order lines; never a worker's name. Flie sends nothing and
-- says nothing about fault. `costs` and `owed_cents` are for administrators only.
-- Personal data: the other party's name where it is a sole trader. A closed file goes after the
-- company's years for payments; an open one stays.
CREATE TABLE shortcomings (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  -- What the file is about, and its name as it was then; the record may go first.
  employer_id TEXT REFERENCES employers (id) ON DELETE SET NULL,
  order_id TEXT REFERENCES purchase_orders (id) ON DELETE SET NULL,
  party_name TEXT NOT NULL CHECK (length(party_name) BETWEEN 1 AND 200),
  agreed TEXT CHECK (length(agreed) BETWEEN 1 AND 1000),
  missing TEXT NOT NULL CHECK (length(missing) BETWEEN 1 AND 1000),
  since TEXT NOT NULL CHECK (since GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  proof TEXT NOT NULL CHECK (json_valid(proof)),
  term_on TEXT CHECK (term_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  sent_on TEXT CHECK (sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  sent_how TEXT CHECK (sent_how IN ('registered', 'email', 'hand', 'other')),
  answer TEXT CHECK (length(answer) BETWEEN 1 AND 1000),
  owed_cents INTEGER CHECK (owed_cents BETWEEN 0 AND 10000000000),
  costs TEXT NOT NULL CHECK (json_valid(costs)),
  closed_on TEXT CHECK (closed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (employer_id IS NULL OR order_id IS NULL),
  CHECK (sent_on IS NULL OR term_on IS NULL OR term_on >= sent_on),
  CHECK (closed_on IS NULL OR closed_on >= since)
) STRICT;
CREATE INDEX shortcomings_site ON shortcomings (worksite_id);
CREATE INDEX shortcomings_employer ON shortcomings (employer_id) WHERE employer_id IS NOT NULL;
CREATE INDEX shortcomings_order ON shortcomings (order_id) WHERE order_id IS NOT NULL;
CREATE INDEX shortcomings_closed ON shortcomings (closed_on) WHERE closed_on IS NOT NULL;
