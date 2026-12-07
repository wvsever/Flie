import type { ReviewerDeps } from '../application/demo-reviewers';
import type { IssuedSession } from '../application/identity';
import type { Env } from './env';

/**
 * Public demo mode (ADR 0016). A demonstration installation sets DEMO_MODE to this exact
 * value. It offers one-click sign-in as the synthetic demo members on any host, turns off
 * invitations and photo uploads, and resets every record to the demo company snapshot each night.
 */
export const PUBLIC_DEMO = 'public-demo';

/**
 * Authenticated shared demo (ADR 0016 amendment, DEMO-AUTH). Reviewers sign in with a
 * configured identity provider, then choose which synthetic member to act as. Honoured only by
 * the demo's own Worker entry; anywhere else the value is a configuration error and nobody can
 * sign in.
 */
export const AUTHENTICATED_DEMO = 'authenticated-demo';

/** Problem reason for a feature the public demo turns off. */
export const DEMO_DISABLED = 'demo-disabled';

/**
 * How an installation runs:
 * - `none`: a company's own installation (or local development);
 * - `public`: the one-click public demo;
 * - `authenticated`: the shared demo behind provider sign-in and persona selection;
 * - `misconfigured`: the authenticated demo flag outside the demo entry. Demo restrictions
 *   apply and nobody can sign in, so a copied flag never opens anything.
 */
export type DemoMode = 'none' | 'public' | 'authenticated' | 'misconfigured';

let demoEntry = false;

type CiExchange = (env: Env, request: Request, deps: ReviewerDeps) => Promise<IssuedSession | null>;
let ciExchange: CiExchange | null = null;

/** Registered only by demo-entry.ts, never by the normal Worker or Node host. */
export function registerDemoCiSignIn(exchange: CiExchange): void {
  ciExchange = exchange;
}

export function demoCiSignIn(env: Env): CiExchange | null {
  return demoEntry && env.DEMO_CI_REPOSITORY && env.DEMO_CI_REPOSITORY_ID ? ciExchange : null;
}

/**
 * Called by the demo Worker's own entry (`demo-entry.ts`), the deployment guard for the
 * authenticated demo: a company's Worker never runs it, so it can never act as one.
 */
export function markDemoEntry(): void {
  demoEntry = true;
}

/**
 * The installation's demo mode. The public demo stays off while a sign-in provider is
 * configured, so a real installation that copies its flag keeps provider sign-in. The
 * authenticated demo does not depend on providers: without a valid one it offers no sign-in at
 * all instead of falling back to anonymous access.
 */
export function demoMode(env: Pick<Env, 'DEMO_MODE'>, providersConfigured: boolean): DemoMode {
  if (env.DEMO_MODE === AUTHENTICATED_DEMO) return demoEntry ? 'authenticated' : 'misconfigured';
  if (env.DEMO_MODE === PUBLIC_DEMO && !providersConfigured) return 'public';
  return 'none';
}

/** One-click public demo: only with the flag set and no sign-in provider configured. */
export function publicDemoActive(
  env: Pick<Env, 'DEMO_MODE'>,
  providersConfigured: boolean,
): boolean {
  return demoMode(env, providersConfigured) === 'public';
}

/**
 * Whether demo restrictions apply (no invitations, no photo uploads): any demo flag, decided
 * by the flag and never by whether providers are configured.
 */
export function demoRestricted(mode: DemoMode): boolean {
  return mode !== 'none';
}

/**
 * Whether the nightly reset replaces every record with the demo company. Never for a
 * misconfigured flag: a company's installation that copied it must not lose its records.
 */
export function demoResets(mode: DemoMode): boolean {
  return mode === 'public' || mode === 'authenticated';
}

/**
 * Splits a seed file into single statements: drops comment lines and splits on semicolons.
 * The seed must not contain a semicolon inside a literal; a test checks the statement count.
 */
export function seedStatements(sql: string): string[] {
  return sql
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('--'))
    .join('\n')
    .split(';')
    .map((statement) => statement.trim())
    .filter((statement) => statement !== '');
}

/** Builds the demo company's statements for a moment in time. */
export type DemoCompany = (nowMs: number) => string[];

let demoCompany: DemoCompany | null = null;

/**
 * Registered by the demo Worker's own entry (`demo-entry.ts`), which only the `demo`
 * environment uses, so other installations do not carry the demo company in their bundle.
 */
export function registerDemoCompany(company: DemoCompany): void {
  demoCompany = company;
}

/** The demo company's statements, or the small seed's when no company is registered. */
export function demoResetStatements(nowMs: number, seedSql: string): string[] {
  return demoCompany === null ? seedStatements(seedSql) : demoCompany(nowMs);
}

export interface DemoReset {
  readonly tables: number;
  readonly statements: number;
  /** Rows D1 reports as written by the whole batch, indexes included. */
  readonly rowsWritten: number;
  readonly objects: number;
}

/**
 * Empties every application table and loads the demo company in one D1 batch, which runs as a
 * single transaction and counts as one query, then deletes every stored object when there is
 * a bucket. Tables are discovered from the schema so a table added by a later migration is
 * reset too. `statements` come from the snapshot, moved to the current week.
 */
export async function resetDemoData(
  db: D1Database,
  files: R2Bucket | undefined,
  statements: readonly string[],
): Promise<DemoReset> {
  const tables = await db
    .prepare(
      `SELECT name FROM sqlite_master
        WHERE type = 'table' AND name <> 'd1_migrations'
          AND name NOT LIKE 'sqlite\\_%' ESCAPE '\\' AND name NOT LIKE '\\_cf\\_%' ESCAPE '\\'`,
    )
    .all<{ name: string }>();
  const results = await db.batch([
    // Rows are deleted in any order; foreign keys are checked once, at the end of the batch.
    db.prepare('PRAGMA defer_foreign_keys = ON'),
    ...tables.results.map(({ name }) => db.prepare(`DELETE FROM "${name.replaceAll('"', '""')}"`)),
    ...statements.map((statement) => db.prepare(statement)),
  ]);
  const rowsWritten = results.reduce((sum, result) => sum + result.meta.rows_written, 0);

  let objects = 0;
  // A free demo may run without a bucket; then there is nothing to delete.
  if (files === undefined)
    return { tables: tables.results.length, statements: statements.length, rowsWritten, objects };
  let cursor: string | undefined;
  do {
    const page = await files.list(cursor === undefined ? {} : { cursor });
    if (page.objects.length > 0) {
      await files.delete(page.objects.map((object) => object.key));
      objects += page.objects.length;
    }
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor !== undefined);

  return { tables: tables.results.length, statements: statements.length, rowsWritten, objects };
}
