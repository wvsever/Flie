-- Migration 0045: municipal and road-authority permits per site, recorded by hand (BC16, ADR 0035).
-- An administrator records what a municipality or road authority issued for a site, such as
-- occupying the public road with a container, scaffold or crane: the kind, who issued it, the
-- reference, the days it is valid and its conditions. Never a copy of the document, and Flie
-- requests no permit and decides no permit duty. A permit is extended by changing its last day,
-- and removed when it was recorded by mistake; each change is audited without the values.
CREATE TABLE site_permits (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  kind TEXT NOT NULL CHECK (kind IN (
    'container', 'scaffold', 'crane', 'parking-ban', 'road-closure', 'other')),
  -- The name of another kind of permit.
  label TEXT CHECK (label IS NULL OR length(label) BETWEEN 1 AND 60),
  -- The municipality or road authority that issued it, in the company's words.
  authority TEXT NOT NULL CHECK (length(authority) BETWEEN 1 AND 80),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  valid_from TEXT NOT NULL CHECK (valid_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  valid_until TEXT NOT NULL CHECK (valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND valid_until >= valid_from),
  -- The conditions the permit sets, such as hours or signage, as the office copied them.
  conditions TEXT CHECK (conditions IS NULL OR length(conditions) BETWEEN 1 AND 500),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((kind = 'other') = (label IS NOT NULL))
) STRICT;

CREATE INDEX site_permits_worksite ON site_permits (worksite_id, valid_until);

-- How many days before a permit's last day the Overview reminds the office. One row at most;
-- without it the default of 14 days applies.
CREATE TABLE site_permit_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  reminder_days INTEGER NOT NULL CHECK (reminder_days BETWEEN 1 AND 90),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;
