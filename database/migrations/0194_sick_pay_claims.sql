-- Migration 0194: certificates sent and refunds received per sick worker (ADR 0141, builds on BC50),
-- as a company choice that is off by default. That someone was ill is health data (GDPR, art. 9),
-- so there is no column for the illness, its length, a doctor, a file, an amount or free text.
--   kind: which term of art. 6 of the PC 124 agreement of 20 April 2023 applies.
--   outcome: how it ended; 'not-asked' means the office decided to ask no refund.
-- Personal data: in the person's data export, deleted on erasure with its audit events (ADR 0013),
-- and past the years on Company choices, which run also while the choice is off.
CREATE TABLE sick_pay_claims (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  first_day TEXT NOT NULL CHECK (first_day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  kind TEXT NOT NULL CHECK (kind IN ('certificate', 'specialist', 'one-day')),
  sent_on TEXT CHECK (sent_on >= first_day),
  confirmed_on TEXT CHECK (confirmed_on >= sent_on),
  outcome TEXT CHECK (outcome IN ('refunded', 'refused', 'not-asked')),
  outcome_on TEXT CHECK (outcome_on >= first_day),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (worker_id, first_day),
  CHECK (confirmed_on IS NULL OR sent_on IS NOT NULL),
  CHECK ((outcome IS NULL) = (outcome_on IS NULL)),
  CHECK (outcome IS NULL OR outcome = 'not-asked' OR sent_on IS NOT NULL)
) STRICT;
CREATE INDEX sick_pay_claims_day ON sick_pay_claims (first_day);
