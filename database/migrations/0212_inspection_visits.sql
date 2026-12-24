-- Migration 0212: visits by an inspectorate and what follows them (BC92, ADR 0159). A company
-- choice, off by default. What was asked, letters about a fine and an order to stop the work can
-- say something about an offence, so every fact of a visit is one encrypted text (ADR 0153).
-- Outside it are only the site, which decides which supervisor sees the repairs, the day the visit
-- was closed, which the keeping period counts from, and the version.
-- A closed visit goes with its photos after the years on Company choices, or when an administrator
-- removes it; so does an open one whose site was archived that long ago.
CREATE TABLE inspection_visits (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  closed_on TEXT CHECK (closed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX inspection_visits_site ON inspection_visits (worksite_id);
CREATE INDEX inspection_visits_closed ON inspection_visits (closed_on);

-- Photos of a repair or of the paper follow the work-order photo rules (ADR 0010) and count in the
-- same storage budget, but stay as long as their visit. Each is encrypted before it is
-- written to the bucket, since it can show a person or the paper of an order; size_bytes and sha256
-- are those of the photo itself.
CREATE TABLE inspection_visit_photos (
  id TEXT PRIMARY KEY,
  visit_id TEXT NOT NULL REFERENCES inspection_visits (id),
  -- The line of the visit it shows, an id the browser chose; null for a paper of the visit.
  line_id TEXT CHECK (length(line_id) = 36),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL
) STRICT;
CREATE INDEX inspection_visit_photos_visit ON inspection_visit_photos (visit_id, created_at);
CREATE INDEX inspection_visit_photos_reserved ON inspection_visit_photos (state, created_at);
