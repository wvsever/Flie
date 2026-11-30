/**
 * Starts `wrangler dev --local` for browser tests with a fresh, migrated and
 * seeded local database in a throwaway directory.
 *
 * Usage: node scripts/e2e-server.ts [port] [authenticated-demo]
 *
 * With `authenticated-demo`, it serves the demo Worker entry as the authenticated shared demo
 * (ADR 0016), where a loopback development reviewer replaces Google and Microsoft.
 */
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { repoRoot } from './lib.ts';

const port = process.argv[2] ?? '8790';
const authenticatedDemo = process.argv[3] === 'authenticated-demo';
const backend = join(repoRoot, 'backend');
const wrangler = join(repoRoot, 'node_modules', '.bin', 'wrangler');
const persistDir = mkdtempSync(join(tmpdir(), 'flie-e2e-'));
const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' };

for (const args of [
  ['d1', 'migrations', 'apply', 'DB', '--local'],
  ['d1', 'execute', 'DB', '--local', '--file', '../database/seed/demo.sql'],
]) {
  const run = spawnSync(wrangler, [...args, '--persist-to', persistDir], {
    cwd: backend,
    env,
    encoding: 'utf8',
  });
  if (run.status !== 0) {
    console.error(run.stdout, run.stderr);
    process.exit(1);
  }
}

const dev = spawn(
  wrangler,
  [
    'dev',
    ...(authenticatedDemo
      ? ['src/worker/demo-entry.ts', '--var', 'DEMO_MODE:authenticated-demo']
      : []),
    '--local',
    '--ip',
    '127.0.0.1',
    '--port',
    port,
    '--persist-to',
    persistDir,
    '--show-interactive-dev-session=false',
    // The mock official attendance provider (BE2): sends nothing anywhere, loopback only.
    '--var',
    'OFFICIAL_ATTENDANCE_MOCK:enabled',
    // A synthetic, far-future CIaO start, so declared construction resolves to CIAW in tests.
    '--var',
    'CIAO_START_DATE:2099-01-01',
    // A synthetic AES key for sealing national numbers in tests (ADR 0019); bytes 1 to 32.
    '--var',
    'OFFICIAL_ID_KEY:AQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGRobHB0eHyA=',
  ],
  { cwd: backend, env, stdio: 'inherit' },
);

function stop(): void {
  dev.kill('SIGTERM');
}
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
dev.on('exit', (code) => {
  rmSync(persistDir, { recursive: true, force: true });
  process.exit(code ?? 0);
});
