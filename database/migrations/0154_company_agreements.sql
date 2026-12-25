-- Migration 0154: collective agreements a company adds to the list Flie ships (BC30, ADR 0074
-- amendment of 24 December 2026), such as its own company agreement. The office types them from
-- the agreement; Flie looks nothing up and no rule reads them. A line is corrected by removing it
-- and recording it again. Company data, kept until an administrator removes it.
CREATE TABLE company_agreements (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  -- The whole registration number, such as 123456/CO/124; null while none is known.
  number TEXT UNIQUE CHECK (number IS NULL OR length(number) BETWEEN 1 AND 40),
  concluded_on TEXT NOT NULL
    CHECK (concluded_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The last day; null for an agreement without an end date.
  ends_on TEXT CHECK (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The Gazette notice of the deposit (Act of 5 December 1968, art. 25).
  notice_on TEXT CHECK (notice_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The royal decree making it generally binding (the same Act, art. 28): both days or neither.
  decree_signed_on TEXT
    CHECK (decree_signed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  decree_published_on TEXT
    CHECK (decree_published_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  created_at TEXT NOT NULL,
  CHECK (ends_on IS NULL OR ends_on >= starts_on),
  CHECK ((decree_signed_on IS NULL) = (decree_published_on IS NULL)),
  CHECK (decree_signed_on IS NULL OR decree_published_on >= decree_signed_on)
) STRICT;
