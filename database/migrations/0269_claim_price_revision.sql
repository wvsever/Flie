-- Migration 0269: the price revision in a claim's detailed statement (BC25, ADR 0094). A new kind of
-- line, so the table is written again with its rows; nothing refers to it.
CREATE TABLE public_claim_lines_new (
  claim_id TEXT NOT NULL REFERENCES public_claims (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position BETWEEN 1 AND 300),
  kind TEXT NOT NULL CHECK (kind IN ('item', 'order', 'proposed', 'revision')),
  item_key TEXT,
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 200),
  unit TEXT NOT NULL CHECK (length(unit) BETWEEN 1 AND 40),
  unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents BETWEEN 0 AND 1000000000),
  listed_thousandths INTEGER CHECK (listed_thousandths BETWEEN 1 AND 1000000000),
  quantity_thousandths INTEGER NOT NULL
    CHECK (quantity_thousandths BETWEEN -1000000000 AND 1000000000 AND quantity_thousandths <> 0),
  -- For 'revision': the coefficient p the office worked out by its contract, times 100 000, and the
  -- amount it applies to. The line itself then holds the difference, as one or minus one.
  revision_factor INTEGER CHECK (revision_factor BETWEEN 1 AND 1000000),
  revision_base_cents INTEGER CHECK (revision_base_cents > 0),
  PRIMARY KEY (claim_id, position),
  CHECK ((kind = 'item') = (item_key IS NOT NULL)),
  CHECK ((kind = 'item') = (listed_thousandths IS NOT NULL)),
  CHECK ((kind = 'revision') = (revision_factor IS NOT NULL)),
  CHECK ((kind = 'revision') = (revision_base_cents IS NOT NULL))
) STRICT, WITHOUT ROWID;

INSERT INTO public_claim_lines_new (claim_id, position, kind, item_key, description, unit,
  unit_price_cents, listed_thousandths, quantity_thousandths)
SELECT claim_id, position, kind, item_key, description, unit, unit_price_cents,
  listed_thousandths, quantity_thousandths
FROM public_claim_lines;
DROP TABLE public_claim_lines;
ALTER TABLE public_claim_lines_new RENAME TO public_claim_lines;

CREATE UNIQUE INDEX public_claim_lines_item ON public_claim_lines (claim_id, item_key)
  WHERE item_key IS NOT NULL;
-- One revision per statement.
CREATE UNIQUE INDEX public_claim_lines_revision ON public_claim_lines (claim_id)
  WHERE kind = 'revision';
