-- Migration 0081: the country a worksite lies in (BC28, ADR 0048). Belgium unless an
-- administrator records another country of the EU, the EEA, Switzerland or the United Kingdom.
-- The ready-to-start check reads it to ask whether an own worker planned on a site outside
-- Belgium has a Belgian A1 certificate recorded in the dossier for that day. Advice only; nothing
-- blocks planning. No personal data. Existing sites stay in Belgium.
ALTER TABLE worksites ADD COLUMN country TEXT NOT NULL DEFAULT 'BE'
  CHECK (length(country) = 2 AND country GLOB '[A-Z][A-Z]');
