-- Migration 0178: the dates of a public tender, on the quotation that prices it (BC58, ADR 0126).
-- Administrators only. The office types what the invitation and the authority's letters say; the
-- browser works out every last day from versioned rules. No rule on the server reads these facts,
-- and nothing is filed, sent or refused. Null means not recorded. No person's name.
CREATE TABLE quotation_tenders (
  quotation_id TEXT PRIMARY KEY REFERENCES quotations (id),
  authority TEXT NOT NULL CHECK (length(authority) BETWEEN 1 AND 120),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  procedure TEXT NOT NULL CHECK (procedure IN ('open', 'restricted', 'competitive-negotiated',
    'simplified-negotiated', 'negotiated-without-notice', 'unknown')),
  -- The last day on which the authority receives tenders.
  closes_on TEXT CHECK (closes_on IS NULL OR length(closes_on) = 10),
  -- Euro cents, without VAT.
  estimate_cents INTEGER CHECK (estimate_cents IS NULL
    OR estimate_cents BETWEEN 0 AND 100000000000),
  -- How long the tender binds: 90 days unless the documents say otherwise.
  binding_days INTEGER NOT NULL DEFAULT 90 CHECK (binding_days BETWEEN 1 AND 3650),
  -- Whether the tender documents themselves apply the article on price questions.
  price_check TEXT NOT NULL DEFAULT 'unknown' CHECK (price_check IN ('yes', 'no', 'unknown')),
  -- The date of the authority's letter that questions a price, and the days it gives.
  price_question_on TEXT CHECK (price_question_on IS NULL OR length(price_question_on) = 10),
  price_answer_days INTEGER NOT NULL DEFAULT 12 CHECK (price_answer_days BETWEEN 1 AND 365),
  price_answered_on TEXT CHECK (price_answered_on IS NULL OR length(price_answered_on) = 10),
  -- The day the authority sent the news that the tender was not chosen.
  refused_on TEXT CHECK (refused_on IS NULL OR length(refused_on) = 10),
  award_cents INTEGER CHECK (award_cents IS NULL OR award_cents BETWEEN 0 AND 100000000000),
  reasons_asked_on TEXT CHECK (reasons_asked_on IS NULL OR length(reasons_asked_on) = 10),
  -- The day the authority sent its reasons.
  reasons_sent_on TEXT CHECK (reasons_sent_on IS NULL OR length(reasons_sent_on) = 10),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;
