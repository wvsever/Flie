-- Migration 0027: versioned payroll mappings (E2, second slice). See docs/adr/0021-payroll-mappings.md.
-- Each version maps Flie's kinds of hours (approved working time and each absence category) to
-- the codes the company's payroll provider uses. Versions are never changed or deleted; a new one
-- takes effect from a later Monday. No personal data: who saved a version is in audit_events.
CREATE TABLE payroll_mappings (
  version INTEGER PRIMARY KEY CHECK (version >= 1),
  -- A Monday; strictly later than every earlier version's, so the version in force is unique.
  effective_from TEXT NOT NULL UNIQUE,
  format_name TEXT NOT NULL CHECK (length(format_name) BETWEEN 1 AND 60),
  -- JSON object: kind -> code or null, for 'worked' and every absence category.
  codes TEXT NOT NULL CHECK (json_valid(codes)),
  -- The client's mutation id, so a replayed save finds its version.
  mutation_id TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
) STRICT;

-- A payroll week reads the approved absence days between two dates.
CREATE INDEX absence_request_days_date ON absence_request_days (day_date);
