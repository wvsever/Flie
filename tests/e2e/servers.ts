import { availableParallelism, tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { checkPort } from '../../scripts/ports.ts';

/**
 * Browser tests run on several Playwright workers, each against its own `wrangler dev` server
 * with its own throwaway database (scripts/e2e-server.ts), so tests that change data never see
 * another worker's changes. Worker n uses port `firstPort + n`; the first is E2E_PORT, or 8810
 * plus CHECK_PORT_OFFSET (scripts/ports.ts).
 */
export const firstPort = checkPort('E2E_PORT', 8810);

/** One worker per core, at most 4: more did not make a 4-core machine faster. */
export const workerCount = Number(
  process.env['E2E_WORKERS'] ?? Math.max(1, Math.min(4, availableParallelism())),
);

export function baseUrlFor(parallelIndex: number): string {
  return `http://127.0.0.1:${String(firstPort + parallelIndex)}`;
}

/** Where the server on `port` keeps its local state (`wrangler dev --persist-to`). */
export function e2eStateDir(port: number): string {
  return join(tmpdir(), `flie-e2e-${String(port)}`);
}

/** The clean seeded database the server on `port` saved before it started. */
export function seededCopyFile(port: number): string {
  return join(e2eStateDir(port), 'seeded.sqlite');
}

const seedStatements = new Map<number, readonly string[]>();

function sqlLiteral(value: unknown): string {
  if (value === null) return 'NULL';
  if (typeof value === 'number' || typeof value === 'bigint') return String(value);
  if (typeof value === 'string') return `'${value.replaceAll("'", "''")}'`;
  if (value instanceof Uint8Array) return `X'${Buffer.from(value).toString('hex')}'`;
  throw new Error(`Unexpected ${typeof value} in the seeded database`);
}

/** Every row of the clean seeded database as INSERT statements, read once per server. */
function seededRows(port: number): readonly string[] {
  const known = seedStatements.get(port);
  if (known !== undefined) return known;
  const db = new DatabaseSync(seededCopyFile(port), { readOnly: true });
  try {
    const tables = db
      .prepare(
        `SELECT name FROM sqlite_master WHERE type = 'table' AND name <> 'd1_migrations'
           AND name NOT LIKE 'sqlite\\_%' ESCAPE '\\' AND name NOT LIKE '\\_cf\\_%' ESCAPE '\\'`,
      )
      .all()
      .map((row) => String(row['name']));
    const statements = tables.flatMap((table) =>
      db
        .prepare(`SELECT * FROM "${table.replaceAll('"', '""')}"`)
        .all()
        .map((row) => {
          const columns = Object.keys(row).map((column) => `"${column}"`);
          const values = Object.values(row).map(sqlLiteral);
          return `INSERT INTO "${table}" (${columns.join(', ')}) VALUES (${values.join(', ')})`;
        }),
    );
    seedStatements.set(port, statements);
    return statements;
  } finally {
    db.close();
  }
}

/**
 * Puts the seeded demo company back in the database of the server on `port` while it runs, in
 * one transaction, through the test-only Worker in front of the app (backend/test/e2e-front).
 * Which files a worker runs, and in what order, changes from run to run, so each file starts
 * from the same data instead of what the previous file left behind.
 */
export async function resetDatabase(port: number): Promise<void> {
  const response = await fetch(`http://127.0.0.1:${String(port)}/__e2e/reset`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(seededRows(port)),
  });
  if (!response.ok) throw new Error(`Resetting the test database failed: ${await response.text()}`);
}
