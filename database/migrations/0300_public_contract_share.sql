-- Migration 0300: the company's own share of a public works contract it carries out in a temporary
-- partnership (BC31, ADR 0083 amendment of 28 December 2026), in basis points of the project's
-- contract value. Only that share counts towards the works a recognised contractor may carry out at
-- the same time (royal decree of 26 September 1991, art. 3, § 3). Null: no partnership recorded, so
-- the whole value counts. The partners themselves are not recorded.
ALTER TABLE public_contracts ADD COLUMN own_share_basis_points INTEGER
  CHECK (own_share_basis_points IS NULL OR own_share_basis_points BETWEEN 1 AND 10000);
