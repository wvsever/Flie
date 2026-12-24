-- Migration 0148: whether the ready-to-start check names a direct subcontractor on a planned Flemish
-- site whose statement or documents have no day recorded (BC36 with BC4, ADR 0031 and ADR 0045
-- amendments of 23 December 2026; Act of 30 April 1999, Flemish art. 12/4, § 1). Advice only, off by
-- default; an administrator switches it on.
ALTER TABLE company_choices
  ADD COLUMN chain_check INTEGER NOT NULL DEFAULT 0 CHECK (chain_check IN (0, 1));
ALTER TABLE company_choices ADD COLUMN chain_check_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN chain_check_changed_by TEXT REFERENCES users (id);
