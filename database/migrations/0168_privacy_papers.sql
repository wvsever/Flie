-- Migration 0168: what the company adds to its privacy papers (BC63, ADR 0119): the draft record of
-- processing (GDPR art. 30) and the notices (arts. 13 and 14) the browser writes from the
-- installation's own settings. One row.
--   answers: JSON of the blanks Flie cannot fill (contact, legal basis per kind of record,
--     transfers, own measures), as typed by an administrator.
--   draft_settings: JSON of the settings the last kept draft was made from; null before the first.
CREATE TABLE privacy_papers (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  answers TEXT NOT NULL CHECK (json_valid(answers)),
  draft_settings TEXT CHECK (draft_settings IS NULL OR json_valid(draft_settings)),
  drafted_at TEXT,
  drafted_by TEXT REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  CHECK ((draft_settings IS NULL) = (drafted_at IS NULL))
) STRICT;
