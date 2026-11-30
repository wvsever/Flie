/**
 * Node.js host rehearsal (ticket REL2, ADR 0020), entirely local. It builds a synthetic
 * Cloudflare installation with local D1 and R2, backs it up the way the runbook in
 * docs/deployment.md describes, imports the backup into the Node.js host (a SQLite file and an
 * S3-compatible test bucket), compares every table and photo checksum, and checks that a
 * changed object is refused. It then serves the imported installation with the built host and
 * measures start-up time, memory and request latency on this machine.
 *
 * It needs `npm run build` first (the host bundle and the app), no account and no network.
 * The S3 side is the in-process test server from backend/test/node, not a hosted provider.
 * Usage: node scripts/node-host-rehearsal.ts
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { cpus, totalmem, tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { S3TestServer } from '../backend/test/node/s3-test-server.ts';

const root = new URL('..', import.meta.url).pathname;
const backend = join(root, 'backend');
const bundle = join(backend, 'dist/node-host/flie-node.mjs');
const staticDir = join(root, 'frontend/dist/frontend/browser');
const wranglerBin = join(root, 'node_modules', '.bin', 'wrangler');
const BUCKET = 'flie-files-local';
const ADMIN = '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a01';
const CREDENTIALS = {
  accessKeyId: 'REHEARSALKEY',
  secretAccessKey: 'rehearsal-secret-not-a-real-key',
  region: 'rehearsal-1',
};
const work = mkdtempSync(join(tmpdir(), 'flie-node-host-'));
const backup = join(work, 'backup');
const source = join(work, 'source');

const results: { name: string; ok: boolean; detail: string }[] = [];
function check(name: string, ok: boolean, detail = ''): void {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : `  (${detail})`}`);
}
const sha256 = (bytes: Uint8Array | string): string =>
  createHash('sha256').update(bytes).digest('hex');

function wrangler(args: readonly string[]): string {
  const run = spawnSync(wranglerBin, [...args, '--local'], {
    cwd: source,
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' },
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (run.status !== 0)
    throw new Error(`wrangler ${args.join(' ')} failed:\n${run.stdout}${run.stderr}`);
  return run.stdout;
}

/** A Cloudflare installation in its own project directory, as the backup rehearsal builds one. */
function sourceInstallation(): { key: string; sha: string }[] {
  mkdirSync(source, { recursive: true });
  const config = readFileSync(join(backend, 'wrangler.jsonc'), 'utf8')
    .replace('"src/worker/index.ts"', JSON.stringify(join(backend, 'src/worker/index.ts')))
    .replace('"../database/migrations"', JSON.stringify(join(root, 'database/migrations')))
    .replace('"../frontend/dist/frontend/browser"', JSON.stringify(staticDir));
  writeFileSync(join(source, 'wrangler.jsonc'), config);
  wrangler(['d1', 'migrations', 'apply', 'DB']);
  wrangler(['d1', 'execute', 'DB', '--file', join(root, 'database/seed/demo.sql')]);
  const order = randomUUID();
  const now = new Date().toISOString();
  const photos = [0, 1, 2].map((index) => {
    const bytes = Buffer.concat([
      Buffer.from([0xff, 0xd8, 0xff, 0xe0]),
      Buffer.from(randomUUID().repeat(300 * (index + 1))),
    ]);
    const file = join(work, `seed-${String(index)}.jpg`);
    writeFileSync(file, bytes);
    return {
      id: randomUUID(),
      key: `photos/${randomUUID()}`,
      file,
      sha: sha256(bytes),
      size: bytes.length,
    };
  });
  const statements = [
    `INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at)
     VALUES ('${order}', '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', 'Node host rehearsal (synthetic)', '2026-06-01',
       '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', 'accepted', '${ADMIN}', '${now}', '${now}');`,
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
  wrangler(['d1', 'execute', 'DB', '--file', seedFile]);
  for (const photo of photos)
    wrangler(['r2', 'object', 'put', `${BUCKET}/${photo.key}`, '--file', photo.file]);
  return photos.map(({ key, sha }) => ({ key, sha }));
}

interface HostRun {
  readonly status: number | null;
  readonly report: Record<string, unknown>;
  readonly output: string;
}

/** Runs one host command. Asynchronous: the test bucket answers from this same process. */
async function host(command: readonly string[], env: Record<string, string>): Promise<HostRun> {
  const child = spawn(
    process.execPath,
    ['--disable-warning=ExperimentalWarning', bundle, ...command],
    { cwd: root, env: { PATH: process.env['PATH'] ?? '', ...env } },
  );
  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (chunk: Buffer) => (stdout += chunk.toString()));
  child.stderr.on('data', (chunk: Buffer) => (stderr += chunk.toString()));
  const status = await new Promise<number | null>((resolve) => child.once('exit', resolve));
  const line = stdout.trim().split('\n').at(-1) ?? '{}';
  let report: Record<string, unknown>;
  try {
    report = JSON.parse(line) as Record<string, unknown>;
  } catch {
    report = {};
  }
  return { status, report, output: `${stdout}${stderr}` };
}

