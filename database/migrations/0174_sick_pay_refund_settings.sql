-- Migration 0174: settings of the sick-pay refund page (BC50, ADR 0123). A small PC 124 company can
-- get the guaranteed wage of a sick manual worker back when the certificate goes out in time
-- (agreement of 20 April 2023, 179607/CO/124). The page works out the last day in the browser and
-- stores nothing about anyone; these five values are about the company only.
--   sick_pay_size: the RSZ size class, 'below-20' or '20-or-more'; null while not known.
--   sick_pay_size_on: the day from which the company knows that class.
--   sick_pay_office, sick_pay_office_url: the compensation office and its web page.
--   sick_pay_sender: who sends the certificates, the company itself or its social secretariat.
ALTER TABLE company_choices ADD COLUMN sick_pay_size TEXT
  CHECK (sick_pay_size IN ('below-20', '20-or-more'));
ALTER TABLE company_choices ADD COLUMN sick_pay_size_on TEXT
  CHECK (sick_pay_size_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE company_choices ADD COLUMN sick_pay_office TEXT
  CHECK (length(sick_pay_office) BETWEEN 1 AND 120);
ALTER TABLE company_choices ADD COLUMN sick_pay_office_url TEXT
  CHECK (length(sick_pay_office_url) BETWEEN 9 AND 300 AND sick_pay_office_url LIKE 'https://%');
ALTER TABLE company_choices ADD COLUMN sick_pay_sender TEXT
  CHECK (sick_pay_sender IN ('company', 'social-secretariat'));
ALTER TABLE company_choices ADD COLUMN sick_pay_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN sick_pay_changed_by TEXT REFERENCES users (id);
