-- Migration 0323: a product the company supplied that broke down at a customer's, inside a complaint
-- file (BC95, ADR 0220). It exists only while the file does.
-- Personal data: when a customer got a product, found the defect and what they chose. All facts are
-- one encrypted text (ADR 0153); beside it only what is needed to find and delete the row.
CREATE TABLE supplied_products (
  file_id TEXT PRIMARY KEY REFERENCES after_sales_files (id) ON DELETE CASCADE,
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL CHECK (version >= 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
