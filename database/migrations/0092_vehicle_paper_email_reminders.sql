-- Migration 0092: vehicle paper reminders by e-mail (BC45, ADR 0049 amendment of 7 December 2026).
-- The nightly run that e-mails the company's own mailbox before a site permit ends (ADR 0052) may
-- also e-mail it before a vehicle's inspection certificate or exceptional-transport authorisation
-- ends. Its own switch, off until an administrator turns it on, beside the permit one; the
-- reminder period stays the one the company sets for permits.
ALTER TABLE site_permit_settings ADD COLUMN vehicle_paper_email_reminders INTEGER NOT NULL
  DEFAULT 0 CHECK (vehicle_paper_email_reminders IN (0, 1));

-- One row per paper and last day the nightly run reminded, so each is e-mailed once. A renewed
-- paper has a new last day and so, once it comes near, one new reminder. No recipient address,
-- reference, category or personal data. Deleted with the paper; no foreign key, as for
-- site_permit_reminders: the paper's removal and retention delete it.
CREATE TABLE vehicle_paper_reminders (
  id TEXT PRIMARY KEY,
  paper_id TEXT NOT NULL,
  vehicle_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('inspection-certificate', 'exceptional-transport')),
  valid_until TEXT NOT NULL
    CHECK (valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The send's id, given to the provider as its idempotency key; renewed when a failed send is
  -- tried again on a later night.
  send_key TEXT NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('pending', 'sent', 'failed')),
  failure TEXT CHECK (failure IS NULL OR failure IN (
    'unauthorized', 'rejected', 'rate-limited', 'unavailable')),
  provider TEXT CHECK (provider IS NULL OR length(provider) BETWEEN 1 AND 40),
  provider_message_id TEXT
    CHECK (provider_message_id IS NULL OR length(provider_message_id) BETWEEN 1 AND 200),
  attempts INTEGER NOT NULL DEFAULT 1 CHECK (attempts >= 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (paper_id, valid_until)
) STRICT;

CREATE INDEX vehicle_paper_reminders_updated ON vehicle_paper_reminders (updated_at);
