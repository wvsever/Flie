-- Migration 0158: a written notice from the social inspection that a company working for yours
-- seriously fails to pay wages (BC46, ADR 0098). Wage Protection Act of 12 April 1965, arts. 35/1
-- to 35/6. The office records the company, the days and a reference. The inspector's list of
-- workers and wages is not stored, and no worked-out day is.
--   liability_from, liability_until: the period as the notice itself names it.
--   posted_on: the day a copy was put up where the works are done (art. 35/4).
CREATE TABLE wage_notices (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  company_name TEXT NOT NULL CHECK (length(company_name) BETWEEN 1 AND 120),
  company_number TEXT CHECK (company_number IS NULL OR (length(company_number) = 10
    AND company_number NOT GLOB '*[^0-9]*')),
  received_on TEXT NOT NULL CHECK (received_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  liability_from TEXT CHECK (liability_from IS NULL OR liability_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  liability_until TEXT CHECK (liability_until IS NULL OR liability_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  posted_on TEXT CHECK (posted_on IS NULL OR posted_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;
