/**
 * Creates the first administrator of an installation (ticket REL1).
 *
 * An installation starts without members, and only an administrator can
 * invite. This command creates an administrator invitation and prints its
 * one-time link; the person opens it and signs in with the company's
 * identity provider, which binds their own account. Flie stores only the
 * token's SHA-256 hash, as for every invitation, and the link is printed
 * once and never logged.
 *
 * Because an invitation names who invited, the first one is issued by a
 * fixed "Installation setup" record that is deactivated, has no sign-in and
 * is not a person. The command refuses when an active administrator exists:
 * from then on, administrators invite from the People page.
 *
 * Usage:
 *   node scripts/bootstrap-admin.ts --name "Alex Admin" --url https://flie.example.invalid --local
 *   node scripts/bootstrap-admin.ts --name "Alex Admin" --url https://flie.example.invalid --remote --env staging --config private-deployments/wrangler.jsonc
 * Options: --cwd <project dir> (default backend), --yes (skip the confirmation for --remote).
 */
import { spawnSync } from 'node:child_process';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { repoRoot } from './lib.ts';

/** The installation-setup record that issues the first invitation. Not a person; never signs in. */
export const SETUP_USER_ID = '00000000-0000-4000-8000-0000000b0075';
const INVITATION_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;

interface Options {
  readonly name: string;
  readonly url: string;
  readonly target: readonly string[];
  readonly remote: boolean;
  readonly cwd: string;
  readonly yes: boolean;
}

function parse(argv: readonly string[]): Options | string {
  const value = (flag: string): string | undefined => {
    const index = argv.indexOf(flag);
    return index === -1 ? undefined : argv[index + 1];
  };
  const name = (value('--name') ?? '').trim();
  if (name.length < 1 || name.length > 120) return '--name must be 1 to 120 characters.';
  let url: URL;
  try {
    url = new URL(value('--url') ?? '');
  } catch {
    return '--url must be the installation address, for example https://flie.example.invalid';
  }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (url.protocol !== 'https:' && !local) return '--url must use https.';
  const remote = argv.includes('--remote');
  if (remote === argv.includes('--local')) return 'Choose exactly one of --local or --remote.';
  const env = value('--env');
  const config = value('--config');
  if (remote && env === undefined) return '--remote needs --env <target>.';
  const target = [
    remote ? '--remote' : '--local',
    ...(env === undefined ? [] : ['--env', env]),
    ...(config === undefined ? [] : ['--config', resolve(config)]),
  ];
  return {
    name,
    url: url.origin,
    target,
    remote,
    cwd: resolve(value('--cwd') ?? join(repoRoot, 'backend')),
    yes: argv.includes('--yes'),
  };
}

function wrangler(options: Options, args: readonly string[]): string {
  const run = spawnSync(
    join(repoRoot, 'node_modules', '.bin', 'wrangler'),
    [...args, ...options.target],
    {
      cwd: options.cwd,
      env: { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' },
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
    },
  );
  if (run.status !== 0)
    throw new Error(`wrangler ${args.slice(0, 3).join(' ')} failed:\n${run.stderr}`);
  return run.stdout;
}

function activeAdministrators(options: Options): number {
  const output = wrangler(options, [
    'd1',
    'execute',
    'DB',
    '--json',
    '--command',
    "SELECT count(*) AS n FROM users WHERE role = 'admin' AND status = 'active'",
  ]);
  const parsed = JSON.parse(output) as { results: { n: number }[] }[];
  return parsed[0]?.results[0]?.n ?? 0;
}

const sql = (text: string): string => `'${text.replace(/'/g, "''")}'`;

async function main(): Promise<number> {
  const options = parse(process.argv.slice(2));
  if (typeof options === 'string') {
    console.error(options);
    return 2;
  }
  if (activeAdministrators(options) > 0) {
    console.error(
      'An active administrator already exists. Invite further people from the People page.',
    );
    return 1;
  }
  if (options.remote && !options.yes) {
    const prompt = createInterface({ input: process.stdin, output: process.stdout });
    const answer = await prompt.question(
      `Create an administrator invitation for "${options.name}" in the remote database (${options.target.join(' ')})? Type yes: `,
    );
    prompt.close();
    if (answer.trim() !== 'yes') {
      console.error('Nothing was written.');
      return 1;
    }
  }

  const token = randomBytes(32).toString('base64url');
  const tokenHash = createHash('sha256').update(token).digest('hex');
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.parse(now) + INVITATION_LIFETIME_MS).toISOString();
  const invitationId = randomUUID();
  const noAdmin = "NOT EXISTS (SELECT 1 FROM users WHERE role = 'admin' AND status = 'active')";
  const statements = [
    // The setup record: deactivated, no identity, so it can never sign in.
    `INSERT OR IGNORE INTO users (id, display_name, role, status, created_at, updated_at, deactivated_at)
     VALUES (${sql(SETUP_USER_ID)}, 'Installation setup (not a person)', 'employee', 'deactivated', ${sql(now)}, ${sql(now)}, ${sql(now)});`,
    // A new run replaces an unused link from an earlier run.
    `UPDATE invitations SET state = 'revoked', updated_at = ${sql(now)}
     WHERE invited_by = ${sql(SETUP_USER_ID)} AND state = 'pending' AND ${noAdmin};`,
    `INSERT INTO invitations (id, token_hash, display_name, role, state, expires_at, invited_by, created_at, updated_at)
     SELECT ${sql(invitationId)}, ${sql(tokenHash)}, ${sql(options.name)}, 'admin', 'pending', ${sql(expiresAt)}, ${sql(SETUP_USER_ID)}, ${sql(now)}, ${sql(now)}
     WHERE ${noAdmin};`,
    `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
     SELECT ${sql(randomUUID())}, ${sql(SETUP_USER_ID)}, 'invitation.created', 'invitation', ${sql(invitationId)}, ${sql(now)}, '{"role":"admin","bootstrap":true}'
     WHERE EXISTS (SELECT 1 FROM invitations WHERE id = ${sql(invitationId)});`,
  ];
  const dir = mkdtempSync(join(tmpdir(), 'flie-bootstrap-'));
  try {
    const file = join(dir, 'bootstrap.sql');
    writeFileSync(file, statements.map((statement) => statement.replace(/\s+/g, ' ')).join('\n'), {
      mode: 0o600,
    });
    wrangler(options, ['d1', 'execute', 'DB', '--file', file]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  // An administrator who appeared meanwhile makes the insert a no-op; say so instead of printing a dead link.
  const created = JSON.parse(
    wrangler(options, [
      'd1',
      'execute',
      'DB',
      '--json',
      '--command',
      `SELECT count(*) AS n FROM invitations WHERE id = ${sql(invitationId)}`,
    ]),
  ) as { results: { n: number }[] }[];
  if ((created[0]?.results[0]?.n ?? 0) !== 1) {
    console.error('An active administrator appeared meanwhile; nothing was created.');
    return 1;
  }
  console.log(`Administrator invitation for ${options.name}, valid until ${expiresAt}.`);
  console.log('Give this link to that person only. It works once and is not shown again:');
  console.log(`${options.url}/invite#token=${token}`);
  return 0;
}

process.exitCode = await main();
