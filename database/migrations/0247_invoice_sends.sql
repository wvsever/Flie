-- Migration 0247: structured invoices handed to the company's own Peppol provider (BC38, ADR 0184).
-- One row per invoice or credit note given to the provider, with the file exactly as it went, so
-- that a lost answer can be asked for again with the same file and the same id. Only an
-- installation with a provider configured writes here.
CREATE TABLE invoice_sends (
  -- Chosen by the browser and passed on as the provider's idempotency key.
  id TEXT PRIMARY KEY,
  invoice_id TEXT NOT NULL REFERENCES invoices (id),
  provider TEXT NOT NULL CHECK (length(provider) BETWEEN 1 AND 40),
  --   unconfirmed: written before the provider is called, and kept while its answer is unknown.
  --   sent: the provider took it. delivered: it reached the customer's provider.
  --   refused: the provider or the customer's side refused it; it can be sent again.
  state TEXT NOT NULL CHECK (state IN ('unconfirmed', 'sent', 'delivered', 'refused')),
  -- Why the last call gave no result, or why it was refused.
  failure TEXT CHECK (failure IS NULL OR failure IN
    ('rejected', 'unknown-receiver', 'unauthorized', 'rate-limited', 'unavailable')),
  -- The provider's own reference, once it gave one.
  provider_reference TEXT CHECK (provider_reference IS NULL OR length(provider_reference) BETWEEN 1 AND 200),
  file_xml TEXT NOT NULL CHECK (length(file_xml) BETWEEN 1 AND 500000),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (state NOT IN ('sent', 'delivered') OR provider_reference IS NOT NULL)
) STRICT;

-- An invoice goes out once: a second send is possible only after a refusal.
CREATE UNIQUE INDEX invoice_sends_once ON invoice_sends (invoice_id) WHERE state <> 'refused';
CREATE INDEX invoice_sends_invoice ON invoice_sends (invoice_id, created_at);
