-- Migration 0094: invoices and credit notes to customers, first slice (B3, ADR 0059).
-- An administrator drafts an invoice for a project from what Flie already holds: approved weeks
-- of time (T3), material bookings (E1), accepted work orders (F1) and progress claims against the
-- project's contract value (projects.contract_value_excl_vat_cents, ADR 0025), plus free lines.
-- Issuing assigns the next number of a gap-free series once, atomically, and freezes the invoice. A credit note corrects issued lines
-- and, once issued, releases what they billed. Money is in whole cents, quantities in thousandths.
-- Tax codes and rates are the company's own entries: Flie ships no rate and no mandatory mention.
-- Nothing is sent anywhere: no Peppol, no e-mail, no live service.

-- The company's own tax codes, typed by an administrator (for example "21%" or "Reverse charge").
CREATE TABLE invoice_tax_codes (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 40),
  -- Hundredths of a percent: 2100 is 21%. 0 for a code that charges no tax.
  rate_basis_points INTEGER NOT NULL CHECK (rate_basis_points BETWEEN 0 AND 10000),
  -- A statement the company wants printed when a line uses this code, as typed; never shipped.
  invoice_note TEXT CHECK (invoice_note IS NULL OR length(invoice_note) BETWEEN 1 AND 300),
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

-- What the company prints as the seller, copied onto an invoice when it is issued.
CREATE TABLE invoice_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  seller_name TEXT NOT NULL CHECK (length(seller_name) BETWEEN 1 AND 120),
  seller_address TEXT NOT NULL DEFAULT '' CHECK (length(seller_address) <= 300),
  seller_vat_number TEXT CHECK (seller_vat_number IS NULL OR length(seller_vat_number) BETWEEN 1 AND 30),
  seller_bank_account TEXT CHECK (seller_bank_account IS NULL OR length(seller_bank_account) BETWEEN 1 AND 40),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;

-- The last number used per series and year. Issuing moves it on by one in the same batch that
-- numbers the invoice, so a number is used once and none is skipped.
CREATE TABLE invoice_number_series (
  series TEXT NOT NULL CHECK (series IN ('invoice', 'credit-note')),
  year INTEGER NOT NULL CHECK (year BETWEEN 2000 AND 2999),
  last_number INTEGER NOT NULL CHECK (last_number >= 0),
  PRIMARY KEY (series, year)
) STRICT;

CREATE TABLE invoices (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('invoice', 'credit-note')),
  project_id TEXT NOT NULL REFERENCES projects (id),
  -- A credit note names the issued invoice it corrects.
  credits_invoice_id TEXT REFERENCES invoices (id),
  bill_to_name TEXT NOT NULL CHECK (length(bill_to_name) BETWEEN 1 AND 120),
  bill_to_address TEXT NOT NULL DEFAULT '' CHECK (length(bill_to_address) <= 300),
  bill_to_vat_number TEXT CHECK (bill_to_vat_number IS NULL OR length(bill_to_vat_number) BETWEEN 1 AND 30),
  customer_reference TEXT CHECK (customer_reference IS NULL OR length(customer_reference) BETWEEN 1 AND 80),
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 1000),
  payment_term_days INTEGER CHECK (payment_term_days IS NULL OR payment_term_days BETWEEN 0 AND 365),
  state TEXT NOT NULL CHECK (state IN ('draft', 'issued')),
  -- Set once, when issued: the series year and number, and the number as printed.
  number_year INTEGER,
  number_sequence INTEGER CHECK (number_sequence IS NULL OR number_sequence >= 1),
  number TEXT UNIQUE,
  issued_on TEXT,
  due_on TEXT,
  issued_by TEXT REFERENCES users (id),
  issued_at TEXT,
  -- Totals recomputed by the server when issued; null on a draft (the browser shows its own).
  net_cents INTEGER,
  tax_cents INTEGER,
  gross_cents INTEGER,
  -- The seller as printed, copied from invoice_settings when issued.
  seller_name TEXT,
  seller_address TEXT,
  seller_vat_number TEXT,
  seller_bank_account TEXT,
  created_by TEXT NOT NULL REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((kind = 'credit-note') = (credits_invoice_id IS NOT NULL)),
  CHECK ((state = 'issued') = (number IS NOT NULL)),
  CHECK ((number IS NULL) = (number_sequence IS NULL)),
  CHECK ((number IS NULL) = (issued_on IS NULL)),
  CHECK ((number IS NULL) = (gross_cents IS NULL)),
  UNIQUE (kind, number_year, number_sequence)
) STRICT;

