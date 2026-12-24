-- Migration 0215: three more facts of a public works contract (BC25, ADR 0082 amendment of
-- 24 December 2026). The browser works out the last day to post the guarantee and the payment day.
--   concluded_on: the day the contract was concluded; the guarantee is due thirty days later.
--   guarantee_posted_on: the day it was posted.
--   verification_days: a separate checking period before the sixty days of payment, which only an
--     authority recognised for health care can set (royal decree of 14 January 2013, art. 9, § 3/1).
ALTER TABLE public_contracts ADD COLUMN concluded_on TEXT
  CHECK (concluded_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE public_contracts ADD COLUMN guarantee_posted_on TEXT
  CHECK (guarantee_posted_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE public_contracts ADD COLUMN verification_days INTEGER
  CHECK (verification_days IS NULL OR (verification_days BETWEEN 1 AND 30 AND processing_days = 60));
