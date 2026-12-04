/**
 * `npm run check`: every gate a change must pass before it is committed, run side by side where
 * they do not depend on each other. The steps and what each needs:
 *
 * - The static checks, the build, the cached migrated database (scripts/local-d1.ts), the backend
 *   unit tests and the workload need nothing and start first.
 * - The Angular unit tests, the bundle check, the smoke test, the rehearsals and the demo walk run
 *   once the build is done; each uses its own throwaway database and port.
 * - The browser tests run last and alone: they spread over several workers of their own
 *   (tests/e2e/servers.ts) and already keep every core busy.
 *
 * Each step's output is printed in one piece when it ends, so steps never interleave. After a
 * failure no new step starts; the ones running finish, then the run fails with a summary.
 *
 * Usage: node scripts/check.ts
 * CHECK_JOBS=n runs at most n steps at once (default: the number of CPU cores); CHECK_JOBS=1
 * runs them one by one in the order below.
 */
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { repoRoot } from './lib.ts';

interface Step {
  readonly script: string;
  readonly after: readonly string[];
  /** Runs with no other step beside it. */
  readonly alone?: boolean;
}

const STEPS: readonly Step[] = [
  // Listed longest first within what can start, so the slow ones do not start last.
  { script: 'test:backend', after: [] },
  { script: 'build', after: [] },
  { script: 'lint', after: [] },
  { script: 'local-d1', after: [] },
  { script: 'typecheck', after: [] },
  { script: 'workload', after: [] },
  { script: 'format:check', after: [] },
  { script: 'check:repo', after: [] },
  { script: 'rehearse:backup', after: ['build', 'local-d1'] },
  { script: 'e2e:demo', after: ['build', 'local-d1'] },
  // Angular's unit tests share the build's cache, so they wait for it.
  { script: 'test:frontend', after: ['build'] },
  { script: 'rehearse:bootstrap', after: ['build', 'local-d1'] },
  { script: 'rehearse:node-host', after: ['build', 'local-d1'] },
  { script: 'smoke', after: ['build'] },
  { script: 'check:bundle', after: ['build'] },
  { script: 'e2e', after: ['*'], alone: true },
];

const jobs = Math.max(1, Number(process.env['CHECK_JOBS'] ?? availableParallelism()));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

interface Outcome {
  readonly script: string;
  readonly ok: boolean;
  readonly seconds: number;
  /** Seconds after the run started. */
  readonly startedAt: number;
}

const started = performance.now();
const outcomes = new Map<string, Outcome>();
const running = new Set<string>();
const waiting = [...STEPS];
let failed = false;

function ready(step: Step): boolean {
  const deps = step.after.includes('*')
    ? STEPS.filter((other) => other !== step).map((other) => other.script)
    : step.after;
  return deps.every((dep) => outcomes.get(dep)?.ok === true);
}

function run(step: Step): Promise<void> {
  running.add(step.script);
  const stepStarted = performance.now();
  return new Promise((resolve) => {
    const child = spawn(npm, ['run', step.script], {
      cwd: repoRoot,
      env: process.env,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const chunks: Buffer[] = [];
    child.stdout.on('data', (chunk: Buffer) => chunks.push(chunk));
    child.stderr.on('data', (chunk: Buffer) => chunks.push(chunk));
    const finish = (ok: boolean, extra = ''): void => {
      const seconds = (performance.now() - stepStarted) / 1000;
      running.delete(step.script);
      outcomes.set(step.script, {
        script: step.script,
        ok,
        seconds,
        startedAt: (stepStarted - started) / 1000,
      });
      if (!ok) failed = true;
      const mark = ok ? 'ok' : 'FAILED';
      process.stdout.write(`\n── ${step.script}: ${mark} in ${seconds.toFixed(1)} s ──\n`);
      process.stdout.write(Buffer.concat(chunks));
      if (extra !== '') process.stdout.write(`${extra}\n`);
      resolve();
    };
    child.on('error', (error) => {
      finish(false, error.message);
    });
    child.on('close', (code) => {
      finish(code === 0);
    });
  });
}

async function main(): Promise<void> {
  const active = new Set<Promise<void>>();
  for (;;) {
    if (!failed) {
      for (const step of [...waiting]) {
        if (active.size >= jobs) break;
        const exclusive = step.alone === true || [...running].some(isAlone);
        if (exclusive && active.size > 0) continue;
        if (!ready(step)) continue;
        waiting.splice(waiting.indexOf(step), 1);
        const promise = run(step).then(() => {
          active.delete(promise);
        });
        active.add(promise);
        // One by one when asked, in the listed order.
        if (jobs === 1 || step.alone === true) break;
      }
    }
    if (active.size === 0) break;
    await Promise.race(active);
  }

  const total = (performance.now() - started) / 1000;
  console.log('\n── Summary ──');
  for (const step of STEPS) {
    const outcome = outcomes.get(step.script);
    const result =
      outcome === undefined
        ? 'not run'
        : `${outcome.ok ? 'ok' : 'FAILED'}  ${outcome.seconds.toFixed(1).padStart(6)} s  (from ${outcome.startedAt.toFixed(0).padStart(3)} s)`;
    console.log(`${step.script.padEnd(20)} ${result}`);
  }
  console.log(`${'total'.padEnd(20)} ${total.toFixed(1).padStart(10)} s (${String(jobs)} jobs)`);
  if (failed || waiting.length > 0) process.exitCode = 1;
}

function isAlone(script: string): boolean {
  return STEPS.find((step) => step.script === script)?.alone === true;
}

await main();
