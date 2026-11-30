-- T3 remainder: every approval of a week is kept as its own record. The
-- application never updates the snapshot columns or deletes a row; reopening
-- only fills in who reopened that approval, when and why, once.
CREATE TABLE timesheet_approvals (
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  week_start TEXT NOT NULL,
  sequence INTEGER NOT NULL CHECK (sequence >= 1),
  revision TEXT NOT NULL,
  snapshot TEXT NOT NULL CHECK (json_valid(snapshot)),
  approved_by TEXT REFERENCES users (id),
  approved_at TEXT NOT NULL,
  reopened_by TEXT REFERENCES users (id),
  reopened_at TEXT,
  reopen_reason TEXT CHECK (reopen_reason IS NULL OR length(reopen_reason) <= 500),
  UNIQUE (worker_id, week_start, sequence)
) STRICT;

-- Weeks approved before this migration become their first recorded approval.
INSERT INTO timesheet_approvals (id, worker_id, week_start, sequence, revision, snapshot, approved_by, approved_at)
SELECT lower(hex(randomblob(16))), worker_id, week_start, 1, revision, snapshot, approved_by, approved_at
FROM timesheets
WHERE state = 'approved' AND snapshot IS NOT NULL AND approved_at IS NOT NULL;
