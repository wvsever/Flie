-- Migration 0129: the detailed statement behind a claim on a public works contract (BC25, ADR
-- 0094; royal decree of 14 January 2013, art. 95, § 1). One row per item with the quantity carried
-- out in this claim. The text, unit and price are kept as they were, so a statement already sent
-- does not change with the quotation. Earlier quantities are added up from the earlier claims.
--   kind: 'item' an item of the priced list (points 1 and 2), 'order' extra work on a written
--     order (3), 'proposed' work at a unit price the authority has not accepted yet (4).
--   item_key: for an item, the first quotation line it was copied from; the same in every claim.
--     Not a reference, because a quotation can be deleted later.
CREATE TABLE public_claim_lines (
  claim_id TEXT NOT NULL REFERENCES public_claims (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position BETWEEN 1 AND 300),
  kind TEXT NOT NULL CHECK (kind IN ('item', 'order', 'proposed')),
  item_key TEXT,
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 200),
  unit TEXT NOT NULL CHECK (length(unit) BETWEEN 1 AND 40),
  unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents BETWEEN 0 AND 1000000000),
  -- The quantity in the priced list; NULL for the other two kinds.
  listed_thousandths INTEGER CHECK (listed_thousandths BETWEEN 1 AND 1000000000),
  -- Carried out in this claim; negative to correct an earlier claim.
  quantity_thousandths INTEGER NOT NULL
    CHECK (quantity_thousandths BETWEEN -1000000000 AND 1000000000 AND quantity_thousandths <> 0),
  PRIMARY KEY (claim_id, position),
  CHECK ((kind = 'item') = (item_key IS NOT NULL)),
  CHECK ((kind = 'item') = (listed_thousandths IS NOT NULL))
) STRICT, WITHOUT ROWID;

CREATE UNIQUE INDEX public_claim_lines_item ON public_claim_lines (claim_id, item_key)
  WHERE item_key IS NOT NULL;
