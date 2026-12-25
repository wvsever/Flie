-- Migration 0270: what the authority accepted for a line of a claim's detailed statement (BC25,
-- ADR 0094), without VAT, when its record states another amount. Empty: no correction noted.
ALTER TABLE public_claim_lines ADD COLUMN accepted_cents INTEGER
  CHECK (accepted_cents BETWEEN -100000000000 AND 100000000000);
