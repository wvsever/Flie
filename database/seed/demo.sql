-- Synthetic demonstration data. Invented company; never use real records here.
INSERT INTO company_settings (id, display_name, locale, timezone, created_at, updated_at)
VALUES (1, 'Example Construction (demo)', 'en', 'Europe/Brussels', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')
ON CONFLICT (id) DO UPDATE SET
  display_name = excluded.display_name,
  updated_at = excluded.updated_at;

-- Synthetic members for local development. Invented names; no identity is bound,
-- so these users can only sign in through the local development sign-in.
INSERT INTO users (id, display_name, role, status, created_at, updated_at)
VALUES
  ('8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a01', 'Alex Admin (demo)', 'admin', 'active', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a02', 'Sam Supervisor (demo)', 'supervisor', 'active', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a03', 'Robin Worker (demo)', 'employee', 'active', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a04', 'Jo Former (demo)', 'employee', 'deactivated', '2026-01-05T08:00:00Z', '2026-03-01T08:00:00Z')
ON CONFLICT (id) DO NOTHING;
