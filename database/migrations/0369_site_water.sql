-- Migration 0369: a card of a site's temporary connections can be for water too (BC112, ADR 0247
-- amendment of 1 January 2027). Cards so far are electricity. Water has no kind, check or claim: no
-- rule about it was read. An older Worker reads such a card as electricity without a check. No
-- personal data.
ALTER TABLE site_power_cards ADD COLUMN supply TEXT NOT NULL DEFAULT 'electricity'
  CHECK (supply IN ('electricity', 'water'));
