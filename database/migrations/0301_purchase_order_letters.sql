-- Migration 0301: an order can go to the supplier by e-mail (BC13, ADR 0190 amendment). SQLite cannot
-- change a CHECK, so letter_mails (0291, 0299) is copied to a table with the eighth kind; nothing
-- refers to it. Such a letter goes with its order. The previous Worker never writes the new kind.
CREATE TABLE letter_mails_new (
  -- Chosen by the browser and passed on as the provider's idempotency key.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN
    ('street-invitation', 'after-sales', 'payment-reminder', 'quotation-question', 'contract-renewal',
     'late-claim', 'access-notice', 'purchase-order')),
  -- What the letter is about: exactly the one its kind asks for.
  worksite_id TEXT REFERENCES worksites (id) ON DELETE CASCADE,
  file_id TEXT REFERENCES after_sales_files (id) ON DELETE CASCADE,
  invoice_id TEXT REFERENCES invoices (id) ON DELETE CASCADE,
  revision_id TEXT REFERENCES quotation_revisions (id) ON DELETE CASCADE,
  contract_id TEXT REFERENCES maintenance_contracts (id) ON DELETE CASCADE,
  notice_id TEXT REFERENCES site_access_notices (id) ON DELETE CASCADE,
  order_id TEXT REFERENCES purchase_orders (id) ON DELETE CASCADE,
  recipient TEXT NOT NULL CHECK (length(recipient) BETWEEN 3 AND 254),
  -- One second address that gets the same e-mail (0299).
  copy_to TEXT CHECK (copy_to IS NULL OR (length(copy_to) BETWEEN 3 AND 254 AND copy_to <> recipient)),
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
  CHECK ((kind IN ('payment-reminder', 'late-claim')) = (invoice_id IS NOT NULL)),
  CHECK ((kind = 'quotation-question') = (revision_id IS NOT NULL)),
  CHECK ((kind = 'contract-renewal') = (contract_id IS NOT NULL)),
  CHECK ((kind = 'access-notice') = (notice_id IS NOT NULL)),
  CHECK ((kind = 'purchase-order') = (order_id IS NOT NULL)),
  CHECK ((state = 'sent') = (provider_message_id IS NOT NULL))
) STRICT;

INSERT INTO letter_mails_new (id, kind, worksite_id, file_id, invoice_id, revision_id, contract_id, notice_id, recipient,
  copy_to, subject, body, written_on, provider, state, failure, provider_message_id, created_at, updated_at)
SELECT id, kind, worksite_id, file_id, invoice_id, revision_id, contract_id, notice_id, recipient,
  copy_to, subject, body, written_on, provider, state, failure, provider_message_id, created_at, updated_at FROM letter_mails;
DROP TABLE letter_mails;
ALTER TABLE letter_mails_new RENAME TO letter_mails;

CREATE INDEX letter_mails_worksite ON letter_mails (worksite_id) WHERE worksite_id IS NOT NULL;
CREATE INDEX letter_mails_file ON letter_mails (file_id) WHERE file_id IS NOT NULL;
CREATE INDEX letter_mails_invoice ON letter_mails (invoice_id) WHERE invoice_id IS NOT NULL;
CREATE INDEX letter_mails_revision ON letter_mails (revision_id) WHERE revision_id IS NOT NULL;
CREATE INDEX letter_mails_contract ON letter_mails (contract_id) WHERE contract_id IS NOT NULL;
CREATE INDEX letter_mails_notice ON letter_mails (notice_id) WHERE notice_id IS NOT NULL;
CREATE INDEX letter_mails_order ON letter_mails (order_id) WHERE order_id IS NOT NULL;
-- For the day's limit, a customer's export and erasure, and the nightly clean-up.
CREATE INDEX letter_mails_created ON letter_mails (created_at);
CREATE INDEX letter_mails_recipient ON letter_mails (recipient);
CREATE INDEX letter_mails_copy ON letter_mails (copy_to) WHERE copy_to IS NOT NULL;
