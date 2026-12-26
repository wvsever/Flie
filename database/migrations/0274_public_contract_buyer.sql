-- Migration 0274: what kind of buyer a public works contract has (BC25, ADR 0082 amendment of
-- 25 December 2026), read by the office in the contract documents.
--   authority: a contracting authority; the royal decree of 14 January 2013 applies.
--   undertaking: a public undertaking in water, energy, transport or postal services; the decree's
--     articles on claims, payment and interest do not apply (art. 6, § 4).
--   exempt: a holder of special or exclusive rights, or a public undertaking outside its public
--     service; nearly the whole decree does not apply (art. 6, § 1, 7°).
ALTER TABLE public_contracts ADD COLUMN buyer TEXT NOT NULL DEFAULT 'unknown'
  CHECK (buyer IN ('unknown', 'authority', 'undertaking', 'exempt'));
