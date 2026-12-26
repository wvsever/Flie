-- Migration 0273: where a tool was before (BC72, ADR 0138). The server writes a line when the
-- register's site or vehicle changes, and keeps the last fifty per tool. Company data: a place is a
-- site or a vehicle, never a person, and no line says who moved it. Deleted with its tool, and with
-- the site or vehicle it names.
CREATE TABLE tool_places (
  id TEXT PRIMARY KEY,
  tool_id TEXT NOT NULL REFERENCES tools (id) ON DELETE CASCADE,
  worksite_id TEXT REFERENCES worksites (id) ON DELETE CASCADE,
  vehicle_id TEXT REFERENCES vehicles (id) ON DELETE CASCADE,
  -- Since when, as the office typed it; null when it typed no day.
  placed_on TEXT,
  recorded_at TEXT NOT NULL,
  CHECK (worksite_id IS NULL OR vehicle_id IS NULL)
) STRICT;
CREATE INDEX tool_places_tool ON tool_places (tool_id, recorded_at);
CREATE INDEX tool_places_worksite ON tool_places (worksite_id);
CREATE INDEX tool_places_vehicle ON tool_places (vehicle_id);

-- What is known now is the first line of each tool.
INSERT INTO tool_places (id, tool_id, worksite_id, vehicle_id, placed_on, recorded_at)
SELECT id, id, worksite_id, vehicle_id, placed_on, updated_at FROM tools;
