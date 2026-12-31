-- Migration 0354: what came back earlier, when a line of own equipment abroad comes back in parts
-- (BC122, ADR 0249 amendment), as '2027-02-10: 2; 2027-02-20: 1'. The day and quantity already on the
-- line stay the last day and all that came back so far, so the previous Worker reads them as before.
ALTER TABLE equipment_abroad ADD COLUMN earlier_returns TEXT
  CHECK (earlier_returns IS NULL OR length(earlier_returns) BETWEEN 13 AND 400);
