-- Migration 0360: where the proof is that a heat pump or cooling was on the market before its European
-- end date (BC98, ADR 0219 amendment; Regulation (EU) 2024/573, art. 13(19) and (20)). A reference to
-- the supplier's document, never the document. Null is not recorded.
ALTER TABLE maintained_appliances ADD COLUMN market_proof TEXT
  CHECK (market_proof IS NULL OR (kind <> 'boiler' AND length(market_proof) BETWEEN 1 AND 120));
