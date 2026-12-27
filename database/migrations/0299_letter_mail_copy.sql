-- Migration 0299: a letter can also go to one second address, as a visible copy (ADR 0190 amendment).
-- Null for every earlier letter, and what the previous Worker writes: that one sends no copies.
ALTER TABLE letter_mails ADD COLUMN copy_to TEXT
  CHECK (copy_to IS NULL OR (length(copy_to) BETWEEN 3 AND 254 AND copy_to <> recipient));
-- For a customer's export and erasure.
CREATE INDEX letter_mails_copy ON letter_mails (copy_to) WHERE copy_to IS NOT NULL;
