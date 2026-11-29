-- DASH1: the dashboard lists completed work orders across sites without scanning them all.
CREATE INDEX work_orders_state ON work_orders (state, updated_at);
