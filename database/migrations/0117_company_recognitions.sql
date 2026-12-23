-- Migration 0117: the company's contractor recognitions, and the category or subcategory a public
-- works contract falls under (BC31, ADR 0083). The office types both from its own papers: Flie
-- queries no official list and decides no category. A line is corrected by removing it and
-- recording it again. Company data, kept until an administrator removes it.
CREATE TABLE company_recognitions (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  -- A code of art. 4 of the royal decree of 26 September 1991, such as D or D13.
  category TEXT NOT NULL UNIQUE CHECK (length(category) BETWEEN 1 AND 3),
  class INTEGER NOT NULL CHECK (class BETWEEN 1 AND 8),
  register_number TEXT CHECK (register_number IS NULL OR length(register_number) BETWEEN 1 AND 40),
  provisional INTEGER NOT NULL CHECK (provisional IN (0, 1)),
  valid_until TEXT CHECK (valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  created_at TEXT NOT NULL,
  CHECK (provisional = 0 OR valid_until IS NOT NULL)
) STRICT;

ALTER TABLE public_contracts ADD COLUMN category TEXT
  CHECK (category IS NULL OR length(category) BETWEEN 1 AND 3);
