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

-- Synthetic employers, workers, projects, sites and assignments (ticket I2).
-- One site has workers from two employers; one worker has no login.
INSERT INTO employers (id, display_name, own_company, created_at, updated_at) VALUES
  ('4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01', 'Example Construction (demo)', 1, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02', 'Example Roofing Subcontractor (demo)', 0, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')
ON CONFLICT (id) DO NOTHING;

INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES
  ('5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01', 'Sam Supervisor (demo)', '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a02', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', 'Robin Worker (demo)', '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a03', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03', 'Kim Roofer (demo, no login)', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')
ON CONFLICT (id) DO NOTHING;

INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES
  ('6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f01', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01', '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01', '2026-01-05', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01', '2026-01-05', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f03', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03', '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02', '2026-01-05', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')
ON CONFLICT (id) DO NOTHING;

INSERT INTO projects (id, label, created_at, updated_at) VALUES
  ('7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01', 'Harbour Lane renovation (demo)', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02', 'Old depot extension (demo, archived)', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')
ON CONFLICT (id) DO NOTHING;
UPDATE projects SET state = 'archived' WHERE id = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02';

INSERT INTO worksites (id, project_id, label, address, timezone, latitude, longitude, created_at, updated_at) VALUES
  ('8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01', 'Harbour Lane 12 (demo)', '12 Harbour Lane, 9999 Exampletown', 'Europe/Brussels', 51.05, 3.72, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02', '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01', 'Harbour Lane yard (demo)', '3 Quay Street, 9999 Exampletown', 'Europe/Brussels', NULL, NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03', '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02', 'Old depot (demo)', '1 Depot Road, 9999 Exampletown', 'Europe/Brussels', NULL, NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')
ON CONFLICT (id) DO NOTHING;
UPDATE worksites SET state = 'archived' WHERE id = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';

INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES
  ('9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c01', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01', '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', 'supervisor', '2026-01-05', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c02', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', 'crew', '2026-01-05', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c03', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03', '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', 'crew', '2026-01-05', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z'),
  ('9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c04', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03', 'crew', '2026-01-05', '2026-03-31', '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')
ON CONFLICT (id) DO NOTHING;
