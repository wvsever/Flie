-- Migration 0186: what customers paid on issued invoices, and the reminders the office sent (BC66,
-- ADR 0133). A company choice, off by default: a private customer's payments are personal data.
-- Everything about one invoice goes once the invoice and its last entry are older than the
-- company's years for payments (company_choices.payment_years). The invoice itself stays.
CREATE TABLE invoice_payment_entries (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  invoice_id TEXT NOT NULL REFERENCES invoices (id),
  --   payment: the customer paid. withheld: the customer paid this part to RSZ or the tax service.
  --   refund: the company paid back. reminder: the office sent one.
  kind TEXT NOT NULL CHECK (kind IN ('payment', 'withheld', 'refund', 'reminder')),
  happened_on TEXT NOT NULL CHECK (length(happened_on) = 10),
  -- Euro cents, always positive; a reminder has none.
  amount_cents INTEGER CHECK (amount_cents IS NULL OR amount_cents BETWEEN 1 AND 100000000000),
  -- How a reminder was sent; the term for a consumer runs from it.
  channel TEXT CHECK (channel IS NULL OR channel IN ('post', 'electronic')),
  recorded_at TEXT NOT NULL,
  CHECK ((kind = 'reminder') = (amount_cents IS NULL)),
  CHECK ((kind = 'reminder') = (channel IS NOT NULL))
) STRICT;

CREATE INDEX invoice_payment_entries_invoice ON invoice_payment_entries (invoice_id, happened_on);

-- What the office knows about collecting one invoice. No row: nothing was said yet.
CREATE TABLE invoice_collections (
  invoice_id TEXT PRIMARY KEY REFERENCES invoices (id),
  customer_kind TEXT NOT NULL
    CHECK (customer_kind IN ('unknown', 'consumer', 'business', 'authority')),
  -- The day the customer disputed it; no reminder is proposed while it is set.
  disputed_since TEXT CHECK (disputed_since IS NULL OR length(disputed_since) = 10),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;
