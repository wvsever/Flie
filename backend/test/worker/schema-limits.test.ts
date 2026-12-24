import { env } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';

/** D1 refuses a table with more columns; the local database does not. */
const MAX_COLUMNS = 100;

describe('the schema within D1’s limits', () => {
  it('leaves room in every table', async () => {
    const { results } = await env.DB.prepare(
      `SELECT m.name AS tableName, count(*) AS columns
       FROM sqlite_master AS m, pragma_table_info(m.name) AS p
       WHERE m.type = 'table' AND m.name NOT LIKE 'sqlite_%' AND m.name NOT LIKE '_cf_%'
       GROUP BY m.name HAVING count(*) > ?`,
    )
      .bind(MAX_COLUMNS - 10)
      .all();
    // A new company choice is a row of company_choice_values (ADR 0045), not another column.
    expect(results).toEqual([]);
  });
});
