-- Migration 0338: what the external prevention service billed per year (BC107, ADR 0234): the rate
-- group and rate printed on the bill, the amount billed, and the day of its last visit. Company
-- data, typed by an administrator: who is counted stays with the engagements, and nobody is named.
CREATE TABLE prevention_service_years (
  id TEXT PRIMARY KEY,
  year INTEGER NOT NULL UNIQUE CHECK (year BETWEEN 2020 AND 2100),
  tariff_group INTEGER CHECK (tariff_group IS NULL OR tariff_group BETWEEN 1 AND 5),
  -- Per worker for a full year, without VAT, in cents.
  rate_cents INTEGER CHECK (rate_cents IS NULL OR rate_cents BETWEEN 1 AND 100000),
  billed_cents INTEGER CHECK (billed_cents IS NULL OR billed_cents BETWEEN 0 AND 100000000),
  invoice_number TEXT CHECK (invoice_number IS NULL OR length(invoice_number) BETWEEN 1 AND 60),
  -- Whether the company's own prevention adviser completed level I or II.
  own_adviser TEXT CHECK (own_adviser IS NULL OR own_adviser IN ('yes', 'no')),
  visited_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
