-- Migration 0211: letters by which a creditor claims what the company owes to another company
-- (BC82, ADR 0158). A company choice, off by default, for administrators only. A sole trader's
-- debt is personal data, so every fact of a letter is one encrypted text (ADR 0153): the party,
-- its company number, who claims, the reference, the days and the amount. Outside it are only the
-- day the letter was closed, which the keeping period counts from, and the version.
-- A closed letter goes after the years on Company choices, or when an administrator removes it; an
-- open one stays. It refers to no worker, customer or site.
CREATE TABLE payment_holds (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  closed_on TEXT CHECK (closed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX payment_holds_closed ON payment_holds (closed_on);
