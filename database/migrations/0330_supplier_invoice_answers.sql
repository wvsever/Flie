-- Migration 0330: what the company answered to a supplier's invoice (BC124, ADR 0226). Contested,
-- with the amount in dispute and the letter as it was sent, or nothing to object. One answer per
-- invoice; it goes with its invoice. Silence can count as proof between companies.
CREATE TABLE supplier_invoice_answers (
  invoice_id TEXT PRIMARY KEY REFERENCES supplier_invoices (id) ON DELETE CASCADE,
  answer TEXT NOT NULL CHECK (answer IN ('agreed', 'contested')),
  -- The day the letter was sent; null while it is a draft, which answers nothing yet.
  answered_on TEXT,
  -- With VAT, as the invoice asks it.
  disputed_cents INTEGER CHECK (disputed_cents IS NULL OR disputed_cents BETWEEN 1 AND 20000000000),
  letter TEXT CHECK (letter IS NULL OR length(letter) BETWEEN 1 AND 6000),
  -- The day the two agreed; from then on nothing is in dispute.
  solved_on TEXT,
  -- When it was first recorded as sent: credit notes set off later reduce what is in dispute.
  contested_at TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  CHECK ((answer = 'contested') = (disputed_cents IS NOT NULL)),
  CHECK ((answer = 'contested') = (letter IS NOT NULL)),
  CHECK (answer = 'contested' OR (answered_on IS NOT NULL AND solved_on IS NULL)),
  CHECK (solved_on IS NULL OR solved_on >= answered_on),
  CHECK ((contested_at IS NOT NULL) = (answer = 'contested' AND answered_on IS NOT NULL))
) STRICT;
