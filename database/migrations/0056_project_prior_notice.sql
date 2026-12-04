-- Migration 0056: whether a project's works need a prior notice under the Welfare Act
-- (BC2, ADR 0042). Below the declaration-of-works thresholds the exemption of art. 31 of the
-- royal decree of 27 December 2007 does not apply to such works (art. 30bis, § 9, of the Act
-- of 27 June 1969). 1 yes, 0 no; NULL until an administrator records it, and the rule then
-- stays unknown below the thresholds. No personal data.
ALTER TABLE projects ADD COLUMN prior_notice INTEGER
  CHECK (prior_notice IS NULL OR prior_notice IN (0, 1));
