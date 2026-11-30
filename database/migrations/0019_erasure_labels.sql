-- Migration 0019: erasure label numbers that never go back (ticket REL1).
-- Erasure numbered "Former worker N" by counting erased rows. Since migration 0018 the nightly
-- retention run can delete an erased worker without a login, so that count can fall and hand out
-- a number already given. A counter per kind only goes up; it starts from the existing counts.
CREATE TABLE erasure_labels (
  kind TEXT PRIMARY KEY CHECK (kind IN ('worker', 'member')),
  last_number INTEGER NOT NULL CHECK (last_number >= 0)
) STRICT;
INSERT INTO erasure_labels (kind, last_number)
  SELECT 'worker', count(*) FROM workers WHERE erased_at IS NOT NULL;
INSERT INTO erasure_labels (kind, last_number)
  SELECT 'member', count(*) FROM users WHERE erased_at IS NOT NULL;
