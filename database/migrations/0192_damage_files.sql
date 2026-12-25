-- Migration 0192: a file per damage or theft, for the insurer (BC73, ADR 0139). Suspects and health
-- have no column, and the page asks not to type them.
CREATE TABLE damage_files (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('damage', 'theft', 'vandalism', 'weather', 'other')),
  happened_on TEXT NOT NULL,
  -- The company's local clock time, when known.
  happened_at TEXT CHECK (happened_at IS NULL OR happened_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  place TEXT NOT NULL CHECK (length(place) BETWEEN 1 AND 160),
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 1500),
  worksite_id TEXT REFERENCES worksites (id) ON DELETE SET NULL,
  vehicle_id TEXT REFERENCES vehicles (id) ON DELETE SET NULL,
  tool_id TEXT REFERENCES tools (id) ON DELETE SET NULL,
  -- The policy, from the company's papers (BC67); a file may have none.
  paper_id TEXT REFERENCES company_papers (id) ON DELETE SET NULL,
  police_reference TEXT CHECK (police_reference IS NULL OR length(police_reference) BETWEEN 1 AND 60),
  claim_number TEXT CHECK (claim_number IS NULL OR length(claim_number) BETWEEN 1 AND 60),
  -- The last day to tell the insurer, from the term the policy names, and the day it was done.
  report_by TEXT CHECK (report_by IS NULL OR report_by >= happened_on),
  reported_on TEXT CHECK (reported_on IS NULL OR reported_on >= happened_on),
  -- The last day to answer the insurer's open question; emptied once answered.
  answer_by TEXT CHECK (answer_by IS NULL OR answer_by >= happened_on),
  estimated_cents INTEGER CHECK (estimated_cents IS NULL OR estimated_cents BETWEEN 0 AND 10000000000),
  own_share_cents INTEGER CHECK (own_share_cents IS NULL OR own_share_cents BETWEEN 0 AND 10000000000),
  paid_cents INTEGER CHECK (paid_cents IS NULL OR paid_cents BETWEEN 0 AND 10000000000),
  closed_on TEXT CHECK (closed_on IS NULL OR closed_on >= happened_on),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX damage_files_worksite ON damage_files (worksite_id);
CREATE INDEX damage_files_vehicle ON damage_files (vehicle_id);
CREATE INDEX damage_files_tool ON damage_files (tool_id);
CREATE INDEX damage_files_paper ON damage_files (paper_id);

-- Its photos, private in the bucket (damage/<uuid>) and in the photo budget. They stay as long as
-- the file, not the shorter period of photos of work.
CREATE TABLE damage_photos (
  id TEXT PRIMARY KEY,
  file_id TEXT NOT NULL REFERENCES damage_files (id),
  -- Written before the photo, so a stored photo never exists without its row; readable once
  -- stored_at is set.
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/jpeg', 'image/webp')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 0),
  stored_at TEXT,
  created_at TEXT NOT NULL
) STRICT;
CREATE INDEX damage_photos_file ON damage_photos (file_id);
