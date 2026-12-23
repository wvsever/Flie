-- Migration 0122: private-customer contract checks on a quotation (BC24, ADR 0087).
-- Administrators only. The office types what it knows about the contract a quotation leads to; the
-- browser works out the advice from versioned rules. No rule reads these facts on the server, and
-- nothing is refused, filed or paid. Null means not recorded (unknown). No customer's name.

-- The company's ten-year liability insurance, as every contractual document names it (Act of
-- 31 May 2017, art. 12, § 1/1).
CREATE TABLE liability_insurance (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  insurer_name TEXT NOT NULL CHECK (length(insurer_name) BETWEEN 1 AND 120),
  -- Text: an insurer from another EEA state may have no Belgian enterprise number.
  insurer_number TEXT NOT NULL CHECK (length(insurer_number) BETWEEN 1 AND 30),
  policy_number TEXT NOT NULL CHECK (length(policy_number) BETWEEN 1 AND 60),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE quotation_contract_checks (
  quotation_id TEXT PRIMARY KEY REFERENCES quotations (id),
  -- Each yes, no or "ask the adviser".
  breyne TEXT CHECK (breyne IS NULL OR breyne IN ('yes', 'no', 'adviser')),
  architect_required TEXT CHECK (architect_required IS NULL
    OR architect_required IN ('yes', 'no', 'adviser')),
  off_premises TEXT CHECK (off_premises IS NULL OR off_premises IN ('yes', 'no', 'adviser')),
  -- A new building or the substantial conversion of an existing one.
  new_or_converted TEXT CHECK (new_or_converted IS NULL
    OR new_or_converted IN ('yes', 'no', 'adviser')),
  -- {"owner": "present", "subsidies": "missing", ...}, checked by the server.
  breyne_items TEXT NOT NULL DEFAULT '{}'
    CHECK (json_valid(breyne_items) AND json_type(breyne_items) = 'object'),
  -- Euro cents, tax included.
  deposit_cents INTEGER CHECK (deposit_cents IS NULL OR deposit_cents BETWEEN 0 AND 10000000000),
  works_done_cents INTEGER CHECK (works_done_cents IS NULL
    OR works_done_cents BETWEEN 0 AND 10000000000),
  asked_cents INTEGER CHECK (asked_cents IS NULL OR asked_cents BETWEEN 0 AND 10000000000),
  -- Which proof art. 12 of the Breyne Act asks: a 5% deposit, or a completion guarantee.
  guarantee TEXT CHECK (guarantee IS NULL OR guarantee IN ('deposit', 'completion')),
  certificate_given_on TEXT CHECK (certificate_given_on IS NULL OR length(certificate_given_on) = 10),
  signed_on TEXT CHECK (signed_on IS NULL OR length(signed_on) = 10),
  condition_met_on TEXT CHECK (condition_met_on IS NULL OR length(condition_met_on) = 10),
  guarantee_proof_on TEXT CHECK (guarantee_proof_on IS NULL OR length(guarantee_proof_on) = 10),
  provisional_on TEXT CHECK (provisional_on IS NULL OR length(provisional_on) = 10),
  first_release_on TEXT CHECK (first_release_on IS NULL OR length(first_release_on) = 10),
  final_on TEXT CHECK (final_on IS NULL OR length(final_on) = 10),
  second_release_on TEXT CHECK (second_release_on IS NULL OR length(second_release_on) = 10),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;
