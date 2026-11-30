/**
 * Writes the public demo's company as one SQL file for today (ADR 0016), for the first load
 * of a demo installation: `wrangler d1 execute DB --remote --file <output>`. The nightly run
 * loads the same snapshot in the Worker afterwards.
 *
 * It empties every table the snapshot covers, plus sign-ins, and loads the snapshot with its
 * dates moved to the current week. It reads no account and touches no cloud resource.
 * Usage: node scripts/demo-hosted-sql.ts <output.sql>
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseSnapshot, snapshotStatements } from '../backend/src/worker/demo-snapshot.ts';

const root = new URL('..', import.meta.url).pathname;
const output = process.argv[2];
if (output === undefined) throw new Error('Usage: node scripts/demo-hosted-sql.ts <output.sql>');

const text = readFileSync(join(root, 'database', 'seed', 'demo-company.sql'), 'utf8');
const { header } = parseSnapshot(text);
const tables = [...header.tables, 'sessions', 'auth_flows'];
const statements = [
  'PRAGMA defer_foreign_keys = ON',
  ...tables.map((table) => `DELETE FROM "${table}"`),
  ...snapshotStatements(text, Date.now()),
];
writeFileSync(output, `${statements.join(';\n')};\n`);
console.log(
  `Wrote ${String(statements.length)} statements for the week of ${new Date().toISOString().slice(0, 10)} to ${output}.`,
);
