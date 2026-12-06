-- Migration 0075: an absence the administrator plans may be marked as a catch-up rest day
-- (BC22, ADR 0044 amendment of 6 December 2026). The working-time ledger counts such a day, and
-- an approved compensatory-rest request, as rest granted for Sunday or public-holiday work. The
-- mark changes no payroll kind: a planned absence still has no category, so the payroll file is
-- unchanged. Existing absences are not marked.
ALTER TABLE absences ADD COLUMN catch_up_rest INTEGER NOT NULL DEFAULT 0
  CHECK (catch_up_rest IN (0, 1));
