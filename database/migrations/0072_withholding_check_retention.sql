-- Migration 0072: the nightly retention run deletes withholding checks once the years the company
-- chose on Company choices have passed (ADR 0045 follow-up, 6 December 2026). It looks for the
-- oldest checks by when they were consulted, a few at a time; this index lets it read only those
-- rows, however many checks the company keeps, so the night stays within the row guard.
CREATE INDEX withholding_checks_checked_at ON withholding_checks (checked_at);
