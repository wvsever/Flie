/**
 * Local smoke test for ticket A1. Runs Wrangler against emulated D1 and R2 in a
 * throwaway directory, so it needs no Cloudflare account and touches no cloud
 * resource. Requires a production frontend build (npm run build -w frontend).
 *
 * Usage: node scripts/smoke-local.ts
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const backend = join(root, 'backend');
const wranglerBin = join(root, 'node_modules', '.bin', 'wrangler');
const port = Number(process.env['SMOKE_PORT'] ?? 8799);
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

function wrangler(args: readonly string[]): { status: number | null; output: string } {
  const run = spawnSync(wranglerBin, [...args, '--persist-to', persistDir], {
    cwd: backend,
    env,
    encoding: 'utf8',
  });
  return { status: run.status, output: `${run.stdout}${run.stderr}` };
}

/**
 * A GET that is tried once more when the server closed an idle kept-alive connection: the
 * migration step takes longer than wrangler keeps one open, and Node reuses it without asking.
 */
async function getUrl(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error: unknown) {
    const code = (error as { cause?: { code?: string } }).cause?.code;
    if (code !== 'UND_ERR_SOCKET') throw error;
    return fetch(url);
  }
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

  const dev = spawn(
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
  let devLog = '';
  dev.stdout.on('data', (chunk: Buffer) => (devLog += chunk.toString()));
  dev.stderr.on('data', (chunk: Buffer) => (devLog += chunk.toString()));

  try {
    await waitForServer(dev);

    // 1. Before migration the health endpoint must report the database unavailable.
    const before = await getUrl(`${base}/api/v1/health`);
    const beforeBody = (await before.json()) as { status?: string };
    record(
      'health reports 503 before migration',
      before.status === 503 && beforeBody.status === 'unavailable',
      `HTTP ${before.status}`,
    );

    // 2. Apply migrations to the emulated D1 database.
    const migrate = wrangler(['d1', 'migrations', 'apply', 'DB', '--local']);
    record(
      'local D1 migration applies',
      migrate.status === 0,
      migrate.status === 0 ? '' : migrate.output.trim(),
    );

    const seed = wrangler([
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

    // 3. Health is ok once migrated.
    const started = performance.now();
    const health = await getUrl(`${base}/api/v1/health`);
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
      const response = await getUrl(`${base}${path}`);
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
    const deepLink = await getUrl(`${base}/today`);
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
    const manifest = await getUrl(`${base}/manifest.webmanifest`);
    record('web app manifest is served', manifest.status === 200);
    const icon = await getUrl(`${base}/icons/flie-icon-192.png`);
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
    const put = wrangler([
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
    const get = wrangler([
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
    const del = wrangler(['r2', 'object', 'delete', `flie-files-local/${key}`, '--local']);
    record('local R2 delete', del.status === 0);
  } catch (error: unknown) {
    console.log('\nwrangler dev log:\n' + devLog);
    throw error;
  } finally {
    if (dev.exitCode === null && dev.signalCode === null) {
      const exited = new Promise((resolve) => dev.once('exit', resolve));
      dev.kill('SIGTERM');
      await exited;
    }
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
