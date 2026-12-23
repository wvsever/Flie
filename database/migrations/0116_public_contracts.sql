-- Migration 0116: a project's public works contract and its claims (BC25, ADR 0082). The office
-- records the authority, the contract's own terms and, per claim, the days that start or stop a
-- period. Every deadline is worked out in the browser; none is stored.
--   warranty_months: 0 means the contract has a single acceptance.
--   processing_days: 30, or 60 for a recognised health-care authority (art. 95, § 3).
-- Company and project data. Deleted with its archived project (ADR 0012).
CREATE TABLE public_contracts (
  project_id TEXT PRIMARY KEY REFERENCES projects (id),
  authority TEXT NOT NULL CHECK (length(authority) BETWEEN 1 AND 120),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  guarantee_basis_points INTEGER NOT NULL CHECK (guarantee_basis_points BETWEEN 0 AND 10000),
  warranty_months INTEGER NOT NULL CHECK (warranty_months BETWEEN 0 AND 240),
  processing_days INTEGER NOT NULL CHECK (processing_days IN (30, 60)),
  estimated_value_cents INTEGER CHECK (estimated_value_cents BETWEEN 0 AND 100000000000),
  ordered_on TEXT CHECK (ordered_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  completed_on TEXT CHECK (completed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  provisional_on TEXT CHECK (provisional_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  final_on TEXT CHECK (final_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE public_claims (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES public_contracts (project_id),
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 40),
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 1 AND 100000000000),
  received_on TEXT NOT NULL CHECK (received_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  record_on TEXT CHECK (record_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  invoice_on TEXT CHECK (invoice_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  suspended_days INTEGER NOT NULL DEFAULT 0 CHECK (suspended_days BETWEEN 0 AND 3650),
  paid_on TEXT CHECK (paid_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX public_claims_project ON public_claims (project_id, received_on);
