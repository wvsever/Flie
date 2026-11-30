-- Migration 0024: retention of official attendance submissions (BE2, ADR 0017). NULL until an
-- administrator chooses it, and while it is NULL no submission is deleted. Only settled
-- submissions (received or rejected) are ever deleted; an unknown outcome stays until settled.
ALTER TABLE retention_policy ADD COLUMN official_submission_years INTEGER
  CHECK (official_submission_years IS NULL OR official_submission_years BETWEEN 1 AND 30);

CREATE INDEX official_submissions_settled ON official_submissions (updated_at)
  WHERE state IN ('received', 'rejected');

-- The administrator's day view reads submissions by registration day, and every unsettled one.
CREATE INDEX official_submissions_date ON official_submissions (registration_date);
CREATE INDEX official_submissions_unsettled ON official_submissions (created_at)
  WHERE state NOT IN ('received', 'rejected');
