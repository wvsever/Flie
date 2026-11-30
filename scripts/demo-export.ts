/**
 * Turns the local demo company (built by `npm run demo:data -- --reset`) into one SQL file
 * that replaces every record of a hosted public demo (ADR 0016). The file first deletes the
 * rows of every application table, then inserts the demo company's records.
 *
 * Left out, because a hosted demo must not carry them: sessions and sign-in attempts (they
 * belong to the local run), invitations (a demo refuses them), and photo records (a free demo
 * has no bucket, so their images would be missing). Migration history stays as it is.
 *
 * Usage: node scripts/demo-export.ts --output <file.sql>
 * Then:  npx wrangler d1 execute DB --remote --env demo --config private-deployments/wrangler.jsonc --file <file.sql>
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { repoRoot } from './lib.ts';

const { values: options } = parseArgs({ options: { output: { type: 'string' } } });
if (options.output === undefined) {
  console.error('Usage: node scripts/demo-export.ts --output <file.sql>');
  process.exit(2);
}

/** Tables whose rows never leave the local run. */
export const SKIPPED_TABLES: ReadonlySet<string> = new Set([
  'd1_migrations',
  'sqlite_sequence',
  'sessions',
  'auth_flows',
  'invitations',
  'work_order_photos',
]);

const backend = join(repoRoot, 'backend');
const wranglerBin = join(repoRoot, 'node_modules', '.bin', 'wrangler');
const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' };

function wrangler(args: readonly string[]): string {
  // The default local state, backend/.wrangler/state, is where demo-data.ts builds the company;
  // `d1 export` accepts no --persist-to.
  const run = spawnSync(wranglerBin, [...args, '--local'], {
    cwd: backend,
    env,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (run.status !== 0) throw new Error(`wrangler ${args.join(' ')} failed:\n${run.stderr}`);
  return run.stdout;
}

const tablesOutput = wrangler([
  'd1',
  'execute',
  'DB',
  '--json',
  '--command',
  "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite\\_%' ESCAPE '\\' AND name NOT LIKE '\\_cf\\_%' ESCAPE '\\' AND name <> 'd1_migrations' ORDER BY name",
]);
const tables = (JSON.parse(tablesOutput) as { results: { name: string }[] }[])[0]?.results.map(
  (row) => row.name,
);
if (tables === undefined || !tables.includes('users')) {
  console.error('No local demo company found. Run "npm run demo:data -- --reset" first.');
  process.exit(1);
}

const dir = mkdtempSync(join(tmpdir(), 'flie-demo-export-'));
let dump: string;
try {
  const file = join(dir, 'dump.sql');
  wrangler(['d1', 'export', 'DB', '--no-schema', '--output', file]);
  dump = readFileSync(file, 'utf8');
} finally {
  rmSync(dir, { recursive: true, force: true });
}

// The export writes one statement per line, but a text value may itself contain a line break,
// so a statement runs until the next line that starts a new one.
const statements: string[] = [];
for (const line of dump.split('\n')) {
  if (/^(INSERT INTO "|PRAGMA )/.test(line) || statements.length === 0) statements.push(line);
  else statements.push(`${statements.pop() ?? ''}\n${line}`);
}

const kept: string[] = [];
const counts = new Map<string, number>();
for (const statement of statements) {
  const table = /^INSERT INTO "([^"]+)"/.exec(statement)?.[1];
  if (table === undefined || SKIPPED_TABLES.has(table)) continue;
  if (!tables.includes(table)) throw new Error(`The export names an unknown table: ${table}`);
  kept.push(statement.trimEnd());
  counts.set(table, (counts.get(table) ?? 0) + 1);
}

const quote = (name: string): string => `"${name.replaceAll('"', '""')}"`;
const output = [
  '-- Synthetic demo company for a hosted public demo (ADR 0016). Generated; do not commit.',
  // Rows are deleted and inserted in any order; foreign keys are checked at the end.
  'PRAGMA defer_foreign_keys = TRUE;',
  ...tables.map((table) => `DELETE FROM ${quote(table)};`),
  ...kept,
  '',
].join('\n');
writeFileSync(options.output, output);

const total = [...counts.values()].reduce((sum, n) => sum + n, 0);
console.log(
  `Wrote ${options.output}: clears ${String(tables.length)} tables and inserts ${String(total)} rows ` +
    `(${[...counts].map(([table, n]) => `${table} ${String(n)}`).join(', ')}).`,
);
