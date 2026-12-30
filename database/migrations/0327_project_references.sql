-- Migration 0327: finished works the company keeps as references (BC114, ADR 0224), typed or taken
-- over by an administrator. Company data: the page asks for a company or an authority as client and
-- never for a private person, and the contact on a letter is not stored. A reference outlives its
-- project, because a recognition looks back eight years (royal decree of 26 September 1991,
-- art. 11); an administrator removes it.
CREATE TABLE project_references (
  id TEXT PRIMARY KEY,
  -- Null for a work Flie has no project of, or once that project is deleted.
  project_id TEXT UNIQUE REFERENCES projects (id) ON DELETE SET NULL,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  client TEXT CHECK (length(client) BETWEEN 1 AND 120),
  -- The recognition category or subcategory; the server knows the list.
  category TEXT CHECK (length(category) BETWEEN 1 AND 3),
  -- The whole work without VAT, and the company's share of it in a partnership; null for all.
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 1 AND 100000000000),
  share_basis_points INTEGER CHECK (share_basis_points BETWEEN 1 AND 10000),
  started_on TEXT,
  ended_on TEXT NOT NULL,
  certificate_asked_on TEXT,
  certificate_received_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX project_references_end ON project_references (ended_on);

-- The finished projects an administrator does not want to keep as a reference, so Flie asks once.
CREATE TABLE project_reference_refusals (
  project_id TEXT PRIMARY KEY REFERENCES projects (id) ON DELETE CASCADE,
  refused_at TEXT NOT NULL
) STRICT;
