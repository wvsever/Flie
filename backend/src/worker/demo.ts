import type { Env } from './env';

/**
 * Public demo mode (ADR 0016). A demonstration installation sets DEMO_MODE to this exact
 * value. It offers one-click sign-in as the synthetic demo members on any host, turns off
 * invitations and photo uploads, and resets every record to the demo company snapshot each night.
 */
export const PUBLIC_DEMO = 'public-demo';

/** Problem reason for a feature the public demo turns off. */
export const DEMO_DISABLED = 'demo-disabled';

/**
 * Demo mode is on only when the flag is set and no sign-in provider is configured, so a real
 * installation that copies the flag by mistake keeps provider sign-in and never opens up.
 */
export function publicDemoActive(
  env: Pick<Env, 'DEMO_MODE'>,
  providersConfigured: boolean,
): boolean {
  return env.DEMO_MODE === PUBLIC_DEMO && !providersConfigured;
}

/**
 * Splits a seed file into single statements: drops comment lines and splits on semicolons.
 * The seed must not contain a semicolon inside a literal; a test checks the statement count.
 */
export function seedStatements(sql: string): string[] {
  return sql
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('--'))
    .join('\n')
    .split(';')
    .map((statement) => statement.trim())
    .filter((statement) => statement !== '');
}

/** Builds the demo company's statements for a moment in time. */
export type DemoCompany = (nowMs: number) => string[];

let demoCompany: DemoCompany | null = null;

/**
 * Registered by the demo Worker's own entry (`demo-entry.ts`), which only the `demo`
 * environment uses, so other installations do not carry the demo company in their bundle.
 */
export function registerDemoCompany(company: DemoCompany): void {
  demoCompany = company;
}

/** The demo company's statements, or the small seed's when no company is registered. */
export function demoResetStatements(nowMs: number, seedSql: string): string[] {
  return demoCompany === null ? seedStatements(seedSql) : demoCompany(nowMs);
}

export interface DemoReset {
  readonly tables: number;
  readonly statements: number;
  /** Rows D1 reports as written by the whole batch, indexes included. */
  readonly rowsWritten: number;
  readonly objects: number;
}

/**
 * Empties every application table and loads the demo company in one D1 batch, which runs as a
 * single transaction and counts as one query, then deletes every stored object when there is
 * a bucket. Tables are discovered from the schema so a table added by a later migration is
 * reset too. `statements` come from the snapshot, moved to the current week.
 */
export async function resetDemoData(
  db: D1Database,
  files: R2Bucket | undefined,
  statements: readonly string[],
): Promise<DemoReset> {
  const tables = await db
    .prepare(
      `SELECT name FROM sqlite_master
        WHERE type = 'table' AND name <> 'd1_migrations'
          AND name NOT LIKE 'sqlite\\_%' ESCAPE '\\' AND name NOT LIKE '\\_cf\\_%' ESCAPE '\\'`,
    )
    .all<{ name: string }>();
  const results = await db.batch([
    // Rows are deleted in any order; foreign keys are checked once, at the end of the batch.
    db.prepare('PRAGMA defer_foreign_keys = ON'),
    ...tables.results.map(({ name }) => db.prepare(`DELETE FROM "${name.replaceAll('"', '""')}"`)),
    ...statements.map((statement) => db.prepare(statement)),
  ]);
  const rowsWritten = results.reduce((sum, result) => sum + result.meta.rows_written, 0);

  let objects = 0;
  // A free demo may run without a bucket; then there is nothing to delete.
  if (files === undefined)
    return { tables: tables.results.length, statements: statements.length, rowsWritten, objects };
  let cursor: string | undefined;
  do {
    const page = await files.list(cursor === undefined ? {} : { cursor });
    if (page.objects.length > 0) {
      await files.delete(page.objects.map((object) => object.key));
      objects += page.objects.length;
    }
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor !== undefined);

  return { tables: tables.results.length, statements: statements.length, rowsWritten, objects };
}
