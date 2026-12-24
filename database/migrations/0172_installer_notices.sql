-- BC56, ADR 0122: what an installer must tell the network operator or the energy agency about solar
-- panels, batteries, heat pumps, charging points and oil boilers. A company choice that is off by
-- default. Each device belongs to a work order and holds the customer's contact facts the notice
-- asks, so administrators only, with its own number of years. The national register number that the
-- operator's file has a column for is never stored.
ALTER TABLE company_choices ADD COLUMN installer_notices INTEGER NOT NULL DEFAULT 0
  CHECK (installer_notices IN (0, 1));
ALTER TABLE company_choices ADD COLUMN installer_notice_years INTEGER NOT NULL DEFAULT 5
  CHECK (installer_notice_years BETWEEN 1 AND 30);
ALTER TABLE company_choices ADD COLUMN installer_notices_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN installer_notices_changed_by TEXT REFERENCES users (id);

CREATE TABLE installed_devices (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  work_order_id TEXT NOT NULL REFERENCES work_orders (id),
  device TEXT NOT NULL
    CHECK (device IN ('solar', 'battery', 'heat-pump', 'charging-point', 'oil-boiler')),
  placement TEXT CHECK (placement IN ('new', 'extension')),
  -- Text: an EAN code of 18 digits is longer than a number keeps exactly.
  ean TEXT CHECK (ean IS NULL OR (length(ean) BETWEEN 1 AND 18 AND ean NOT GLOB '*[^0-9]*')),
  installed_on TEXT CHECK (installed_on IS NULL
    OR installed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  in_service_on TEXT CHECK (in_service_on IS NULL
    OR in_service_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- Whole VA, Wp, Wh and W, so amounts are exact.
  inverter_va INTEGER CHECK (inverter_va IS NULL OR inverter_va BETWEEN 1 AND 100000000),
  panels_wp INTEGER CHECK (panels_wp IS NULL OR panels_wp BETWEEN 1 AND 100000000),
  capacity_wh INTEGER CHECK (capacity_wh IS NULL OR capacity_wh BETWEEN 1 AND 100000000),
  power_w INTEGER CHECK (power_w IS NULL OR power_w BETWEEN 1 AND 100000000),
  make TEXT CHECK (make IS NULL OR length(make) BETWEEN 1 AND 80),
  model TEXT CHECK (model IS NULL OR length(model) BETWEEN 1 AND 80),
  serial TEXT CHECK (serial IS NULL OR length(serial) BETWEEN 1 AND 80),
  inspected_on TEXT CHECK (inspected_on IS NULL
    OR inspected_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  inspection_report TEXT CHECK (inspection_report IS NULL OR length(inspection_report) BETWEEN 1 AND 80),
  inspector_vat TEXT CHECK (inspector_vat IS NULL OR length(inspector_vat) = 10),
  customer_name TEXT CHECK (customer_name IS NULL OR length(customer_name) BETWEEN 1 AND 120),
  customer_first_name TEXT
    CHECK (customer_first_name IS NULL OR length(customer_first_name) BETWEEN 1 AND 80),
  customer_email TEXT CHECK (customer_email IS NULL OR length(customer_email) BETWEEN 3 AND 254),
  customer_phone TEXT CHECK (customer_phone IS NULL OR length(customer_phone) BETWEEN 3 AND 30),
  customer_vat TEXT CHECK (customer_vat IS NULL OR length(customer_vat) = 10),
  route TEXT CHECK (route IN ('own-list', 'in-customer-name', 'customer-declares')),
  sent_on TEXT CHECK (sent_on IS NULL
    OR sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  sent_reference TEXT CHECK (sent_reference IS NULL OR length(sent_reference) BETWEEN 1 AND 80),
  -- 1 when a fact was changed after the day it was marked as sent.
  changed_after_sent INTEGER NOT NULL DEFAULT 0 CHECK (changed_after_sent IN (0, 1)),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX installed_devices_order ON installed_devices (work_order_id);
CREATE INDEX installed_devices_day ON installed_devices (installed_on);
