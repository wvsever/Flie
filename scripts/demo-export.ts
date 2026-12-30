/**
 * Turns the local demo company (built by `npm run demo:data -- --reset`) into one SQL file
 * that replaces every record of a hosted public demo (ADR 0016). The file first deletes the
 * rows of every application table, then inserts the demo company's records.
 *
 * Left out, because a hosted demo must not carry them: sessions, demo reviewers and sign-in
 * attempts (they belong to the local run) and invitations (a demo refuses them). Every table is
 * still emptied, so loading the file also ends every reviewer's session. Migration history stays as
 * it is. Photo records are left out too, unless --photos names a file for their images: then
 * the images are written there as a Workers KV bulk upload, under keys derived from their
 * SHA-256, so a daily rebuild overwrites the same keys instead of adding new ones.
 *
 * Usage: node scripts/demo-export.ts --output <file.sql> [--photos <kv-bulk.json>]
 * Then, images first so no record points at a missing image:
 *   npx wrangler kv bulk put <kv-bulk.json> --binding FILES_KV --remote --env demo --config private-deployments/wrangler.jsonc
 *   npx wrangler d1 execute DB --remote --env demo --config private-deployments/wrangler.jsonc --file <file.sql>
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { DatabaseSync } from 'node:sqlite';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { repoRoot } from './lib.ts';

const { values: options } = parseArgs({
  options: { output: { type: 'string' }, photos: { type: 'string' } },
});
if (options.output === undefined) {
  console.error('Usage: node scripts/demo-export.ts --output <file.sql> [--photos <kv-bulk.json>]');
  process.exit(2);
}

/** Tables whose rows never leave the local run. */
const SKIPPED_TABLES: ReadonlySet<string> = new Set([
  'd1_migrations',
  'sqlite_sequence',
  'sessions',
  'auth_flows',
  'demo_sessions',
  'demo_reviewers',
  'customer_sessions',
  'customer_invitations',
  'rate_limit_refusals',
  'invitations',
  'snag_photos',
  'condition_photos',
  'site_log_photos',
  // Sealed with this installation's key, which the public demo does not have (ADR 0151).
  'sign_records',
  // Sealed too (BC102, ADR 0237).
  'scaffold_inspections',
  'street_records',
  'after_sales_photos',
  'damage_photos',
  ...(options.photos === undefined ? ['work_order_photos', 'shared_photos'] : []),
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

// Photo images, read from the local bucket and renamed to content-derived keys.
const renamed = new Map<string, string>();
const bulk: { key: string; value: string; base64: true; metadata: { contentType: string } }[] = [];
if (options.photos !== undefined) {
  const rows = (
    JSON.parse(
      wrangler([
        'd1',
        'execute',
        'DB',
        '--json',
        '--command',
        "SELECT object_key, content_type, sha256 FROM work_order_photos WHERE state = 'stored' ORDER BY object_key",
      ]),
    ) as { results: { object_key: string; content_type: string; sha256: string }[] }[]
  )[0]?.results;
  const photoDir = mkdtempSync(join(tmpdir(), 'flie-demo-photos-'));
  try {
    for (const row of rows ?? []) {
      const file = join(photoDir, 'photo');
      wrangler(['r2', 'object', 'get', `flie-files-local/${row.object_key}`, '--file', file]);
      const bytes = readFileSync(file);
      if (createHash('sha256').update(bytes).digest('hex') !== row.sha256)
        throw new Error(`The image of ${row.object_key} does not match its recorded SHA-256.`);
      const key = `photos/demo-${row.sha256}`;
      renamed.set(row.object_key, key);
      bulk.push({
        key,
        value: bytes.toString('base64'),
        base64: true,
        metadata: { contentType: row.content_type },
      });
    }
  } finally {
    rmSync(photoDir, { recursive: true, force: true });
  }
}

const kept: { table: string; sql: string }[] = [];
const counts = new Map<string, number>();
for (const statement of statements) {
  const table = /^INSERT INTO "([^"]+)"/.exec(statement)?.[1];
  if (table === undefined || SKIPPED_TABLES.has(table)) continue;
  if (!tables.includes(table)) throw new Error(`The export names an unknown table: ${table}`);
  let text = statement.trimEnd();
  if (table === 'work_order_photos') {
    const key = /'(photos\/[^']+)'/.exec(text)?.[1];
    const target = key === undefined ? undefined : renamed.get(key);
    if (key === undefined || target === undefined) continue; // a reservation without an image
    text = text.replace(`'${key}'`, `'${target}'`);
  }
  kept.push({ table, sql: text });
  counts.set(table, (counts.get(table) ?? 0) + 1);
}

