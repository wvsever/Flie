-- Migration 0089: the invoice archive counts from the later of the year a receipt was paid and
-- the year it was sent in (ADR 0037 note of 8 December 2026, owner decision
-- D-470ba215-7ab8-42d4-859a-212bd28412c4). VAT Code art. 60 § 3 keeps an invoice seven years
-- from 1 January of the year after its date of issue; Flie does not record that date, and an
-- invoice cannot be dated after Flie received it, so the later of the two years never ends the
-- archive too early. The year sent in is read from the UTC timestamp moved 14 hours ahead, the
-- largest time-zone offset, so a receipt sent in on 1 January local time counts as that year.
-- Only rows whose last day would grow change; a day already stored is never shortened.
UPDATE expense_receipts
SET archive_until = printf('%04d-12-31',
  max(CAST(substr(spent_on, 1, 4) AS INTEGER),
      CAST(strftime('%Y', COALESCE(submitted_at, created_at), '+14 hours') AS INTEGER)) + 7)
WHERE archive_until IS NOT NULL
  AND printf('%04d-12-31',
    max(CAST(substr(spent_on, 1, 4) AS INTEGER),
        CAST(strftime('%Y', COALESCE(submitted_at, created_at), '+14 hours') AS INTEGER)) + 7)
    > archive_until;
