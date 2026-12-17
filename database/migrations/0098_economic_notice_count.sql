-- Migration 0098: which count of "vier werkdagen" the company applies to the notice of a full
-- economic-unemployment suspension in PC 124 (ADR 0064, amendment of 16 December 2026; ADR 0045).
-- The royal decree of 30 July 2010, art. 2, asks for the notice "ten laatste vier werkdagen op
-- voorhand" and defines no working day; neither does art. 51 of the Employment Contracts Act it
-- executes. The RVA's leaflet E21 (guidance) counts Saturday as a working day and Sunday not.
-- Recorded as open question Q-815241d0-7ca9-43fa-af7e-952bc450058d under D-047877e9: no legal
-- instrument gives the value, so the default is unknown (NULL), and the page shows both counts.
--   economic_notice_count: NULL (unknown, the default), 'rva-e21' (Monday to Saturday, E21) or
--     'weekdays' (Monday to Friday). Always shown as the company's own, unvalidated value.
--   economic_notice_advice: on whose advice, where given: a kind of adviser, never a person's
--     name: 'social-secretariat', 'accountant', 'lawyer' or 'other'; NULL when not given.
-- The value changes the economic-unemployment page's advice only; nothing reads it to refuse a
-- request, and nothing about it is sent to a government service. Every save is audited.
ALTER TABLE company_choices ADD COLUMN economic_notice_count TEXT
  CHECK (economic_notice_count IS NULL OR economic_notice_count IN ('rva-e21', 'weekdays'));
ALTER TABLE company_choices ADD COLUMN economic_notice_advice TEXT
  CHECK (
    economic_notice_advice IS NULL
    OR economic_notice_advice IN ('social-secretariat', 'accountant', 'lawyer', 'other')
  );
ALTER TABLE company_choices ADD COLUMN economic_notice_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN economic_notice_changed_by TEXT REFERENCES users (id);
