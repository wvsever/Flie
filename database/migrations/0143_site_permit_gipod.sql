-- Migration 0143: an optional GIPOD reference and two optional days per site permit (BC16, ADR 0036
-- amendment of 23 December 2026; Flemish GIPOD decree of 4 April 2014, arts. 9 and 11/1, and
-- government decree of 9 December 2016, arts. 3/1, 3/4 and 3/7). The office types them for a permit
-- on the road of a Flemish site. Flie counts no term from them, and an empty one warns of nothing.
ALTER TABLE site_permits ADD COLUMN gipod_reference TEXT
  CHECK (gipod_reference IS NULL OR length(gipod_reference) BETWEEN 1 AND 40);
ALTER TABLE site_permits ADD COLUMN gipod_requested_on TEXT
  CHECK (gipod_requested_on IS NULL
    OR gipod_requested_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE site_permits ADD COLUMN gipod_entered_on TEXT
  CHECK (gipod_entered_on IS NULL
    OR gipod_entered_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