/** Every table's rows, in a stable order, from a SQLite file. */
function sqliteTables(path: string, tables: readonly string[]): string[] {
  const db = new DatabaseSync(path, { readOnly: true });
  try {
    return tables.map((table) =>
      JSON.stringify(
        db
          .prepare(`SELECT * FROM "${table}" ORDER BY 1`)
          .all()
          .map((row) => ({ ...row })),
      ),
    );
  } finally {
    db.close();
  }
}

function percentile(values: readonly number[], p: number): number {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))] ?? 0;
}

function memory(pid: number): { rssMiB: number; peakMiB: number } {
  const status = readFileSync(`/proc/${String(pid)}/status`, 'utf8');
  const kib = (name: string): number =>
    Number(new RegExp(`${name}:\\s+(\\d+)`).exec(status)?.[1] ?? '0');
  return {
    rssMiB: Math.round(kib('VmRSS') / 102.4) / 10,
    peakMiB: Math.round(kib('VmHWM') / 102.4) / 10,
  };
}

/**
 * A measurement crew, added straight to the imported SQLite file: 25 synthetic employees at
 * Harbour Lane, each with 52 weeks of weekday clock-ins (start and stop) before 1 June 2026.
 */
function addCrewHistory(path: string): number {
  const db = new DatabaseSync(path);
  const at = '2025-06-01T08:00:00Z';
  let events = 0;
  try {
    const employer = (
      db.prepare('SELECT id FROM employers ORDER BY id LIMIT 1').get() as { id: string }
    ).id;
    db.exec('BEGIN');
    for (let person = 0; person < 25; person += 1) {
      const userId = randomUUID();
      const workerId = randomUUID();
      const name = `Measurement worker ${String(person + 1)} (synthetic)`;
      db.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, ?, 'employee', 'active', ?, ?)",
      ).run(userId, name, at, at);
      db.prepare(
        'INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
      ).run(workerId, name, userId, at, at);
      db.prepare(
        "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2025-06-01', NULL, ?, ?)",
      ).run(randomUUID(), workerId, employer, at, at);
      db.prepare(
        "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', 'crew', '2025-06-01', NULL, ?, ?)",
      ).run(randomUUID(), workerId, at, at);
      const insert = db.prepare(
        'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      );
      let sequence = 0;
      for (let day = 364; day >= 1; day -= 1) {
        const date = new Date(Date.parse('2026-06-01T00:00:00Z') - day * 86_400_000);
        if (date.getUTCDay() === 0 || date.getUTCDay() === 6) continue;
        const iso = date.toISOString().slice(0, 10);
        for (const [type, time] of [
          ['start', '05:00'],
          ['stop', '13:30'],
        ] as const) {
          sequence += 1;
          const instant = `${iso}T${time}:00.000Z`;
          insert.run(
            randomUUID(),
            workerId,
            sequence,
            type,
            instant,
            instant,
            type === 'start' ? '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01' : null,
            userId,
          );
          events += 1;
        }
      }
    }
    db.exec('COMMIT');
    db.exec('PRAGMA wal_checkpoint(TRUNCATE)');
  } finally {
    db.close();
  }
  return events;
}

async function serve(
  env: Record<string, string>,
): Promise<{ child: ChildProcess; port: number; startupMs: number }> {
  const started = performance.now();
  const child = spawn(
    process.execPath,
    ['--disable-warning=ExperimentalWarning', bundle, 'serve'],
    {
      cwd: root,
      env: { PATH: process.env['PATH'] ?? '', ...env, FLIE_PORT: '0', FLIE_MAINTENANCE: 'off' },
      stdio: ['ignore', 'pipe', 'inherit'],
    },
  );
  const port = await new Promise<number>((resolve, reject) => {
    let buffered = '';
    child.stdout.on('data', (chunk: Buffer) => {
      buffered += chunk.toString();
      const match = /"message":"listening","port":(\d+)/.exec(buffered);
      if (match !== null) resolve(Number(match[1]));
    });
    child.once('exit', (code) => {
      reject(new Error(`host exited with ${String(code)}`));
    });
  });
  return { child, port, startupMs: Math.round(performance.now() - started) };
}

