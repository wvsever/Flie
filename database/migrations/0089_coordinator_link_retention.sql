-- Migration 0089: how long a site's coordinator stays linked to a person in Flie after the site
-- was archived becomes a company setting under Settings → Record retention (BC23, ADR 0012
-- amendment of 7 December 2026), in days. 365 by default, the fixed period it replaces, so an
-- installation keeps behaving as before until an administrator chooses another. Without a
-- retention_policy row the default in backend/src/domain/retention.ts applies. Only a shorter
-- period can be chosen: keeping the link longer than the year the owner accepted under
-- D-a7dc4e58 would change personal-data handling and needs the owner.
ALTER TABLE retention_policy ADD COLUMN coordinator_link_days INTEGER NOT NULL DEFAULT 365
  CHECK (coordinator_link_days BETWEEN 1 AND 365);