CREATE INDEX invoices_project ON invoices (project_id, created_at);
CREATE INDEX invoices_credits ON invoices (credits_invoice_id);

CREATE TABLE invoice_lines (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  invoice_id TEXT NOT NULL REFERENCES invoices (id),
  position INTEGER NOT NULL CHECK (position >= 1),
  kind TEXT NOT NULL CHECK (kind IN ('labour', 'material', 'fixed', 'progress', 'other', 'credit')),
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 200),
  quantity_thousandths INTEGER NOT NULL
    CHECK (quantity_thousandths <> 0 AND abs(quantity_thousandths) <= 1000000000),
  unit TEXT NOT NULL CHECK (length(unit) BETWEEN 1 AND 20),
  unit_price_cents INTEGER NOT NULL CHECK (abs(unit_price_cents) <= 100000000000),
  -- Recomputed by the server: quantity × unit price, rounded once to whole cents (ADR 0059).
  net_cents INTEGER NOT NULL,
  -- The tax code as it read when the line was added; a later change to the code leaves it.
  tax_code_id TEXT REFERENCES invoice_tax_codes (id),
  tax_label TEXT NOT NULL CHECK (length(tax_label) BETWEEN 1 AND 40),
  tax_rate_basis_points INTEGER NOT NULL CHECK (tax_rate_basis_points BETWEEN 0 AND 10000),
  tax_note TEXT,
  -- What the line bills, so it is billed once. Kinds are checked by the application, not here,
  -- so a later kind (an accepted quotation line, B1) needs no table rebuild:
  --   approved-week     source_id = worker, source_key = worker/week, source_quantity = minutes,
  --                     source_revision = the approval's sequence; capped at the approved minutes
  --   material-booking  source_id = source_key = the booking; billed whole, once
  --   work-order        source_id = source_key = the accepted order, source_revision = the
  --                     signed order version if any; billed whole, once
  --   progress          source_id = source_key = the project, source_quantity = cents; capped at
  --                     the project's contract value
  source_kind TEXT,
  source_id TEXT,
  source_key TEXT,
  source_quantity INTEGER,
  source_revision INTEGER,
  -- A credit line names the issued line it corrects; a line is credited once.
  credits_line_id TEXT UNIQUE REFERENCES invoice_lines (id),
  -- Set on a billed line when the credit note that corrects it is issued: its source is free again.
  released_by_line_id TEXT REFERENCES invoice_lines (id),
  created_at TEXT NOT NULL,
  CHECK ((source_kind IS NULL) = (source_key IS NULL)),
  CHECK ((source_kind IS NULL) = (source_id IS NULL)),
  CHECK ((kind = 'credit') = (credits_line_id IS NOT NULL)),
  CHECK (kind <> 'credit' OR source_kind IS NULL),
  UNIQUE (invoice_id, position)
) STRICT;

-- A whole source is on one line that is not released: the database refuses a second.
CREATE UNIQUE INDEX invoice_lines_whole_claim ON invoice_lines (source_kind, source_key)
  WHERE source_kind IN ('material-booking', 'work-order') AND released_by_line_id IS NULL;
CREATE INDEX invoice_lines_claims ON invoice_lines (source_kind, source_key, released_by_line_id);
CREATE INDEX invoice_lines_source ON invoice_lines (source_id);
