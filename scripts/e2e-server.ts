/**
 * Starts `wrangler dev --local` for browser tests with a fresh, migrated and
 * seeded local database in a throwaway directory. A test-only Worker in front of the app
 * (backend/test/e2e-front) lets the tests put the seeded data back between files.
 *
 * Usage: node scripts/e2e-server.ts [port] [authenticated-demo]
 * (the port defaults to the first browser test port: E2E_PORT, or 8810 plus CHECK_PORT_OFFSET)
 *
 * With `authenticated-demo`, it serves the demo Worker entry as the authenticated shared demo
 * (ADR 0016), where a loopback development reviewer replaces Google and Microsoft.
 */
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { e2eStateDir, firstPort, seededCopyFile } from '../tests/e2e/servers.ts';
import { repoRoot } from './lib.ts';
import { freshLocalDatabase } from './local-d1.ts';

const port = process.argv[2] ?? String(firstPort);
const authenticatedDemo = process.argv[3] === 'authenticated-demo';
const backend = join(repoRoot, 'backend');
const wrangler = join(repoRoot, 'node_modules', '.bin', 'wrangler');
const persistDir = e2eStateDir(Number(port));
const env = {
  ...process.env,
  WRANGLER_SEND_METRICS: 'false',
  CLOUDFLARE_CF_FETCH_ENABLED: 'false',
  NO_COLOR: '1',
};

rmSync(persistDir, { recursive: true, force: true });
freshLocalDatabase(persistDir, true);
// A clean copy of the seeded database, which the tests restore before each file through a
// test-only Worker in front of the app (tests/e2e/fixtures.ts, backend/test/e2e-front).
const d1Dir = join(persistDir, 'v3', 'd1', 'miniflare-D1DatabaseObject');
const d1File = readdirSync(d1Dir).find(
  (name) => name.endsWith('.sqlite') && name !== 'metadata.sqlite',
);
if (d1File === undefined) throw new Error(`No database in ${d1Dir}`);
const live = new DatabaseSync(join(d1Dir, d1File));
live.exec(`VACUUM INTO '${seededCopyFile(Number(port))}'`);
live.close();

const testVars = {
  // The mock official attendance provider (BE2): sends nothing anywhere, loopback only.
  OFFICIAL_ATTENDANCE_MOCK: 'enabled',
  // The mock Peppol provider (BC38, ADR 0184): sends nothing anywhere, loopback only.
  EINVOICE_PROVIDER: 'mock',
  // A synthetic, far-future CIaO start, so declared construction resolves to CIAW in tests.
  CIAO_START_DATE: '2099-01-01',
  // A synthetic AES key for sealing national numbers in tests (ADR 0019); bytes 1 to 32.
  OFFICIAL_ID_KEY: 'AQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGRobHB0eHyA=',
};

interface AppConfig {
  main: string;
  assets: { directory: string };
  d1_databases: { migrations_dir?: string }[];
  vars?: Record<string, string>;
  $schema?: string;
}

/**
 * The app's own local configuration with the test variables added: with two configurations,
 * `wrangler dev` gives `--var` to the first Worker only. Paths become absolute, as the copy lives
 * in the throwaway directory. The source has whole-line comments and trailing commas only.
 */
function appConfigWithTestVars(): string {
  const source = readFileSync(join(backend, 'wrangler.jsonc'), 'utf8')
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('//'))
    .join('\n')
    .replace(/,(\s*[}\]])/g, '$1');
  const config = JSON.parse(source) as AppConfig;
  delete config.$schema;
  config.main = resolve(backend, config.main);
  config.assets.directory = resolve(backend, config.assets.directory);
  for (const database of config.d1_databases) {
    if (database.migrations_dir !== undefined) {
      database.migrations_dir = resolve(backend, database.migrations_dir);
    }
  }
  config.vars = { ...config.vars, ...testVars };
  const file = join(persistDir, 'app.wrangler.json');
  writeFileSync(file, JSON.stringify(config, null, 2));
  return file;
}

const dev = spawn(
  wrangler,
  [
    'dev',
    ...(authenticatedDemo
      ? [
          'src/worker/demo-entry.ts',
          '--var',
          'DEMO_MODE:authenticated-demo',
          ...Object.entries(testVars).flatMap(([name, value]) => ['--var', `${name}:${value}`]),
        ]
      : ['--config', 'test/e2e-front/wrangler.jsonc', '--config', appConfigWithTestVars()]),
    '--local',
    '--ip',
    '127.0.0.1',
    '--port',
    port,
    // Concurrent Wrangler processes can race while auto-selecting the default inspector
    // port (workers-sdk#16964). Let the OS bind an ephemeral inspector port atomically.
    // The HTTP port stays fixed for Playwright's health checks and database resets.
    '--inspector-port',
    '0',
    '--persist-to',
    persistDir,
    '--show-interactive-dev-session=false',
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
