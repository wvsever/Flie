-- Migration 0297: when an administrator last saw what waits at the Peppol provider (BC38, ADR 0185
-- amendment of 27 December 2026), so that the office can be reminded to look again. Null until
-- somebody looked at this provider and account. Who looked is not kept.
ALTER TABLE e_invoice_connection ADD COLUMN inbox_read_at TEXT;
