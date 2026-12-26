-- Migration 0210: the advance on a public works contract (BC81, ADR 0157).
-- What the office reads in the contract documents, and the dates of its request. A fact nobody
-- typed is null, and the page then says which fact is missing. Whether the Act makes an advance
-- due, how much, and when it is set off is worked out in the browser as advice; none is stored.
-- No personal data. Deleted with its contract, and so with the archived project (ADR 0012).
CREATE TABLE public_advances (
  project_id TEXT PRIMARY KEY REFERENCES public_contracts (project_id) ON DELETE CASCADE,
  -- public: the State, a region, a community, a local authority, or a body they mainly fund and
  -- supervise (Public Procurement Act of 17 June 2016, arts. 2, 1°, a) and b), and 12/1).
  authority_kind TEXT CHECK (authority_kind IN ('public', 'other')),
  -- unpublished: without prior publication on the grounds art. 12/1 names; unpublished-other: on
  -- another ground.
  procedure TEXT CHECK (procedure IN ('published', 'unpublished', 'unpublished-other')),
  -- 1 for financing, leasing, rent, insurance or a subscription, which art. 12/1 leaves out.
  excluded_kind INTEGER NOT NULL CHECK (excluded_kind IN (0, 1)),
  -- Tenths of a month, so 1.9 months is known to be under two.
  duration_tenths INTEGER CHECK (duration_tenths BETWEEN 1 AND 6000),
  -- The percentage the documents themselves set; null when they set none.
  documents_basis_points INTEGER CHECK (documents_basis_points BETWEEN 1 AND 2000),
  -- The VAT rate, or reverse: charged by the authority, so not on the invoice.
  vat TEXT NOT NULL CHECK (vat IN ('21', '12', '6', '0', 'reverse')),
  -- 1 when the documents set another rhythm of taking the advance back than art. 12/8.
  own_set_off INTEGER NOT NULL CHECK (own_set_off IN (0, 1)),
  asked_on TEXT CHECK (asked_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  received_on TEXT CHECK (received_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  received_cents INTEGER CHECK (received_cents BETWEEN 1 AND 100000000000),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  CHECK ((received_on IS NULL) = (received_cents IS NULL))
) STRICT;
