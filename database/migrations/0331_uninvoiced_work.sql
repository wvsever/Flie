-- Migration 0331: finished work not invoiced yet (BC96, ADR 0227). The list itself is worked out
-- from what is recorded; only this is stored: work of a project that will not be invoiced, and why.
-- One line per project and kind of work; no name of a worker or customer.
CREATE TABLE uninvoiced_dismissals (
  project_id TEXT NOT NULL REFERENCES projects (id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('hours', 'material', 'work-orders', 'extras', 'contract', 'maintenance')),
  -- Work up to and including this day; null for all of it, also what is still to come.
  through TEXT CHECK (through IS NULL OR through GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  reason TEXT NOT NULL CHECK (length(reason) BETWEEN 1 AND 200),
  updated_at TEXT NOT NULL,
  PRIMARY KEY (project_id, kind)
) STRICT;
-- Both lists start from recent work, whatever its order or project.
CREATE INDEX work_order_materials_booked ON work_order_materials (booked_at);
CREATE INDEX purchase_deliveries_day ON purchase_deliveries (delivered_on);
