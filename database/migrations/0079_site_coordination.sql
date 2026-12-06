-- Migration 0079: prior notice and safety coordination facts per site (BC23, ADR 0046).
-- An administrator records, per site, the facts the royal decree of 25 January 2001 on temporary
-- or mobile construction sites turns on: the expected first working day, the surface (below
-- 500 m2 or not), works of annex V, the risk activities of art. 26, § 1, the expected duration,
-- peak crew and man-days, and the planned number of contractors; and what the company did about
-- it: the day the prior notice was sent with its reference, and the day the execution coordinator
-- was appointed with the coordinator's company. The browser works out whether a prior notice and a
-- coordinator appear to be needed, as advice only: no rule reads these facts on the server, and
-- nothing is filed or refused. Null means not recorded (unknown). No person's name is kept.
-- A table of its own rather than columns on worksites: a restore recreates tables in their order.
CREATE TABLE site_coordination (
  worksite_id TEXT PRIMARY KEY REFERENCES worksites (id),
  -- The expected first working day on the site.
  starts_on TEXT CHECK (starts_on IS NULL
    OR starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The total surface of the construction: below 500 m2 (arts. 4 and 4septiesdecies).
  surface TEXT CHECK (surface IS NULL OR surface IN ('under-500', '500-or-more')),
  -- Building or demolishing a work of annex V (bridges, towers, chimneys...): 1 yes, 0 no.
  annex_v INTEGER CHECK (annex_v IS NULL OR annex_v IN (0, 1)),
  -- ["burial-sinking-falling", ...] from art. 26, § 1, checked by the server; [] for none.
  risk_activities TEXT CHECK (risk_activities IS NULL
    OR (json_valid(risk_activities) AND json_type(risk_activities) = 'array')),
  working_days INTEGER CHECK (working_days IS NULL OR working_days BETWEEN 1 AND 3650),
  peak_workers INTEGER CHECK (peak_workers IS NULL OR peak_workers BETWEEN 1 AND 10000),
  man_days INTEGER CHECK (man_days IS NULL OR man_days BETWEEN 1 AND 1000000),
  -- Contractors expected on the site, the company included, at the same time or one after the other.
  contractors INTEGER CHECK (contractors IS NULL OR contractors BETWEEN 1 AND 999),
  notice_sent_on TEXT CHECK (notice_sent_on IS NULL
    OR notice_sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  notice_reference TEXT CHECK (notice_reference IS NULL OR length(notice_reference) BETWEEN 1 AND 60),
  coordinator_appointed_on TEXT CHECK (coordinator_appointed_on IS NULL
    OR coordinator_appointed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The coordinator's company, never a person's name.
  coordinator_company TEXT CHECK (coordinator_company IS NULL
    OR length(coordinator_company) BETWEEN 1 AND 120),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;
