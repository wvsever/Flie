-- Migration 0078: an approved compensatory-rest request may be marked as construction catch-up
-- rest (ADR 0024 amendment of 5 December 2026, accepted on 6 December 2026 with a change): rest
-- under royal decree no. 213 or a PC 124 working-time agreement, which the royal decree of
-- 10 June 2001 (art. 16, 2°) names apart from rest under the Labour Act or the Public Holidays
-- Act (art. 16, 1°). The administrator marks it when approving; the worker's request form is
-- unchanged. The payroll file then gives the day its own kind. Existing requests are not marked.
ALTER TABLE absence_requests ADD COLUMN construction_catch_up INTEGER NOT NULL DEFAULT 0
  CHECK (construction_catch_up IN (0, 1));
