-- Migration 0255: letters an administrator e-mailed from Flie (BC54, BC64, BC66, BC69, ADR 0190), a
-- company choice that is off by default and needs a configured mail provider (ADR 0028).
-- Personal data: the recipient's address and the letter as it went. A letter goes with the record
-- it is about, and one about an invoice or the street also after its own years (ADR 0133, 0127).
CREATE TABLE letter_mails (
  -- Chosen by the browser and passed on as the provider's idempotency key.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN
    ('street-invitation', 'after-sales', 'payment-reminder', 'quotation-question')),
  -- What the letter is about: exactly the one its kind asks for.
  worksite_id TEXT REFERENCES worksites (id) ON DELETE CASCADE,
  file_id TEXT REFERENCES after_sales_files (id) ON DELETE CASCADE,
  invoice_id TEXT REFERENCES invoices (id) ON DELETE CASCADE,
  revision_id TEXT REFERENCES quotation_revisions (id) ON DELETE CASCADE,
  recipient TEXT NOT NULL CHECK (length(recipient) BETWEEN 3 AND 254),
  subject TEXT NOT NULL CHECK (length(subject) BETWEEN 1 AND 200),
  -- Kept as it went: a retry must send the same letter, and the company may need to show it.
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 10000),
  -- The company's own calendar day it was written; a retry is refused on a later one.
  written_on TEXT NOT NULL CHECK (written_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  provider TEXT NOT NULL CHECK (length(provider) BETWEEN 1 AND 40),
  --   unconfirmed: written before the provider is called, and kept while its answer is unknown.
  --   sent: the provider took it. failed: the provider refused it, so nothing went out.
  state TEXT NOT NULL CHECK (state IN ('unconfirmed', 'sent', 'failed')),
  failure TEXT CHECK (failure IS NULL OR failure IN
    ('unauthorized', 'rejected', 'rate-limited', 'unavailable')),
  provider_message_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((kind = 'street-invitation') = (worksite_id IS NOT NULL)),
  CHECK ((kind = 'after-sales') = (file_id IS NOT NULL)),
  CHECK ((kind = 'payment-reminder') = (invoice_id IS NOT NULL)),
  CHECK ((kind = 'quotation-question') = (revision_id IS NOT NULL)),
  CHECK ((state = 'sent') = (provider_message_id IS NOT NULL))
) STRICT;

CREATE INDEX letter_mails_worksite ON letter_mails (worksite_id) WHERE worksite_id IS NOT NULL;
CREATE INDEX letter_mails_file ON letter_mails (file_id) WHERE file_id IS NOT NULL;
CREATE INDEX letter_mails_invoice ON letter_mails (invoice_id) WHERE invoice_id IS NOT NULL;
CREATE INDEX letter_mails_revision ON letter_mails (revision_id) WHERE revision_id IS NOT NULL;
-- For the day's limit, a customer's export and erasure, and the nightly clean-up.
CREATE INDEX letter_mails_created ON letter_mails (created_at);
CREATE INDEX letter_mails_recipient ON letter_mails (recipient);
