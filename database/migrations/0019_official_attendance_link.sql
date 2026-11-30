-- Migration 0019: the official Check In and Out at Work link of a worksite (BE2, first slice;
-- decision D-bc8847cb-6945-48fe-90cf-5231e77fe3f3). The declaring contractor receives it with
-- the declaration of works. Flie only opens it; it sends nothing and stores no result. The
-- application accepts only an HTTPS address on the government service's host.
ALTER TABLE worksites ADD COLUMN official_attendance_url TEXT
  CHECK (official_attendance_url IS NULL OR (length(official_attendance_url) <= 500
    AND official_attendance_url LIKE 'https://%'));
