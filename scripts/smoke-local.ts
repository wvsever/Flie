/**
 * Local smoke test for ticket A1. Runs Wrangler against emulated D1 and R2 in a
 * throwaway directory, so it needs no Cloudflare account and touches no cloud
 * resource. Requires a production frontend build (npm run build -w frontend).
 *
 * Usage: node scripts/smoke-local.ts
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkPort } from './ports.ts';

const root = new URL('..', import.meta.url).pathname;
const backend = join(root, 'backend');
const wranglerBin = join(root, 'node_modules', '.bin', 'wrangler');
const port = checkPort('SMOKE_PORT', 8799);
const base = `http://127.0.0.1:${port}`;
const persistDir = mkdtempSync(join(tmpdir(), 'flie-smoke-'));
const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' };

interface Result {
  readonly name: string;
  readonly ok: boolean;
  readonly detail: string;
}
const results: Result[] = [];

function record(name: string, ok: boolean, detail = ''): void {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : `  (${detail})`}`);
}

/**
 * Runs a wrangler command without blocking the event loop. A synchronous child process
 * would freeze undici's 4 s keep-alive timer while migrations run (about 15 s here); the
 * idle socket from the previous request would then stay pooled although the local dev
 * server had already closed it, and the next fetch would fail with "other side closed".
 */
function wrangler(args: readonly string[]): Promise<{ status: number | null; output: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(wranglerBin, [...args, '--persist-to', persistDir], {
      cwd: backend,
      env,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    child.stdout.on('data', (chunk: Buffer) => (output += chunk.toString()));
    child.stderr.on('data', (chunk: Buffer) => (output += chunk.toString()));
    child.once('error', reject);
    child.once('close', (status: number | null) => {
      resolve({ status, output });
    });
  });
}

async function waitForServer(child: ChildProcess): Promise<void> {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`wrangler dev exited early with code ${child.exitCode}`);
    }
    try {
      await fetch(`${base}/api/v1/health`);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error('wrangler dev did not start within 60 s');
}

