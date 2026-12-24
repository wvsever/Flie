-- Migration 0191: tools and hired machines, and things handed to workers (BC72, ADR 0138).

-- Company data: a tool stands at a site, in a vehicle or elsewhere, never with a person.
CREATE TABLE tools (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('machine', 'tool', 'scaffold', 'container', 'other')),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  -- A serial or fleet number.
  identifier TEXT CHECK (identifier IS NULL OR length(identifier) BETWEEN 1 AND 40),
  ownership TEXT NOT NULL CHECK (ownership IN ('own', 'hired', 'leased')),
  -- The hire or leasing company.
  owner TEXT CHECK (owner IS NULL OR length(owner) BETWEEN 1 AND 80),
  worksite_id TEXT REFERENCES worksites (id) ON DELETE SET NULL,
  vehicle_id TEXT REFERENCES vehicles (id) ON DELETE SET NULL,
  -- Since when it is at that place.
  placed_on TEXT,
  hired_on TEXT,
  hire_ends_on TEXT CHECK (hire_ends_on IS NULL OR hired_on IS NULL OR hire_ends_on >= hired_on),
  day_cost_cents INTEGER CHECK (day_cost_cents IS NULL OR day_cost_cents BETWEEN 0 AND 100000000),
  -- The day it went back, was sold or scrapped.
  gone_on TEXT CHECK (gone_on IS NULL OR hired_on IS NULL OR gone_on >= hired_on),
  -- Whether the office has its declaration of conformity.
  conformity TEXT NOT NULL CHECK (conformity IN ('yes', 'no', 'unknown')),
  conformity_place TEXT CHECK (conformity_place IS NULL OR length(conformity_place) BETWEEN 1 AND 100),
  -- Typed by the office: Flie knows no interval.
  next_inspection_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (worksite_id IS NULL OR vehicle_id IS NULL),
  CHECK (ownership <> 'own' OR (owner IS NULL AND hired_on IS NULL AND hire_ends_on IS NULL
    AND day_cost_cents IS NULL))
) STRICT;
CREATE INDEX tools_worksite ON tools (worksite_id);
CREATE INDEX tools_vehicle ON tools (vehicle_id);

-- Personal data, while the company choice workerItems is on; off by default.
CREATE TABLE worker_items (
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  kind TEXT NOT NULL CHECK (kind IN ('protective', 'clothing', 'key', 'phone', 'tool', 'badge', 'other')),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  identifier TEXT CHECK (identifier IS NULL OR length(identifier) BETWEEN 1 AND 40),
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 999),
  given_on TEXT NOT NULL,
  returned_on TEXT CHECK (returned_on IS NULL OR returned_on >= given_on),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX worker_items_worker ON worker_items (worker_id);
