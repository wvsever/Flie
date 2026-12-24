-- Migration 0163: boilers, heat pumps and cooling the company keeps in service (BC57, ADR 0116), a
-- company choice that is off by default. What the plate says, typed by the office, at a site; what was
-- done at each visit, by reference to the certificate, never a copy. A fact that is not known stays
-- null and is shown as unknown. Dates that follow from a rule are worked out in the browser.
-- Personal data: the technician who did the work and the number of their certificate, and the
-- customer's address through the site.
ALTER TABLE company_choices ADD COLUMN maintenance_register INTEGER NOT NULL DEFAULT 0
  CHECK (maintenance_register IN (0, 1));
ALTER TABLE company_choices ADD COLUMN maintenance_register_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN maintenance_register_changed_by TEXT REFERENCES users (id);

CREATE TABLE maintained_appliances (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  kind TEXT NOT NULL CHECK (kind IN ('boiler', 'heat-pump', 'air-conditioner', 'refrigeration')),
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 80),
  -- A serial number.
  identifier TEXT CHECK (identifier IS NULL OR length(identifier) BETWEEN 1 AND 40),
  build_year INTEGER CHECK (build_year IS NULL OR build_year BETWEEN 1900 AND 2200),
  -- A boiler only.
  fuel TEXT CHECK (fuel IS NULL OR fuel IN ('gas', 'liquid', 'solid')),
  -- Nominal power in watts.
  power_watts INTEGER CHECK (power_watts IS NULL OR power_watts BETWEEN 1 AND 100000000),
  -- Everything with a refrigerant only.
  refrigerant TEXT CHECK (refrigerant IS NULL OR length(refrigerant) BETWEEN 1 AND 30),
  -- Which list of Regulation (EU) 2024/573 the refrigerant is on: annex I (HFC), annex II part 1
  -- (HFO), a blend of both, or neither.
  gas_group TEXT CHECK (gas_group IS NULL OR gas_group IN ('hfc', 'hfo', 'blend', 'none')),
  charge_grams INTEGER CHECK (charge_grams IS NULL OR charge_grams BETWEEN 1 AND 100000000),
  -- The CO2 equivalent on the plate, in kilograms.
  co2e_kg INTEGER CHECK (co2e_kg IS NULL OR co2e_kg BETWEEN 1 AND 1000000000),
  sealed INTEGER CHECK (sealed IS NULL OR sealed IN (0, 1)),
  -- In a residential building.
  residential INTEGER CHECK (residential IS NULL OR residential IN (0, 1)),
  leak_detection INTEGER CHECK (leak_detection IS NULL OR leak_detection IN (0, 1)),
  -- Out of service, or no longer looked after by the company.
  ended_on TEXT CHECK (ended_on IS NULL OR ended_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (kind = 'boiler' OR (fuel IS NULL AND power_watts IS NULL)),
  CHECK (kind <> 'boiler' OR (refrigerant IS NULL AND gas_group IS NULL AND charge_grams IS NULL
    AND co2e_kg IS NULL AND sealed IS NULL AND residential IS NULL AND leak_detection IS NULL))
) STRICT;
CREATE INDEX maintained_appliances_site ON maintained_appliances (worksite_id);

CREATE TABLE appliance_visits (
  id TEXT PRIMARY KEY,
  appliance_id TEXT NOT NULL REFERENCES maintained_appliances (id),
  done_on TEXT NOT NULL CHECK (done_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- One line per act: a boiler's first inspection, full or partial service; for a refrigerant its
  -- installation, leak check, leak repair, what was added or recovered, and taking out of service.
  kind TEXT NOT NULL CHECK (kind IN ('first-inspection', 'full-service', 'partial-service',
    'installed', 'leak-check', 'leak-repair', 'refrigerant-added', 'refrigerant-recovered', 'taken-out')),
  -- Cleared when the worker is erased.
  worker_id TEXT REFERENCES workers (id),
  -- The numbers of the technician's and the company's recognition or certificate.
  worker_number TEXT CHECK (worker_number IS NULL OR length(worker_number) BETWEEN 1 AND 40),
  company_number TEXT CHECK (company_number IS NULL OR length(company_number) BETWEEN 1 AND 40),
  -- Where the certificate or report is kept.
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  refrigerant TEXT CHECK (refrigerant IS NULL OR length(refrigerant) BETWEEN 1 AND 30),
  quantity_grams INTEGER CHECK (quantity_grams IS NULL OR quantity_grams BETWEEN 1 AND 100000000),
  reason TEXT CHECK (reason IS NULL OR length(reason) BETWEEN 1 AND 200),
  gas_origin TEXT CHECK (gas_origin IS NULL OR gas_origin IN ('new', 'recycled', 'reclaimed')),
  -- Name, address and certificate number of the company that recycled or reclaimed it.
  gas_source TEXT CHECK (gas_source IS NULL OR length(gas_source) BETWEEN 1 AND 200),
  -- What was checked and found, or what was done to recover the gas.
  findings TEXT CHECK (findings IS NULL OR length(findings) BETWEEN 1 AND 500),
  -- The day the company reported the visit to the region itself.
  reported_on TEXT CHECK (reported_on IS NULL OR (kind IN ('first-inspection', 'full-service')
    AND reported_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND reported_on >= done_on)),
  created_at TEXT NOT NULL,
  CHECK (kind IN ('installed', 'refrigerant-added', 'refrigerant-recovered', 'taken-out')
    OR (refrigerant IS NULL AND quantity_grams IS NULL)),
  CHECK (kind IN ('installed', 'refrigerant-added') OR (gas_origin IS NULL AND gas_source IS NULL)),
  CHECK (kind IN ('refrigerant-added', 'refrigerant-recovered') OR reason IS NULL)
) STRICT;
CREATE INDEX appliance_visits_appliance ON appliance_visits (appliance_id, done_on);
CREATE INDEX appliance_visits_worker ON appliance_visits (worker_id);
