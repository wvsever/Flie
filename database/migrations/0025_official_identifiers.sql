-- Migration 0025: restricted identifiers for official attendance (BE2, ADR 0019). Kept apart from
-- the records the rest of Flie reads. The national number is stored only encrypted (AES-GCM,
-- key in a Worker secret) with its last four digits for masking.
CREATE TABLE worker_official_ids (
  worker_id TEXT PRIMARY KEY REFERENCES workers (id),
  national_number_ciphertext TEXT NOT NULL CHECK (national_number_ciphertext GLOB 'v1.*'),
  national_number_last4 TEXT NOT NULL CHECK (length(national_number_last4) = 4),
  updated_by TEXT NOT NULL REFERENCES users (id),
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE employer_official_ids (
  employer_id TEXT PRIMARY KEY REFERENCES employers (id),
  kind TEXT NOT NULL CHECK (kind IN ('enterprise', 'foreign-vat')),
  number TEXT NOT NULL CHECK (length(number) BETWEEN 1 AND 30),
  updated_by TEXT NOT NULL REFERENCES users (id),
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE site_official_places (
  worksite_id TEXT PRIMARY KEY REFERENCES worksites (id),
  kind TEXT NOT NULL CHECK (kind IN ('coordinates', 'address')),
  latitude REAL,
  longitude REAL,
  post_code TEXT,
  municipality_name TEXT,
  street_name TEXT,
  house_number TEXT,
  box_number TEXT,
  updated_by TEXT NOT NULL REFERENCES users (id),
  updated_at TEXT NOT NULL,
  CHECK (
    (kind = 'coordinates' AND latitude BETWEEN -90 AND 90 AND longitude BETWEEN -180 AND 180
      AND post_code IS NULL AND street_name IS NULL)
    OR (kind = 'address' AND latitude IS NULL AND longitude IS NULL
      AND post_code IS NOT NULL AND municipality_name IS NOT NULL AND street_name IS NOT NULL))
) STRICT;
