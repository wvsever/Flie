-- Migration 0341: work that asks for a competent person (BC102, ADR 0237), a company choice that is
-- off by default. Who is competent for what is in sealed_worker_records (migration 0320).

-- What the office ticked on a work order. 'dust' is used by the dust instruction (BC94, ADR 0238).
CREATE TABLE work_order_risks (
  work_order_id TEXT NOT NULL REFERENCES work_orders (id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('demolition', 'formwork', 'structure', 'scaffold', 'dust')),
  -- The subcontractor's own person supervises, or did the instruction: then nothing is asked.
  by_subcontractor INTEGER NOT NULL DEFAULT 0 CHECK (by_subcontractor IN (0, 1)),
  -- The last day of this work, when it goes on after the order's planned day.
  last_on TEXT CHECK (last_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- For a scaffold: after how many days the office wants a new inspection; the law gives none.
  repeat_days INTEGER CHECK (repeat_days BETWEEN 1 AND 90),
  updated_at TEXT NOT NULL,
  PRIMARY KEY (work_order_id, kind),
  CHECK (kind = 'scaffold' OR repeat_days IS NULL)
) STRICT;
CREATE INDEX work_order_risks_last ON work_order_risks (last_on);

-- A scaffold inspected on a site. The result and the remark are only in `sealed` (ADR 0153);
-- beside them stands what finding and deleting a record needs.
CREATE TABLE scaffold_inspections (
  -- Chosen by the phone, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id) ON DELETE CASCADE,
  -- Who inspected it.
  recorded_by TEXT NOT NULL REFERENCES users (id),
  inspected_on TEXT NOT NULL CHECK (inspected_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX scaffold_inspections_site ON scaffold_inspections (worksite_id, inspected_on);
CREATE INDEX scaffold_inspections_recorded_by ON scaffold_inspections (recorded_by);
CREATE INDEX scaffold_inspections_day ON scaffold_inspections (inspected_on);
