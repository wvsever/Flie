-- Migration 0358: money back on a vehicle's cost (BC45, ADR 0215 amendment): a garage's credit note
-- or an insurer's refund. The amount stays zero or more; `credit` is taken off the year's total.
-- NULL, on every line from before, is a cost.
ALTER TABLE vehicle_costs ADD COLUMN entry TEXT CHECK (entry IS NULL OR entry IN ('cost', 'credit'));
