-- Migration 0332: whom the company told about a faulty or recalled product, and when it was solved
-- there (BC106, ADR 0228). A company choice, off by default, for administrators only. The customer's
-- name, the product, the supplier, the day they were told and a remark are one encrypted text
-- (ADR 0153). Outside it are the site, to find and delete it by, and the day it was solved, which the
-- keeping period counts from. The search itself stores nothing.
-- A solved line goes after the years on Company choices, when an administrator removes it, or with
-- the erasure of a customer of that site; an open one stays, and keeps its site.
CREATE TABLE recall_notices (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  solved_on TEXT CHECK (solved_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX recall_notices_site ON recall_notices (worksite_id);
CREATE INDEX recall_notices_solved ON recall_notices (solved_on);
