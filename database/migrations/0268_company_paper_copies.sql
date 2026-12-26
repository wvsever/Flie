-- Migration 0268: every copy sent of a company paper, not only the last one (BC67, ADR 0137).
CREATE TABLE company_paper_copies (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  paper_id TEXT NOT NULL REFERENCES company_papers (id) ON DELETE CASCADE,
  sent_to TEXT NOT NULL CHECK (length(sent_to) BETWEEN 1 AND 160),
  -- Null: the office did not note the day.
  sent_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX company_paper_copies_paper ON company_paper_copies (paper_id);

-- The one copy a paper could hold becomes its first line, under the paper's own id. The old columns
-- stay for the previous Worker; nothing reads or writes them any more.
INSERT INTO company_paper_copies (id, paper_id, sent_to, sent_on, created_at, updated_at)
SELECT id, id, COALESCE(sent_to, '?'), sent_on, updated_at, updated_at
FROM company_papers WHERE sent_to IS NOT NULL OR sent_on IS NOT NULL;
