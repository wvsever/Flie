-- Migration 0055: counterparty withholding-obligation checks, recorded by hand (BC3, ADR 0041).
-- An administrator records that they consulted the official service for a counterparty: the
-- company number, when they checked, what the service reported and the evidence it gave. Flie
-- calls no service, computes no amount and never says a payment is cleared. The records are
-- append-only: the API has no way to change or remove one, and a later check answers a mistake.
CREATE TABLE withholding_checks (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  -- A Belgian company number, 10 digits, checked with its mod-97 check digits by the server.
  company_number TEXT NOT NULL CHECK (length(company_number) = 10
    AND company_number GLOB '[01][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]'),
  -- The counterparty's name as the person typed it.
  counterparty_name TEXT CHECK (counterparty_name IS NULL OR length(counterparty_name) BETWEEN 1 AND 120),
  -- When the person consulted the official service (UTC instant), not when Flie stored it.
  checked_at TEXT NOT NULL CHECK (checked_at GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]T*Z'),
  -- What the service reported, as the person read it; Flie infers nothing from it.
  outcome TEXT NOT NULL CHECK (outcome IN ('obligation', 'no-obligation', 'unavailable')),
  -- The official evidence as copied: a reference or the text the service gave.
  evidence_reference TEXT CHECK (evidence_reference IS NULL OR length(evidence_reference) BETWEEN 1 AND 200),
  -- The member who recorded the check and vouches for it, from the session.
  checked_by TEXT NOT NULL REFERENCES users (id),
  -- When Flie stored it, from the server's clock.
  recorded_at TEXT NOT NULL,
  -- An answer from the service always comes with its evidence.
  CHECK (outcome = 'unavailable' OR evidence_reference IS NOT NULL)
) STRICT;

CREATE INDEX withholding_checks_company ON withholding_checks (company_number, checked_at);

-- After how many days a check shows as stale. An operating choice, not a legal period. One row
-- at most; without it the default of 7 days applies.
CREATE TABLE withholding_check_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  stale_after_days INTEGER NOT NULL CHECK (stale_after_days BETWEEN 1 AND 365),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;
