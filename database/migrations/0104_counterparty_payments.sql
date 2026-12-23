-- Migration 0104: payments to counterparties, recorded by hand (BC3, ADR 0053 amendment accepted by
-- the owner on 23 December 2026). An administrator records that the company paid a counterparty: its
-- company number, the day, the amount and optionally the invoice reference. Flie pays nothing,
-- blocks nothing and computes no amount to withhold. (Migration 0101 is taken by another change.)
--
-- A payment is one or more entries with the same payment_id: revision 1 as first recorded, and each
-- correction as the next revision. The highest revision counts; an amount of 0 in a correction says
-- that the payment was not made. No entry is ever changed. A payment to a sole trader is personal
-- data, so all revisions of a payment go together: after the company's own number of years
-- (company_choices.payment_years), or when an administrator deletes every payment to one company.
CREATE TABLE counterparty_payments (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  -- The id of the payment's first entry; its own id for that entry.
  payment_id TEXT NOT NULL,
  revision INTEGER NOT NULL CHECK (revision >= 1),
  -- A Belgian company number, 10 digits, checked with its mod-97 check digits by the server.
  company_number TEXT NOT NULL CHECK (length(company_number) = 10
    AND company_number GLOB '[01][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]'),
  -- The company's local day of the payment, as the person typed it.
  paid_on TEXT NOT NULL CHECK (paid_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 0 AND 10000000000),
  invoice_reference TEXT CHECK (invoice_reference IS NULL OR length(invoice_reference) BETWEEN 1 AND 100),
  -- The withholding check that counted on that day when this entry was recorded: the company's
  -- latest one consulted on or before it. Null when there was none. Kept while an entry names it.
  check_id TEXT REFERENCES withholding_checks (id),
  -- The member who recorded the entry, from the session, and the server's clock.
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  UNIQUE (payment_id, revision),
  CHECK ((revision = 1) = (payment_id = id)),
  CHECK (revision > 1 OR amount_cents > 0)
) STRICT;

CREATE INDEX counterparty_payments_company ON counterparty_payments (company_number, paid_on);
-- The nightly run looks for the oldest payments, a few at a time.
CREATE INDEX counterparty_payments_paid_on ON counterparty_payments (paid_on);
-- Whether a check is still named by a payment.
CREATE INDEX counterparty_payments_check ON counterparty_payments (check_id);

-- How many years the company keeps a payment, its own choice beside the years for checks: 1 to 30,
-- 7 by default. Flie knows of no law that sets a period for this record.
ALTER TABLE company_choices ADD COLUMN payment_years INTEGER NOT NULL DEFAULT 7
  CHECK (payment_years BETWEEN 1 AND 30);
ALTER TABLE company_choices ADD COLUMN payments_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN payments_changed_by TEXT REFERENCES users (id);
