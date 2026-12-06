import { env } from 'cloudflare:workers';

/**
 * How many rows mention a text, in any column of any table: the erasure tests' proof that a name
 * or note is gone everywhere.
 *
 * It reads every table's columns in one query and counts every table in one batch. Asking table
 * by table took two round trips per table (about 170 for the schema's 85 tables), so a test that
 * checks seven texts made over a thousand sequential calls to the database; on a busy machine,
 * with each call waiting its turn for a core, that alone passed the 5-second test limit.
 */
export async function mentions(text: string): Promise<number> {
  const { results } = await env.DB.prepare(
    `SELECT m.name AS tableName, json_group_array(p.name) AS columns
       FROM sqlite_master AS m, pragma_table_info(m.name) AS p
      WHERE m.type = 'table' AND m.name NOT LIKE 'sqlite_%' AND m.name NOT LIKE '_cf_%'
        AND m.name <> 'd1_migrations'
      GROUP BY m.name`,
  ).all<{ tableName: string; columns: string }>();
  const counts = await env.DB.batch<{ n: number }>(
    results.map(({ tableName, columns }) => {
      const where = (JSON.parse(columns) as string[])
        .map((column) => `CAST("${column}" AS TEXT) LIKE ?1`)
        .join(' OR ');
      return env.DB.prepare(`SELECT count(*) AS n FROM "${tableName}" WHERE ${where}`).bind(
        `%${text}%`,
      );
    }),
  );
  return counts.reduce((total, result) => total + (result.results[0]?.n ?? 0), 0);
}
