-- Migration 0198: work ordered at a customer's home (BC79, ADR 0145). Beside the contract checks of
-- a quotation (BC24): whether the customer called for an urgent repair, the days of the withdrawal
-- information and of the written request to start within the 14 days, and, when the customer
-- withdrew, the day and the share of the work done. Typed by an administrator; null means not
-- recorded. The last day to withdraw and every amount are worked out in the browser, and nothing is
-- refused because of them. No customer's name.
ALTER TABLE quotation_contract_checks ADD COLUMN urgent_repair TEXT
  CHECK (urgent_repair IS NULL OR urgent_repair IN ('yes', 'no', 'adviser'));
ALTER TABLE quotation_contract_checks ADD COLUMN withdrawal_info_on TEXT
  CHECK (withdrawal_info_on IS NULL OR length(withdrawal_info_on) = 10);
ALTER TABLE quotation_contract_checks ADD COLUMN early_start_asked_on TEXT
  CHECK (early_start_asked_on IS NULL OR length(early_start_asked_on) = 10);
ALTER TABLE quotation_contract_checks ADD COLUMN withdrawn_on TEXT
  CHECK (withdrawn_on IS NULL OR length(withdrawn_on) = 10);
-- The share of the work done that day, in whole percent.
ALTER TABLE quotation_contract_checks ADD COLUMN done_percent INTEGER
  CHECK (done_percent IS NULL OR done_percent BETWEEN 0 AND 100);
