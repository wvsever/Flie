-- Migration 0088: an optional link from a site's execution coordinator to a person already in
-- Flie (BC23, ADR 0046 amendment of 6 December 2026, owner decision D-a7dc4e58). Besides the
-- coordinator's company, an administrator may point at one existing worker record or one member
-- record, by Flie's own record identifier: never a sign-in identifier, never a copied name, and
-- no new contact record for outside coordinators. At most one of the two is set.
-- The link goes when the person is erased, when a former worker is deleted under ended-record
-- retention, and when the site has been archived for a year (the nightly run); the company and
-- the dates stay.
ALTER TABLE site_coordination ADD COLUMN coordinator_worker_id TEXT REFERENCES workers (id);
ALTER TABLE site_coordination ADD COLUMN coordinator_user_id TEXT REFERENCES users (id)
  CHECK (coordinator_user_id IS NULL OR coordinator_worker_id IS NULL);

-- Erasure and retention find the links to one person without reading every site.
CREATE INDEX site_coordination_worker ON site_coordination (coordinator_worker_id)
  WHERE coordinator_worker_id IS NOT NULL;
CREATE INDEX site_coordination_user ON site_coordination (coordinator_user_id)
  WHERE coordinator_user_id IS NOT NULL;
