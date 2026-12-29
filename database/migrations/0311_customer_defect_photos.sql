-- Migration 0311: photos a customer adds to a defect they reported (BC64, ADR 0193 amendment), a
-- company choice that is off by default. Such a photo's object is sealed with the installation's key;
-- the office's own photos stay as they were. It goes with its file, and in the night after the
-- customer is erased.
ALTER TABLE after_sales_photos ADD COLUMN by_customer INTEGER NOT NULL DEFAULT 0 CHECK (by_customer IN (0, 1));
