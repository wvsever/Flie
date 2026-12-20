-- Migration 0099: whether a worker is a manual worker, per engagement (BC29, ADR 0050 amendment
-- accepted by the owner on 16 December 2026, D-8decdb08-01de-49df-bb37-6c2b38d7e1bf, owner
-- checklist item 178). An administrator records it on the Workers page; the browser combines it
-- with the company's joint committee for manual workers to word the PC 124 notes. Advice only:
-- nothing reads it to refuse anything, and it is never shown on a worker's own screens.
--   worker_category: 'manual' (mainly manual work), 'other' (other staff) or 'unknown', the
--     default, so existing engagements need no answer.
-- Personal data: in the person's data export with the engagement, deleted with the engagement
-- under ended-record retention (ADR 0012) and set back to unknown on erasure (ADR 0013).
ALTER TABLE engagements ADD COLUMN worker_category TEXT NOT NULL DEFAULT 'unknown'
  CHECK (worker_category IN ('manual', 'other', 'unknown'));