async function main(): Promise<void> {
  // Fail closed: only a run that reaches the end with every check passing exits 0.
  process.exitCode = 1;
  if (!existsSync(join(root, 'frontend', 'dist', 'frontend', 'browser', 'index.html'))) {
    throw new Error('Frontend build missing: run "npm run build -w frontend" first.');
  }

  let devLog = '';
  const startDev = (): ChildProcess => {
    const child = spawn(
      wranglerBin,
      [
        'dev',
        '--local',
        '--ip',
        '127.0.0.1',
        '--port',
        String(port),
        '--persist-to',
        persistDir,
        '--show-interactive-dev-session=false',
      ],
      { cwd: backend, env, stdio: ['ignore', 'pipe', 'pipe'] },
    );
    child.stdout.on('data', (chunk: Buffer) => (devLog += chunk.toString()));
    child.stderr.on('data', (chunk: Buffer) => (devLog += chunk.toString()));
    return child;
  };
  const stopDev = async (child: ChildProcess): Promise<void> => {
    if (child.exitCode !== null || child.signalCode !== null) return;
    const exited = new Promise((resolve) => child.once('exit', resolve));
    child.kill('SIGTERM');
    await exited;
  };
  let dev = startDev();

  try {
    await waitForServer(dev);

    // 1. Before migration the health endpoint must report the database unavailable.
    const before = await fetch(`${base}/api/v1/health`);
    const beforeBody = (await before.json()) as { status?: string };
    record(
      'health reports 503 before migration',
      before.status === 503 && beforeBody.status === 'unavailable',
      `HTTP ${before.status}`,
    );

    // 2. Apply migrations to the emulated D1 database. The server is stopped meanwhile: wrangler
    // migrates in a runtime of its own, and two runtimes writing one SQLite file can fail with
    // SQLITE_BUSY. A deployment migrates the remote database, which has no such limit.
    await stopDev(dev);
    const migrate = await wrangler(['d1', 'migrations', 'apply', 'DB', '--local']);
    record(
      'local D1 migration applies',
      migrate.status === 0,
      migrate.status === 0 ? '' : migrate.output.trim(),
    );

    const seed = await wrangler([
      'd1',
      'execute',
      'DB',
      '--local',
      '--file',
      '../database/seed/demo.sql',
    ]);
    record(
      'synthetic seed applies',
      seed.status === 0,
      seed.status === 0 ? '' : seed.output.trim(),
    );

    dev = startDev();
    await waitForServer(dev);

    // 3. Health is ok once migrated.
    const started = performance.now();
    const health = await fetch(`${base}/api/v1/health`);
    const elapsed = performance.now() - started;
    const healthBody = (await health.json()) as Record<string, unknown>;
    record(
      'health reports 200 ok after migration',
      health.status === 200 && healthBody['status'] === 'ok',
      `HTTP ${health.status}, ${elapsed.toFixed(1)} ms local round trip`,
    );
    record('API responses are not cacheable', health.headers.get('cache-control') === 'no-store');

    // 4. Unknown API routes return JSON, never the SPA shell.
    for (const path of ['/api/v1/does-not-exist', '/api', '/api/v2/health']) {
      const response = await fetch(`${base}${path}`);
      const text = await response.text();
      record(
        `unknown API path ${path} returns a JSON 404`,
        response.status === 404 &&
          (response.headers.get('content-type') ?? '').startsWith('application/problem+json') &&
          !text.includes('<flie-root>'),
        `HTTP ${response.status}, ${response.headers.get('content-type') ?? 'no content-type'}`,
      );
    }

    // 5. Application routes fall back to the SPA shell with security headers.
    const deepLink = await fetch(`${base}/today`);
    const deepText = await deepLink.text();
    record(
      'SPA deep link serves the shell',
      deepLink.status === 200 && deepText.includes('<flie-root>'),
      `HTTP ${deepLink.status}`,
    );
    const csp = deepLink.headers.get('content-security-policy') ?? '';
    record(
      'static assets carry a Content-Security-Policy',
      csp.includes("default-src 'self'") && csp.includes("frame-ancestors 'none'"),
    );
    const manifest = await fetch(`${base}/manifest.webmanifest`);
    record('web app manifest is served', manifest.status === 200);
    const icon = await fetch(`${base}/icons/flie-icon-192.png`);
    record(
      'app icon is served',
      icon.status === 200 && icon.headers.get('content-type') === 'image/png',
    );

    // 6. Private R2 round trip through the local emulator.
    const key = `smoke/${randomUUID()}`;
    const payload = `synthetic smoke payload ${randomUUID()}`;
    const inFile = join(persistDir, 'smoke-in.txt');
    const outFile = join(persistDir, 'smoke-out.txt');
    writeFileSync(inFile, payload);
    const put = await wrangler([
      'r2',
      'object',
      'put',
      `flie-files-local/${key}`,
      '--local',
      '--file',
      inFile,
      '--content-type',
      'text/plain',
    ]);
    const get = await wrangler([
      'r2',
      'object',
      'get',
      `flie-files-local/${key}`,
      '--local',
      '--file',
      outFile,
    ]);
    const roundTrip =
      put.status === 0 &&
      get.status === 0 &&
      existsSync(outFile) &&
      readFileSync(outFile, 'utf8') === payload;
    record(
      'local private R2 put/get round trip',
      roundTrip,
      roundTrip ? '' : `${put.output}\n${get.output}`.trim(),
    );
    const del = await wrangler(['r2', 'object', 'delete', `flie-files-local/${key}`, '--local']);
    record('local R2 delete', del.status === 0);
  } catch (error: unknown) {
    console.log('\nwrangler dev log:\n' + devLog);
    throw error;
  } finally {
    await stopDev(dev);
    rmSync(persistDir, { recursive: true, force: true });
  }

  const failed = results.filter((result) => !result.ok);
  console.log(`\n${results.length - failed.length}/${results.length} smoke checks passed.`);
  if (failed.length > 0 || results.length === 0) {
    console.log('\nwrangler dev log:\n' + devLog);
    return;
  }
  process.exitCode = 0;
}

main().catch((error: unknown) => {
  console.error(error);
  rmSync(persistDir, { recursive: true, force: true });
  process.exitCode = 1;
});
