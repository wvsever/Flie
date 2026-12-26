-- Migration 0258: the last vehicle facts of the low-emission check (BC21, ADR 0035 amendment of
-- 5 December 2026), typed from the registration papers and all optional: whether a lorry of
-- category N2 is up to or above a reference mass of 2,610 kg, whether a vehicle is a mobile crane,
-- a hybrid's CO2 in g/km, and the letter of a heavy vehicle's Euro VI (D or E, Regulation (EU)
-- 582/2011, annex I, appendix 9). The letter has its own column because euro_standard's CHECK
-- cannot change without rebuilding the table; it is set only next to 'euro-6'.
ALTER TABLE vehicles ADD COLUMN n2_mass TEXT CHECK (n2_mass IS NULL OR n2_mass IN ('light', 'heavy'));
ALTER TABLE vehicles ADD COLUMN mobile_crane INTEGER NOT NULL DEFAULT 0 CHECK (mobile_crane IN (0, 1));
ALTER TABLE vehicles ADD COLUMN hybrid_co2 INTEGER CHECK (hybrid_co2 IS NULL OR hybrid_co2 BETWEEN 0 AND 999);
ALTER TABLE vehicles ADD COLUMN euro_vi_stage TEXT CHECK (euro_vi_stage IS NULL OR euro_vi_stage IN ('d', 'e'));