const quote = (name: string): string => `"${name.replaceAll('"', '""')}"`;
// Parents must precede children when inserting; delete in the opposite order. Deferred
// constraints are still needed for self-references and any future cyclic references.
const schemaOutput = wrangler([
  'd1',
  'execute',
  'DB',
  '--json',
  '--command',
  "SELECT type, name, tbl_name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' ORDER BY CASE type WHEN 'table' THEN 0 WHEN 'index' THEN 1 ELSE 2 END, name",
]);
const schema =
  (
    JSON.parse(schemaOutput) as {
      results: { type: string; name: string; tbl_name: string; sql: string }[];
    }[]
  )[0]?.results ?? [];
const database = new DatabaseSync(':memory:');
const ordered: string[] = [];
try {
  for (const entry of schema) {
    if (tables.includes(entry.tbl_name)) database.exec(entry.sql);
  }
  const parents = new Map(
    tables.map((table) => [
      table,
      database
        .prepare(`PRAGMA foreign_key_list(${quote(table)})`)
        .all()
        .flatMap((row) => (typeof row['table'] === 'string' ? [row['table']] : []))
        .filter((parent) => parent !== table && tables.includes(parent)),
    ]),
  );
  const remaining = new Set(tables);
  while (remaining.size > 0) {
    const ready = [...remaining].filter((table) =>
      (parents.get(table) ?? []).every((parent) => !remaining.has(parent)),
    );
    // The transaction's deferred checks handle cycles; replay below proves integrity.
    if (ready.length === 0) {
      ordered.push(...remaining);
      break;
    }
    for (const table of ready) {
      ordered.push(table);
      remaining.delete(table);
    }
  }
} catch (error) {
  database.close();
  throw error;
}

const output = [
  '-- Synthetic demo company for a hosted public demo (ADR 0016). Generated; do not commit.',
  'PRAGMA defer_foreign_keys = TRUE;',
  ...ordered.toReversed().map((table) => `DELETE FROM ${quote(table)};`),
  ...ordered.flatMap((table) => kept.filter((row) => row.table === table).map((row) => row.sql)),
  // Receipt images are not part of the work-order photo bundle. Keep the receipt, not a broken link.
  'UPDATE expense_receipts SET object_key = NULL, content_type = NULL, size_bytes = NULL, sha256 = NULL;',
  'UPDATE purchase_deliveries SET object_key = NULL, content_type = NULL, size_bytes = NULL;',
  '',
].join('\n');
// Rehearse the exact file against the migrated schema, first on an empty database
// and again over populated data. Never upload an invalid or incomplete export.
try {
  database.exec('PRAGMA foreign_keys = ON');
  for (let attempt = 0; attempt < 2; attempt += 1) {
    database.exec('BEGIN');
    database.exec(output);
    const violations = database.prepare('PRAGMA foreign_key_check').all();
    if (violations.length !== 0)
      throw new Error(`Demo export has foreign key violations: ${JSON.stringify(violations)}`);
    database.exec('COMMIT');
    for (const [table, count] of counts) {
      const actual = database.prepare(`SELECT COUNT(*) AS n FROM ${quote(table)}`).get()?.['n'];
      if (actual !== count) throw new Error(`Demo export count mismatch in ${table}`);
    }
  }
} finally {
  database.close();
}
console.log('Demo export passed two SQLite replays and foreign key checks.');
writeFileSync(options.output, output);
if (options.photos !== undefined) {
  writeFileSync(options.photos, JSON.stringify(bulk));
  console.log(`Wrote ${options.photos}: ${String(bulk.length)} photo images for Workers KV.`);
}

const total = [...counts.values()].reduce((sum, n) => sum + n, 0);
console.log(
  `Wrote ${options.output}: clears ${String(tables.length)} tables and inserts ${String(total)} rows ` +
    `(${[...counts].map(([table, n]) => `${table} ${String(n)}`).join(', ')}).`,
);
