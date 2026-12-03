-- Migration 0047: expense receipts by photo (BC14 first slice, ADR 0037).
-- A worker photographs a receipt (parking, fuel, a small purchase) and records the amount in euro
-- cents, the day, a category from a fixed list and a site they were assigned to, optionally one of
-- their work orders there. A supervisor of the site or an administrator approves or rejects it
-- with a reason, bound to its version. Only approved receipts count as project costs.
-- The image is a private object under a random key (receipts/<uuid>), counted in the company's
-- photo storage budget and covered by the photo retention period, counted from the decision.
-- A row is reserved before the object is written and marked submitted afterwards, as photos are
-- (ADR 0010), so an interrupted upload leaves a reservation that is swept, never an untracked
-- object. The image columns are empty when there is no image: removed at erasure, or a demo row.
-- Personal data: the submitting member, the deciding member, the note and the image.
CREATE TABLE expense_receipts (
  -- Chosen by the browser, so a resent submission is recognised.
  id TEXT PRIMARY KEY,
  submitted_by TEXT NOT NULL REFERENCES users (id),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  -- Cleared when the work order is deleted under its own retention; the site stays.
  work_order_id TEXT REFERENCES work_orders (id),
  spent_on TEXT NOT NULL CHECK (spent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 1 AND 10000000),
  category TEXT NOT NULL CHECK (category IN (
    'parking', 'fuel', 'toll', 'public-transport', 'small-material', 'tools', 'meal', 'other')),
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 200),
  object_key TEXT UNIQUE,
  content_type TEXT CHECK (content_type IS NULL OR content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT CHECK (sha256 IS NULL OR length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'submitted', 'approved', 'rejected')),
  decision_reason TEXT CHECK (decision_reason IS NULL OR length(decision_reason) BETWEEN 1 AND 300),
  decided_by TEXT REFERENCES users (id),
  decided_at TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  submitted_at TEXT,
  CHECK ((object_key IS NULL) = (content_type IS NULL) AND (object_key IS NULL) = (size_bytes IS NULL)),
  -- A rejection always keeps its reason; a decision always names who made it and when.
  CHECK (state <> 'rejected' OR decision_reason IS NOT NULL),
  CHECK ((state IN ('approved', 'rejected')) = (decided_at IS NOT NULL AND decided_by IS NOT NULL))
) STRICT;

CREATE INDEX expense_receipts_submitter ON expense_receipts (submitted_by, spent_on);
CREATE INDEX expense_receipts_site ON expense_receipts (worksite_id, spent_on);
CREATE INDEX expense_receipts_state ON expense_receipts (state, decided_at);
CREATE INDEX expense_receipts_order ON expense_receipts (work_order_id);
