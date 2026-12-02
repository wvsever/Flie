/**
 * Rehearses `npm run bootstrap:admin` locally (ticket REL1): an empty
 * database, a repeated run before the link is used, and a run once an
 * administrator exists. Uses a throwaway project directory and no account.
 * Usage: node scripts/bootstrap-rehearsal.ts
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { repoRoot } from './lib.ts';
import { freshLocalDatabase } from './local-d1.ts';

const backend = join(repoRoot, 'backend');
const work = mkdtempSync(join(tmpdir(), 'flie-bootstrap-rehearsal-'));
const project = join(work, 'project');
const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' };
const URL_BASE = 'https://flie.example.invalid';
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean): void => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
};

function wrangler(args: readonly string[]): string {
  const run = spawnSync(join(repoRoot, 'node_modules', '.bin', 'wrangler'), [...args, '--local'], {
    cwd: project,
    env,
    encoding: 'utf8',
  });
  if (run.status !== 0) throw new Error(`wrangler failed:\n${run.stdout}${run.stderr}`);
  return run.stdout;
}

function query<T>(command: string): T[] {
  return (
    JSON.parse(wrangler(['d1', 'execute', 'DB', '--json', '--command', command])) as {
      results: T[];
    }[]
  ).flatMap((part) => part.results);
}

function bootstrap(name: string): { status: number; stdout: string; stderr: string } {
  const run = spawnSync(
    process.execPath,
    [
      join(repoRoot, 'scripts/bootstrap-admin.ts'),
      '--name',
      name,
      '--url',
      URL_BASE,
      '--local',
      '--cwd',
      project,
    ],
    { env, encoding: 'utf8' },
  );
  return { status: run.status ?? -1, stdout: run.stdout, stderr: run.stderr };
}

const tokenOf = (stdout: string): string =>
  /\/invite#token=([A-Za-z0-9_-]+)/.exec(stdout)?.[1] ?? '';
const sha256 = (text: string): string => createHash('sha256').update(text).digest('hex');

function main(): void {
  process.exitCode = 1;
  mkdirSync(project, { recursive: true });
  const config = readFileSync(join(backend, 'wrangler.jsonc'), 'utf8')
    .replace('"src/worker/index.ts"', JSON.stringify(join(backend, 'src/worker/index.ts')))
    .replace('"../database/migrations"', JSON.stringify(join(repoRoot, 'database/migrations')))
    .replace(
      '"../frontend/dist/frontend/browser"',
      JSON.stringify(join(repoRoot, 'frontend/dist/frontend/browser')),
    );
  writeFileSync(join(project, 'wrangler.jsonc'), config);
  freshLocalDatabase(join(project, '.wrangler', 'state'), false);

  // 1. Empty database: one administrator invitation, stored as a hash of the printed token.
  const first = bootstrap('Dana Owner (synthetic)');
  const firstToken = tokenOf(first.stdout);
  check(
    'an empty database gets an invitation link',
    first.status === 0 && firstToken.length === 43,
  );
  check(
    'the link uses the installation address',
    first.stdout.includes(`${URL_BASE}/invite#token=`),
  );
  const invitations = query<{
    token_hash: string;
    role: string;
    state: string;
    display_name: string;
  }>('SELECT token_hash, role, state, display_name FROM invitations');
  check(
    'only the token hash is stored, for an administrator invitation',
    invitations.length === 1 &&
      invitations[0]?.token_hash === sha256(firstToken) &&
      invitations[0].role === 'admin' &&
      invitations[0].display_name === 'Dana Owner (synthetic)',
  );
  check(
    'the token appears nowhere in the database',
    !JSON.stringify(query('SELECT * FROM invitations')).includes(firstToken),
  );
  const setup = query<{ status: string; oidc_subject: string | null; role: string }>(
    'SELECT status, oidc_subject, role FROM users',
  );
  check(
    'the setup record is deactivated, has no sign-in and is not an administrator',
    setup.length === 1 &&
      setup[0]?.status === 'deactivated' &&
      setup[0].oidc_subject === null &&
      setup[0].role === 'employee',
  );

  // 2. A repeated run before the link is used replaces it.
  const second = bootstrap('Dana Owner (synthetic)');
  const states = query<{ state: string; token_hash: string }>(
    'SELECT state, token_hash FROM invitations ORDER BY created_at',
  );
  check(
    'a repeated run revokes the unused link and issues a new one',
    second.status === 0 &&
      states.filter((row) => row.state === 'pending').length === 1 &&
      states.find((row) => row.state === 'pending')?.token_hash ===
        sha256(tokenOf(second.stdout)) &&
      states.some((row) => row.state === 'revoked' && row.token_hash === sha256(firstToken)),
  );
  check(
    'each run is audited',
    query<{ n: number }>(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'invitation.created'",
    )[0]?.n === 2,
  );

  // 3. Once an administrator exists, the command refuses and writes nothing.
  wrangler([
    'd1',
    'execute',
    'DB',
    '--command',
    "INSERT INTO users (id, display_name, role, status, oidc_issuer, oidc_subject, created_at, updated_at) VALUES ('8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a99', 'Dana Owner (synthetic)', 'admin', 'active', 'https://id.example.invalid', 'dana', '2026-11-30T00:00:00Z', '2026-11-30T00:00:00Z')",
  ]);
  const before = JSON.stringify(query('SELECT * FROM invitations ORDER BY id'));
  const third = bootstrap('Someone Else (synthetic)');
  check(
    'with an active administrator the command refuses and prints no link',
    third.status === 1 && tokenOf(third.stdout) === '' && third.stderr.includes('already exists'),
  );
  check(
    'a refused run changes nothing',
    JSON.stringify(query('SELECT * FROM invitations ORDER BY id')) === before,
  );

  // 4. Bad input is refused before anything is read.
  const noName = spawnSync(
    process.execPath,
    [join(repoRoot, 'scripts/bootstrap-admin.ts'), '--url', URL_BASE, '--local', '--cwd', project],
    { env, encoding: 'utf8' },
  );
  const plainHttp = spawnSync(
    process.execPath,
    [
      join(repoRoot, 'scripts/bootstrap-admin.ts'),
      '--name',
      'X',
      '--url',
      'http://flie.example.invalid',
      '--local',
      '--cwd',
      project,
    ],
    { env, encoding: 'utf8' },
  );
  check(
    'a missing name or a non-https address is refused',
    noName.status === 2 && plainHttp.status === 2,
  );

  const failed = results.filter((result) => !result.ok);
  console.log(
    `\n${String(results.length - failed.length)}/${String(results.length)} bootstrap checks passed.`,
  );
  if (failed.length === 0) process.exitCode = 0;
}

try {
  main();
} finally {
  rmSync(work, { recursive: true, force: true });
}
