-- Migration 0271: the higher advance of art. 12/4, § 2, 4°, of the Public Procurement Act of 17 June
-- 2016 (BC81, ADR 0157): an authority may give up to half of the original contract amount when the
-- contract needs very large investments made beforehand and only for it. Typed by the office.
-- 1 when the authority gave that advance; the steps of art. 12/8 are not written for it.
ALTER TABLE public_advances ADD COLUMN higher_advance INTEGER NOT NULL DEFAULT 0
  CHECK (higher_advance IN (0, 1));
-- The percentage the authority set; null when it is not known. Only with a higher advance, which
-- the server checks: a column added later cannot name another one here.
ALTER TABLE public_advances ADD COLUMN higher_basis_points INTEGER
  CHECK (higher_basis_points BETWEEN 1 AND 5000);
