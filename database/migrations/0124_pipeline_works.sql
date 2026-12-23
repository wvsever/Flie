-- Migration 0124: works near a transport pipeline or a gas distribution pipe (BC27, ADR 0090).
-- Records the office types on a work order's ground-works record; every day is optional and no
-- plan, shift or start depends on one. The steps are those of the royal decree of 21 September
-- 1988, arts. 4 and 5: the operators notified through the central reporting point, the answers of
-- all of them, the start confirmed by phone, and the findings document signed.

ALTER TABLE work_order_ground_works
  ADD COLUMN near_pipeline INTEGER NOT NULL DEFAULT 0 CHECK (near_pipeline IN (0, 1));
ALTER TABLE work_order_ground_works
  ADD COLUMN operators_notified_on TEXT
  CHECK (operators_notified_on IS NULL OR length(operators_notified_on) = 10);
ALTER TABLE work_order_ground_works
  ADD COLUMN operators_answered_on TEXT
  CHECK (operators_answered_on IS NULL OR length(operators_answered_on) = 10);
ALTER TABLE work_order_ground_works
  ADD COLUMN start_confirmed_on TEXT
  CHECK (start_confirmed_on IS NULL OR length(start_confirmed_on) = 10);
ALTER TABLE work_order_ground_works
  ADD COLUMN findings_signed_on TEXT
  CHECK (findings_signed_on IS NULL OR length(findings_signed_on) = 10);

-- Near a natural gas distribution pipe: the page lists the steps of the Flemish government decree
-- of 29 May 2026, chapter 8, as information.
ALTER TABLE work_order_ground_works
  ADD COLUMN near_gas INTEGER NOT NULL DEFAULT 0 CHECK (near_gas IN (0, 1));

-- Whether the ready-to-start check notes ground works with no plans recorded as received (ADR 0069):
-- the company's own choice (owner, 23 December 2026), on as before until an administrator
-- switches it off.
ALTER TABLE company_choices
  ADD COLUMN ground_plans_note INTEGER NOT NULL DEFAULT 1 CHECK (ground_plans_note IN (0, 1));
ALTER TABLE company_choices ADD COLUMN ground_plans_note_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN ground_plans_note_changed_by TEXT REFERENCES users (id);
