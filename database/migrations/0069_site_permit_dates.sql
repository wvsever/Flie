-- Migration 0069: three optional dates per site permit and the crew's view on Today (BC16, the
-- ADR 0036 amendment of 5 December 2026). The office types when the permit's notice was posted,
-- when the start letter was sent and the day the works must start by, for its own follow-up.
-- Flie counts no legal term from them and nothing depends on them; an empty date warns of
-- nothing. Existing permits keep every value and have none of the three.
ALTER TABLE site_permits ADD COLUMN notice_posted_on TEXT
  CHECK (notice_posted_on IS NULL OR notice_posted_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE site_permits ADD COLUMN start_letter_sent_on TEXT
  CHECK (start_letter_sent_on IS NULL OR start_letter_sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE site_permits ADD COLUMN must_start_by TEXT
  CHECK (must_start_by IS NULL OR must_start_by GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
