-- Migration 0366: what a day of delay costs under the contract with a private customer (BC97, ADR
-- 0222 amendment of 1 January 2027), as the office reads it there: the amount per day, the kind of
-- days it counts in, and the highest total when the contract sets one. The cost of a delay is worked
-- out in the browser as an estimate and is not stored. No personal data.
ALTER TABLE project_terms ADD COLUMN delay_cents INTEGER
  CHECK (delay_cents BETWEEN 1 AND 100000000);
ALTER TABLE project_terms ADD COLUMN delay_unit TEXT
  CHECK (delay_unit IN ('working', 'calendar'));
ALTER TABLE project_terms ADD COLUMN delay_max_cents INTEGER
  CHECK (delay_max_cents BETWEEN 1 AND 100000000000);
