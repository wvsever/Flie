-- Migration 0041: progress photos the office shares with a project's customers (BC18 slice 3,
-- ADR 0029). An administrator marks a stored work-order photo as shared; customers with access
-- to the project, and holders of a working read-only link, see it. One row per shared photo.
-- The project is recorded when the photo is shared, and a customer sees the photo only while
-- the photo's site still belongs to that project. A share row is deleted in the same batch as
-- its photo (photo retention, work-order retention, erasure of the uploader) and on unsharing.
CREATE TABLE shared_photos (
  photo_id TEXT PRIMARY KEY REFERENCES work_order_photos (id),
  project_id TEXT NOT NULL REFERENCES projects (id),
  shared_by TEXT NOT NULL REFERENCES users (id),
  shared_at TEXT NOT NULL
) STRICT;

CREATE INDEX shared_photos_project ON shared_photos (project_id, shared_at);
