-- Migration 0083: the joint committee the company's social secretariat uses, per staff group and
-- from a date (BC29, ADR 0050). Company settings, not facts about a person: no worker or
-- engagement is named. Flie decides no committee, reads no RSZ data and refuses nothing because of
-- a value here; the browser uses the values only to word advice. Added and removed by
-- administrators, each with an audit event.
--   staff_group: 'manual' (workers who mainly do manual work) or 'other' (other staff).
--   committee: the number as the social secretariat writes it, such as 124 or 149.01; null records
--     from that date that the company does not know or no longer states a committee.
CREATE TABLE joint_committees (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  staff_group TEXT NOT NULL CHECK (staff_group IN ('manual', 'other')),
  committee TEXT CHECK (committee IS NULL OR (length(committee) BETWEEN 1 AND 6
    AND (committee GLOB '[1-9]' OR committee GLOB '[1-9][0-9]' OR committee GLOB '[1-9][0-9][0-9]'
      OR committee GLOB '[1-9][0-9][0-9].[0-9][0-9]'))),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  created_at TEXT NOT NULL
) STRICT;

-- One value per staff group and start date: a later value from the same day replaces nothing.
CREATE UNIQUE INDEX joint_committees_group_start ON joint_committees (staff_group, starts_on);
