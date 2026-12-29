-- Migration 0319: a vehicle's next service (BC45, ADR 0215 amendment of 29 December 2026), typed
-- by the office from the garage's advice: the day it is due, the odometer reading it is due at in
-- the vehicle's own unit, or both. Both optional; Flie works out neither. No person is named.
ALTER TABLE vehicles ADD COLUMN service_due_on TEXT CHECK (service_due_on IS NULL OR service_due_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE vehicles ADD COLUMN service_due_reading INTEGER CHECK (service_due_reading IS NULL OR service_due_reading BETWEEN 1 AND 9999999);
