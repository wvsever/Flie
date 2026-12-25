-- BC53, ADR 0199: an administrator's mark that an approved week was given to payroll. It stands on
-- the approval itself: a week that is reopened and approved again is a new approval without a
-- mark, and the mark is exported, kept and deleted with that approval. NULL: not marked, which
-- says nothing about a company that does not use the mark.
ALTER TABLE timesheet_approvals ADD COLUMN payroll_given_at TEXT;

CREATE INDEX timesheet_approvals_payroll_given ON timesheet_approvals (week_start)
  WHERE payroll_given_at IS NOT NULL;
