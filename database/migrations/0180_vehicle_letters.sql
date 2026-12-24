-- Migration 0180: letters about a traffic fine or parking on a company vehicle (BC60, ADR 0128). A
-- company choice, off by default: a letter tied to a worker is about an alleged offence (GDPR,
-- art. 10). The offence, speed, place, amount, payment and any text about them have no column.
ALTER TABLE company_choices ADD COLUMN vehicle_letters INTEGER NOT NULL DEFAULT 0
  CHECK (vehicle_letters IN (0, 1));
-- Days the worker's name stays after the letter was answered or closed.
ALTER TABLE company_choices ADD COLUMN vehicle_letter_days INTEGER NOT NULL DEFAULT 90
  CHECK (vehicle_letter_days BETWEEN 30 AND 365);
-- Years after the facts a letter is kept.
ALTER TABLE company_choices ADD COLUMN vehicle_letter_years INTEGER NOT NULL DEFAULT 3
  CHECK (vehicle_letter_years BETWEEN 1 AND 3);
ALTER TABLE company_choices ADD COLUMN vehicle_letters_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN vehicle_letters_changed_by TEXT REFERENCES users (id);

CREATE TABLE vehicle_letters (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id),
  facts_on TEXT NOT NULL CHECK (facts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The company's local clock time, as the letter states it.
  facts_at TEXT CHECK (facts_at IS NULL OR facts_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  sender TEXT NOT NULL CHECK (sender IN ('federal', 'wallonia', 'flemish-zone', 'brussels-zone',
    'flemish-municipal', 'municipal-parking', 'parking-charge', 'other')),
  -- In whose name the plate is registered.
  holder TEXT NOT NULL CHECK (holder IN ('company', 'lessor', 'own-name')),
  sent_on TEXT CHECK (sent_on IS NULL OR sent_on >= facts_on),
  received_on TEXT CHECK (received_on IS NULL OR received_on >= facts_on),
  notified_on TEXT CHECK (notified_on IS NULL OR notified_on >= facts_on),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  -- The person the office confirmed; never filled in from the assignment.
  worker_id TEXT REFERENCES workers (id),
  outcome TEXT NOT NULL CHECK (outcome IN ('open', 'driver-named', 'responsible-named', 'passed-on',
    'contested')),
  answered_on TEXT CHECK (answered_on IS NULL OR answered_on >= facts_on),
  -- A contested letter keeps its worker until the office closes it.
  closed_on TEXT CHECK (closed_on IS NULL OR (outcome = 'contested' AND closed_on >= answered_on)),
  -- The day Flie removed the link to a worker. From then on it shows nobody for this letter.
  link_ended_on TEXT CHECK (link_ended_on IS NULL OR worker_id IS NULL),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((outcome = 'open') = (answered_on IS NULL))
) STRICT;

CREATE INDEX vehicle_letters_facts ON vehicle_letters (facts_on);
CREATE INDEX vehicle_letters_vehicle ON vehicle_letters (vehicle_id);
CREATE INDEX vehicle_letters_worker ON vehicle_letters (worker_id);
