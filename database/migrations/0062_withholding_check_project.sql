-- Migration 0062: a withholding check names the project it is for (BC3, ADR 0041 update of
-- 5 December 2026, accepted by the owner on 5 December 2026). From 1 January 2027 only a party
-- that can be held jointly liable may consult RSZ's debt data, about a company it has or is
-- considering a contract with, and it must be able to justify each consultation (Act of
-- 27 June 1969, art. 12 § 4). The project records that purpose. Optional: checks made before
-- 1 January 2027 have none, and a check without one is advised about, never refused. The server
-- checks that a named project exists; retention keeps a project while a check names it.
ALTER TABLE withholding_checks ADD COLUMN project_id TEXT REFERENCES projects (id);
