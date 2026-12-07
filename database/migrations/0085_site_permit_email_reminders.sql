-- Migration 0085: permit expiry reminders by e-mail (BC16, ADR 0052).
-- An administrator may let the nightly run e-mail the company's own mailbox, the sender address
-- the installation configured for its mail provider (ADR 0028), when a site permit's last day
-- comes within the reminder period. Off until an administrator turns it on.
ALTER TABLE site_permit_settings ADD COLUMN email_reminders INTEGER NOT NULL DEFAULT 0
  CHECK (email_reminders IN (0, 1));

-- One row per permit and last day the nightly run reminded, so each is e-mailed once. An
-- extension gives a new last day and so, once it comes near, one new reminder. No recipient
-- address, permit text or personal data: the address is the installation's configuration.
-- Deleted with the permit; no foreign key, because site_permits is rebuilt by later migrations.
CREATE TABLE site_permit_reminders (
  id TEXT PRIMARY KEY,
  permit_id TEXT NOT NULL,
  worksite_id TEXT NOT NULL,
  kind TEXT NOT NULL,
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
  UNIQUE (permit_id, valid_until)
) STRICT;

CREATE INDEX site_permit_reminders_updated ON site_permit_reminders (updated_at);
