-- Synthetic demonstration data. Invented company; never use real records here.
INSERT INTO company_settings (id, display_name, locale, timezone, created_at, updated_at)
VALUES (1, 'Example Construction (demo)', 'en', 'Europe/Brussels', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')
ON CONFLICT (id) DO UPDATE SET
  display_name = excluded.display_name,
  updated_at = excluded.updated_at;
