-- Migration 0167: whether a worker uses their own tools, from a date (BC35, ADR 0118). PC 124
-- agreement 123026/CO/124, art. 3, A, gives an allowance for wear per trade, only to a worker who
-- owns every tool on that trade's list. Recorded while the company's choice pay_own_tools is on.
--   trade: the worker owns every tool on the list for this trade, by the item of art. 3, A; null
--     records that from this date they no longer do.
-- Personal data: in the person's data export, deleted on erasure (ADR 0013) and with a former
-- worker (ADR 0012).
CREATE TABLE own_tools (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  trade TEXT CHECK (trade IN (
    'marble-stone', 'joinery', 'plumbing', 'plastering', 'structural-carpentry', 'bricklaying',
    'white-stone', 'floor-tiling')),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  created_at TEXT NOT NULL
) STRICT;

-- One value per worker and start date.
CREATE UNIQUE INDEX own_tools_worker_start ON own_tools (worker_id, starts_on);