async function main(): Promise<void> {
  process.exitCode = 1;
  for (const [name, path] of [
    ['host bundle', bundle],
    ['built app', join(staticDir, 'index.html')],
  ] as const)
    if (!existsSync(path)) throw new Error(`${name} missing at ${path}: run npm run build first`);
  const timings: Record<string, number> = {};
  let at = performance.now();
  const lap = (name: string): void => {
    timings[name] = Math.round(performance.now() - at);
    at = performance.now();
  };

  // 1. A Cloudflare installation, and its backup: the D1 export and every listed photo object.
  const photos = sourceInstallation();
  mkdirSync(join(backup, 'objects'), { recursive: true });
  const dump = join(backup, 'd1.sql');
  wrangler(['d1', 'export', 'DB', '--output', dump]);
  for (const photo of photos)
    wrangler([
      'r2',
      'object',
      'get',
      `${BUCKET}/${photo.key}`,
      '--file',
      join(backup, 'objects', photo.key.replaceAll('/', '_')),
    ]);
  lap('cloudflare installation and backup');

  // 2. Import into the Node.js host: a new SQLite file and the S3-compatible bucket.
  const s3 = await new S3TestServer('flie-files', CREDENTIALS).start();
  const settings = (database: string): Record<string, string> => ({
    FLIE_DATABASE: database,
    FLIE_MIGRATIONS: join(root, 'database/migrations'),
    FLIE_STATIC_DIR: staticDir,
    FLIE_S3_ENDPOINT: s3.endpoint,
    FLIE_S3_BUCKET: 'flie-files',
    FLIE_S3_REGION: CREDENTIALS.region,
    FLIE_S3_ACCESS_KEY_ID: CREDENTIALS.accessKeyId,
    FLIE_S3_SECRET_ACCESS_KEY: CREDENTIALS.secretAccessKey,
  });
  const database = join(work, 'flie.sqlite');
  try {
    const imported = await host(
      ['import', '--d1-export', dump, '--objects', join(backup, 'objects')],
      settings(database),
    );
    check('import succeeds', imported.status === 0, imported.status === 0 ? '' : imported.output);
    check(
      'import copied and verified every photo',
      imported.report['photos'] === photos.length,
      `${String(imported.report['photos'])} photos`,
    );
    check(
      'imported database has no pending migrations',
      Array.isArray(imported.report['pendingMigrations']) &&
        imported.report['pendingMigrations'].length === 0,
    );
    lap('import');

    // 3. Verify: every table identical to the Cloudflare side, every object's bytes match.
    const tables = (
      JSON.parse(
        wrangler([
          'd1',
          'execute',
          'DB',
          '--json',
          '--command',
          "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' ORDER BY name",
        ]),
      ) as { results: { name: string }[] }[]
    ).flatMap((part) => part.results.map((row) => row.name));
    const before = (
      JSON.parse(
        wrangler([
          'd1',
          'execute',
          'DB',
          '--json',
          '--command',
          tables.map((table) => `SELECT * FROM "${table}" ORDER BY 1;`).join(' '),
        ]),
      ) as { results: unknown[] }[]
    ).map((part) => JSON.stringify(part.results));
    const after = sqliteTables(database, tables);
    let rows = 0;
    let identical = 0;
    tables.forEach((table, index) => {
      rows += (JSON.parse(before[index] ?? '[]') as unknown[]).length;
      if (before[index] === after[index]) identical += 1;
      else check(`table ${table} imported identically`, false);
    });
    check(
      'every table imported identically',
      identical === tables.length,
      `${String(tables.length)} tables, ${String(rows)} rows`,
    );
    for (const photo of photos)
      check(
        `object ${photo.key} in the bucket matches its recorded checksum`,
        sha256(s3.objects.get(photo.key)?.bytes ?? new Uint8Array()) === photo.sha,
      );

    // The import must refuse a changed object: alter one backed-up file and import again.
    const tampered = join(backup, 'objects', (photos[0]?.key ?? '').replaceAll('/', '_'));
    const bytes = readFileSync(tampered);
    bytes[10] = (bytes[10] ?? 0) ^ 0xff;
    writeFileSync(tampered, bytes);
    const refused = await host(
      ['import', '--d1-export', dump, '--objects', join(backup, 'objects')],
      settings(join(work, 'refused.sqlite')),
    );
    check(
      'import refuses an object that does not match its checksum',
      refused.status === 1 &&
        Array.isArray(refused.report['mismatched']) &&
        refused.report['mismatched'].length === 1,
    );
    check(
      'import never writes over an existing database',
      (await host(['import', '--d1-export', dump, '--objects', backup], settings(database)))
        .status === 1,
    );
    lap('verify');

    // 4. Serve the imported installation, with a measurement crew's year added, and measure it.
    const crewEvents = addCrewHistory(database);
    lap('add measurement crew');
    const { child, port, startupMs } = await serve({
      ...settings(database),
      DEV_SIGN_IN: 'enabled',
    });
    const origin = `http://127.0.0.1:${String(port)}`;
    const idle = memory(child.pid ?? 0);
    try {
      const page = await fetch(`${origin}/`);
      check(
        'the app is served with its security headers',
        page.status === 200 &&
          (page.headers.get('content-security-policy') ?? '').includes("default-src 'self'") &&
          (await page.text()).includes('<flie-root'),
      );
      const signIn = await fetch(`${origin}/api/v1/dev/sign-in`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
        body: JSON.stringify({ userId: ADMIN }),
      });
      const cookie = (signIn.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
      check('a member signs in on the imported installation', signIn.status === 204);
      const review = (await (
        await fetch(`${origin}/api/v1/timesheets?week=2026-05-25`, { headers: { cookie } })
      ).json()) as { timesheets: { totalMs: number }[] };
      check(
        'the weekly review shows the measurement crew',
        review.timesheets.filter((row) => row.totalMs > 0).length >= 25,
        `${String(review.timesheets.length)} rows`,
      );
      const listed = (await (
        await fetch(
          `${origin}/api/v1/privacy/export?workerId=5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02`,
          { headers: { cookie } },
        )
      ).json()) as { sections: { photos?: { download: string }[] } };
      const downloads = listed.sections.photos?.map((photo) => photo.download) ?? [];
      let served = 0;
      for (const download of downloads) {
        const image = new Uint8Array(
          await (await fetch(`${origin}${download}`, { headers: { cookie } })).arrayBuffer(),
        );
        if (photos.some((photo) => photo.sha === sha256(image))) served += 1;
      }
      check(
        'every imported photo is served with its original bytes',
        served === photos.length,
        `${String(served)} of ${String(photos.length)}`,
      );

      const sample = async (path: string, count: number): Promise<number[]> => {
        const times: number[] = [];
        for (let index = 0; index < count; index += 1) {
          const started = performance.now();
          const response = await fetch(`${origin}${path}`, { headers: { cookie } });
          await response.arrayBuffer();
          times.push(performance.now() - started);
          if (!response.ok) throw new Error(`${path} answered ${String(response.status)}`);
        }
        return times;
      };
      const latency: Record<string, { p50: number; p95: number; n: number }> = {};
      for (const [name, path, count] of [
        ['health', '/api/v1/health', 300],
        ['weekly review', '/api/v1/timesheets?week=2026-05-25', 200],
        ['dashboard', '/api/v1/dashboard', 200],
        ['photo', downloads[0] ?? '/', 200],
        ['app page', '/today', 200],
      ] as const) {
        const times = await sample(path, count);
        latency[name] = {
          p50: Math.round(percentile(times, 50) * 10) / 10,
          p95: Math.round(percentile(times, 95) * 10) / 10,
          n: count,
        };
      }
      const busy = memory(child.pid ?? 0);
      lap('serve and measure');
      console.log(
        `\nMeasured on this machine (${cpus()[0]?.model ?? 'unknown CPU'}, ${String(cpus().length)} logical CPUs, ${String(Math.round(totalmem() / 2 ** 30))} GiB RAM, Node ${process.version}, ${process.platform}):\n` +
          `  start-up to listening: ${String(startupMs)} ms; resident memory idle ${String(idle.rssMiB)} MiB, after ${String(1100)} requests ${String(busy.rssMiB)} MiB (peak ${String(busy.peakMiB)} MiB)\n` +
          `  request latency in ms, sequential, loopback: ${JSON.stringify(latency)}\n` +
          `  SQLite file ${String(statSync(database).size)} bytes after the import (${String(rows)} rows) and the measurement crew (25 workers, ${String(crewEvents)} time events); host bundle ${String(statSync(bundle).size)} bytes`,
      );
    } finally {
      child.kill('SIGTERM');
      await new Promise((resolve) => child.once('exit', resolve));
    }

    // 5. The daily maintenance runs as its own command, as a system timer would start it.
    const maintenance = await host(['maintenance'], settings(database));
    check(
      'the daily maintenance runs once and exits',
      maintenance.status === 0,
      maintenance.status === 0 ? '' : maintenance.output,
    );
    check(
      'the bucket refused no request for its signature or checksum',
      s3.refusals.length === 0,
      s3.refusals.join(', '),
    );
  } finally {
    await s3.stop();
  }

  const failed = results.filter((result) => !result.ok);
  console.log(
    `\n${String(results.length - failed.length)}/${String(results.length)} checks passed. Timings (ms): ${JSON.stringify(timings)}.`,
  );
  if (failed.length === 0) process.exitCode = 0;
}

try {
  await main();
} finally {
  rmSync(work, { recursive: true, force: true });
}
