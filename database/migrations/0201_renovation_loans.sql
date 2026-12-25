-- Migration 0201: a customer applies for a renovation loan (BC83, ADR 0148). A company choice, off
-- by default: the mark says something about a customer's finances. `sealed` holds the lender and the
-- days as one encrypted text (ADR 0153), so the database shows only that a quotation has a record.
-- Never an income or an amount. For administrators; goes three years after its last change, with
-- the customer's erasure, with the quotation, or when an administrator removes it.
CREATE TABLE renovation_loans (
  quotation_id TEXT PRIMARY KEY REFERENCES quotations (id) ON DELETE CASCADE,
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL CHECK (version >= 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX renovation_loans_updated ON renovation_loans (updated_at);
