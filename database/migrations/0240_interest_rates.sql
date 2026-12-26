-- Migration 0240: official rates of interest on a late payment that a company typed because its
-- version of Flie does not know them yet (BC66, BC68, ADR 0177). Never a customer's own rate.
CREATE TABLE interest_rates (
  -- commercial: the rate of the Act of 2 August 2002, set twice a year. legal: the legal rate in
  -- civil matters, set once a year.
  kind TEXT NOT NULL CHECK (kind IN ('commercial', 'legal')),
  -- The first day of the half year or year it holds for.
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-0[17]-01'),
  -- Hundredths of a percent a year: 1050 is 10.5%.
  rate_bp INTEGER NOT NULL CHECK (rate_bp BETWEEN 1 AND 5000),
  updated_at TEXT NOT NULL,
  PRIMARY KEY (kind, starts_on),
  CHECK (kind = 'commercial' OR substr(starts_on, 6, 2) = '01')
) STRICT;
