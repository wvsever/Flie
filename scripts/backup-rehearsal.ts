/**
 * Backup and restore rehearsal (ticket REL1), entirely local. It builds a
 * synthetic installation in a throwaway directory, backs it up the way the
 * runbook in docs/deployment.md describes (a D1 export plus a copy of every
 * photo object the database lists), restores both into a second empty
 * directory, and compares every table and every photo checksum.
 *
 * It needs no Cloudflare account and touches no cloud resource.
 * Usage: node scripts/backup-rehearsal.ts
 */
import { spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const backend = join(root, 'backend');
const wranglerBin = join(root, 'node_modules', '.bin', 'wrangler');
const BUCKET = 'flie-files-local';
const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' };
const work = mkdtempSync(join(tmpdir(), 'flie-backup-'));
const backup = join(work, 'backup');

/**
 * Each side is its own project directory with a copy of the Worker config, so
 * its local state is separate. (`wrangler d1 export` reads only the default
 * local state of a project and has no --persist-to option.)
 */
function project(name: string): string {
  const dir = join(work, name);
  mkdirSync(dir, { recursive: true });
  const config = readFileSync(join(backend, 'wrangler.jsonc'), 'utf8')
    .replace('"src/worker/index.ts"', JSON.stringify(join(backend, 'src/worker/index.ts')))
    .replace('"../database/migrations"', JSON.stringify(join(root, 'database/migrations')))
    .replace(
      '"../frontend/dist/frontend/browser"',
      JSON.stringify(join(root, 'frontend/dist/frontend/browser')),
    );
  writeFileSync(join(dir, 'wrangler.jsonc'), config);
  return dir;
}
const source = project('source');
const restored = project('restored');

function wrangler(args: readonly string[], projectDir: string): string {
  const run = spawnSync(wranglerBin, [...args, '--local'], {
    cwd: projectDir,
    env,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (run.status !== 0)
    throw new Error(`wrangler ${args.join(' ')} failed:\n${run.stdout}${run.stderr}`);
  return run.stdout;
}

function query<T>(sql: string, persistTo: string): T[] {
  const output = wrangler(['d1', 'execute', 'DB', '--json', '--command', sql], persistTo);
  const parsed = JSON.parse(output) as { results: T[] }[];
  return parsed.flatMap((part) => part.results);
}

const sha256 = (bytes: Buffer | string): string => createHash('sha256').update(bytes).digest('hex');

/** Synthetic photos: real JPEG signatures with random filler, different per run. */
function seedPhotos(
  count: number,
): { id: string; key: string; file: string; sha: string; size: number }[] {
  const photos = [];
  for (let index = 0; index < count; index += 1) {
    const bytes = Buffer.concat([
      Buffer.from([0xff, 0xd8, 0xff, 0xe0]),
      Buffer.from(randomUUID().repeat(400)),
    ]);
    const file = join(work, `seed-${String(index)}.jpg`);
    writeFileSync(file, bytes);
    photos.push({
      id: randomUUID(),
      key: `photos/${randomUUID()}`,
      file,
      sha: sha256(bytes),
      size: bytes.length,
    });
  }
  return photos;
}

function main(): void {
  process.exitCode = 1;
  const started = performance.now();
  const timings: Record<string, number> = {};
  const lap = (name: string, from: number): number => {
    timings[name] = Math.round(performance.now() - from);
    return performance.now();
  };

  // 1. A synthetic installation: migrations, the demo seed, a work order with photos and an approval.
  let at = performance.now();
  wrangler(['d1', 'migrations', 'apply', 'DB'], source);
  wrangler(['d1', 'execute', 'DB', '--file', join(root, 'database/seed/demo.sql')], source);
  const order = randomUUID();
  const photos = seedPhotos(3);
  const now = new Date().toISOString();
  const statements = [
    `INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at)
     VALUES ('${order}', '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', 'Backup rehearsal (synthetic)', '2026-06-01',
       '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', 'accepted', '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a01', '${now}', '${now}');`,
    ...photos.map(
      (p) =>
        `INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at)
         VALUES ('${p.id}', '${order}', '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a03', '${p.key}', 'image/jpeg', ${String(p.size)}, '${p.sha}', 'stored', '${now}', '${now}');`,
    ),
    `INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by)
     VALUES ('${randomUUID()}', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', 1, 'start', '2026-06-01T06:00:00.000Z', '2026-06-01T06:00:01.000Z',
       '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a03');`,
  ];
  const seedFile = join(work, 'rehearsal-seed.sql');
  writeFileSync(seedFile, statements.map((s) => s.replace(/\s+/g, ' ')).join('\n'));
  wrangler(['d1', 'execute', 'DB', '--file', seedFile], source);
  for (const photo of photos)
    wrangler(['r2', 'object', 'put', `${BUCKET}/${photo.key}`, '--file', photo.file], source);
  at = lap('seed', at);

  // 2. Backup: the D1 export, then every object the photo table lists.
  mkdirSync(join(backup, 'objects'), { recursive: true });
  const dump = join(backup, 'd1.sql');
  wrangler(['d1', 'export', 'DB', '--output', dump], source);
  const listed = query<{ object_key: string; sha256: string }>(
    "SELECT object_key, sha256 FROM work_order_photos WHERE state = 'stored' ORDER BY object_key",
    source,
  );
  const manifest: { key: string; sha256: string; file: string }[] = [];
  for (const row of listed) {
    const file = join(backup, 'objects', row.object_key.replace('/', '_'));
    wrangler(['r2', 'object', 'get', `${BUCKET}/${row.object_key}`, '--file', file], source);
    manifest.push({ key: row.object_key, sha256: row.sha256, file });
  }
  writeFileSync(join(backup, 'manifest.json'), JSON.stringify(manifest, null, 2));
  at = lap('backup', at);

  // 3. Restore into empty storage: the export carries the schema and the migration log.
  wrangler(['d1', 'execute', 'DB', '--file', dump], restored);
  for (const entry of manifest)
    wrangler(['r2', 'object', 'put', `${BUCKET}/${entry.key}`, '--file', entry.file], restored);
  at = lap('restore', at);

  // 4. Verify: same tables, same rows, no pending migrations, and every photo's bytes match its checksum.
  const results: { name: string; ok: boolean; detail: string }[] = [];
  const check = (name: string, ok: boolean, detail = ''): void => {
    results.push({ name, ok, detail });
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : `  (${detail})`}`);
  };
  const tables = query<{ name: string }>(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' ORDER BY name",
    source,
  ).map((row) => row.name);
  // One command per side reads every table, so the comparison costs two Wrangler runs, not two per table.
  const dumpAll = (projectDir: string): string[] => {
    const sql = tables.map((table) => `SELECT * FROM "${table}" ORDER BY 1;`).join(' ');
    const output = wrangler(['d1', 'execute', 'DB', '--json', '--command', sql], projectDir);
    return (JSON.parse(output) as { results: unknown[] }[]).map((part) =>
      JSON.stringify(part.results),
    );
  };
  const before = dumpAll(source);
  const after = dumpAll(restored);
  let rows = 0;
  tables.forEach((table, index) => {
    const count = (JSON.parse(before[index] ?? '[]') as unknown[]).length;
    rows += count;
    const same = sha256(before[index] ?? '') === sha256(after[index] ?? '');
    if (!same || count > 0)
      check(`table ${table} restored identically`, same, `${String(count)} rows`);
  });
  // The comparison must notice a difference: change one restored row and compare again.
  wrangler(
    [
      'd1',
      'execute',
      'DB',
      '--command',
      "UPDATE users SET display_name = display_name || ' (changed)' WHERE rowid = 1",
    ],
    restored,
  );
  const tampered = dumpAll(restored);
  const usersIndex = tables.indexOf('users');
  check(
    'the comparison detects a changed row',
    sha256(tampered[usersIndex] ?? '') !== sha256(before[usersIndex] ?? ''),
  );
  const pending = wrangler(['d1', 'migrations', 'list', 'DB'], restored);
  check('restored database has no pending migrations', /No migrations to apply/i.test(pending));
  for (const entry of manifest) {
    const file = join(work, 'verify.bin');
    wrangler(['r2', 'object', 'get', `${BUCKET}/${entry.key}`, '--file', file], restored);
    check(
      `photo ${entry.key} matches its recorded checksum`,
      sha256(readFileSync(file)) === entry.sha256,
    );
  }
  lap('verify', at);

  const failed = results.filter((result) => !result.ok);
  console.log(
    `\n${String(results.length - failed.length)}/${String(results.length)} checks passed. ` +
      `${String(tables.length)} tables, ${String(rows)} rows, ${String(manifest.length)} photos; ` +
      `export ${String(statSync(dump).size)} bytes. Timings (ms): ${JSON.stringify(timings)}, total ${String(Math.round(performance.now() - started))}.`,
  );
  if (failed.length === 0) process.exitCode = 0;
}

try {
  main();
} finally {
  rmSync(work, { recursive: true, force: true });
}
