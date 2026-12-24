-- Migration 0113: the amounts withheld from a payment to a counterparty (BC34, ADR 0073
-- amendment). They belong to the entry: a correction carries its own, and they go when the payment
-- goes. All three are null when the office recorded nothing about withholding, which is not the
-- same as 0, "nothing withheld". Flie withholds and pays nothing.
ALTER TABLE counterparty_payments ADD COLUMN withheld_rsz_cents INTEGER
  CHECK (withheld_rsz_cents BETWEEN 0 AND 10000000000);
ALTER TABLE counterparty_payments ADD COLUMN withheld_tax_cents INTEGER
  CHECK (withheld_tax_cents BETWEEN 0 AND 10000000000
    AND (withheld_tax_cents IS NULL) = (withheld_rsz_cents IS NULL));
ALTER TABLE counterparty_payments ADD COLUMN withheld_rsvz_cents INTEGER
  CHECK (withheld_rsvz_cents BETWEEN 0 AND 10000000000
    AND (withheld_rsvz_cents IS NULL) = (withheld_rsz_cents IS NULL));
