/**
 * A migrated local D1 database, built once and copied wherever a script needs a fresh one.
 *
 * `wrangler d1 migrations apply --local` starts and stops a local runtime for every migration,
 * which takes about 95 seconds for the whole set of 294; the browser test servers, the
 * rehearsals and the demo generator each need a fresh database. The first caller builds it
 * with exactly that command (and, if asked, the demo seed) into a cache keyed by the
 * migrations, the seed, the Worker config and the Wrangler version; later callers copy it.
 * The smoke test still migrates from scratch, as checking that is part of its job.
 *
 * Usage: node scripts/local-d1.ts   (builds both cached databases ahead of time, as the browser
 * test commands do: Playwright waits two minutes for a test server, not for this build)
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { repoRoot } from './lib.ts';

const backend = join(repoRoot, 'backend');
const migrations = join(repoRoot, 'database', 'migrations');
const seed = join(repoRoot, 'database', 'seed', 'demo.sql');
const wranglerBin = join(repoRoot, 'node_modules', '.bin', 'wrangler');
const cacheRoot = join(repoRoot, 'node_modules', '.cache', 'flie-local-d1');

function cacheKey(seeded: boolean): string {
  const hash = createHash('sha256');
  for (const name of readdirSync(migrations).sort()) {
    hash.update(name).update(readFileSync(join(migrations, name)));
  }
  if (seeded) hash.update('seed').update(readFileSync(seed));
  hash.update(readFileSync(join(backend, 'wrangler.jsonc')));
  hash.update(readFileSync(join(repoRoot, 'node_modules', 'wrangler', 'package.json')));
  return `${seeded ? 'seeded' : 'empty'}-${hash.digest('hex').slice(0, 16)}`;
}

function sleep(ms: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function wrangler(args: readonly string[], target: string): void {
  const run = spawnSync(wranglerBin, [...args, '--local', '--persist-to', target], {
    cwd: backend,
    // Without the look-up of location data on the internet, which local tests don't use and which
    // was tried again for every migration where the network refuses it.
    env: {
      ...process.env,
      WRANGLER_SEND_METRICS: 'false',
      CLOUDFLARE_CF_FETCH_ENABLED: 'false',
      NO_COLOR: '1',
    },
    encoding: 'utf8',
    // Applying every migration prints a table per step, about 1 MiB from 64 migrations on: the
    // default buffer would cut wrangler off and fail the build.
    maxBuffer: 64 * 1024 * 1024,
  });
  if (run.status !== 0) {
    throw new Error(`wrangler ${args.join(' ')} failed:\n${run.stdout}${run.stderr}`);
  }
}

/** The seeded database starts from the migrated one, so the migrations run once. */
function build(target: string, seeded: boolean): void {
  if (seeded) {
    cpSync(cached(false), target, { recursive: true });
    wrangler(['d1', 'execute', 'DB', '--file', seed], target);
  } else {
    wrangler(['d1', 'migrations', 'apply', 'DB'], target);
  }
}

/**
 * Whether the process that took the lock is gone. Never judged by the lock's age alone: a build
 * on a busy machine takes minutes, and a second builder would collide with the first.
 */
function abandoned(lock: string): boolean {
  let owner: number;
  try {
    owner = Number(readFileSync(join(lock, 'pid'), 'utf8'));
  } catch {
    // Just taken, or released meanwhile; only a process that died in between leaves it so.
    const since = statSync(lock, { throwIfNoEntry: false })?.mtimeMs ?? Date.now();
    return Date.now() - since > 30_000;
  }
  try {
    process.kill(owner, 0);
    return false;
  } catch (error: unknown) {
    return (error as NodeJS.ErrnoException).code === 'ESRCH';
  }
}

/** The cached state directory, built first if needed; safe when several processes ask at once. */
function cached(seeded: boolean): string {
  const final = join(cacheRoot, cacheKey(seeded));
  const lock = `${final}.lock`;
  mkdirSync(cacheRoot, { recursive: true });
  const deadline = Date.now() + 600_000;
  while (!existsSync(final)) {
    try {
      mkdirSync(lock);
    } catch {
      // Another process is building it. A lock left by a process that died is removed.
      if (abandoned(lock)) rmSync(lock, { recursive: true, force: true });
      if (Date.now() > deadline) throw new Error(`Timed out waiting for ${lock}`);
      sleep(250);
      continue;
    }
    try {
      writeFileSync(join(lock, 'pid'), String(process.pid));
      // It may have been finished between the look above and taking the lock.
      if (existsSync(final)) break;
      const work = mkdtempSync(`${final}.building-`);
      build(work, seeded);
      renameSync(work, final);
    } finally {
      rmSync(lock, { recursive: true, force: true });
    }
  }
  return final;
}

/**
 * Fills `stateDir` (what `--persist-to` names, or a project's `.wrangler/state`) with a freshly
 * migrated database, seeded with the demo company when `seeded` is true. `stateDir` must not
 * hold a database yet.
 */
export function freshLocalDatabase(stateDir: string, seeded: boolean): void {
  cpSync(cached(seeded), stateDir, { recursive: true });
}

if (import.meta.url === `file://${process.argv[1] ?? ''}`) {
  cached(false);
  cached(true);
  console.log(`local-d1: ok (${cacheRoot})`);
}
