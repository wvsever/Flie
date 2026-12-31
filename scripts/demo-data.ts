/**
 * Builds a realistic demonstration company in the local database, so people
 * evaluating Flie see a working installation instead of empty screens.
 *
 * Records that a phone would have sent in the past (clock events older than
 * today, and subcontractor hours entered from paper) are written directly, as
 * the capacity workload does. Everything a person decides goes through the
 * running Worker and its rules: submissions, approvals, a reopened week with
 * corrections, work orders in every state, a published plan with a second
 * revision, an invitation and today's clock-ins. Dates are relative to today
 * in Europe/Brussels, so the demo never looks stale.
 *
 * Names and addresses are synthetic: see scripts/demo-fixtures.ts.
 * It needs no Cloudflare account and touches no cloud resource.
 *
 * Usage:
 *   node scripts/demo-data.ts [--reset] [--language nl|fr] [--crew 25] [--port 8790]
 *   (the port defaults to 8790 plus CHECK_PORT_OFFSET, scripts/ports.ts)
 *   node scripts/demo-data.ts --rehearse   (throwaway database, then checks)
 *   node scripts/demo-data.ts --serve      (throwaway database, then keeps serving; for the guide's browser test)
 *   node scripts/demo-data.ts --snapshot database/seed/demo-company.sql
 *                                          (the public demo's company: no photos, no live clock-ins)
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import {
  CREW_MESSAGES,
  PURCHASES,
  DIARY_NOTES,
  ASBESTOS,
  FIRE_WORK,
  INSTALLED_WORK,
  GROUND_WORKS,
  SNAG_LINK_LABEL,
  SNAGS,
  FIRST_NAMES,
  INVOICE_TEXT,
  SITES,
  SURNAMES,
  TEXT,
  type DemoLanguage,
  type DemoText,
  type MaterialKey,
  type SiteKey,
} from './demo-fixtures.ts';
import { sitePhoto, type PhotoScene } from './demo-photos.ts';
import { freshLocalDatabase } from './local-d1.ts';
import { checkPort } from './ports.ts';
import { addDays, isoWeekday, isWorkday } from './demo-calendar.ts';

const root = new URL('..', import.meta.url).pathname;
const backend = join(root, 'backend');
const wranglerBin = join(root, 'node_modules', '.bin', 'wrangler');
const env = {
  ...process.env,
  WRANGLER_SEND_METRICS: 'false',
  CLOUDFLARE_CF_FETCH_ENABLED: 'false',
  NO_COLOR: '1',
};
const TZ = 'Europe/Brussels';

const { values: options } = parseArgs({
  options: {
    reset: { type: 'boolean', default: false },
    rehearse: { type: 'boolean', default: false },
    serve: { type: 'boolean', default: false },
    snapshot: { type: 'string' },
    language: { type: 'string', default: 'nl' },
    port: { type: 'string', default: String(checkPort(undefined, 8790)) },
    crew: { type: 'string', default: '0' },
  },
});
if (options.language !== 'nl' && options.language !== 'fr') {
  throw new Error('--language must be nl or fr');
}
const language: DemoLanguage = options.language;
const text: DemoText = TEXT[language];
const snapshotFile = options.snapshot;
const throwaway = options.rehearse || options.serve || snapshotFile !== undefined;
const workDir = throwaway ? mkdtempSync(join(tmpdir(), 'flie-demo-')) : null;
const persistDir = workDir ?? join(backend, '.wrangler', 'state');
const port = Number(options.port);
const base = `http://127.0.0.1:${String(port)}`;

// ---------------------------------------------------------------------------
// Deterministic randomness, so two runs on the same day give the same company.

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = mulberry32(20261130);
const between = (low: number, high: number): number =>
  low + Math.floor(random() * (high - low + 1));
function shuffled<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

// ---------------------------------------------------------------------------
// Dates in Brussels time.

const partsFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function localParts(ms: number): { date: string; minutes: number } {
  const parts = Object.fromEntries(partsFormat.formatToParts(ms).map((p) => [p.type, p.value]));
  return {
    date: `${parts['year'] ?? ''}-${parts['month'] ?? ''}-${parts['day'] ?? ''}`,
    minutes: Number(parts['hour']) * 60 + Number(parts['minute']),
  };
}

function offsetMs(ms: number): number {
  const { date, minutes } = localParts(ms);
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  const asUtc = Date.UTC(y, m - 1, d, Math.floor(minutes / 60), minutes % 60);
  return asUtc - Math.floor(ms / 60_000) * 60_000;
}

/** The instant of a Brussels wall-clock time, as an ISO string. */
function instant(date: string, minutes: number): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  const guess = Date.UTC(y, m - 1, d, Math.floor(minutes / 60), minutes % 60);
  const first = guess - offsetMs(guess);
  return new Date(guess - offsetMs(first)).toISOString();
}

const mondayOf = (date: string): string => addDays(date, 1 - isoWeekday(date));
const hhmm = (minutes: number): string =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

// Every date below counts from one Brussels day, and the server refuses a trip more than seven days
// old. A build that starts just before midnight would end on the next day, so it waits for that day.
const MIDNIGHT_MARGIN_MINUTES = 3;
while (localParts(Date.now()).minutes >= 24 * 60 - MIDNIGHT_MARGIN_MINUTES) {
  console.log('Waiting for midnight in Brussels, so that the whole build falls on one day.');
  await new Promise((resolve) => setTimeout(resolve, 60_000 - (Date.now() % 60_000)));
}

const now = Date.now();
const today = localParts(now).date;
const nowMinutes = localParts(now).minutes;
const thisMonday = mondayOf(today);
const HISTORY_WEEKS = 6;
const weeks = Array.from({ length: HISTORY_WEEKS }, (_, i) =>
  addDays(thisMonday, -7 * (HISTORY_WEEKS - i)),
);
const lastWeek = addDays(thisMonday, -7);
const twoWeeksAgo = addDays(thisMonday, -14);
const setupDate = addDays(thisMonday, -7 * (HISTORY_WEEKS + 2));
const setupAt = instant(setupDate, 8 * 60);
const formerLastDay = addDays(thisMonday, -7 * 3 - 3); // Friday, four weeks ago

// ---------------------------------------------------------------------------
// The company.

/** The core cast, which the demo guide names, and `x1`, `x2`… for the extra crew of --crew. */
type PersonKey =
  | `x${number}`
  | 'admin'
  | 'sup1'
  | 'sup2'
  | 'e1'
  | 'e2'
  | 'e3'
  | 'e4'
  | 'e5'
  | 'e6'
  | 'e7'
  | 'el1'
  | 'r1'
  | 'r2'
  | 'former';
type Employer = 'own' | 'roofer' | 'electrician';

interface Person {
  readonly key: PersonKey;
  readonly name: string;
  readonly role: 'admin' | 'supervisor' | 'employee' | null;
  readonly employer: Employer;
  readonly userId: string | null;
  readonly workerId: string | null;
  readonly deactivated: boolean;
}

const PEOPLE: readonly [PersonKey, Person['role'], Employer, boolean][] = [
  ['admin', 'admin', 'own', false],
  ['sup1', 'supervisor', 'own', true],
  ['sup2', 'supervisor', 'own', true],
  ['e1', 'employee', 'own', true],
  ['e2', 'employee', 'own', true],
  ['e3', 'employee', 'own', true],
  ['e4', 'employee', 'own', true],
  ['e5', 'employee', 'own', true],
  ['e6', 'employee', 'own', true],
  ['e7', 'employee', 'own', true],
  ['el1', 'employee', 'electrician', true],
  ['r1', null, 'roofer', true],
  ['r2', null, 'roofer', true],
  ['former', 'employee', 'own', true],
];

/** Common first names and surnames, paired at random; mostly from the demo's language. */
function names(count: number): string[] {
  const other: DemoLanguage = language === 'nl' ? 'fr' : 'nl';
  const firsts = [
    ...shuffled(FIRST_NAMES[language]).slice(0, count - 3),
    ...shuffled(FIRST_NAMES[other]).slice(0, 3),
  ];
  const lasts = [
    ...shuffled(SURNAMES[language]).slice(0, count - 3),
    ...shuffled(SURNAMES[other]).slice(0, 3),
  ];
  const pairedLasts = shuffled(lasts);
  return shuffled(firsts).map((first, i) => `${first} ${pairedLasts[i] ?? ''}`);
}
const personNames = names(PEOPLE.length + 1);
const invitedName = personNames[PEOPLE.length] ?? 'New worker';
const people = new Map<PersonKey, Person>(
  PEOPLE.map(([key, role, employer, works], i) => [
    key,
    {
      key,
      name: personNames[i] ?? key,
      role,
      employer,
      userId: role === null ? null : randomUUID(),
      workerId: works ? randomUUID() : null,
      deactivated: key === 'former',
    },
  ]),
);
function person(key: PersonKey): Person {
  const found = people.get(key);
  if (found === undefined) throw new Error(`unknown person ${key}`);
  return found;
}

// --crew adds employees of the company, spread over the active sites. Their names come from a
// separate sequence, so the core cast keeps the names the demo guide uses.
const extraCrew = Number(options.crew);
if (!Number.isInteger(extraCrew) || extraCrew < 0 || extraCrew > 200) {
  throw new Error('--crew must be a whole number from 0 to 200');
}
const CREW_SITES: readonly SiteKey[] = ['bruges', 'mechelen', 'ghent', 'leuven', 'namur'];
const extraSites = new Map<PersonKey, SiteKey>();
{
  const pick = mulberry32(4242);
  const taken = new Set(personNames);
  const other: DemoLanguage = language === 'nl' ? 'fr' : 'nl';
  const candidates = [...FIRST_NAMES[language], ...FIRST_NAMES[other].slice(0, 6)].flatMap(
    (first) =>
      [...SURNAMES[language], ...SURNAMES[other].slice(0, 6)].map((last) => `${first} ${last}`),
  );
  for (let i = candidates.length - 1; i > 0; i -= 1) {
    const j = Math.floor(pick() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j] ?? '', candidates[i] ?? ''];
  }
  const free = candidates.filter((name) => !taken.has(name));
  for (let i = 0; i < extraCrew; i += 1) {
    const key: PersonKey = `x${i + 1}`;
    people.set(key, {
      key,
      name: free[i] ?? `Crew member ${String(i + 1)}`,
      role: 'employee',
      employer: 'own',
      userId: randomUUID(),
      workerId: randomUUID(),
      deactivated: false,
    });
    extraSites.set(key, CREW_SITES[i % CREW_SITES.length] ?? 'bruges');
  }
}

const workerOf = (key: PersonKey): string => {
  const id = person(key).workerId;
  if (id === null) throw new Error(`${key} is not a worker`);
  return id;
};
const userOf = (key: PersonKey): string => {
  const id = person(key).userId;
  if (id === null) throw new Error(`${key} has no login`);
  return id;
};

const employerIds: Record<Employer, string> = {
  own: randomUUID(),
  roofer: randomUUID(),
  electrician: randomUUID(),
};
type ProjectKey = keyof DemoText['projects'];
const projectIds: Record<ProjectKey, string> = {
  house: randomUUID(),
  flats: randomUUID(),
  school: randomUUID(),
  offices: randomUUID(),
  townHall: randomUUID(),
  finished: randomUUID(),
};
const siteProject: Record<SiteKey, ProjectKey | null> = {
  bruges: 'house',
  mechelen: 'flats',
  ghent: 'flats',
  leuven: 'school',
  namur: 'offices',
  mons: 'finished',
  yard: null,
};
const siteIds = Object.fromEntries(SITES.map((s) => [s.key, randomUUID()])) as Record<
  SiteKey,
  string
>;

/** Who supervises which site. */
const supervisorOf: Partial<Record<SiteKey, PersonKey>> = {
  bruges: 'sup1',
  mechelen: 'sup1',
  ghent: 'sup1',
  leuven: 'sup2',
  namur: 'sup2',
};

/** Where each worker works on a given date (null: not assigned). */
function siteFor(key: PersonKey, date: string): SiteKey | null {
  const day = isoWeekday(date);
  switch (key) {
    // Supervisors move between the sites they supervise.
    case 'sup1':
      return (['mechelen', 'bruges', 'ghent', 'mechelen', 'bruges'] as const)[day - 1] ?? null;
    case 'sup2':
      return day % 2 === 1 ? 'leuven' : 'namur';
    case 'e3':
    case 'e4':
      return 'mechelen';
    // The electrician splits the week between the two apartment sites.
    case 'el1':
      return day <= 3 ? 'mechelen' : 'ghent';
    case 'e6':
      return 'leuven';
    case 'e1':
    case 'e2':
      return 'bruges';
    // The roofers come from Tuesday to Thursday.
    case 'r1':
    case 'r2':
      return day >= 2 && day <= 4 ? 'bruges' : null;
    case 'former':
      return date <= formerLastDay ? 'bruges' : null;
    case 'e5':
      return 'ghent';
    case 'e7':
      return day <= 3 ? 'leuven' : 'namur';
    case 'admin':
      return null;
    default:
      return extraSites.get(key) ?? null;
  }
}
const crewSites: Partial<Record<PersonKey, SiteKey[]>> = {
  sup1: ['mechelen'],
  sup2: ['leuven'],
  // Two workers also load material at the yard some mornings; one helps in Gent on Thursdays.
  e1: ['bruges', 'yard', 'ghent'],
  e2: ['bruges'],
  e3: ['mechelen', 'yard'],
  e4: ['mechelen'],
  e5: ['ghent'],
  e6: ['leuven'],
  e7: ['leuven', 'namur'],
  el1: ['mechelen', 'ghent'],
  r1: ['bruges'],
  r2: ['bruges'],
  former: ['bruges'],
  ...Object.fromEntries([...extraSites].map(([key, site]) => [key, [site]])),
};

// ---------------------------------------------------------------------------
// SQL helpers.

const q = (value: string | number | null): string =>
  value === null
    ? 'NULL'
    : typeof value === 'number'
      ? String(value)
      : `'${value.replaceAll("'", "''")}'`;
const row = (...values: (string | number | null)[]): string => `(${values.map(q).join(', ')})`;

/**
 * Runs a wrangler command without blocking the event loop, as scripts/smoke-local.ts does. A
 * synchronous child process froze undici's 4 s keep-alive timer while it ran (the receipts of
 * `--snapshot` are written this way while the local server is up, and each run takes seconds on a
 * busy machine); the idle socket from the previous request then stayed pooled although the local
 * dev server had already closed it, and the next fetch failed with "other side closed".
 */
function wrangler(args: readonly string[]): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(wranglerBin, [...args, '--local', '--persist-to', persistDir], {
      cwd: backend,
      env,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const stdout: Buffer[] = [];
    const stderr: Buffer[] = [];
    child.stdout.on('data', (chunk: Buffer) => stdout.push(chunk));
    child.stderr.on('data', (chunk: Buffer) => stderr.push(chunk));
    child.once('error', reject);
    child.once('close', (status: number | null) => {
      const output = Buffer.concat(stdout).toString('utf8');
      if (status === 0) {
        resolve(output);
        return;
      }
      const errors = Buffer.concat(stderr).toString('utf8');
      reject(new Error(`wrangler ${args.join(' ')} failed:\n${output}${errors}`));
    });
  });
}

async function executeSql(name: string, statements: readonly string[]): Promise<void> {
  const dir = workDir ?? mkdtempSync(join(tmpdir(), 'flie-demo-sql-'));
  const file = join(dir, `${name}.sql`);
  writeFileSync(file, statements.join('\n'));
  await wrangler(['d1', 'execute', 'DB', '--file', file]);
  if (workDir === null) rmSync(dir, { recursive: true, force: true });
}

async function existingUsers(): Promise<number> {
  try {
    const output = await wrangler([
      'd1',
      'execute',
      'DB',
      '--json',
      '--command',
      'SELECT count(*) AS n FROM users',
    ]);
    const parsed = JSON.parse(output) as { results: { n: number }[] }[];
    return parsed[0]?.results[0]?.n ?? 0;
  } catch {
    return 0; // No database or no tables yet.
  }
}

// ---------------------------------------------------------------------------
// 1. Base records: company, people, projects, sites, engagements, assignments.

function baseStatements(): string[] {
  const statements: string[] = [];
  statements.push(
    `INSERT INTO company_settings (id, display_name, locale, timezone, created_at, updated_at) VALUES ${row(1, text.company, language, TZ, setupAt, setupAt)}
     ON CONFLICT (id) DO UPDATE SET display_name = excluded.display_name, locale = excluded.locale, updated_at = excluded.updated_at;`,
  );
  const users = [...people.values()].filter((p) => p.userId !== null && p.role !== null);
  statements.push(
    // One minute apart, in this order: the demo sign-in lists people in the order they were added.
    `INSERT INTO users (id, display_name, role, status, created_at, updated_at, deactivated_at) VALUES ${users
      .map((p, index) =>
        row(
          p.userId,
          p.name,
          p.role,
          p.deactivated ? 'deactivated' : 'active',
          instant(setupDate, 8 * 60 + index),
          p.deactivated
            ? instant(addDays(formerLastDay, 3), 9 * 60)
            : instant(setupDate, 8 * 60 + index),
          p.deactivated ? instant(addDays(formerLastDay, 3), 9 * 60) : null,
        ),
      )
      .join(',\n')};`,
  );
  statements.push(
    `INSERT INTO employers (id, display_name, own_company, created_at, updated_at) VALUES ${[
      row(employerIds.own, text.company, 1, setupAt, setupAt),
      row(employerIds.roofer, text.roofer, 0, setupAt, setupAt),
      row(employerIds.electrician, text.electrician, 0, setupAt, setupAt),
    ].join(',\n')};`,
  );
  const workers = [...people.values()].filter((p) => p.workerId !== null);
  statements.push(
    `INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES ${workers
      .map((p) => row(p.workerId, p.name, p.userId, p.deactivated ? 0 : 1, setupAt, setupAt))
      .join(',\n')};`,
  );
  statements.push(
    `INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES ${workers
      .map((p) =>
        row(
          randomUUID(),
          p.workerId,
          employerIds[p.employer],
          setupDate,
          p.deactivated ? formerLastDay : null,
          setupAt,
          setupAt,
        ),
      )
      .join(',\n')};`,
  );
  statements.push(
    `INSERT INTO projects (id, label, state, created_at, updated_at) VALUES ${(
      Object.keys(projectIds) as ProjectKey[]
    )
      .map((key) =>
        row(
          projectIds[key],
          text.projects[key],
          key === 'finished' ? 'archived' : 'active',
          setupAt,
          setupAt,
        ),
      )
      .join(',\n')};`,
  );
  statements.push(
    `INSERT INTO worksites (id, project_id, label, address, timezone, latitude, longitude, state, created_at, updated_at) VALUES ${SITES.map(
      (s) => {
        const project = siteProject[s.key];
        return row(
          siteIds[s.key],
          project === null ? null : projectIds[project],
          text.siteLabels[s.key],
          `${s.street} ${s.houseNumber}, ${s.postcode} ${s.city}`,
          TZ,
          s.latitude,
          s.longitude,
          s.key === 'mons' ? 'archived' : 'active',
          setupAt,
          setupAt,
        );
      },
    ).join(',\n')};`,
  );
  const assignments: string[] = [];
  for (const [site, supervisor] of Object.entries(supervisorOf) as [SiteKey, PersonKey][]) {
    assignments.push(
      row(
        randomUUID(),
        workerOf(supervisor),
        siteIds[site],
        'supervisor',
        setupDate,
        null,
        setupAt,
        setupAt,
      ),
    );
  }
  for (const [key, sites] of Object.entries(crewSites) as [PersonKey, SiteKey[]][]) {
    sites.forEach((site, index) => {
      if (supervisorOf[site] === key) return; // Already assigned as the site's supervisor.
      // The first site is the worker's own, open-ended. Any other site is assigned only for
      // the days it is used, so Today lists just the sites of that day.
      const runs: [string, string | null][] =
        index === 0 ? [[setupDate, key === 'former' ? formerLastDay : null]] : usedRuns(key, site);
      for (const [from, to] of runs) {
        assignments.push(
          row(randomUUID(), workerOf(key), siteIds[site], 'crew', from, to, setupAt, setupAt),
        );
      }
    });
  }
  statements.push(
    `INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES ${assignments.join(',\n')};`,
  );
  return statements;
}

/** The runs of consecutive days a worker uses a site, in the history and the two planned weeks. */
function usedRuns(key: PersonKey, site: SiteKey): [string, string][] {
  const runs: [string, string][] = [];
  const end = addDays(thisMonday, 14);
  for (let date = weeks[0] ?? thisMonday; date < end; date = addDays(date, 1)) {
    const used =
      date < today
        ? siteFor(key, date) === site
        : planDay(key, date).shifts.some((shift) => shift.site === site) ||
          siteFor(key, date) === site;
    if (!used || !isWorkday(date)) continue;
    const last = runs.at(-1);
    if (last !== undefined && addDays(last[1], 1) === date) last[1] = date;
    else runs.push([date, date]);
  }
  return runs;
}

// ---------------------------------------------------------------------------
// 2. History: clock events up to yesterday, and paper hours for workers without a phone.

interface HistoryEvent {
  readonly id: string;
  readonly type: 'start' | 'break' | 'resume' | 'stop';
  readonly at: string;
  readonly site: SiteKey | null;
}
const sequences = new Map<string, number>();
/** The week each worker clocked time in, per week start. */
const workedWeeks = new Map<string, Set<PersonKey>>();
let forgottenBreakDay: string | null = null;
/** That Friday the same worker also tapped stop hours late; the supervisor moves it (T4). */
let lateStop: { readonly id: string; readonly actual: string } | null = null;

/*
 * Sunday work for the catch-up rest ledger (BC22, ADR 0044 amendment): two weeks ago one worker
 * secured the Bruges roof on Sunday morning and took the Tuesday after off as catch-up rest,
 * planned by the office; last Sunday another worked three hours in Mechelen and has no rest
 * day yet, so the ledger shows it overdue.
 */
const SUNDAY_WORK = [
  { key: 'e2', sunday: addDays(twoWeeksAgo, 6), start: 8 * 60, stop: 13 * 60 },
  { key: 'e3', sunday: addDays(lastWeek, 6), start: 8 * 60, stop: 11 * 60 },
] as const;
const catchUpRestDay = addDays(twoWeeksAgo, 8);

/*
 * Saturday work for the working-time arrangements (BC22, ADR 0044 amendment): last Saturday the
 * worker in Gent who stayed late on Thursday also worked the morning, entered by the supervisor
 * from the week sheet. The office recorded his Saturday agreement and his voluntary overtime
 * agreement, so the notes on Hours name both.
 */
const SATURDAY_WORK = {
  key: 'e5',
  saturday: addDays(lastWeek, 5),
  start: 7 * 60 + 30,
  stop: 12 * 60,
} as const;

function historyStatements(): string[] {
  const events: string[] = [];
  const adjustments: string[] = [];
  const audits: string[] = [];
  const workers = [...people.values()].filter((p) => p.workerId !== null);
  for (let date = weeks[0] ?? thisMonday; date < today; date = addDays(date, 1)) {
    const workday = isWorkday(date);
    if (!workday && !SUNDAY_WORK.some((s) => s.sunday === date)) continue;
    const friday = isoWeekday(date) === 5;
    for (const p of workers) {
      const site = siteFor(p.key, date);
      if (site === null) continue;
      const sunday = SUNDAY_WORK.find((s) => s.key === p.key && s.sunday === date);
      if (!workday && sunday === undefined) continue;
      // The planned catch-up rest day: no work.
      if (p.key === 'e2' && date === catchUpRestDay) continue;
      // Last Thursday, one worker who has not handed in the week yet stayed until 21:30 to close
      // a roof before rain: the timesheet shows working-time notes (BC22, ADR 0044).
      const lateEvening = p.key === 'e5' && mondayOf(date) === lastWeek && isoWeekday(date) === 4;
      if (random() < 0.04 && !lateEvening) continue; // Sick or on leave.
      const hours = SITE_HOURS[site];
      const start = hours.start + between(-8, 12);
      const pause = 12 * 60 + between(0, 5);
      const resume = pause + 30 + between(0, 3);
      const usualStop = (friday ? hours.friday : hours.end) + between(-5, 20);
      const stop = lateEvening ? 21 * 60 + 30 : usualStop;
      // Two weeks ago on Friday, one worker forgot to clock their lunch break.
      const noBreak = p.key === 'e1' && friday && mondayOf(date) === twoWeeksAgo;
      const day: HistoryEvent[] =
        sunday !== undefined
          ? [
              { id: randomUUID(), type: 'start', at: instant(date, sunday.start), site },
              { id: randomUUID(), type: 'stop', at: instant(date, sunday.stop), site: null },
            ]
          : [
              { id: randomUUID(), type: 'start', at: instant(date, start), site },
              ...(noBreak
                ? []
                : ([
                    { id: randomUUID(), type: 'break', at: instant(date, pause), site: null },
                    { id: randomUUID(), type: 'resume', at: instant(date, resume), site: null },
                  ] as const)),
              // The same Friday, the stop was tapped at 21:47 instead of when the work ended.
              {
                id: randomUUID(),
                type: 'stop',
                at: instant(date, noBreak ? 21 * 60 + 47 : stop),
                site: null,
              },
            ];
      if (noBreak) {
        forgottenBreakDay = date;
        lateStop = { id: day.at(-1)?.id ?? '', actual: instant(date, stop) };
      }
      const workerId = p.workerId ?? '';
      const week = mondayOf(date);
      workedWeeks.set(week, (workedWeeks.get(week) ?? new Set()).add(p.key));
      if (p.userId === null) {
        // No phone: the site supervisor enters the paper week sheet as corrections.
        const actor = userOf(supervisorOf[site] ?? 'admin');
        const entered = instant(addDays(date, 1), 7 * 60 + 45);
        for (const e of day) {
          adjustments.push(
            row(
              e.id,
              workerId,
              'add',
              e.type,
              e.at,
              e.type === 'start' ? siteIds[site] : null,
              null,
              text.paperSheet,
              actor,
              entered,
            ),
          );
          audits.push(
            `(${q(randomUUID())}, ${q(actor)}, 'time.added', 'worker-time', ${q(workerId)}, ${q(entered)}, json_object('reason', ${q(text.paperSheet)}, 'occurredAt', ${q(e.at)}))`,
          );
        }
        continue;
      }
      for (const e of day) {
        const sequence = (sequences.get(workerId) ?? 0) + 1;
        sequences.set(workerId, sequence);
        // Most phones send at once; some only after the site's signal comes back.
        const delay = p.key === 'e6' && random() < 0.3 ? between(600, 3000) : between(1, 4);
        const received = new Date(Date.parse(e.at) + delay * 1000).toISOString();
        events.push(
          row(
            e.id,
            workerId,
            sequence,
            e.type,
            e.at,
            received,
            e.site === null ? null : siteIds[e.site],
            p.userId,
          ),
        );
        audits.push(
          row(randomUUID(), p.userId, `time.${e.type}`, 'time-event', e.id, received, '{}'),
        );
      }
    }
  }
  // Last Saturday's morning, after the loop so the other days' random draws stay the same.
  {
    const workerId = workerOf(SATURDAY_WORK.key);
    const actor = userOf('sup1');
    const entered = instant(addDays(SATURDAY_WORK.saturday, 2), 7 * 60 + 40);
    for (const [type, at] of [
      ['start', SATURDAY_WORK.start],
      ['stop', SATURDAY_WORK.stop],
    ] as const) {
      const occurred = instant(SATURDAY_WORK.saturday, at);
      adjustments.push(
        row(
          randomUUID(),
          workerId,
          'add',
          type,
          occurred,
          type === 'start' ? siteIds.ghent : null,
          null,
          text.saturdaySheet,
          actor,
          entered,
        ),
      );
      audits.push(
        `(${q(randomUUID())}, ${q(actor)}, 'time.added', 'worker-time', ${q(workerId)}, ${q(entered)}, json_object('reason', ${q(text.saturdaySheet)}, 'occurredAt', ${q(occurred)}))`,
      );
    }
  }
  const chunks = (rows: string[], head: string): string[] => {
    const out: string[] = [];
    for (let i = 0; i < rows.length; i += 200)
      out.push(`${head} ${rows.slice(i, i + 200).join(',\n')};`);
    return out;
  };
  return [
    ...chunks(
      events,
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES',
    ),
    ...chunks(
      adjustments,
      'INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, worksite_id, target_event_id, reason, actor_user_id, created_at) VALUES',
    ),
    ...chunks(
      audits,
      'INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES',
    ),
  ];
}

/*
 * A temporary agency worker (BC15, ADR 0038): a temporary work agency placed one worker without a
 * phone at Mechelen for the two weeks before this one, and the engagement ended last Friday. His
 * paper week sheets are entered like the roofers'. Outside the core cast, so their names stay.
 */
const agencyIds = { employer: randomUUID(), worker: randomUUID() };
const agencyFrom = twoWeeksAgo;
const agencyUntil = addDays(lastWeek, 4);
/** Minutes on his week sheets, per week start, as the approved weeks will hold them. */
const agencyMinutes = new Map<string, number>();

function agencyStatements(): string[] {
  const adjustments: string[] = [];
  const audits: string[] = [];
  const actor = userOf('sup1');
  for (let date = agencyFrom; date <= agencyUntil; date = addDays(date, 1)) {
    if (!isWorkday(date)) continue;
    // 07:30 to 16:00 with half an hour's break, and to 14:00 on Fridays: 38 hours a week.
    const stop = isoWeekday(date) === 5 ? 14 * 60 : 16 * 60;
    const week = mondayOf(date);
    agencyMinutes.set(week, (agencyMinutes.get(week) ?? 0) + stop - (7 * 60 + 30) - 30);
    const entered = instant(addDays(date, 1), 7 * 60 + 50);
    for (const [type, minutes] of [
      ['start', 7 * 60 + 30],
      ['break', 12 * 60],
      ['resume', 12 * 60 + 30],
      ['stop', stop],
    ] as const) {
      const at = instant(date, minutes);
      adjustments.push(
        row(
          randomUUID(),
          agencyIds.worker,
          'add',
          type,
          at,
          type === 'start' ? siteIds.mechelen : null,
          null,
          text.agency.sheet,
          actor,
          entered,
        ),
      );
      audits.push(
        `(${q(randomUUID())}, ${q(actor)}, 'time.added', 'worker-time', ${q(agencyIds.worker)}, ${q(entered)}, json_object('reason', ${q(text.agency.sheet)}, 'occurredAt', ${q(at)}))`,
      );
    }
  }
  return [
    `INSERT INTO employers (id, display_name, own_company, temporary_agency, created_at, updated_at) VALUES ${row(agencyIds.employer, text.agency.name, 0, 1, setupAt, setupAt)};`,
    `INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES ${row(agencyIds.worker, text.agency.worker, null, 1, setupAt, setupAt)};`,
    `INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, posting_status, created_at, updated_at) VALUES ${row(randomUUID(), agencyIds.worker, agencyIds.employer, agencyFrom, agencyUntil, 'domestic', setupAt, setupAt)};`,
    `INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES ${row(randomUUID(), agencyIds.worker, siteIds.mechelen, 'crew', agencyFrom, agencyUntil, setupAt, setupAt)};`,
    `INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, worksite_id, target_event_id, reason, actor_user_id, created_at) VALUES ${adjustments.join(',\n')};`,
    `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES ${audits.join(',\n')};`,
  ];
}

// ---------------------------------------------------------------------------
// 3. The running Worker.

const cookies = new Map<string, string>();

async function signIn(userId: string): Promise<string> {
  const cached = cookies.get(userId);
  if (cached !== undefined) return cached;
  const response = await fetch(`${base}/api/v1/dev/sign-in`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
    body: JSON.stringify({ userId }),
  });
  if (response.status !== 204) throw new Error(`sign-in answered ${String(response.status)}`);
  const cookie = (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
  cookies.set(userId, cookie);
  return cookie;
}

async function api<T>(as: PersonKey, method: string, path: string, body?: unknown): Promise<T> {
  const cookie = await signIn(userOf(as));
  const response = await fetch(`${base}/api/v1${path}`, {
    method,
    headers: {
      cookie,
      'sec-fetch-site': 'same-origin',
      ...(body === undefined ? {} : { 'content-type': 'application/json' }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (response.status === 429) {
    // The rate limit (ADR 0015) counts changes per member per minute; wait as asked, then retry.
    const wait = Number(response.headers.get('retry-after') ?? '5');
    await new Promise((resolve) => setTimeout(resolve, (wait + 1) * 1000));
    return api<T>(as, method, path, body);
  }
  const payload = await response.text();
  if (!response.ok) {
    throw new Error(`${as} ${method} ${path} answered ${String(response.status)}: ${payload}`);
  }
  return (payload === '' ? {} : JSON.parse(payload)) as T;
}

async function startServer(): Promise<ChildProcess> {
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
  let log = '';
  dev.stdout.on('data', (chunk: Buffer) => (log += chunk.toString()));
  dev.stderr.on('data', (chunk: Buffer) => (log += chunk.toString()));
  for (let attempt = 0; attempt < 120; attempt += 1) {
    if (dev.exitCode !== null) throw new Error(`wrangler dev exited:\n${log}`);
    try {
      const health = await fetch(`${base}/api/v1/health`, { signal: AbortSignal.timeout(5000) });
      if (health.status === 200) return dev;
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  dev.kill('SIGTERM');
  throw new Error(`wrangler dev did not become healthy:\n${log}`);
}

// ---------------------------------------------------------------------------
// 4. What people did through the app.

interface TimesheetRow {
  readonly workerId: string;
  readonly revision: string;
  readonly state: string;
}

/** The supervisor of every site the worker used that week, unless that is the worker; else the administrator. */
function reviewerFor(key: PersonKey, week: string): PersonKey {
  const sites = new Set<SiteKey>();
  for (let i = 0; i < 5; i += 1) {
    const site = siteFor(key, addDays(week, i));
    if (site !== null) sites.add(site);
  }
  const supervisors = new Set([...sites].map((s) => supervisorOf[s] ?? 'admin'));
  const [only] = [...supervisors];
  return supervisors.size === 1 && only !== undefined && only !== key ? only : 'admin';
}

async function approve(key: PersonKey, week: string, by = reviewerFor(key, week)): Promise<void> {
  const { timesheets } = await api<{ timesheets: TimesheetRow[] }>(
    by,
    'GET',
    `/timesheets?week=${week}`,
  );
  const found = timesheets.find((t) => t.workerId === workerOf(key));
  if (found === undefined) throw new Error(`${by} cannot see ${key}'s week ${week}`);
  await api(by, 'POST', '/timesheets/approve', {
    workerId: workerOf(key),
    week,
    revision: found.revision,
  });
}

async function submit(key: PersonKey, week: string): Promise<void> {
  if (person(key).userId === null || person(key).deactivated) return;
  await api(key, 'POST', '/me/timesheets/submit', { week });
}

async function timesheets(): Promise<number> {
  let approved = 0;
  for (const week of weeks) {
    const crew = [...(workedWeeks.get(week) ?? [])];
    if (week === lastWeek) {
      // Last week: handed in, and partly reviewed. One worker has not handed in yet.
      for (const key of crew) if (key !== 'e5') await submit(key, week);
      for (const key of ['e4', 'el1'] as const) {
        if (crew.includes(key)) {
          await approve(key, week);
          approved += 1;
        }
      }
      continue;
    }
    for (const key of crew) {
      await submit(key, week);
      await approve(key, week);
      approved += 1;
    }
  }
  // Two weeks ago, one Friday lunch break was never clocked. The office reopens the
  // approved week and the supervisor adds the break with a reason.
  if (forgottenBreakDay !== null) {
    const day = forgottenBreakDay;
    await api('admin', 'POST', '/timesheets/reopen', {
      workerId: workerOf('e1'),
      week: twoWeeksAgo,
      reason: text.reopenReason,
    });
    for (const [type, minutes] of [
      ['break', 12 * 60],
      ['resume', 12 * 60 + 30],
    ] as const) {
      await api('sup1', 'POST', '/timesheets/corrections', {
        id: randomUUID(),
        workerId: workerOf('e1'),
        kind: 'add',
        type,
        occurredAt: instant(day, minutes),
        reason: text.addBreak,
      });
    }
    // The stop tapped hours late is moved to when the work ended, in one correction (T4).
    if (lateStop !== null)
      await api('sup1', 'POST', '/timesheets/corrections', {
        id: randomUUID(),
        workerId: workerOf('e1'),
        kind: 'replace',
        targetEventId: lateStop.id,
        occurredAt: lateStop.actual,
        reason: text.lateStop,
      });
    // He hands the corrected week in again; a reviewer sees the history and approves it.
    await submit('e1', twoWeeksAgo);
  }
  return approved;
}

interface WorkOrder {
  readonly id: string;
  readonly version: number;
  readonly state: string;
  readonly title: string;
  readonly description: string;
  readonly completionNote: string | null;
}

/** Photos the assigned worker took while the work was in progress. */
const PHOTOS: Partial<Record<keyof DemoText['workOrders'], readonly PhotoScene[]>> = {
  tiles: ['tiles', 'concrete'],
  gutter: ['brick'],
  pipes: ['brick'],
  slab: ['formwork', 'concrete'],
  conduits: ['concrete'],
  insulation: ['insulation', 'brick'],
  screed: ['concrete'],
};
let photoSeed = 1;
let photos = 0;

async function uploadPhoto(as: PersonKey, orderId: string, bytes: Uint8Array): Promise<void> {
  const response = await fetch(`${base}/api/v1/work-orders/${orderId}/photos/${randomUUID()}`, {
    method: 'PUT',
    headers: {
      cookie: await signIn(userOf(as)),
      'sec-fetch-site': 'same-origin',
      'content-type': 'image/png',
    },
    body: bytes,
  });
  if (response.status !== 201) {
    throw new Error(`photo upload answered ${String(response.status)}: ${await response.text()}`);
  }
}

/** Material each demo order used: the item, thousandths of the unit and the unit. */
const MATERIALS: Partial<Record<keyof DemoText['workOrders'], [MaterialKey, number, string][]>> = {
  tiles: [['rubbleBags', 14_000, 'bag']],
  gutter: [
    ['zincGutter', 6_500, 'metre'],
    ['gutterBracket', 8_000, 'piece'],
  ],
  insulation: [['insulationBoard', 24_500, 'square-metre']],
  screed: [['screed', 1_800, 'cubic-metre']],
};
let materialRows = 0;
let signatures = 0;

/** What the customer is shown, digested as the phone does (ADR 0027). */
async function signAsCustomer(as: PersonKey, order: WorkOrder): Promise<void> {
  const current = await api<WorkOrder>(as, 'GET', `/work-orders/${order.id}`);
  const { materials } = await api<{
    materials: { item: string; unit: string; quantityThousandths: number }[];
  }>(as, 'GET', `/work-orders/${order.id}/materials`);
  const totals = new Map<string, { item: string; unit: string; quantityThousandths: number }>();
  for (const row of materials) {
    const item = row.item.toLowerCase();
    const key = `${item}\u0000${row.unit}`;
    totals.set(key, {
      item,
      unit: row.unit,
      quantityThousandths: (totals.get(key)?.quantityThousandths ?? 0) + row.quantityThousandths,
    });
  }
  const list = [...totals.values()]
    .filter((t) => t.quantityThousandths !== 0)
    .sort((a, b) =>
      a.item < b.item ? -1 : a.item > b.item ? 1 : a.unit < b.unit ? -1 : a.unit > b.unit ? 1 : 0,
    );
  const shown = JSON.stringify({
    title: current.title,
    description: current.description,
    completionNote: current.completionNote,
    materials: list,
  });
  await api(as, 'POST', `/work-orders/${order.id}/signatures`, {
    id: randomUUID(),
    version: current.version,
    signerName: text.customer,
    signerEmail: 'klant.demo@example.invalid',
    strokes: '60,260 120,140 180,250 240,150 300,240 360,170;420,220 520,200 640,230 760,190',
    shownDigest: createHash('sha256').update(shown).digest('hex'),
  });
}

async function workOrders(): Promise<number> {
  const plannedOn = (days: number): string => {
    let date = today;
    const step = days < 0 ? -1 : 1;
    for (let left = Math.abs(days); left > 0;) {
      date = addDays(date, step);
      if (isWorkday(date)) left -= 1;
    }
    return date;
  };
  const steps: {
    readonly key: keyof DemoText['workOrders'];
    readonly site: SiteKey;
    readonly days: number;
    readonly assignee: PersonKey | null;
    readonly until: 'draft' | 'assigned' | 'in-progress' | 'completed' | 'returned' | 'accepted';
    readonly note?: keyof DemoText['completionNotes'];
  }[] = [
    { key: 'tiles', site: 'bruges', days: -8, assignee: 'e1', until: 'accepted', note: 'tiles' },
    { key: 'gutter', site: 'bruges', days: -2, assignee: 'e2', until: 'completed', note: 'gutter' },
    { key: 'pipes', site: 'bruges', days: 0, assignee: 'e1', until: 'in-progress' },
    { key: 'windows', site: 'bruges', days: 1, assignee: 'e2', until: 'assigned' },
    { key: 'slab', site: 'mechelen', days: -10, assignee: 'e3', until: 'accepted', note: 'slab' },
    {
      key: 'conduits',
      site: 'mechelen',
      days: -2,
      assignee: 'el1',
      until: 'returned',
      note: 'conduits',
    },
    { key: 'formwork', site: 'mechelen', days: 0, assignee: 'e4', until: 'assigned' },
    { key: 'scaffold', site: 'mechelen', days: 6, assignee: null, until: 'draft' },
    {
      key: 'insulation',
      site: 'ghent',
      days: -1,
      assignee: 'e5',
      until: 'completed',
      note: 'insulation',
    },
    { key: 'masonry', site: 'leuven', days: 0, assignee: 'e6', until: 'assigned' },
    { key: 'screed', site: 'leuven', days: -6, assignee: 'e6', until: 'accepted', note: 'screed' },
    { key: 'ceilings', site: 'namur', days: 2, assignee: 'e7', until: 'assigned' },
  ];
  for (const step of steps) {
    let date = plannedOn(step.days);
    // Move to the nearest working day the assignee is actually at that site.
    const assignee = step.assignee;
    if (assignee !== null) {
      for (let tries = 0; tries < 10 && siteFor(assignee, date) !== step.site; tries += 1) {
        date = plannedOn(step.days + (step.days < 0 ? -tries - 1 : tries + 1));
      }
    }
    const content = text.workOrders[step.key];
    let order = (
      await api<{ workOrder: WorkOrder }>(
        'admin',
        'POST',
        `/worksites/${siteIds[step.site]}/work-orders`,
        {
          id: randomUUID(),
          title: content.title,
          description: content.description,
          plannedOn: date,
        },
      )
    ).workOrder;
    const act = async (
      as: PersonKey,
      action: string,
      extra: Record<string, string> = {},
    ): Promise<void> => {
      order = (
        await api<{ workOrder: WorkOrder }>(as, 'POST', `/work-orders/${order.id}/actions`, {
          mutationId: randomUUID(),
          action,
          version: order.version,
          ...extra,
        })
      ).workOrder;
    };
    if (step.assignee === null || step.until === 'draft') continue;
    // Workers can be assigned only for dates they are assigned to the site.
    if (siteFor(step.assignee, date) !== step.site)
      throw new Error(`${step.assignee} is not at ${step.site} on ${date}`);
    await act('admin', 'assign', { workerId: workerOf(step.assignee) });
    if (step.until === 'assigned') continue;
    await act(step.assignee, 'start');
    // Material used, booked by the worker on the job (E1, ADR 0026).
    for (const [material, thousandths, unit] of MATERIALS[step.key] ?? []) {
      await api(step.assignee, 'POST', `/work-orders/${order.id}/materials`, {
        id: randomUUID(),
        item: text.materials[material],
        quantityThousandths: thousandths,
        unit,
      });
      materialRows += 1;
    }
    if (step.key === 'gutter') {
      // Booked twice by mistake, then undone by the worker; both rows stay in the ledger.
      const duplicate = await api<{ material: { id: string } }>(
        step.assignee,
        'POST',
        `/work-orders/${order.id}/materials`,
        {
          id: randomUUID(),
          item: text.materials.gutterBracket,
          quantityThousandths: 8000,
          unit: 'piece',
        },
      );
      await api(step.assignee, 'POST', `/work-orders/${order.id}/materials`, {
        id: randomUUID(),
        reverses: duplicate.material.id,
      });
      materialRows += 2;
    }
    // A public demo has no photo storage, so its snapshot has no photos.
    for (const scene of snapshotFile === undefined ? (PHOTOS[step.key] ?? []) : []) {
      await uploadPhoto(step.assignee, order.id, sitePhoto(scene, photoSeed++));
      photos += 1;
    }
    if (step.until === 'in-progress') continue;
    await act(
      step.assignee,
      'complete',
      step.note === undefined ? {} : { note: text.completionNotes[step.note] },
    );
    if (step.key === 'gutter') {
      // The homeowner signs the finished gutter on the worker's phone (E1, ADR 0027).
      await signAsCustomer(step.assignee, order);
      signatures += 1;
    }
    if (step.until === 'completed') continue;
    const reviewer = supervisorOf[step.site] ?? 'admin';
    if (step.until === 'returned') {
      await act(reviewer, 'return', { note: text.returnNote });
      continue;
    }
    await act(reviewer, 'accept');
  }
  return steps.length;
}

/** Working hours per site, in minutes after midnight: a city office starts later, Fridays end early. */
const SITE_HOURS: Record<SiteKey, { start: number; end: number; friday: number }> = {
  bruges: { start: 450, end: 960, friday: 870 },
  mechelen: { start: 420, end: 930, friday: 840 },
  ghent: { start: 420, end: 930, friday: 840 },
  leuven: { start: 450, end: 960, friday: 870 },
  namur: { start: 480, end: 990, friday: 900 },
  mons: { start: 420, end: 930, friday: 840 },
  yard: { start: 390, end: 510, friday: 510 },
};

interface PlannedShift {
  readonly site: SiteKey;
  readonly start: number;
  readonly end: number;
}
interface PlannedDay {
  readonly shifts: readonly PlannedShift[];
  readonly absence?: { readonly start: number; readonly end: number; readonly reason: string };
}

/** One worker's plan for one day: their site's hours, with next week's exceptions. */
function planDay(key: PersonKey, date: string): PlannedDay {
  const site = siteFor(key, date);
  if (site === null) return { shifts: [] };
  const day = isoWeekday(date);
  const hours = SITE_HOURS[site];
  const end = day === 5 ? hours.friday : hours.end;
  const normal: PlannedDay = { shifts: [{ site, start: hours.start, end }] };
  if (key === 'sup1' && day === 2) {
    // Brugge in the morning, Gent in the afternoon.
    return {
      shifts: [
        { site: 'bruges', start: 450, end: 720 },
        { site: 'ghent', start: 780, end: 930 },
      ],
    };
  }
  if (key === 'e1' && day === 4) {
    // Helping with the facade insulation in Gent.
    return { shifts: [{ site: 'ghent', start: 420, end: 930 }] };
  }
  if (date < addDays(thisMonday, 7)) return normal;
  // Next week's exceptions.
  if (key === 'r2') return { shifts: [] }; // Booked by another customer.
  if (site === 'mechelen' && day === 4 && key !== 'sup1') {
    return { shifts: [{ site, start: 360, end: 870 }] }; // A concrete pour: an early start.
  }
  if ((key === 'e1' && day === 1) || (key === 'e3' && day === 3)) {
    // Loading material at the yard before driving to the site.
    return {
      shifts: [
        { site: 'yard', start: 390, end: 510 },
        { site, start: 540, end },
      ],
    };
  }
  if (key === 'e4' && day === 2) {
    return {
      shifts: [{ site, start: 690, end }],
      absence: { start: hours.start, end: 660, reason: text.absence },
    };
  }
  if (key === 'e2' && day === 5) {
    return { shifts: [], absence: { start: hours.start, end, reason: text.leave } };
  }
  if (key === 'e6' && day === 3) {
    return {
      shifts: [{ site, start: hours.start, end: 720 }],
      absence: { start: 780, end, reason: text.training },
    };
  }
  return normal;
}

/**
 * The company's days off (BC12, ADR 0033), invented for the demo: a collective rest day on the
 * Friday after next week and a two-week building holiday five weeks ahead, both from one source,
 * and a day three weeks ahead on which only the school site is closed.
 */
const restDay = addDays(thisMonday, 18);
const siteClosedDay = addDays(thisMonday, 23);
const closure = { startsOn: addDays(thisMonday, 35), endsOn: addDays(thisMonday, 46) };

async function companyCalendar(): Promise<number> {
  const { origin, restDay: restName, closure: closureName, siteClosed } = text.calendar;
  const { entries } = await api<{ entries: unknown[] }>('admin', 'POST', '/calendar/entries', {
    entries: [
      { id: randomUUID(), kind: 'rest-day', name: restName, startsOn: restDay, origin },
      { id: randomUUID(), kind: 'building-holiday', name: closureName, ...closure, origin },
      {
        id: randomUUID(),
        kind: 'rest-day',
        name: siteClosed,
        startsOn: siteClosedDay,
        origin,
        worksiteId: siteIds.leuven,
      },
    ],
  });
  return entries.length;
}

/** The office plans the catch-up rest day for the Sunday two weeks ago, marked as such (BC22). */
async function catchUpRest(): Promise<void> {
  await api('admin', 'POST', '/plan/absences', {
    id: randomUUID(),
    workerId: workerOf('e2'),
    date: catchUpRestDay,
    startsAt: '07:30',
    endsAt: '16:00',
    reason: text.catchUpRest,
    catchUpRest: true,
  });
}

/** The office records the Gent worker's Saturday and overtime agreements (BC22). */
async function workingTimeArrangements(): Promise<void> {
  const common = { workerId: workerOf(SATURDAY_WORK.key), weeklyMinutes: null };
  await api('admin', 'POST', '/working-time/arrangements', {
    ...common,
    id: randomUUID(),
    kind: 'saturday-agreement',
    startsOn: weeks[0] ?? thisMonday,
    endsOn: null,
    reference: text.saturdayAgreementKept,
  });
  await api('admin', 'POST', '/working-time/arrangements', {
    ...common,
    id: randomUUID(),
    kind: 'overtime-agreement',
    startsOn: weeks[0] ?? thisMonday,
    endsOn: null,
    reference: text.overtimeAgreementKept,
  });
}

/**
 * The wage categories of two of the crew (BC35, ADR 0077): the Gent worker moved from II to II A
 * last Wednesday, and the first worker is in III and leads a crew. The others have none recorded,
 * so the payroll export shows what is missing.
 */
async function wageCategories(): Promise<void> {
  const from = `${today.slice(0, 4)}-01-01`;
  for (const value of [
    { workerId: workerOf(SATURDAY_WORK.key), category: 'II', crewLeader: false, startsOn: from },
    {
      workerId: workerOf(SATURDAY_WORK.key),
      category: 'II-A',
      crewLeader: false,
      startsOn: addDays(lastWeek, 2),
    },
    { workerId: workerOf('e1'), category: 'III', crewLeader: true, startsOn: from },
  ])
    await api('admin', 'POST', '/payroll/wage-categories', { ...value, id: randomUUID() });
}

/**
 * The certificate checklist of the flats project (BC40, ADR 0079): two documents present, one that
 * does not apply and a warranty; the rest shows as not recorded. Synthetic references only.
 */
async function projectCertificates(): Promise<void> {
  const present = { state: 'present', issuer: 'Inspection body (demo)', issuedOn: lastWeek };
  for (const line of [
    { ...present, kind: 'electrical-inspection', reference: 'SYNTH-ELEC-01' },
    { ...present, kind: 'airtightness', reference: 'SYNTH-AIR-01' },
    { kind: 'demolition', state: 'not-applicable' },
    { state: 'present', kind: 'warranty', label: 'Roof (demo)', reference: 'SYNTH-ROOF-10' },
  ])
    await api('admin', 'POST', `/projects/${projectIds.flats}/certificates`, {
      id: randomUUID(),
      ...line,
    });
  // The company builds the flats to sell, and the deed alone does not pass the duty on (BC101).
  await api('admin', 'PUT', `/projects/${projectIds.flats}/energy-declaration`, {
    version: 0,
    toSell: true,
    newBuilding: true,
    permitOn: addDays(today, -500),
    reporterOn: addDays(today, -520),
    startDeclaredOn: addDays(today, -420),
    deedClauseOn: addDays(today, -60),
    interimReportOn: addDays(today, -60),
  });
}

/**
 * The town hall is a synthetic municipality's contract (BC25, ADR 0082): one claim is paid, and the
 * second waits for the invoice the municipality's record asked for. It falls under subcategory D8
 * (BC31, ADR 0083), for which the company's recorded class 2 is too low, and its chain has a third
 * level. No site is linked, so nothing is planned there.
 */
/**
 * The school is public works too, and yesterday its supervisor recorded an oral order on site
 * (BC43, ADR 0097): the office still has to confirm it in writing.
 */
async function schoolOrder(): Promise<void> {
  await api('admin', 'PUT', `/projects/${projectIds.school}/public-contract`, {
    version: 0,
    authority: text.town,
    buyer: 'authority',
    // Carried out with a second contractor, so only this share counts as works in progress (BC31).
    ownShareBasisPoints: 6_000,
    guaranteeBasisPoints: 500,
    warrantyMonths: 12,
    processingDays: 30,
  });
  await api('sup2', 'POST', `/worksites/${siteIds.leuven}/public-events`, {
    id: randomUUID(),
    kind: 'oral-order',
    occurredOn: addDays(today, -1),
    occurredAt: '15:30',
    description: text.publicEvents.school,
  });
}

async function publicContract(): Promise<void> {
  const project = projectIds.townHall;
  const party = async (body: Record<string, unknown>): Promise<string> =>
    (
      await api<{ party: { id: string } }>('admin', 'POST', `/projects/${project}/chain`, {
        id: randomUUID(),
        ...body,
      })
    ).party.id;
  const authority = await party({ role: 'client', name: text.town });
  let above = await party({
    role: 'main-contractor',
    parentId: authority,
    name: text.company,
    companyNumber: '0123456749',
    ownCompany: true,
  });
  above = await party({
    role: 'subcontractor',
    parentId: above,
    name: text.roofer,
    companyNumber: '0876543270',
  });
  for (const name of [text.gutters, text.zinc])
    above = await party({ role: 'subcontractor', parentId: above, name });
  const own = (body: Record<string, unknown>): Promise<unknown> =>
    api('admin', 'POST', '/company-recognitions', { id: randomUUID(), ...body });
  // The company's prevention documents (BC37, ADR 0084): the yearly plan ends soon.
  const year = Number(today.slice(0, 4));
  for (const document of [
    {
      kind: 'global-plan',
      reference: 'SYNTH-GPP',
      startsOn: `${String(year - 2)}-01-01`,
      endsOn: `${String(year + 2)}-12-31`,
    },
    {
      kind: 'action-plan',
      reference: 'SYNTH-JAP',
      startsOn: addDays(today, -335),
      endsOn: addDays(today, 30),
    },
    {
      kind: 'external-service',
      organisation: text.preventionService,
      startsOn: `${String(year - 3)}-01-01`,
    },
  ])
    await api('admin', 'POST', '/prevention-documents', { id: randomUUID(), ...document });
  // An invented agreement of the company itself (BC30, ADR 0074), ending within 90 days.
  await api('admin', 'POST', '/company-agreements', {
    id: randomUUID(),
    title: text.companyAgreement,
    number: 'SYNTH-0001/CO',
    concludedOn: addDays(today, -320),
    startsOn: addDays(today, -300),
    endsOn: addDays(today, 60),
  });
  await own({
    category: 'D8',
    recognitionClass: 2,
    registerNumber: 'SYNTH-0001',
    provisional: false,
    validUntil: null,
  });
  await own({
    category: 'D',
    recognitionClass: 4,
    registerNumber: 'SYNTH-0001',
    provisional: true,
    validUntil: addDays(today, 100),
  });
  await api('admin', 'PUT', `/projects/${project}/public-contract`, {
    version: 0,
    authority: text.town,
    reference: 'SYNTH-PUB-2026-01',
    buyer: 'authority',
    guaranteeBasisPoints: 500,
    warrantyMonths: 12,
    processingDays: 30,
    category: 'D8',
    estimatedValueCents: 38_000_000,
    orderedOn: addDays(today, -120),
    concludedOn: addDays(today, -116),
    guaranteePostedOn: addDays(today, -95),
    completedOn: null,
    provisionalOn: null,
    finalOn: null,
  });
  // The advance of a small company on eighteen months of work (BC81, ADR 0157): asked and received.
  await api('admin', 'PUT', `/projects/${project}/public-advance`, {
    version: 0,
    authorityKind: 'public',
    procedure: 'published',
    excludedKind: false,
    durationTenths: 180,
    documentsBasisPoints: null,
    vat: '21',
    ownSetOff: false,
    askedOn: addDays(today, -110),
    receivedOn: addDays(today, -80),
    receivedCents: 3_226_667,
  });
  // The term of 120 working days, with a stop of two weeks the town ordered (BC97, BC117).
  await api('admin', 'PUT', `/projects/${project}/public-term`, {
    version: 0,
    termCount: 120,
    termUnit: 'working',
    saturdays: false,
    startLetterOn: addDays(today, -105),
    startOn: addDays(today, -84),
    largeWorks: false,
    termCriterion: false,
    extraDays: 0,
    acceptedDays: [],
    stoppages: [{ from: addDays(today, -42), restartedOn: addDays(today, -28) }],
  });
  // Finished works kept as references (BC114, ADR 0224): one certificate is still to be asked.
  for (const reference of [
    {
      title: text.references.roof,
      amountCents: 6_000_000,
      startedOn: addDays(today, -700),
      endedOn: addDays(today, -610),
      certificateAskedOn: addDays(today, -600),
      certificateReceivedOn: addDays(today, -570),
    },
    {
      title: text.references.gutters,
      amountCents: 9_200_000,
      startedOn: addDays(today, -500),
      endedOn: addDays(today, -400),
      certificateAskedOn: addDays(today, -40),
    },
    {
      title: text.references.hall,
      amountCents: 18_000_000,
      shareBasisPoints: 4_000,
      startedOn: addDays(today, -380),
      endedOn: addDays(today, -200),
    },
  ])
    await api('admin', 'POST', '/project-references', {
      id: randomUUID(),
      client: text.town,
      category: 'D8',
      ...reference,
    });
  const received = { projectId: project, version: 0, suspendedDays: 0 };
  const [paid, open] = [randomUUID(), randomUUID()];
  await api('admin', 'PUT', `/public-claims/${paid}`, {
    ...received,
    label: '1',
    amountCents: 3_250_000,
    receivedOn: addDays(today, -60),
    recordOn: addDays(today, -48),
    invoiceOn: addDays(today, -45),
    paidOn: addDays(today, -33),
  });
  await api('admin', 'PUT', `/public-claims/${open}`, {
    ...received,
    label: '2',
    amountCents: 4_180_000,
    receivedOn: addDays(today, -12),
    recordOn: addDays(today, -2),
    invoiceOn: null,
    paidOn: null,
  });
  // An inspector's notice about a company two levels down (BC46, ADR 0098).
  await api('admin', 'PUT', `/wage-notices/${randomUUID()}`, {
    version: 0,
    companyName: text.gutters,
    receivedOn: addDays(today, -6),
    reference: 'SYNTH-INSP-01',
    postedOn: addDays(today, -5),
  });
  // What happened on the contract (BC43, ADR 0097): one still to report, two already answered.
  for (const event of [
    {
      kind: 'circumstance',
      occurredOn: addDays(today, -12),
      description: text.publicEvents.pipe,
      effect: text.publicEvents.pipeEffect,
    },
    {
      kind: 'oral-order',
      occurredOn: addDays(today, -40),
      occurredAt: '10:00',
      description: text.publicEvents.order,
      sentOn: addDays(today, -39),
    },
    {
      kind: 'failure-record',
      occurredOn: addDays(today, -30),
      description: text.publicEvents.record,
      answerBy: addDays(today, -22),
      sentOn: addDays(today, -25),
    },
  ])
    await api('admin', 'PUT', `/public-events/${randomUUID()}`, {
      projectId: project,
      version: 0,
      ...event,
    });
  // The statements behind both claims (ADR 0094): the gutters pass the listed length in the second.
  const item = (
    description: string,
    unit: string,
    unitPriceCents: number,
    listedThousandths: number,
  ): Record<string, unknown> => ({
    kind: 'item',
    itemKey: randomUUID(),
    description,
    unit,
    unitPriceCents,
    listedThousandths,
  });
  const gutter = item(text.claimLines.gutter, 'metre', 25_000, 160_000);
  const scaffold = item(text.claimLines.scaffold, 'lump-sum', 750_000, 1_000);
  const roof = item(text.claimLines.roof, 'square-metre', 5_000, 900_000);
  await api('admin', 'PUT', `/public-claims/${paid}/statement`, {
    version: 1,
    amountCents: 3_250_000,
    lines: [
      { ...gutter, quantityThousandths: 100_000 },
      // The authority's record accepted a little less for the scaffold.
      { ...scaffold, quantityThousandths: 1_000, acceptedCents: 700_000 },
    ],
  });
  await api('admin', 'PUT', `/public-claims/${open}/statement`, {
    version: 1,
    amountCents: 4_180_000,
    lines: [
      { ...gutter, quantityThousandths: 72_000 },
      { ...roof, quantityThousandths: 440_000 },
      {
        kind: 'order',
        itemKey: null,
        description: text.claimLines.order,
        unit: 'lump-sum',
        unitPriceCents: 180_000,
        listedThousandths: null,
        quantityThousandths: 1_000,
      },
    ],
  });
}

/**
 * Last week's travel of the same two (BC35, ADR 0077 amendment): the first drove the other in the
 * van on Monday and Tuesday, and on Wednesday the Gent worker came by train and bus.
 */
async function travelDays(): Promise<void> {
  const driver = workerOf('e1');
  const rider = workerOf(SATURDAY_WORK.key);
  for (const [workerId, day, role, kilometres] of [
    [driver, 0, 'driver-staff', 74],
    [rider, 0, 'passenger', 62.5],
    [driver, 1, 'driver-staff', 74],
    [rider, 1, 'passenger', 62.5],
    [rider, 2, 'train', 58],
    [rider, 2, 'own', 6.4],
  ] as const)
    await api('admin', 'POST', '/payroll/travel-days', {
      id: randomUUID(),
      workerId,
      date: addDays(lastWeek, day),
      role,
      kilometres,
    });
}

/**
 * Last week's hours with a sector supplement of the same two, and the first worker's own joinery
 * tools (BC35, ADR 0118). On Tuesday two kinds of special work share a day, so the page notes that
 * only one supplement counts for the same time.
 */
async function payRecords(): Promise<void> {
  const [first, second] = [workerOf('e1'), workerOf(SATURDAY_WORK.key)];
  for (const [workerId, day, supplement, minutes] of [
    [first, 0, 'scaffold-15', 240],
    [second, 1, 'breakers', 90],
    [second, 1, 'sandblasting', 60],
    [second, 3, 'night', 120],
  ] as const)
    await api('admin', 'POST', '/payroll/supplement-hours', {
      id: randomUUID(),
      workerId,
      date: addDays(lastWeek, day),
      supplement,
      caseNo: 0,
      minutes,
    });
  await api('admin', 'POST', '/payroll/own-tools', {
    id: randomUUID(),
    workerId: first,
    trade: 'joinery',
    startsOn: `${today.slice(0, 4)}-01-01`,
  });
}

/**
 * The privacy papers with a contact and no legal basis yet, kept as a draft, and a worker's open
 * request to see their data (BC63, ADR 0119).
 */
async function privacyPapers(): Promise<void> {
  const { settings } = await api<{ settings: unknown }>('admin', 'GET', '/privacy-papers');
  await api('admin', 'PUT', '/privacy-papers', {
    answers: {
      contact: 'privacy@example.invalid',
      recipients: [
        {
          name: 'Loonkantoor Voorbeeld',
          purpose: 'loonberekening',
          about: 'workers',
          role: 'processor',
          agreementOn: null,
        },
        { name: 'Boekhouder Voorbeeld', purpose: 'boekhouding', about: 'customers' },
      ],
    },
    draftOf: settings,
    version: 0,
  });
  await api('admin', 'POST', '/privacy-log', {
    id: randomUUID(),
    kind: 'request',
    receivedOn: addDays(today, -5),
    requestType: 'access',
    workerId: workerOf(SATURDAY_WORK.key),
  });
}

/**
 * The social secretariat uses the construction committee for manual workers from 1 January of
 * this year (BC29, ADR 0050). Nothing is recorded for other staff, so the page says they are
 * normally under 200 and the social secretariat confirms it.
 */
async function jointCommittee(): Promise<void> {
  await api('admin', 'POST', '/joint-committees', {
    id: randomUUID(),
    staffGroup: 'manual',
    committee: '124',
    startsOn: `${today.slice(0, 4)}-01-01`,
  });
  // Manual or not, per engagement (BC29, ADR 0050 amendment of 16 December 2026): the company's
  // own crew are manual workers and the first site manager is other staff, so the PC 124 notes
  // fit the crew and leave the manager out; everyone else stays "not recorded".
  const { workers } = await api<{
    workers: {
      id: string;
      engagements: { id: string; endsOn: string | null; version: number }[];
    }[];
  }>('admin', 'GET', '/workers');
  const mark = async (key: PersonKey, workerCategory: 'manual' | 'other'): Promise<void> => {
    const engagement = workers
      .find((worker) => worker.id === workerOf(key))
      ?.engagements.find((candidate) => candidate.endsOn === null);
    if (engagement === undefined) throw new Error(`${key} has no open engagement`);
    await api('admin', 'PUT', `/engagements/${engagement.id}/worker-category`, {
      version: engagement.version,
      workerCategory,
    });
  };
  for (const key of ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7'] as const) await mark(key, 'manual');
  await mark('sup1', 'other');
}

/** The first Monday of the economic unemployment shown in the demo: in three weeks (BC42). */
const economicMonday = addDays(thisMonday, 21);
/** A synthetic RVA unique communication number, typed by the office (BC42 Part B). */
const ECONOMIC_RVA_NUMBER = 'DEMO-RVA-2026-0001';

/**
 * Economic unemployment on the plan (BC42 Part B, ADR 0064): material for the Leuven site does not
 * come, so the office plans a full week without work for one worker in three weeks and two days a
 * week for two weeks for another, and records the notices as it states them: a letter with the
 * RVA's number for the full week, a posting at the site for the partial work without a number yet.
 * Nothing is sent anywhere.
 */
async function economicUnemployment(): Promise<number> {
  const plan = async (key: PersonKey, dates: readonly string[]): Promise<void> => {
    for (const date of dates)
      await api('sup2', 'POST', '/economic-unemployment/days', {
        id: randomUUID(),
        workerId: workerOf(key),
        date,
        reason: text.economicReason,
      });
  };
  const full = [0, 1, 2, 3, 4].map((day) => addDays(economicMonday, day));
  const partial = [0, 1, 7, 8].map((day) => addDays(economicMonday, day));
  await plan('e6', full);
  await plan('e7', partial);
  await api('admin', 'POST', '/economic-unemployment/notices', {
    id: randomUUID(),
    kind: 'full',
    firstDay: full[0],
    lastDay: full.at(-1),
    form: 'letter',
    workerIds: [workerOf('e6')],
    noticeDate: today,
    rvaNumber: ECONOMIC_RVA_NUMBER,
    rvaDate: today,
  });
  await api('admin', 'POST', '/economic-unemployment/notices', {
    id: randomUUID(),
    kind: 'partial',
    firstDay: partial[0],
    lastDay: partial.at(-1),
    form: 'posting-site',
    worksiteId: siteIds.leuven,
    workerIds: [workerOf('e7')],
    noticeDate: today,
  });
  return full.length + partial.length;
}

/** The two days, five weeks ahead, on which the Mechelen crew has no work (BC42). */
const crewEconomicDays = [addDays(thisMonday, 35), addDays(thisMonday, 36)];

/**
 * The same for a crew in one action (ADR 0064 amendment of 23 December 2026): the supervisor of the
 * Mechelen flats plans two days without work for two workers of the site at once. Returns how many
 * days were planned.
 */
async function crewEconomicUnemployment(): Promise<number> {
  const { planned } = await api<{ planned: { days: number }[] }>(
    'sup1',
    'POST',
    '/economic-unemployment/crew-days',
    {
      worksiteId: siteIds.mechelen,
      workerIds: [workerOf('e3'), workerOf('e4')],
      dates: crewEconomicDays,
      reason: text.crewEconomicReason,
    },
  );
  return planned.reduce((sum, worker) => sum + worker.days, 0);
}

/**
 * A letter to the social inspector for a Saturday two weeks ago at the Gent site (BC22, ADR 0044
 * amendment of 23 December 2026), with an invented office. Next Saturday's shift is outside the
 * work rules too and has no letter yet, so Weekend and public-holiday work shows it as due and
 * fills in the address used here. Nothing is sent anywhere.
 */
async function weekendLetter(): Promise<boolean> {
  const saturday = addDays(thisMonday, -9);
  const letter = await api<{ days: readonly { date: string }[] }>(
    'admin',
    'POST',
    '/working-time/weekend-notices',
    {
      id: randomUUID(),
      worksiteId: siteIds.ghent,
      notifiedOn: addDays(saturday, -2),
      notifiedTo: text.weekendNotice.to,
      ground: text.weekendNotice.ground,
      days: [{ date: saturday, kind: 'saturday', startsAt: '07:00', endsAt: '15:00', crew: 2 }],
    },
  );
  return letter.days.length === 1;
}

/** Next week's Saturday, planned outside the hours the work rules state (BC41). */
const workRulesSaturday = addDays(thisMonday, 12);

/**
 * The work rules state a framework from 1 June 2026 (BC41, ADR 0063): Monday to Friday,
 * 06:00–19:00, 4 to 9 hours a day, 40 normal and 45 at most a week. The plan then notes next
 * Saturday's shift; normal weekly hours of 40 leave the working-time notes as they were.
 */
async function workRulesHours(): Promise<void> {
  await api('admin', 'POST', '/working-time/work-rules', {
    id: randomUUID(),
    startsOn: '2026-06-01',
    hours: {
      days: [1, 2, 3, 4, 5],
      windowStart: '06:00',
      windowEnd: '19:00',
      minDailyMinutes: 4 * 60,
      maxDailyMinutes: 9 * 60,
      normalWeeklyMinutes: 40 * 60,
      maxWeeklyMinutes: 45 * 60,
    },
    reference: text.workRulesKept,
  });
}

/**
 * New workers to welcome (BC44, ADR 0065): one of the company's own starts today at the Mechelen
 * flats, and an agency worker starts today at the Leuven school, both planned on each working day
 * of the fortnight before the plan is published. Their welcome is not recorded, so the
 * ready-to-start check shows "welcome not recorded" for the office and for each site's supervisor,
 * who can record it. The office recorded the agency worker's workstation sheet by an invented
 * number with health surveillance left unknown, so the check keeps that question open. Nothing
 * is sent anywhere. Returns the agency engagement, whose sheet is recorded once the plan exists.
 */
async function newcomers(): Promise<string> {
  let agencyEngagement = '';
  for (const [displayName, employerId, site] of [
    [text.welcome.newcomer, employerIds.own, siteIds.mechelen],
    [text.welcome.agencyWorker, agencyIds.employer, siteIds.leuven],
  ] as const) {
    const worker = await api<{ id: string; engagements: { id: string }[] }>(
      'admin',
      'POST',
      '/workers',
      { displayName, employerId, startsOn: today },
    );
    if (employerId === agencyIds.employer) agencyEngagement = worker.engagements[0]?.id ?? '';
    await api('admin', 'POST', `/worksites/${site}/assignments`, {
      workerId: worker.id,
      siteRole: 'crew',
      startsOn: today,
    });
    for (let date = today; date < addDays(thisMonday, 14); date = addDays(date, 1)) {
      if (!isWorkday(date)) continue;
      await api('admin', 'POST', '/plan/shifts', {
        id: randomUUID(),
        workerId: worker.id,
        worksiteId: site,
        date,
        startsAt: '07:30',
        endsAt: '16:00',
      });
    }
  }
  return agencyEngagement;
}

/**
 * The first-aid card on every worker's phone (BC44, ADR 0065 amendment of 23 December 2026), with
 * two crew members who give first aid and invented texts. Company choices switches it on; a new
 * installation has it off.
 */
async function firstAidCard(): Promise<number> {
  const card = await api<{ people: unknown[] }>('admin', 'PUT', '/first-aid-card', {
    ...text.firstAid,
    workerIds: [workerOf('e3'), workerOf('e4')],
    version: 0,
  });
  return card.people.length;
}

/** The agency worker's workstation sheet: its number only, health surveillance unknown. */
async function workstationSheet(engagementId: string): Promise<string> {
  const sheet = await api<{ healthSurveillance: string }>(
    'admin',
    'PUT',
    `/workstation-sheets/${engagementId}`,
    { version: 0, sheetNumber: text.welcome.sheetNumber, healthSurveillance: 'unknown' },
  );
  return sheet.healthSurveillance;
}

/**
 * A Walloon site that starts in about three and a half weeks (BC11, ADR 0032 amendment of
 * 24 December 2026), with an invented planning permit: the ready-to-start check counts back to
 * the start letter and the notice on site, neither recorded yet.
 */
async function comingSite(): Promise<void> {
  const site = await api<{ id: string; version: number }>('admin', 'POST', '/worksites', {
    label: text.comingSite.label,
    address: text.comingSite.address,
    timezone: 'Europe/Brussels',
  });
  await api('admin', 'PATCH', `/worksites/${site.id}`, {
    region: 'wallonia',
    version: site.version,
  });
  let firstOn = addDays(today, 24);
  while (!isWorkday(firstOn)) firstOn = addDays(firstOn, 1);
  await api('admin', 'POST', `/worksites/${site.id}/assignments`, {
    workerId: workerOf('e1'),
    siteRole: 'crew',
    startsOn: firstOn,
  });
  await api('admin', 'POST', '/plan/shifts', {
    id: randomUUID(),
    workerId: workerOf('e1'),
    worksiteId: site.id,
    date: firstOn,
    startsAt: '07:30',
    endsAt: '16:00',
  });
  await api('admin', 'POST', '/site-permits', {
    id: randomUUID(),
    worksiteId: site.id,
    kind: 'other',
    label: text.sitePermits.planningLabel,
    authority: null,
    reference: 'SYNTH-PERMIT-0006',
    validFrom: addDays(today, -10),
    validUntil: addDays(firstOn, 52 * 7),
    conditions: null,
  });
}

async function plan(): Promise<number> {
  const days: string[] = [];
  for (let date = today; date < addDays(thisMonday, 14); date = addDays(date, 1)) {
    if (isWorkday(date)) days.push(date);
  }
  const helpDay = days.find((d) => d >= addDays(thisMonday, 7) && isoWeekday(d) === 4) ?? null;
  let helpShift: string | null = null;
  let shifts = 0;
  for (const date of days) {
    for (const [key] of Object.entries(crewSites) as [PersonKey, SiteKey[]][]) {
      if (person(key).deactivated) continue;
      const planned = planDay(key, date);
      if (planned.absence !== undefined) {
        await api('admin', 'POST', '/plan/absences', {
          id: randomUUID(),
          workerId: workerOf(key),
          date,
          startsAt: hhmm(planned.absence.start),
          endsAt: hhmm(planned.absence.end),
          reason: planned.absence.reason,
        });
      }
      for (const shift of planned.shifts) {
        const id = randomUUID();
        await api('admin', 'POST', '/plan/shifts', {
          id,
          workerId: workerOf(key),
          worksiteId: siteIds[shift.site],
          date,
          startsAt: hhmm(shift.start),
          endsAt: hhmm(shift.end),
          note: shift.start === 360 ? text.concreteNote : '',
        });
        if (key === 'e5' && date === helpDay) helpShift = id;
        shifts += 1;
      }
    }
  }
  // One worker is planned on the rest day, for a reason the plan shows (BC12).
  const repairSite = siteFor('e1', restDay);
  if (repairSite !== null) {
    await api('admin', 'POST', '/plan/shifts', {
      id: randomUUID(),
      workerId: workerOf('e1'),
      worksiteId: siteIds[repairSite],
      date: restDay,
      startsAt: '08:00',
      endsAt: '12:00',
      dayOffReason: text.calendar.dayOffReason,
    });
    shifts += 1;
  }
  // Next Saturday the Gent worker is planned for a delivery, a day the work rules leave out
  // (BC41): the plan notes it and still publishes.
  await api('admin', 'POST', '/plan/shifts', {
    id: randomUUID(),
    workerId: workerOf(SATURDAY_WORK.key),
    worksiteId: siteIds.ghent,
    date: workRulesSaturday,
    startsAt: '07:00',
    endsAt: '15:00',
    note: '',
  });
  shifts += 1;
  await comingSite();
  shifts += 1;
  await api('admin', 'POST', '/plan/publish', { mutationId: randomUUID(), basedOn: null });
  // A change after publishing: next Thursday one worker starts later, for a delivery.
  if (helpShift !== null && helpDay !== null) {
    await api('admin', 'DELETE', `/plan/shifts/${helpShift}`);
    await api('admin', 'POST', '/plan/shifts', {
      id: randomUUID(),
      workerId: workerOf('e5'),
      worksiteId: siteIds.ghent,
      date: helpDay,
      startsAt: '09:00',
      endsAt: '15:30',
      note: text.helpNote,
    });
    await api('admin', 'POST', '/plan/publish', { mutationId: randomUUID(), basedOn: 1 });
  }
  return shifts;
}

/** Today, live: crews clock in at their sites, if it is a working day and during working hours. */
// ---------------------------------------------------------------------------
// Vehicles and mileage (E3), time-off requests (E2) and payroll mappings, all through the API.

interface TripOutcome {
  readonly trip: { readonly id: string; readonly version: number };
}

/**
 * Three vehicles: two vans with drivers who logged last week's trips, and one in the pool. The
 * vans' emission facts are recorded (BC21): an older diesel and a newer one. The pick-up's papers
 * give its weight class and first registration but no Euro standard, so once it is planned in
 * the zone the check warns on a standard estimated from that date (ADR 0035 amendment of
 * 5 December 2026).
 */
async function vehicles(): Promise<number> {
  const drivers: [PersonKey, string, number, string][] = [
    ['e1', text.vehicles.van1, 48_210, 'euro-5'],
    ['sup1', text.vehicles.van2, 112_840, 'euro-6d'],
  ];
  let trips = 0;
  for (const [key, label, odometer, euroStandard] of drivers) {
    const { id, version } = await api<{ id: string; version: number }>(
      'admin',
      'POST',
      '/vehicles',
      {
        label,
        unit: 'km',
        fuel: 'diesel',
        category: 'n1',
        euroStandard,
      },
    );
    // One van's next service is near: the Overview names it (BC45, ADR 0215).
    if (key === 'e1')
      await api('admin', 'PATCH', `/vehicles/${id}`, {
        serviceDueOn: addDays(today, 9),
        serviceDueReading: 49_000,
        version,
      });
    await api('admin', 'POST', `/vehicles/${id}/assignments`, {
      workerId: workerOf(key),
      startsOn: setupDate,
      endsOn: null,
    });
    // A worker may record a trip up to seven days back; today stays empty, as in a snapshot.
    const days = Array.from({ length: 7 }, (_, n) => addDays(today, n - 7)).filter(
      (date) => isWorkday(date) && siteFor(key, date) !== null,
    );
    let reading = odometer;
    for (const [index, date] of days.entries()) {
      const site = siteFor(key, date) ?? 'yard';
      const distance = between(18, 74);
      const supplies = site === 'yard';
      // The van driver's latest trip is typed with an extra digit, and corrected below.
      const typo = key === 'e1' && index === days.length - 1;
      const outcome = await api<TripOutcome>(key, 'POST', '/me/trips', {
        id: randomUUID(),
        vehicleId: id,
        tripDate: date,
        startReading: reading,
        endReading: reading + (typo ? distance * 10 : distance),
        purpose: supplies ? 'supplies' : 'site',
        worksiteId: supplies ? null : siteIds[site],
      });
      if (typo) {
        await api('admin', 'POST', `/trips/${outcome.trip.id}/corrections`, {
          id: randomUUID(),
          version: outcome.trip.version,
          startReading: reading,
          endReading: reading + distance,
          reason: text.tripTypo,
        });
      }
      reading += distance;
      trips += 1;
    }
  }
  await api('admin', 'POST', '/vehicles', {
    label: text.vehicles.pickup,
    unit: 'km',
    fuel: 'diesel',
    category: 'n1',
    n1Class: 'iii',
    firstRegisteredOn: '2013-03-04',
  });
  return trips;
}

/**
 * An invented low-emission zone (BC21, ADR 0035) around the Brugge site, with a rule that keeps
 * diesel cars and vans below Euro 6 out. Its name and source say it is made up: the demo claims
 * nothing about a real city. The zone follows the Flemish table for estimates and its rule holds
 * an invented number of day passes per year. Van 1's driver works there, so the Plan page warns;
 * the first of those days is kept with a reason, the second has a day pass, and the third has a
 * derogation for that day only.
 */
async function lowEmissionZone(): Promise<number> {
  const zone = await api<{ id: string }>('admin', 'POST', '/low-emission-zones', {
    name: text.zone.name,
    region: 'flanders',
  });
  const rule = await api<{ id: string }>('admin', 'POST', `/low-emission-zones/${zone.id}/rules`, {
    effectiveFrom: setupDate,
    sourceTitle: text.zone.source,
    sourceUrl: 'https://low-emission-zone.example.invalid/demo-rule',
    sourceCheckedOn: setupDate,
    criteria: [
      { fuel: 'diesel', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-6' },
      { fuel: 'petrol', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-2' },
      { fuel: 'electric', categories: ['m1', 'n1', 'n2', 'n3'], access: 'allowed' },
      { fuel: 'diesel', categories: ['n3'], kind: 'mobile-crane', access: 'derogation' },
    ],
    dayPassesPerYear: 12,
  });
  await api('admin', 'PUT', `/worksites/${siteIds.bruges}/low-emission-zone`, { zoneId: zone.id });
  const { vehicles: list } = await api<{ vehicles: { id: string; label: string }[] }>(
    'admin',
    'GET',
    '/vehicles',
  );
  const van = list.find((vehicle) => vehicle.label === text.vehicles.van1);
  if (van === undefined) throw new Error('Van 1 is missing.');
  // The first day Dries is actually planned in Brugge with the van, so the Plan page shows it.
  const planned = await api<{ shifts: { workerId: string; worksiteId: string; date: string }[] }>(
    'admin',
    'GET',
    `/plan?from=${today}&to=${addDays(today, 13)}`,
  );
  const [day, second, third] = [
    ...new Set(
      planned.shifts
        .filter((shift) => shift.workerId === workerOf('e1') && shift.worksiteId === siteIds.bruges)
        .map((shift) => shift.date),
    ),
  ].sort();
  if (day === undefined || second === undefined || third === undefined)
    throw new Error('Dries has fewer than three days in Brugge in the next two weeks.');
  await api('admin', 'POST', '/low-emission-exceptions', {
    id: randomUUID(),
    vehicleId: van.id,
    worksiteId: siteIds.bruges,
    date: day,
    ruleId: rule.id,
    reason: text.zone.kept,
  });
  // A day pass the office bought for the second day; Flie only records it.
  await api('admin', 'POST', '/low-emission-day-passes', {
    id: randomUUID(),
    vehicleId: van.id,
    zoneId: zone.id,
    date: second,
    reference: text.zone.passReference,
  });
  // A derogation the invented authority granted for the third day; Flie only records it.
  await api('admin', 'POST', '/low-emission-derogations', {
    id: randomUUID(),
    vehicleId: van.id,
    zoneId: zone.id,
    firstDay: third,
    lastDay: third,
    reference: text.zone.derogationReference,
  });
  return 1;
}

/**
 * Vehicle papers (BC45, ADR 0049): van 1's inspection certificate ends on the first day its
 * driver is planned from today, so the Overview reminds the office and the Plan notes the later
 * planned days; van 2's certificate runs for months; the pick-up carries an invented category 3
 * exceptional-transport authorisation. Invented references only; nothing is checked with an
 * inspection station or road authority. Returns how many papers were recorded and how many
 * planned days fall after van 1's certificate ended.
 */
async function vehiclePapers(): Promise<{
  papers: number;
  after: number;
  van1: { paperId: string; vehicleId: string; validUntil: string };
}> {
  const { vehicles: list } = await api<{ vehicles: { id: string; label: string }[] }>(
    'admin',
    'GET',
    '/vehicles',
  );
  const idOf = (label: string): string => {
    const found = list.find((vehicle) => vehicle.label === label);
    if (found === undefined) throw new Error(`${label} is missing.`);
    return found.id;
  };
  const planned = await api<{ shifts: { workerId: string; date: string }[] }>(
    'admin',
    'GET',
    `/plan?from=${today}&to=${addDays(today, 13)}`,
  );
  const days = [
    ...new Set(
      planned.shifts
        .filter((shift) => shift.workerId === workerOf('e1'))
        .map((shift) => shift.date),
    ),
  ].sort();
  const [ends] = days;
  if (ends === undefined) throw new Error('Dries has no shift in the next two weeks.');
  const papers: Record<string, unknown>[] = [
    {
      vehicleId: idOf(text.vehicles.van1),
      kind: 'inspection-certificate',
      reference: 'SYNTH-CERT-0001',
      validUntil: ends,
    },
    {
      vehicleId: idOf(text.vehicles.van2),
      kind: 'inspection-certificate',
      reference: 'SYNTH-CERT-0002',
      validUntil: addDays(today, 200),
    },
    {
      vehicleId: idOf(text.vehicles.pickup),
      kind: 'exceptional-transport',
      reference: 'SYNTH-AUTH-0003',
      category: 3,
      validUntil: addDays(today, 120),
    },
  ];
  const ids = papers.map(() => randomUUID());
  for (const [index, paper] of papers.entries())
    await api('admin', 'POST', '/vehicle-papers', { id: ids[index], ...paper });
  return {
    papers: papers.length,
    after: days.filter((day) => day > ends).length,
    van1: { paperId: ids[0] ?? '', vehicleId: idOf(text.vehicles.van1), validUntil: ends },
  };
}

/**
 * Expense receipts (BC14, ADR 0037): approved, rejected with a reason and waiting, and one
 * rejected for its amount and sent again corrected, waiting with its history (ADR 0037
 * amendment). The approved ones get an invented supplier and invoice number from the office at
 * approval; workers are not asked for them by default (ADR 0037 amendment of 6 December 2026).
 * Built with a generated photo; a snapshot holds the receipts without photos, since the public
 * demo has no storage.
 */
async function expenseReceipts(): Promise<number> {
  type Decision = 'approve' | 'reject' | 'correct' | null;
  const planned: [PersonKey, number, number, string, keyof DemoText['receipts'], Decision][] = [
    ['e1', 6, 650, 'parking', 'parking', 'approve'],
    ['e2', 5, 4_120, 'fuel', 'fuel', 'reject'],
    ['e6', 4, 1_895, 'small-material', 'material', 'approve'],
    ['e1', 2, 1_200, 'toll', 'toll', null],
    ['e6', 1, 480, 'public-transport', 'ticket', null],
    ['e1', 3, 3_850, 'meal', 'meal', 'correct'],
  ];
  /** What the office types from the photo at approval; invented, no real company. */
  const invoiceFields: Partial<Record<string, { supplierName: string; invoiceNumber: string }>> = {
    parking: { supplierName: text.receipts.parkingSupplier, invoiceNumber: 'PVK-2026-0412' },
    material: { supplierName: text.receipts.materialSupplier, invoiceNumber: 'BV-118204' },
  };
  let receipts = 0;
  for (const [key, back, amountCents, category, note, decision] of planned) {
    // The latest workday at least `back` days ago on which the person works on a site.
    let spentOn = addDays(today, -back);
    while (!isWorkday(spentOn) || siteFor(key, spentOn) === null) spentOn = addDays(spentOn, -1);
    const site = siteFor(key, spentOn) ?? 'bruges';
    const id = randomUUID();
    const details = {
      id,
      worksiteId: siteIds[site],
      workOrderId: null,
      spentOn,
      amountCents,
      category,
      note: text.receipts[note],
    };
    if (snapshotFile === undefined) {
      const form = new FormData();
      form.set('receipt', JSON.stringify(details));
      form.set(
        'image',
        new Blob([sitePhoto('tiles', photoSeed++)], { type: 'image/png' }),
        'receipt.png',
      );
      const response = await fetch(`${base}/api/v1/expense-receipts`, {
        method: 'POST',
        headers: { cookie: await signIn(userOf(key)), 'sec-fetch-site': 'same-origin' },
        body: form,
      });
      if (response.status !== 201) {
        throw new Error(`receipt answered ${String(response.status)}: ${await response.text()}`);
      }
    } else {
      const at = new Date(now - (back * 24 - 2) * 3_600_000).toISOString();
      await executeSql(`receipt-${String(receipts)}`, [
        `INSERT INTO expense_receipts (id, submitted_by, worksite_id, work_order_id, spent_on, amount_cents, category, note, state, version, created_at, submitted_at) VALUES ${row(id, userOf(key), siteIds[site], null, spentOn, amountCents, category, text.receipts[note], 'submitted', 1, at, at)};`,
      ]);
    }
    if (decision !== null) {
      await api(supervisorOf[site] ?? 'admin', 'POST', `/expense-receipts/${id}/decision`, {
        decision: decision === 'approve' ? 'approve' : 'reject',
        version: 1,
        ...(decision === 'approve'
          ? (invoiceFields[note] ?? {})
          : { reason: decision === 'reject' ? text.receipts.rejected : text.receipts.wrongAmount }),
      });
    }
    if (decision === 'correct') {
      // The worker typed 38,50 for a receipt of 35,80; corrected, it waits for a decision again.
      await api(key, 'POST', `/expense-receipts/${id}/resubmission`, {
        ...details,
        mutationId: randomUUID(),
        version: 2,
        amountCents: amountCents - 270,
      });
    }
    receipts += 1;
    // The first approved receipt was paid back; the next still waits (BC14, 24 December 2026).
    if (decision === 'approve' && key === 'e1')
      await api('admin', 'POST', '/expense-receipts/repayment', {
        receiptIds: [id],
        repaidOn: today,
      });
  }
  return receipts;
}

/**
 * Purchases (BC13, ADR 0086): ten boards asked and ordered at Mechelen of which eight arrived,
 * a request there still to order, and pipes expected at Bruges for a worker to record. Without
 * photos of delivery notes, since the public demo has no storage.
 */
async function purchases(): Promise<number> {
  const words = PURCHASES[language];
  let delivered = addDays(today, -1);
  while (!isWorkday(delivered)) delivered = addDays(delivered, -1);
  interface Line {
    readonly item: string;
    readonly quantityThousandths: number;
    readonly unit: string;
  }
  const line = (item: string, quantity: number, unit: string): Line => ({
    item,
    quantityThousandths: quantity * 1000,
    unit,
  });
  const ask = async (site: SiteKey, neededOn: string, lines: Line[]): Promise<string> => {
    const id = randomUUID();
    await api('sup1', 'POST', '/purchase-requests', {
      id,
      worksiteId: siteIds[site],
      workOrderId: null,
      neededOn,
      note: words.needed,
      lines,
    });
    return id;
  };
  const order = async (
    requestId: string,
    supplierName: string,
    reference: string,
    expectedOn: string,
    lines: (Line & { readonly unitPriceCents: number })[],
  ): Promise<string> => {
    const id = randomUUID();
    await api('admin', 'POST', '/purchase-orders', {
      id,
      requestId,
      requestVersion: 1,
      completesRequest: true,
      supplierName,
      supplierNumber: null,
      reference,
      orderedOn: addDays(delivered, -3),
      expectedOn,
      lines: lines.map((each, index) => ({ ...each, requestLine: index + 1 })),
    });
    return id;
  };
  const boards = line(words.boards, 10, 'piece');
  const screws = line(words.screws, 2, 'piece');
  const boardOrder = await order(
    await ask('mechelen', today, [boards, screws]),
    words.boardSupplier,
    'BST-0117',
    delivered,
    [
      { ...boards, unitPriceCents: 1_145 },
      { ...screws, unitPriceCents: 890 },
    ],
  );
  const boardDelivery = randomUUID();
  await api('sup1', 'POST', `/purchase-orders/${boardOrder}/deliveries`, {
    id: boardDelivery,
    deliveredOn: delivered,
    noteNumber: 'LB-20418',
    note: words.damaged,
    lines: [
      { orderLine: 1, quantityThousandths: 8_000 },
      { orderLine: 2, quantityThousandths: 2_000 },
    ],
  });
  // The two broken boards came with a carrier: the letter must go within two days (BC116).
  await api('sup1', 'POST', `/purchase-deliveries/${boardDelivery}/damage`, {
    foundOn: delivered,
    note: words.damaged,
  });
  // The supplier invoiced all ten boards: unapproved until the office says why (BC13).
  const invoice = randomUUID();
  await api('admin', 'POST', '/supplier-invoices', {
    id: invoice,
    kind: 'invoice',
    companyNumber: '0102030439',
    supplierName: words.boardSupplier,
    number: 'SYNTH-BOUW-0117',
    issuedOn: delivered,
    netCents: 10 * 1_145 + 2 * 890,
    vatCents: 2_778,
  });
  await api('admin', 'PUT', `/supplier-invoices/${invoice}/order`, {
    version: 0,
    orders: [
      {
        orderId: boardOrder,
        lines: [
          { orderLine: 1, quantityThousandths: 10_000 },
          { orderLine: 2, quantityThousandths: 2_000 },
        ],
      },
    ],
  });
  // The office contested the two broken boards, with VAT (BC124).
  await api('admin', 'PUT', `/supplier-invoices/${invoice}/answer`, {
    version: 0,
    answer: 'contested',
    answeredOn: today,
    disputedCents: 2_771,
    letter: words.contest,
    solvedOn: null,
  });
  // Recycled rubble for a temporary road, to take away before the acceptance (BC104).
  const laidOn = addDays(today, -20);
  const rubble = randomUUID();
  const rubbleDelivery = randomUUID();
  await api('admin', 'POST', '/purchase-orders', {
    id: rubble,
    requestId: null,
    requestVersion: null,
    completesRequest: false,
    worksiteId: siteIds.mechelen,
    supplierName: words.crusher,
    supplierNumber: null,
    reference: 'BST-0109',
    orderedOn: addDays(laidOn, -4),
    expectedOn: laidOn,
    lines: [{ ...line(words.granulate, 60, 'tonne'), unitPriceCents: 1_250, requestLine: null }],
  });
  await api('admin', 'POST', `/purchase-orders/${rubble}/deliveries`, {
    id: rubbleDelivery,
    deliveredOn: laidOn,
    noteNumber: 'SYNTH-BON-7',
    note: null,
    lines: [{ orderLine: 1, quantityThousandths: 60_000 }],
  });
  await api('admin', 'PUT', `/recycled-loads/${rubbleDelivery}`, {
    version: 0,
    paper: 'delivery-note',
    paperReference: 'SYNTH-CERT-7',
    usedFor: 'access',
    temporary: true,
    place: words.track,
    laidOn,
    acceptanceOn: addDays(today, 24),
    outcome: null,
    outcomeOn: null,
  });
  const pipe = line(words.pipe, 12, 'metre');
  await order(
    await ask('bruges', addDays(today, 2), [pipe]),
    words.pipeSupplier,
    'BST-0118',
    addDays(today, 1),
    [{ ...pipe, unitPriceCents: 735 }],
  );
  await ask('mechelen', addDays(today, 7), [line(words.insulation, 24, 'square-metre')]);
  return 3;
}

/** The first workday on or after a date. */
function workdayFrom(date: string): string {
  let day = date;
  while (!isWorkday(day)) day = addDays(day, 1);
  return day;
}

/** Time off asked for in the coming weeks: two waiting, two approved and one refused. */
async function timeOffRequests(): Promise<number> {
  interface Asked {
    readonly key: PersonKey;
    readonly category: string;
    readonly from: number;
    readonly days: number;
    readonly half?: boolean;
    readonly answer?: { readonly action: 'approve' | 'refuse'; readonly reason?: string };
  }
  const asked: Asked[] = [
    { key: 'e2', category: 'holiday', from: 21, days: 3, answer: { action: 'approve' } },
    { key: 'sup2', category: 'family-event', from: 16, days: 1, answer: { action: 'approve' } },
    {
      key: 'e7',
      category: 'unpaid-leave',
      from: 11,
      days: 1,
      answer: { action: 'refuse', reason: 'staffing' },
    },
    { key: 'e5', category: 'compensatory-rest', from: 15, days: 1 },
    { key: 'e6', category: 'training', from: 18, days: 1, half: true },
  ];
  for (const request of asked) {
    // One request covers consecutive days, so start where that many days in a row are all
    // workdays: a weekend or a public holiday (Christmas, three weeks before it) must not split it.
    let start = workdayFrom(addDays(today, request.from));
    const run = (from: string): string[] =>
      Array.from({ length: request.days }, (_, n) => addDays(from, n));
    while (!run(start).every(isWorkday)) start = workdayFrom(addDays(start, 1));
    const days = run(start).map((date) =>
      request.half === true ? { date, startsAt: '08:00', endsAt: '12:00' } : { date },
    );
    const created = await api<{ request: { id: string; version: number } }>(
      request.key,
      'POST',
      '/me/absence-requests',
      { id: randomUUID(), category: request.category, days },
    );
    if (request.answer !== undefined) {
      await api('admin', 'POST', `/absence-requests/${created.request.id}/actions`, {
        mutationId: randomUUID(),
        version: created.request.version,
        action: request.answer.action,
        ...(request.answer.reason === undefined ? {} : { reason: request.answer.reason }),
      });
    }
  }
  // A holiday over the company's collective rest day, approved (ADR 0024, amendment "days that
  // are not holiday days"): the form and the list name the rest day, and the payroll file keeps it
  // a holiday line with the day named, since this worker is not marked as PC 124 blue-collar.
  const overRest = await api<{ request: { id: string; version: number } }>(
    'e3',
    'POST',
    '/me/absence-requests',
    {
      id: randomUUID(),
      category: 'holiday',
      days: [{ date: addDays(restDay, -1) }, { date: restDay }],
    },
  );
  await api('admin', 'POST', `/absence-requests/${overRest.request.id}/actions`, {
    mutationId: randomUUID(),
    version: overRest.request.version,
    action: 'approve',
  });
  return asked.length + 1;
}

/** A payroll mapping from the first week of history, and a second version from two weeks ago. */
async function payrollMappings(): Promise<number> {
  const first = await api<{ mapping: { version: number } }>('admin', 'POST', '/payroll/mappings', {
    mutationId: randomUUID(),
    basedOnVersion: 0,
    effectiveFrom: weeks[0],
    formatName: text.payrollFormat,
    codes: { worked: 'D-100', holiday: 'D-200', 'compensatory-rest': 'D-210' },
  });
  await api('admin', 'POST', '/payroll/mappings', {
    mutationId: randomUUID(),
    basedOnVersion: first.mapping.version,
    effectiveFrom: twoWeeksAgo,
    formatName: text.payrollFormat,
    codes: {
      worked: 'D-100',
      holiday: 'D-200',
      'compensatory-rest': 'D-210',
      'family-event': 'D-220',
      training: 'D-300',
      'weather-stop': 'D-400',
    },
  });
  return 2;
}

/**
 * Declarations of works for the obligations card (BC1): covered cleaning at the school, which
 * CIaO requires; covered construction at one of the two flats sites, which needs CIAW until
 * 31 December 2026 and CIaO from 1 January 2027, the law's date whatever the installation set;
 * and a small house renovation below the threshold.
 * The other flats site has none, so that project shows an unknown. Synthetic references only.
 */
async function declarations(): Promise<Map<SiteKey, { id: string; version: number }>> {
  const declared: [SiteKey, Record<string, unknown>][] = [
    ['leuven', { activity: 'cleaning', amountExclVatEur: 42_000, subcontractingLevels: 0 }],
    ['ghent', { activity: 'construction', amountExclVatEur: 820_000 }],
    ['bruges', { activity: 'construction', amountExclVatEur: 180_000 }],
  ];
  const ids = new Map<SiteKey, { id: string; version: number }>();
  for (const [index, [site, body]] of declared.entries()) {
    ids.set(
      site,
      await api<{ id: string; version: number }>(
        'admin',
        'POST',
        `/worksites/${siteIds[site]}/declarations`,
        {
          ...body,
          declarationReference: `SYNTHDEM0000${String(index + 1)}`,
          startsOn: weeks[0],
          endsOn: null,
        },
      ),
    );
  }
  return ids;
}

/** The region of each site, all but the yard, which has no project (ADR 0025 second amendment). */
const SITE_REGION: Partial<Record<SiteKey, 'flanders' | 'brussels' | 'wallonia'>> = {
  bruges: 'flanders',
  mechelen: 'flanders',
  ghent: 'flanders',
  leuven: 'flanders',
  namur: 'wallonia',
};

/**
 * Project scope, read by the declaration of works (ADR 0042): the house and the flats as main
 * contractor, the school's cleaning as a subcontractor. The house needs a declaration above
 * €30,000 and its works need no prior notice; the flats need one because the company engaged two
 * subcontractors, and its works need a prior notice. The offices keep theirs unrecorded, so the
 * card says what is missing. Recorded before evidence is kept, so the kept records name them.
 */
const PROJECT_SCOPE: Partial<Record<ProjectKey, Record<string, unknown>>> = {
  house: {
    contractValueExclVatEur: 180_000,
    contractRole: 'main-contractor',
    subcontractingLevels: 0,
    priorNotice: false,
  },
  flats: {
    contractValueExclVatEur: 1_650_000,
    contractRole: 'main-contractor',
    subcontractingLevels: 1,
    priorNotice: true,
  },
  townHall: { contractValueExclVatEur: 400_000 },
  school: {
    contractValueExclVatEur: 42_000,
    contractRole: 'subcontractor',
    subcontractingLevels: 0,
  },
};

/**
 * The chain of the flats project (BC2, ADR 0030): the client, the company as main contractor
 * with its own declaration recorded, and its two subcontractors, one declaration recorded and
 * one not yet. Appartementen Mechelen has no site declaration, so its card starts from the
 * company's reference and contract (ADR 0030 amendment of 4 December 2026). The electrician's
 * contract records the art. 31 instructions clause (BC26, ADR 0047 amendment of 7 December
 * 2026), so a crew message in Mechelen or Gent shows no note, while one in Brugge, whose project
 * has no chain, does. The roofer's Flemish statement and documents are recorded as received, the
 * electrician's not yet (ADR 0031 amendment of 23 December 2026). Synthetic company numbers and references only; nothing is sent anywhere.
 */
async function projectChain(): Promise<number> {
  const path = `/projects/${projectIds.flats}/chain`;
  const add = async (body: Record<string, unknown>): Promise<string> =>
    (await api<{ party: { id: string } }>('admin', 'POST', path, { id: randomUUID(), ...body }))
      .party.id;
  const client = await add({ role: 'client', name: text.flatsClient });
  const main = await add({
    role: 'main-contractor',
    parentId: client,
    name: text.company,
    companyNumber: '0123456749',
    ownCompany: true,
    contractValueExclVatCents: 165_000_000,
    startsOn: weeks[0],
    declarationStatus: 'declared',
    declarationReference: 'SYNTHDEM00005',
    declaredOn: weeks[0],
  });
  await add({
    role: 'subcontractor',
    parentId: main,
    name: text.roofer,
    companyNumber: '0876543270',
    contractValueExclVatCents: 18_500_000,
    declarationStatus: 'declared',
    declarationReference: 'SYNTH30B00001',
    declaredOn: weeks[0],
    // Flanders: statement and documents received (ADR 0031 amendment of 23 December 2026).
    startsOn: weeks[0],
    statementReceivedOn: weeks[0],
    evidenceAskedOn: weeks[0],
    evidenceCompleteOn: weeks[1],
    // Both signed the statement on wages due; the electrician has none (BC36, 24 December 2026).
    wageStatementSignedOn: weeks[0],
    wageStatementReference: 'SYN-RO-2026-01',
  });
  await add({
    role: 'subcontractor',
    parentId: main,
    name: text.electrician,
    companyNumber: '0102030439',
    contractValueExclVatCents: 9_200_000,
    instructionsClause: true,
    instructionsClauseOn: weeks[0],
    instructionsClauseReference: 'SYN-EL-2026-01',
    // The attendance clauses are still to be checked (BC4).
    contractClauses: ['safety-duties', 'safety-own-measures'],
  });
  return 4;
}

/**
 * The school's chain (BC26, ADR 0047): the client and the main contractor that hired the
 * company for the cleaning, recorded before the office added the company itself. The Plan page
 * asks whether the workers planned in Leuven are lent to another company; adding the company to
 * this chain answers it. Synthetic names only; nothing is sent anywhere.
 */
async function lendingChain(): Promise<number> {
  const path = `/projects/${projectIds.school}/chain`;
  const client = await api<{ party: { id: string } }>('admin', 'POST', path, {
    id: randomUUID(),
    role: 'client',
    name: text.schoolClient,
  });
  await api('admin', 'POST', path, {
    id: randomUUID(),
    role: 'main-contractor',
    parentId: client.party.id,
    name: text.schoolBuilder,
  });
  return 2;
}

/**
 * An itemised quotation for the house renovation (B1, ADR 0067): the company's own two tax codes
 * (the demo company's entries, not rates Flie ships; the one list invoices use too), version 1 with labour, materials, machine
 * hours and a lump sum, sent and accepted, so it is the project budget; then an amendment in
 * draft that adds a wall to tile with no cost estimate yet, so the margin shows unknown while the
 * accepted version stays as it was. Invented amounts; nothing is sent to anyone.
 *
 * Its contract checks (BC24, ADR 0087): an architect is required, so the invented ten-year
 * insurance is named; signed at the customer's home and no substantial conversion, so the
 * withdrawal text is printed; and whether the Breyne Act applies is left to the adviser.
 */
async function quotation(): Promise<{
  checks: number;
  revisions: number;
  budget: boolean;
  codes: { readonly standard: string; readonly renovation: string };
}> {
  const code = async (
    label: string,
    rateBasisPoints: number,
    invoiceNote: string | null,
  ): Promise<string> => {
    const id = randomUUID();
    await api('admin', 'POST', '/tax-codes', { id, label, rateBasisPoints, invoiceNote });
    return id;
  };
  const standard = await code(text.quotation.standardTax, 2100, null);
  const renovation = await code(
    text.quotation.renovationTax,
    600,
    INVOICE_TEXT[language].reducedNote,
  );
  const id = randomUUID();
  const first = randomUUID();
  await api('admin', 'POST', '/quotations', {
    id,
    revisionId: first,
    projectId: projectIds.house,
    title: text.quotation.title,
  });
  const line = (
    kind: string,
    description: string,
    quantityThousandths: number,
    unit: string,
    unitPriceCents: number,
    unitCostCents: number | null,
    taxCodeId: string,
  ): Record<string, unknown> => ({
    id: randomUUID(),
    kind,
    description,
    quantityThousandths,
    unit,
    unitPriceCents,
    unitCostCents,
    taxCodeId,
  });
  await api('admin', 'PUT', `/quotation-revisions/${first}`, {
    version: 1,
    lines: [
      line('labour', text.quotation.tiler, 40_000, 'hour', 4500, 3200, renovation),
      line('material', text.quotation.tiles, 18_500, 'square-metre', 3995, 2750, renovation),
      line('material', text.quotation.adhesive, 12_000, 'bag', 1999, 1420, renovation),
      line('machine', text.quotation.excavator, 6_000, 'hour', 6500, 4800, standard),
      line('other', text.quotation.skip, 1_000, 'lump-sum', 35_000, 29_000, standard),
    ],
  });
  await api('admin', 'PUT', `/quotation-revisions/${first}/state`, {
    version: 2,
    state: 'in-review',
  });
  await api('admin', 'PUT', `/quotation-revisions/${first}/state`, {
    version: 3,
    state: 'accepted',
  });
  const second = randomUUID();
  const { revision } = await api<{ revision: { lines: Record<string, unknown>[] } }>(
    'admin',
    'POST',
    `/quotations/${id}/revisions`,
    { id: second, basedOnId: first },
  );
  await api('admin', 'PUT', `/quotation-revisions/${second}`, {
    version: 1,
    lines: [
      ...revision.lines.map((each) => ({
        id: each['id'],
        kind: each['kind'],
        description: each['description'],
        quantityThousandths: each['quantityThousandths'],
        unit: each['unit'],
        unitPriceCents: each['unitPriceCents'],
        unitCostCents: each['unitCostCents'],
        taxCodeId: each['taxCodeId'],
      })),
      line('labour', text.quotation.extraWall, 8_000, 'hour', 4500, null, renovation),
    ],
  });
  const detail = await api<{ budgetRevisionId: string | null; revisions: unknown[] }>(
    'admin',
    'GET',
    `/quotations/${id}`,
  );
  await api('admin', 'PUT', '/liability-insurance', {
    version: 0,
    insurerName: text.quotation.insurer,
    insurerNumber: '0123.456.749',
    policyNumber: 'DEMO-10-0001',
  });
  const { version: checks } = await api<{ version: number }>(
    'admin',
    'PUT',
    `/quotations/${id}/contract-checks`,
    {
      version: 0,
      architectRequired: 'yes',
      breyne: 'adviser',
      offPremises: 'yes',
      newOrConverted: 'no',
      // Signed days ago without a request to start, so the plan says so (BC79, ADR 0145).
      signedOn: addDays(today, -4),
      withdrawalInfoOn: addDays(today, -4),
    },
  );
  return {
    checks,
    revisions: detail.revisions.length,
    budget: detail.budgetRevisionId === first,
    codes: { standard, renovation },
  };
}

/**
 * A quotation for the flats' roof that answers the customer's safety and health plan (BC59,
 * ADR 0120): an invented reference, two of its three lines marked as prevention measures, and how
 * the company takes the plan into account. Sent for review, so both papers can be printed.
 */
async function safetyPlanQuotation(taxCodeId: string): Promise<{
  readonly prevention: number;
  readonly state: string;
}> {
  const id = randomUUID();
  const revisionId = randomUUID();
  await api('admin', 'POST', '/quotations', {
    id,
    revisionId,
    projectId: projectIds.flats,
    title: text.quotation.planTitle,
  });
  const line = (
    description: string,
    quantityThousandths: number,
    unit: string,
    unitPriceCents: number,
    unitCostCents: number,
    prevention: boolean,
  ): Record<string, unknown> => ({
    id: randomUUID(),
    kind: 'other',
    description,
    quantityThousandths,
    unit,
    unitPriceCents,
    unitCostCents,
    taxCodeId,
    prevention,
  });
  await api('admin', 'PUT', `/quotation-revisions/${revisionId}`, {
    version: 1,
    safetyPlan: {
      requested: true,
      reference: 'VGP-DEMO-3',
      parts: text.quotation.planParts,
      approach: text.quotation.planApproach,
    },
    lines: [
      line(text.quotation.scaffold, 1_000, 'lump-sum', 420_000, 335_000, true),
      line(text.quotation.edgeProtection, 6_000, 'piece', 31_250, 24_000, true),
      line(text.quotation.roofing, 310_000, 'square-metre', 5_840, 4_100, false),
    ],
  });
  const sent = await api<{ state: string; lines: { prevention: boolean }[] }>(
    'admin',
    'PUT',
    `/quotation-revisions/${revisionId}/state`,
    { version: 2, state: 'in-review' },
  );
  return { prevention: sent.lines.filter((each) => each.prevention).length, state: sent.state };
}

/**
 * A quotation in draft for a public tender that closes in nine days (BC58, ADR 0126), so the
 * Overview names it and the card shows that errors can no longer be reported in time. Invented
 * authority and amounts; nothing is submitted or sent.
 */
async function publicTender(standard: string): Promise<number> {
  const id = randomUUID();
  const revisionId = randomUUID();
  await api('admin', 'POST', '/quotations', {
    id,
    revisionId,
    projectId: projectIds.school,
    title: text.quotation.tenderTitle,
  });
  await api('admin', 'PUT', `/quotation-revisions/${revisionId}`, {
    version: 1,
    lines: [
      {
        id: randomUUID(),
        kind: 'labour',
        description: text.quotation.tiler,
        quantityThousandths: 320_000,
        unit: 'hour',
        unitPriceCents: 4800,
        unitCostCents: 3300,
        taxCodeId: standard,
      },
    ],
  });
  await api('admin', 'PUT', `/quotations/${id}/tender`, {
    version: 0,
    authority: text.quotation.tenderAuthority,
    reference: 'SYNTH-TENDER-01',
    procedure: 'open',
    closesOn: addDays(today, 9),
    estimateCents: 12_000_000,
  });
  return (await api<{ tenders: unknown[] }>('admin', 'GET', '/tenders')).tenders.length;
}

/**
 * A lending note (BC26, ADR 0047 amendment of 6 December 2026): the office recorded that one of
 * the Leuven crew is lent to the school's main contractor, by an invented company number, with
 * an invented permission reference, for this week and the next. The Plan page reads the question
 * about that worker as answered and still asks about the others planned there. A link to the
 * worker's record and the facts only; nothing is sent anywhere.
 */
async function lendingNote(): Promise<number> {
  const { notes } = await api<{ notes: unknown[] }>('admin', 'POST', '/lending-notes', {
    id: randomUUID(),
    workerId: workerOf('e6'),
    borrowerCompanyNumber: '0405060716',
    startsOn: addDays(today, -6),
    endsOn: addDays(today, 13),
    referenceKind: 'permission',
    reference: 'SYNTH-TOE-0001',
  }).then(() => api<{ notes: unknown[] }>('admin', 'GET', '/lending-notes'));
  return notes.length;
}

/**
 * Company choices (ADR 0045): the office asks for the service's evidence on every withholding
 * check and keeps checks ten years, two answers that differ from the defaults, so the choices
 * page shows who changed them and the withholding form shows its reminder. Every other choice
 * of the law keeps the careful reading. Every extra card on a worker's phone is switched on, so
 * the public demo shows them in use. The office also recorded, on its social secretariat's advice,
 * that it counts the notice days of economic unemployment from Monday to Friday (ADR 0064
 * amendment), so the economic-unemployment page shows that count as the company's own value next
 * to the RVA's; a new installation has no count recorded and shows both as unknown. The sick-pay
 * refund names an invented compensation office (BC50).
 */
async function companyChoices(): Promise<{
  withholdingEvidence: string;
  withholdingYears: number;
  economicNoticeCount: string | null;
}> {
  return await api<{
    withholdingEvidence: string;
    withholdingYears: number;
    economicNoticeCount: string | null;
  }>('admin', 'PUT', '/company-choices', {
    subcontractorCounting: 'every-level',
    agencyAttendance: 'rsz-service',
    withholdingYears: 10,
    withholdingEvidence: 'every-check',
    invoiceArchive: false,
    // A worker's receipt form stays short: the office fills in supplier and invoice number.
    workerInvoiceFields: false,
    // The demo company lets its workers do everything the demo guide walks through on the
    // phone: receipts, time off, snags, trips, material, the customer's signature and deliveries.
    // A new installation has all of them off (decision of 6 December 2026).
    workerExpenseReceipts: true,
    workerTimeOff: true,
    workerSnags: true,
    workerTrips: true,
    workerMaterials: true,
    workerSignature: true,
    workerFirstAid: true,
    workerDeliveries: true,
    // And drivers read their vehicle's inspection certificate's last day (BC45).
    workerVehiclePapers: true,
    // And workers open the safety data sheets of their sites of today (BC49).
    workerProductSheets: true,
    // And a technician notes the visit on the work order of an appliance or a complaint (BC57, BC64).
    workerServiceJobs: true,
    // And workers read what the company handed to them (BC72).
    workerOwnItems: true,
    // And their daily travel, as the office recorded it (BC35).
    workerOwnTravel: true,
    // And their hours with a sector supplement (BC35).
    workerOwnSupplements: true,
    // And a driver corrects a mistyped trip of their own (BC45).
    workerTripCorrections: true,
    economicNoticeCount: 'weekdays',
    economicNoticeAdvice: 'social-secretariat',
    // The site diary's cold and heat tick list (BC37); off in a new installation.
    diaryTemperature: true,
    // The yearly kilometres on the daily travel page (BC35); off in a new installation.
    mobilityCount: true,
    // Every regional rule Flie holds (BC39); all but the dust rules are off in a new installation.
    regionalDewatering: true,
    // On here so the demo shows it; off in a new installation (ADR 0111).
    equipmentRegister: true,
    // Boilers and cooling in service, and energy evidence per project: on here only (ADR 0116, 0117).
    maintenanceRegister: true,
    energyEvidence: true,
    // An estimate of the number of people; on here only (ADR 0232).
    headcountNotice: true,
    workerItems: true,
    workerEnergyPhoto: true,
    // Complaints and repairs after handover; also on here only (ADR 0130).
    afterSales: true,
    customerDefects: true,
    // The installer's monthly and quarterly notices; also on here only (ADR 0122).
    installerNotices: true,
    // On in the demo only (ADR 0127).
    neighbourPhotos: true,
    // Pollution and pumping per site; on in the demo only (ADRs 0150, 0152). The rounds along the
    // signs and the accident log (ADR 0201) stay off: they are kept encrypted, and the public demo has
    // no key (ADR 0151).
    pollutionLog: true,
    pumpingLog: true,
    // Site power per site (ADR 0247); on in the demo only. Letters to the neighbours, parking signs and
    // drivers' cards stay off: they are kept encrypted too.
    sitePower: true,
    // What supervisors record on site on public works; on in the demo only (ADR 0097).
    publicSiteEvents: true,
    // A worker's own catch-up rest on Today; on in the demo only (ADR 0044).
    workerCatchUp: true,
    // The note on the control card after bad weather; on in the demo only (ADR 0091).
    weatherReturn: true,
    // On in the demo only (ADR 0128).
    vehicleLetters: true,
    // Customers' payments and bankruptcy files; also on here only (ADRs 0133, 0136).
    customerPayments: true,
    bankruptcyFiles: true,
    weatherListActivity: 'yes',
    // The dossier offers one tap for the posted roofer, whose Limosa question stays open.
    limosaSeen: true,
    // The weather page also takes who was told not to come or could not start (BC6).
    weatherAbsences: true,
    // Work orders ask what is known about asbestos (BC48, ADR 0096).
    asbestosCheck: true,
    // The company removes some asbestos itself: the notice and the trainings (ADR 0198).
    asbestosRemoval: true,
    // Facts per worker for the payroll office (BC35, ADR 0118) and the log of privacy requests
    // and incidents (BC63, ADR 0119); on here only.
    paySpecialWork: true,
    payShiftHours: true,
    payOwnTools: true,
    privacyLog: true,
    // Waste removals per site (BC52, ADR 0115); off in a new installation.
    wasteRegister: true,
    regionalWalloonSoil: true,
    regionalBrusselsSoil: true,
    regionalFlemishSoil: true,
    regionalFlemishCrusher: true,
    regionalGasProof: true,
    federalAsbestos: true,
    federalElectricalCheck: true,
    regionalBrusselsWaste: true,
    regionalFlemishWaste: true,
    regionalWalloonWaste: true,
    regionalFinds: true,
    regionalFlemishAsbestos: true,
    regionalFlemishDischarge: true,
    regionalBrusselsHours: true,
    regionalBrusselsDewatering: true,
    regionalEnergyPapers: true,
    // The size the advance on a public contract follows (BC81, ADR 0157); unknown at first.
    companySize: 'small',
    // The refund page (BC50), part-time work (BC55) and team work on site (BC51); all empty or off
    // in a new installation (ADRs 0123 to 0125).
    sickPaySize: 'below-20',
    sickPaySizeOn: `${today.slice(0, 4)}-01-01`,
    sickPayOffice: text.sickPayOffice,
    sickPayOfficeUrl: 'https://pvd.example.invalid/',
    sickPaySender: 'company',
    partTime: true,
    teamWork: true,
    // The office's lists about workers; off in a new installation (ADRs 0141 to 0144).
    sickPayList: true,
    leaveBalance: true,
    trainingRecords: true,
    apprentices: true,
    apprenticeSiteNotes: true,
    siteDamageEntry: true,
    // Supervisors read the accepted work without prices (ADR 0067); off in a new installation.
    siteQuotedWork: true,
    // Supplier invoices without an answer are named after two weeks (ADR 0226), and who was told
    // about a recalled product can be kept (ADR 0228); both off in a new installation.
    invoiceAnswerDays: 14,
    productRecalls: true,
    // Phones keep the drawings opened to today's sites (ADR 0188); off in a new installation.
    keepSiteDocuments: true,
    // Supervisors record hours with a supplement for their crew (ADR 0118); off in a new installation.
    siteSupplementEntry: true,
    // Supervisors record the daily travel of their crew (ADR 0077); off in a new installation.
    siteTravelEntry: true,
    version: 0,
  });
}

/**
 * The Gent worker works part-time on a variable schedule (BC55, ADR 0124). The office published
 * the coming days today and changed next Thursday afterwards, so his page shows late notice.
 */
async function partTimeWork(): Promise<boolean> {
  const { engagements } = await api<{
    engagements: { engagementId: string; workerId: string; version: number }[];
  }>('admin', 'GET', `/part-time?from=${thisMonday}&to=${addDays(thisMonday, 13)}`);
  const mine = engagements.find((engagement) => engagement.workerId === workerOf('e5'));
  if (mine === undefined) throw new Error('e5 has no engagement with the company');
  await api('admin', 'PUT', `/engagements/${mine.engagementId}/part-time`, {
    version: mine.version,
    schedule: 'variable',
    weeklyMinutes: 32 * 60,
    referenceMonths: 3,
  });
  const { planned } = await api<{ planned: { versions: unknown[] }[] }>(
    'admin',
    'GET',
    `/part-time?from=${thisMonday}&to=${addDays(thisMonday, 13)}`,
  );
  return planned.some((day) => day.versions.length === 2);
}

/**
 * Team work the office confirmed (BC51, ADR 0125): the two at the house worked on the roof together
 * on one day of an approved week and on separate tasks on another. The other days stay open.
 */
async function teamWork(): Promise<number> {
  const pair = [workerOf('e1'), workerOf('e2')];
  const from = weeks[0] ?? thisMonday;
  const days = new Map<string, Map<string, number>>();
  for (const month of [...new Set([from.slice(0, 7), addDays(twoWeeksAgo, -1).slice(0, 7)])]) {
    const { sessions } = await api<{
      sessions: { workerId: string; date: string; worksiteId: string | null; minutes: number }[];
    }>('admin', 'GET', `/payroll/team-work?month=${month}`);
    for (const { workerId, date, worksiteId, minutes } of sessions) {
      if (worksiteId !== siteIds.bruges || !pair.includes(workerId)) continue;
      const members = days.get(date) ?? new Map<string, number>();
      members.set(workerId, (members.get(workerId) ?? 0) + minutes);
      days.set(date, members);
    }
  }
  const both = [...days]
    .filter(([, members]) => members.size === 2)
    .sort()
    .slice(-2);
  for (const [index, [date, members]] of both.entries())
    await api('admin', 'POST', '/payroll/team-work', {
      id: randomUUID(),
      worksiteId: siteIds.bruges,
      date,
      outcome: index === 0 ? 'team' : 'separate',
      task: index === 0 ? text.teamTask : null,
      members: [...members].map(([workerId, minutes]) => ({ workerId, minutes })),
    });
  return both.length;
}

/**
 * A day the agency worker worked in a team with the company's own people, so the month has a
 * statement to print for the agency (BC51, ADR 0125 amendment). Returns the size of the team.
 */
async function agencyTeamWork(): Promise<number> {
  for (const month of new Set([agencyFrom.slice(0, 7), agencyUntil.slice(0, 7)])) {
    const { sessions } = await api<{
      sessions: { workerId: string; date: string; worksiteId: string | null; minutes: number }[];
    }>('admin', 'GET', `/payroll/team-work?month=${month}`);
    const here = sessions.filter((session) => session.worksiteId === siteIds.mechelen);
    for (const { date } of here.filter((session) => session.workerId === agencyIds.worker)) {
      const members = new Map<string, number>();
      for (const session of here.filter((one) => one.date === date))
        members.set(session.workerId, (members.get(session.workerId) ?? 0) + session.minutes);
      if (members.size < 3) continue;
      await api('admin', 'POST', '/payroll/team-work', {
        id: randomUUID(),
        worksiteId: siteIds.mechelen,
        date,
        outcome: 'team',
        task: text.agencyTeamTask,
        members: [...members].map(([workerId, minutes]) => ({ workerId, minutes })),
      });
      return members.size;
    }
  }
  return 0;
}

/** The week two weeks back is marked as given to payroll, last week is not (BC53, ADR 0199). */
async function payrollGiven(): Promise<number> {
  const { weeks: approved } = await api<{
    weeks: { workerId: string; weekStart: string; approvedAt: string | null }[];
  }>('admin', 'GET', `/payroll/given?week=${twoWeeksAgo}`);
  const approvals = approved.flatMap(({ workerId, weekStart, approvedAt }) =>
    approvedAt === null ? [] : [{ workerId, weekStart, approvedAt }],
  );
  await api('admin', 'POST', '/payroll/given', { given: true, approvals });
  return approvals.length;
}

/**
 * What stands on a site and what happened there (ADRs 0149, 0150, 0152): who provides the toilets
 * and first aid in Mechelen, a spill there with the client told and the authority not yet, and
 * pumping in Ghent above 10 m³ an hour with this week's reading open. All invented.
 */
async function siteLogs(): Promise<string> {
  const { siteLogs: words } = text;
  const nobody = { by: null, from: null, paper: null };
  const main = { by: 'main-contractor', from: addDays(today, -40), paper: words.binder };
  await api('admin', 'PUT', `/worksites/${siteIds.mechelen}/facilities`, {
    otherWorkers: 6,
    showerWork: 'no',
    items: {
      toilets: main,
      urinals: main,
      taps: main,
      showers: nobody,
      canteen: main,
      changing: main,
      firstAid: { ...main, paper: null },
    },
    version: 0,
  });
  const spill = randomUUID();
  await api('admin', 'POST', `/worksites/${siteIds.mechelen}/pollution-events`, {
    id: spill,
    cause: 'caused',
    happenedOn: addDays(today, -2),
    happenedTime: '10:20',
    place: words.place,
    product: words.product,
    litres: 60,
    measures: words.measures,
    decisionOn: null,
  });
  await api('admin', 'POST', `/pollution-events/${spill}/notices`, {
    id: randomUUID(),
    party: 'client',
    whom: null,
    toldOn: addDays(today, -2),
    toldTime: '11:00',
    how: 'phone',
  });
  const job = randomUUID();
  const started = addDays(thisMonday, -21);
  await api('admin', 'POST', `/worksites/${siteIds.ghent}/pumping-jobs`, {
    id: job,
    label: words.pumping,
    reference: 'DEMO-0001',
    acknowledgedOn: addDays(started, -14),
    holder: words.holder,
    driller: null,
    startedOn: started,
    stoppedOn: null,
    litresPerHour: 14_000,
    route: 'sewer-plant',
    consentOn: null,
    consentReference: null,
    returnCheckedYear: null,
  });
  // The five working days after a Monday, then once a week until last week.
  for (const [offset, litres] of [
    [1, 180_000],
    [2, 410_000],
    [3, 655_000],
    [4, 890_000],
    [7, 1_520_000],
    [14, 2_890_000],
  ] as const)
    await api('admin', 'POST', `/pumping-jobs/${job}/readings`, {
      id: randomUUID(),
      meter: 'M1',
      readOn: addDays(started, offset),
      litres,
    });
  // Site power (BC112, ADR 0247): connected a week after the agreed day, the check not recorded.
  await api('admin', 'POST', `/worksites/${siteIds.ghent}/power-cards`, {
    id: randomUUID(),
    kind: 'temporary',
    reference: 'SYNTH-GRID-1',
    askedOn: addDays(today, -60),
    promisedOn: addDays(today, -20),
    connectedOn: addDays(today, -13),
  });
  const { cards } = await api<{ cards: unknown[] }>(
    'admin',
    'GET',
    `/worksites/${siteIds.ghent}/power`,
  );
  const { events, notices } = await api<{ events: unknown[]; notices: unknown[] }>(
    'admin',
    'GET',
    `/worksites/${siteIds.mechelen}/pollution`,
  );
  const { jobs, readings } = await api<{ jobs: unknown[]; readings: unknown[] }>(
    'admin',
    'GET',
    `/worksites/${siteIds.ghent}/pumping`,
  );
  return [events, notices, jobs, readings, cards].map((list) => list.length).join();
}

/**
 * The office's lists about workers (ADRs 0141 to 0144): a certificate to send and one refunded,
 * the year's holiday days, a training with its refund asked and one without a plan, and an
 * apprentice whose shifts fall on school days and whose agreement ends soon. All invented.
 */
async function peopleRegisters(): Promise<string> {
  const add = (path: string, record: Record<string, unknown>): Promise<unknown> =>
    api('admin', 'POST', path, { id: randomUUID(), ...record });
  const open = { sentOn: null, confirmedOn: null, outcome: null, outcomeOn: null };
  await add('/sick-pay-claims', {
    workerId: workerOf('e7'),
    firstDay: today,
    kind: 'certificate',
    ...open,
  });
  await add('/sick-pay-claims', {
    workerId: workerOf('e1'),
    firstDay: addDays(today, -56),
    kind: 'certificate',
    sentOn: addDays(today, -55),
    confirmedOn: addDays(today, -54),
    outcome: 'refunded',
    outcomeOn: addDays(today, -21),
  });
  for (const key of ['e1', 'e2', 'e3', 'e4', 'e5', 'e6'] as const)
    await add('/leave-allowances', {
      workerId: workerOf(key),
      year: Number(today.slice(0, 4)),
      halfDays: 40,
      // Days taken before the company used Flie.
      correctionHalfDays: key === 'e2' ? 25 : 16,
    });
  const refund = { askedOn: null, outcome: null, outcomeOn: null };
  const followed = addDays(lastWeek, 3);
  await add('/trainings', {
    title: text.trainings.formwork,
    provider: text.trainings.formworkBy,
    kind: 'weekday',
    formal: true,
    startsOn: followed,
    endsOn: followed,
    plannedPeople: 2,
    planSentOn: addDays(followed, -40),
    planApprovedOn: addDays(followed, -25),
    proof: text.trainings.proof,
    ...refund,
    askedOn: addDays(followed, 1),
    attendance: (['e3', 'e4'] as const).map((key) => ({
      workerId: workerOf(key),
      date: followed,
      minutes: 480,
    })),
  });
  await add('/trainings', {
    title: text.trainings.ladders,
    provider: null,
    kind: 'in-company',
    formal: true,
    startsOn: addDays(thisMonday, 39),
    endsOn: addDays(thisMonday, 39),
    plannedPeople: 6,
    planSentOn: null,
    planApprovedOn: null,
    proof: null,
    ...refund,
    attendance: [],
  });
  await add('/apprentices', {
    workerId: workerOf('e4'),
    mentorWorkerId: workerOf('e3'),
    kind: 'alternating',
    startsOn: addDays(thisMonday, -112),
    endsOn: addDays(thisMonday, 53),
    schoolDays: [1, 2],
    adultOn: addDays(today, 210),
  });
  const { certificates } = await api<{ certificates: unknown[] }>(
    'admin',
    'GET',
    '/sick-pay-claims/due',
  );
  const { allowances } = await api<{ allowances: unknown[] }>(
    'admin',
    'GET',
    `/leave-allowances?year=${today.slice(0, 4)}`,
  );
  const { records: trainings } = await api<{ records: unknown[] }>('admin', 'GET', '/trainings');
  const { records: learners } = await api<{ records: unknown[] }>('admin', 'GET', '/apprentices');
  return [certificates, allowances, trainings, learners].map((list) => list.length).join();
}

/**
 * Counterparty withholding checks (BC3, ADR 0041), recorded by hand as if the office had read
 * them from the official service: the roofer checked this morning with no obligation reported,
 * for the flats project whose chain holds it (the purpose a consultation needs from 1 January
 * 2027, ADR 0041 update of 5 December 2026), after an earlier attempt when the service gave no
 * answer and no project was named; an invented facade company, paid
 * without a project chain, checked three weeks ago with an obligation reported, so it shows as
 * stale; the electrician never checked, so it shows as unknown. The facade company also has a
 * check from nine years ago, kept under the demo's ten years (ADR 0045), so Company choices shows
 * that keeping checks eight years would delete it at the next nightly cleanup. Synthetic company
 * numbers and references only; no service is consulted and no amount is computed.
 */
async function withholdingChecks(): Promise<{
  checks: number;
  counterparties: number;
  linked: number;
  named: number;
}> {
  const daysAgo = (days: number, hour: number): string =>
    new Date(now - days * 86_400_000 - hour * 3_600_000).toISOString();
  const checks: Record<string, unknown>[] = [
    {
      companyNumber: '0876543270',
      counterpartyName: text.roofer,
      checkedAt: daysAgo(12, 3),
      outcome: 'unavailable',
      evidenceReference: null,
    },
    {
      companyNumber: '0876543270',
      counterpartyName: text.roofer,
      checkedAt: daysAgo(0, 2),
      outcome: 'no-obligation',
      evidenceReference: 'SYNTH-WITHHOLDING-0001',
      projectId: projectIds.flats,
    },
    {
      companyNumber: '0203040596',
      counterpartyName: text.withholdingFacades,
      // In the year nine years before this one, whatever the day the demo is built.
      checkedAt: new Date(Date.UTC(new Date(now).getUTCFullYear() - 9, 5, 15, 8)).toISOString(),
      outcome: 'no-obligation',
      evidenceReference: 'SYNTH-WITHHOLDING-0000',
    },
    {
      companyNumber: '0203040596',
      counterpartyName: text.withholdingFacades,
      checkedAt: daysAgo(21, 4),
      outcome: 'obligation',
      evidenceReference: 'SYNTH-WITHHOLDING-0002',
    },
  ];
  for (const check of checks)
    await api('admin', 'POST', '/withholding-checks', { id: randomUUID(), ...check });
  const listing = await api<{
    checks: { projectId: string | null }[];
    counterparties: { projectIds: string[] }[];
  }>('admin', 'GET', '/withholding-checks');
  return {
    checks: listing.checks.length,
    counterparties: listing.counterparties.length,
    linked: listing.counterparties.filter((c) => c.projectIds.length > 0).length,
    named: listing.checks.filter((c) => c.projectId !== null).length,
  };
}

/**
 * Invoices received from suppliers (BC38, ADR 0080): the roofer's, linked to the project whose
 * chain holds it, and the facade company's invoice and credit note, still without a project.
 * Invented numbers and amounts; the VAT is under reverse charge.
 */
async function supplierInvoices(): Promise<{ recorded: number; linked: number }> {
  const daysAgo = (days: number): string =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
      new Date(now - days * 86_400_000),
    );
  const { counterparties } = await api<{
    counterparties: { companyNumber: string; name: string; projectIds: string[] }[];
  }>('admin', 'GET', '/withholding-checks');
  const roofer = counterparties.find((company) => company.companyNumber === '0876543270');
  const facades = { companyNumber: '0203040596', supplierName: text.withholdingFacades };
  const documents = [
    {
      kind: 'invoice',
      companyNumber: '0876543270',
      supplierName: roofer?.name ?? 'Roofing (demo)',
      number: 'SYNTH-DAK-0002',
      issuedOn: daysAgo(14),
      dueOn: daysAgo(-16),
      netCents: 482_000,
      projectId: roofer?.projectIds[0] ?? null,
    },
    {
      kind: 'invoice',
      ...facades,
      number: 'SYNTH-GEVEL-0001',
      issuedOn: daysAgo(35),
      dueOn: daysAgo(5),
      netCents: 393_000,
    },
    {
      kind: 'credit-note',
      ...facades,
      number: 'SYNTH-GEVEL-C001',
      issuedOn: daysAgo(9),
      netCents: 25_000,
    },
  ];
  for (const document of documents)
    await api('admin', 'POST', '/supplier-invoices', {
      id: randomUUID(),
      vatCents: 0,
      ...document,
    });
  const { invoices } = await api<{ invoices: { projectId: string | null }[] }>(
    'admin',
    'GET',
    '/supplier-invoices',
  );
  return {
    recorded: invoices.length,
    linked: invoices.filter((invoice) => invoice.projectId !== null).length,
  };
}

/**
 * Payments recorded by hand (BC3, ADR 0053 amendment): to the roofer today, resting on this
 * morning's check, and eleven days ago with a typing mistake corrected, when the service had given
 * no answer; to the facade company twenty days ago, after a check that reported an obligation.
 * Invented amounts and invoice references; Flie pays nothing.
 */
async function counterpartyPayments(): Promise<{ payments: number; corrected: number }> {
  const daysAgo = (days: number): string =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
      new Date(now - days * 86_400_000),
    );
  const pay = async (body: Record<string, unknown>): Promise<string> => {
    const id = randomUUID();
    await api('admin', 'POST', '/counterparty-payments', { id, ...body });
    return id;
  };
  const roofer = { companyNumber: '0876543270' };
  await pay({
    ...roofer,
    paidOn: daysAgo(0),
    amountCents: 482_000,
    invoiceReference: 'SYNTH-DAK-0002',
  });
  const mistyped = {
    ...roofer,
    paidOn: daysAgo(11),
    amountCents: 3_150_000,
    invoiceReference: 'SYNTH-DAK-0001',
  };
  const paymentId = await pay(mistyped);
  await pay({ ...mistyped, amountCents: 315_000, corrects: { paymentId, revision: 1 } });
  await pay({
    companyNumber: '0203040596',
    paidOn: daysAgo(20),
    amountCents: 196_500,
    invoiceReference: 'SYNTH-GEVEL-0001',
    // 35% and 15% of an invented €3,930 without VAT (BC34); the VAT is under reverse charge.
    withheld: { rszCents: 137_550, taxCents: 58_950, rsvzCents: 0 },
  });
  const { companies } = await api<{ companies: { payments: number }[] }>(
    'admin',
    'GET',
    '/counterparty-payments',
  );
  const { entries } = await api<{ entries: { revision: number }[] }>(
    'admin',
    'GET',
    '/counterparty-payments?companyNumber=0876543270',
  );
  return {
    payments: companies.reduce((sum, company) => sum + company.payments, 0),
    corrected: entries.filter((entry) => entry.revision > 1).length,
  };
}

/**
 * The dossier (BC4, ADR 0031): the roofer's liability insurance ending soon and its accident
 * insurance ended, one roofer posted to Belgium with an A1 that ends next week and no Limosa
 * recorded, the other exempt on the adviser's word,
 * the electrician's worker employed in Belgium with a qualification, the electrician's
 * insurance ended, and the company's own crew employed in Belgium. Synthetic references only; nothing is checked with any service.
 */
async function dossier(): Promise<{ documents: number; domestic: number }> {
  const add = async (body: Record<string, unknown>): Promise<void> => {
    await api('admin', 'POST', '/dossier-documents', { id: randomUUID(), ...body });
  };
  const { workers } = await api<{
    workers: {
      id: string;
      active: boolean;
      engagements: {
        id: string;
        employerId: string;
        endsOn: string | null;
        postingStatus: string;
        version: number;
      }[];
    }[];
  }>('admin', 'GET', '/workers');
  const posting = async (key: PersonKey, body: Record<string, unknown>): Promise<void> => {
    const engagement = workers
      .find((worker) => worker.id === workerOf(key))
      ?.engagements.find((candidate) => candidate.endsOn === null);
    if (engagement === undefined) throw new Error(`${key} has no open engagement`);
    await api('admin', 'PUT', `/engagements/${engagement.id}/posting`, {
      version: engagement.version,
      ...body,
    });
  };
  await add({
    employerId: employerIds.roofer,
    kind: 'liability-insurance',
    reference: 'SYNTH-POLICY-0001',
    validFrom: setupDate,
    validUntil: addDays(today, 20),
    checkedOn: setupDate,
  });
  await add({
    employerId: employerIds.roofer,
    kind: 'accident-insurance',
    reference: 'SYNTH-POLICY-0002',
    validFrom: setupDate,
    // Ended last week, so Tom Wouters sees it on Rijwoning Brugge's Papers on file, next to the
    // posted roofer's A1 ending next week (ADR 0031 amendment of 4 December 2026).
    validUntil: addDays(today, -4),
  });
  await add({
    employerId: employerIds.electrician,
    kind: 'liability-insurance',
    reference: 'SYNTH-POLICY-0003',
    validFrom: setupDate,
    validUntil: addDays(today, -3),
  });
  await posting('r1', { postingStatus: 'posted' });
  await add({
    workerId: workerOf('r1'),
    kind: 'a1',
    reference: 'SYNTH-A1-0001',
    issuingCountry: 'PL',
    validFrom: setupDate,
    validUntil: addDays(today, 6),
    checkedOn: setupDate,
  });
  await posting('r2', { postingStatus: 'exempt', postingNote: text.exemptNote });
  await posting('el1', { postingStatus: 'domestic' });
  // The company's own crew is employed in Belgium, so the ready-to-start check (BC11) has
  // nothing to ask about them.
  let own = 0;
  for (const worker of workers.filter((candidate) => candidate.active)) {
    const engagement = worker.engagements.find((candidate) => candidate.endsOn === null);
    if (engagement?.employerId !== employerIds.own || engagement.postingStatus !== 'unknown')
      continue;
    await api('admin', 'PUT', `/engagements/${engagement.id}/posting`, {
      version: engagement.version,
      postingStatus: 'domestic',
    });
    own += 1;
  }
  // A roofer who starts in ten days: listed already, so his documents can be recorded first.
  await api('admin', 'POST', '/workers', {
    displayName: text.upcomingWorker,
    employerId: employerIds.roofer,
    startsOn: addDays(today, 10),
  });
  await add({
    workerId: workerOf('el1'),
    kind: 'qualification',
    label: text.qualification,
    validFrom: setupDate,
    validUntil: addDays(today, 700),
  });
  // A worker at the Mechelen flats whose work-platform qualification ended last week: a gap in
  // the ready-to-start check for the office and for the site's supervisor (BC11, amendment).
  await add({
    workerId: workerOf('e4'),
    kind: 'qualification',
    label: text.endedQualification,
    validFrom: setupDate,
    validUntil: addDays(today, -6),
  });
  return { documents: 7, domestic: own };
}

/**
 * Agency invoices (BC15, ADR 0038): the office approves both of the agency worker's weeks, types
 * the agency's invoice lines and accepts the one that matches. Last week's invoice lists two
 * hours more than were approved and waits for a decision, for the visitor to accept or dispute.
 */
/**
 * Belgian crews working abroad (BC28, ADR 0048): a site in a Dutch town and two of the company's
 * own workers planned there on each working day of the fortnight, in the draft the office
 * checks. One has an A1 certificate issued by Belgium recorded in the dossier, the other none,
 * so the ready-to-start check on the Plan page asks one question. Nothing is requested from any
 * service; the reference is synthetic. Both worked there the last two weeks, entered by the
 * office from a paper sheet and approved, so the check also counts their months abroad (ADR
 * 0048 amendment of 7 December 2026). The week before, the first of them was planned there with
 * an earlier colleague, so the check asks whether the second replaces that colleague (amendment
 * of 23 December 2026).
 */
async function crewAbroad(): Promise<{
  readonly site: string;
  readonly shifts: number;
  readonly approvedWeeks: number;
}> {
  const site = await api<{ id: string }>('admin', 'POST', '/worksites', {
    label: text.abroad.site,
    address: text.abroad.address,
    timezone: 'Europe/Amsterdam',
    country: 'NL',
  });
  const weekBefore = addDays(twoWeeksAgo, -7);
  const workers: string[] = [];
  for (const displayName of text.abroad.workers) {
    const worker = await api<{ id: string }>('admin', 'POST', '/workers', {
      displayName,
      employerId: employerIds.own,
      startsOn: setupDate,
    });
    await api('admin', 'POST', `/worksites/${site.id}/assignments`, {
      workerId: worker.id,
      siteRole: 'crew',
      startsOn: weekBefore,
    });
    workers.push(worker.id);
  }
  await api('admin', 'POST', '/dossier-documents', {
    id: randomUUID(),
    workerId: workers[0],
    kind: 'a1',
    reference: 'SYNTH-A1-BE-0001',
    issuingCountry: 'BE',
    validFrom: today,
    validUntil: addDays(today, 180),
    checkedOn: today,
  });
  const earlier = await api<{ id: string }>('admin', 'POST', '/workers', {
    displayName: text.abroad.earlier,
    employerId: employerIds.own,
    startsOn: setupDate,
  });
  await api('admin', 'POST', `/worksites/${site.id}/assignments`, {
    workerId: earlier.id,
    siteRole: 'crew',
    startsOn: weekBefore,
  });
  const planned = [
    { from: weekBefore, to: addDays(weekBefore, 7), workerIds: [workers[0], earlier.id] },
    { from: today, to: addDays(thisMonday, 14), workerIds: workers },
  ];
  let shifts = 0;
  for (const { from, to, workerIds } of planned)
    for (let date = from; date < to; date = addDays(date, 1)) {
      if (!isWorkday(date)) continue;
      for (const workerId of workerIds) {
        await api('admin', 'POST', '/plan/shifts', {
          id: randomUUID(),
          workerId,
          worksiteId: site.id,
          date,
          startsAt: '07:30',
          endsAt: '16:00',
        });
        shifts += 1;
      }
    }
  let approvedWeeks = 0;
  for (const week of [twoWeeksAgo, lastWeek]) {
    for (const workerId of workers) {
      for (let date = week; date < addDays(week, 7); date = addDays(date, 1)) {
        if (!isWorkday(date)) continue;
        for (const [type, minutes] of [
          ['start', 7 * 60 + 30],
          ['stop', 16 * 60],
        ] as const)
          await api('admin', 'POST', '/timesheets/corrections', {
            id: randomUUID(),
            workerId,
            kind: 'add',
            type,
            occurredAt: instant(date, minutes),
            ...(type === 'start' ? { worksiteId: site.id } : {}),
            reason: text.abroad.sheet,
          });
      }
    }
    const { timesheets } = await api<{ timesheets: TimesheetRow[] }>(
      'admin',
      'GET',
      `/timesheets?week=${week}`,
    );
    for (const workerId of workers) {
      const found = timesheets.find((row) => row.workerId === workerId);
      if (found === undefined) throw new Error(`no week ${week} abroad`);
      await api('admin', 'POST', '/timesheets/approve', {
        workerId,
        week,
        revision: found.revision,
      });
      approvedWeeks += 1;
    }
  }
  return { site: site.id, shifts, approvedWeeks };
}

async function agencyInvoices(): Promise<{ readonly lines: number; readonly open: number }> {
  let open = 0;
  for (const week of [twoWeeksAgo, lastWeek]) {
    const { timesheets } = await api<{ timesheets: TimesheetRow[] }>(
      'admin',
      'GET',
      `/timesheets?week=${week}`,
    );
    const found = timesheets.find((t) => t.workerId === agencyIds.worker);
    if (found === undefined) throw new Error(`no agency week ${week}`);
    await api('admin', 'POST', '/timesheets/approve', {
      workerId: agencyIds.worker,
      week,
      revision: found.revision,
    });
    const approved = agencyMinutes.get(week) ?? 0;
    const { line } = await api<{ line: { id: string; version: number } }>(
      'admin',
      'POST',
      '/agency-invoice-lines',
      {
        id: randomUUID(),
        employerId: agencyIds.employer,
        week,
        workerId: agencyIds.worker,
        invoiceReference: `${text.agency.reference}-${week === lastWeek ? '0002' : '0001'}`,
        invoicedMinutes: week === lastWeek ? approved + 120 : approved,
      },
    );
    if (week === lastWeek) {
      open += 1;
      continue;
    }
    await api('admin', 'PUT', `/agency-invoice-lines/${line.id}/decision`, {
      version: line.version,
      decision: 'accepted',
      note: null,
      approvedMinutes: approved,
    });
  }
  return { lines: 2, open };
}

/**
 * Invoices to the house's homeowner (B3, ADR 0068): the company's seller details, the quotation's
 * two tax codes, two progress claims on the contract value with approved hours and a skip,
 * the second claim corrected by a credit note, a third claim left as a draft, and a draft that
 * bills two lines of the accepted quotation: part of the tiler's hours, and more tiles than were
 * quoted, which shows the advice, with a premium sheet that lacks one fact. Numbers are given once and in order; nothing is sent anywhere.
 * Returns the numbers given.
 */
async function invoices(codes: {
  readonly standard: string;
  readonly renovation: string;
}): Promise<{
  readonly issued: string[];
  readonly drafts: number;
  readonly quoted: readonly { quantityThousandths: number; billedThousandths: number }[];
  readonly premium: number;
}> {
  const wording = INVOICE_TEXT[language];
  await api('admin', 'PUT', '/invoice-settings', {
    version: null,
    sellerName: text.company,
    sellerAddress: wording.sellerAddress,
    sellerVatNumber: wording.vatNumber,
    sellerBankAccount: wording.bankAccount,
  });
  const { standard, renovation: reduced } = codes;

  const project = projectIds.house;
  const draft = async (): Promise<{ id: string; version: number }> => {
    const { invoice } = await api<{ invoice: { id: string; version: number } }>(
      'admin',
      'POST',
      '/invoices',
      {
        id: randomUUID(),
        projectId: project,
        billToName: text.customer,
        billToAddress: wording.customerAddress,
        paymentTermDays: 30,
      },
    );
    return invoice;
  };
  const line = async (
    invoice: { id: string; version: number },
    body: Record<string, unknown>,
  ): Promise<string> => {
    const added = await api<{ line: { id: string }; invoice: { version: number } }>(
      'admin',
      'POST',
      `/invoices/${invoice.id}/lines`,
      { id: randomUUID(), version: invoice.version, ...body },
    );
    invoice.version = added.invoice.version;
    return added.line.id;
  };
  const issue = async (invoice: { id: string; version: number }): Promise<string> => {
    const { invoice: issued } = await api<{ invoice: { number: string } }>(
      'admin',
      'POST',
      `/invoices/${invoice.id}/issue`,
      { version: invoice.version },
    );
    return issued.number;
  };
  const progress = (
    invoice: { id: string; version: number },
    claim: number,
    bp: number,
  ): Promise<string> =>
    line(invoice, {
      kind: 'progress',
      description: wording.progress[claim] ?? wording.progress[0],
      basisPoints: bp,
      taxCodeId: reduced,
    });

  const sources = await api<{
    weeks: {
      workerId: string;
      weekStart: string;
      approvedMinutes: number;
      billedMinutes: number;
    }[];
  }>('admin', 'GET', `/projects/${project}/billable`);
  const week = sources.weeks.find((w) => w.approvedMinutes - w.billedMinutes >= 120);
  if (week === undefined) throw new Error('no approved week at the house to bill');

  const issued: string[] = [];
  const first = await draft();
  await progress(first, 0, 2000);
  await line(first, {
    kind: 'labour',
    workerId: week.workerId,
    week: week.weekStart,
    minutes: Math.min(480, week.approvedMinutes - week.billedMinutes),
    unitPriceCents: 4_850,
    description: wording.labour,
    taxCodeId: reduced,
  });
  await line(first, {
    kind: 'other',
    description: wording.skip,
    quantityThousandths: 1_000,
    unit: 'piece',
    unitPriceCents: 32_500,
    taxCodeId: standard,
  });
  issued.push(await issue(first));

  const second = await draft();
  const claimed = await progress(second, 1, 2500);
  issued.push(await issue(second));
  const { invoice: credit } = await api<{ invoice: { id: string; version: number } }>(
    'admin',
    'POST',
    '/invoices',
    {
      id: randomUUID(),
      kind: 'credit-note',
      creditsInvoiceId: second.id,
      note: wording.creditNote,
    },
  );
  await line(credit, { kind: 'credit', creditsLineId: claimed });
  issued.push(await issue(credit));

  const third = await draft();
  const claim = await progress(third, 2, 1500);
  // The office confirmed the VAT treatment Flie suggests for an old home (BC10, ADR 0165).
  await api('admin', 'PUT', `/invoices/${third.id}/vat`, {
    version: third.version,
    rulesVersion: 1,
    lines: [{ lineId: claim, treatment: 'renovation', taxCodeId: reduced }],
  });

  type Quoted = {
    id: string;
    quotationRevision: number;
    description: string;
    quantityThousandths: number;
    billedThousandths: number;
    taxCodeId: string;
  };
  const quotedLines = async (): Promise<Quoted[]> =>
    (
      await api<{ quotationLines: Quoted[] }>('admin', 'GET', `/projects/${project}/billable`)
    ).quotationLines.filter((each) =>
      [text.quotation.tiler, text.quotation.tiles].includes(each.description),
    );
  const fourth = await draft();
  for (const each of await quotedLines())
    await line(fourth, {
      kind: 'fixed',
      quotationLineId: each.id,
      quotationRevision: each.quotationRevision,
      quantityThousandths: each.description === text.quotation.tiler ? 25_000 : 20_000,
      taxCodeId: each.taxCodeId,
    });
  // A renovation premium sheet on that draft (BC17, ADR 0088): the wall was insulated on the
  // outside, and the Rd value the region asks is still missing.
  const wall = await line(fourth, {
    kind: 'other',
    description: wording.wallInsulation,
    quantityThousandths: 60_000,
    unit: 'square-metre',
    unitPriceCents: 9_500,
    taxCodeId: reduced,
  });
  const { version: premium } = await api<{ version: number }>(
    'admin',
    'PUT',
    `/invoices/${fourth.id}/premium-sheet`,
    {
      version: 0,
      worksiteId: siteIds.bruges,
      applied: 'from-march-2026',
      applicantNamed: 'yes',
      worksDoneOn: addDays(today, -6),
      lines: {
        [wall]: {
          kind: 'wall-outside',
          values: {
            material: 'mineral',
            brand: wording.insulationBrand,
            type: 'WF-14',
            area: '60',
            thickness: '14',
            materialCost: '2400',
            placementCost: '3300',
          },
        },
      },
    },
  );
  return { issued, drafts: 2, quoted: await quotedLines(), premium };
}

/**
 * Safety qualifications (BC8, ADR 0039): Rijwoning Brugge requires basic safety training and
 * working at height, as the company's own choice. Dries holds both, his height training ending
 * in three weeks; one roofer's height training ended last month; the other roofer is exempt from
 * basic safety training with a reason from the decree and has no height training recorded, so
 * the plan warns for both roofers. The electrician holds first aid. Synthetic references only.
 *
 * Amendment of 5 December 2026: the site's supervisor recorded that Rijwoning Brugge is a
 * temporary or mobile construction site, so the site page shows that the royal decree asks for
 * basic safety training there, with its source. The roofer who starts in ten days is on the
 * site's crew from his first day with a height course and no basic safety training: site
 * information before the first day and training within a month of it, advice and not a gap. The
 * exempt roofer's ground comes from the decree and needs proof. Dries and the exempt roofer are
 * marked as PC 124 blue-collar workers, so the dossier shows Dries's refresher-due date and, for
 * the roofer, that the refresher is unknown: her decree ground is not one of art. 6 of the PC 124
 * agreement (Fable review, 7 December 2026).
 */
async function safety(): Promise<{
  records: number;
  warned: number;
  temporaryMobile: string;
  profiles: number;
}> {
  let records = 0;
  const add = async (key: PersonKey, body: Record<string, unknown>): Promise<void> => {
    await api('admin', 'POST', '/safety-qualifications', {
      id: randomUUID(),
      workerId: workerOf(key),
      ...body,
    });
    records += 1;
  };
  await api('admin', 'PUT', `/worksites/${siteIds.bruges}/safety-requirements`, {
    version: 0,
    kinds: ['basic-safety', 'work-at-height'],
  });
  const issuer = text.safety.issuer;
  for (const key of ['e1', 'e2', 'r1'] as const)
    await add(key, {
      kind: 'basic-safety',
      label: 'VCA (demo)',
      issuer,
      reference: `SYNTH-VCA-${key.toUpperCase()}`,
      obtainedOn: setupDate,
      validUntil: addDays(today, 900),
    });
  await add('e1', {
    kind: 'work-at-height',
    issuer,
    reference: 'SYNTH-H-E1',
    obtainedOn: setupDate,
    validUntil: addDays(today, 21),
  });
  await add('e2', {
    kind: 'work-at-height',
    issuer,
    reference: 'SYNTH-H-E2',
    obtainedOn: setupDate,
    validUntil: addDays(today, 600),
  });
  await add('r1', {
    kind: 'work-at-height',
    issuer,
    reference: 'SYNTH-H-R1',
    obtainedOn: addDays(setupDate, -1000),
    validUntil: addDays(today, -30),
  });
  await add('r2', {
    kind: 'basic-safety',
    obtainedOn: setupDate,
    exemptionReason: text.safety.exemption,
    exemptionGround: 'other-training',
  });
  await api('admin', 'PUT', `/workers/${workerOf('e1')}/safety-profile`, {
    pc124BlueCollar: true,
    sectorEntryOn: addDays(setupDate, -4000),
  });
  await api('admin', 'PUT', `/workers/${workerOf('r2')}/safety-profile`, {
    pc124BlueCollar: true,
    sectorEntryOn: null,
  });
  await add('el1', {
    kind: 'first-aid',
    issuer,
    reference: 'SYNTH-FA-EL1',
    obtainedOn: setupDate,
    validUntil: addDays(today, 400),
  });
  await api('sup1', 'PUT', `/worksites/${siteIds.bruges}/temporary-mobile`, { answer: 'yes' });
  const { workers } = await api<{ workers: { id: string; displayName: string }[] }>(
    'admin',
    'GET',
    '/workers',
  );
  const upcoming = workers.find((worker) => worker.displayName === text.upcomingWorker);
  if (upcoming === undefined) throw new Error('no upcoming roofer');
  const starts = addDays(today, 10);
  await api('admin', 'POST', `/worksites/${siteIds.bruges}/assignments`, {
    workerId: upcoming.id,
    siteRole: 'crew',
    startsOn: starts,
  });
  await api('admin', 'POST', '/safety-qualifications', {
    id: randomUUID(),
    workerId: upcoming.id,
    kind: 'work-at-height',
    issuer,
    reference: 'SYNTH-H-UP1',
    obtainedOn: setupDate,
    validUntil: addDays(today, 700),
  });
  records += 1;
  const site = await api<{
    crew: { qualifications: unknown[] }[];
    kinds: string[];
    temporaryMobile: string;
  }>('admin', 'GET', `/worksites/${siteIds.bruges}/safety`);
  const { profiles } = await api<{ profiles: unknown[] }>('admin', 'GET', '/safety');
  return {
    records,
    warned: site.kinds.length === 2 ? site.crew.length : 0,
    temporaryMobile: site.temporaryMobile,
    profiles: profiles.length,
  };
}

/**
 * Site permits (BC16, ADR 0036): a container on the road at the Mechelen flats that ends this
 * Friday while work is planned there next week, so the Plan shows the gap and the Overview
 * reminds the office; a scaffold in Ghent valid for weeks; a parking ban in Leuven, which the
 * other supervisor reads; and a planning permit in Ghent with the office's follow-up dates. The
 * crew of each site reads its permits on Today. Invented references only; nothing is requested
 * from any authority.
 */
async function sitePermits(): Promise<{ recorded: number; container: string }> {
  const {
    authority,
    containerConditions,
    scaffoldConditions,
    parkingConditions,
    planningLabel,
    planningConditions,
    signallingConditions,
  } = text.sitePermits;
  const permits: Record<string, unknown>[] = [
    {
      worksiteId: siteIds.mechelen,
      kind: 'container',
      reference: 'SYNTH-PERMIT-0001',
      validFrom: addDays(thisMonday, -14),
      validUntil: addDays(thisMonday, 4),
      conditions: containerConditions,
    },
    {
      worksiteId: siteIds.ghent,
      kind: 'scaffold',
      reference: 'SYNTH-PERMIT-0002',
      validFrom: addDays(thisMonday, -21),
      validUntil: addDays(today, 45),
      conditions: scaffoldConditions,
    },
    {
      worksiteId: siteIds.leuven,
      kind: 'parking-ban',
      reference: 'SYNTH-PERMIT-0003',
      validFrom: addDays(thisMonday, -7),
      validUntil: addDays(thisMonday, 20),
      conditions: parkingConditions,
    },
    // The signs on the same street need their own authorisation (ADR 0036 update of
    // 6 December 2026); the site page shows the regional note for its days.
    {
      worksiteId: siteIds.leuven,
      kind: 'signalling',
      reference: 'SYNTH-PERMIT-0005',
      validFrom: addDays(thisMonday, -7),
      validUntil: addDays(thisMonday, 20),
      conditions: signallingConditions,
      // Entered in GIPOD five weeks before the works (ADR 0036 amendment of 23 December 2026).
      gipodReference: 'SYNTH-GIPOD-0001',
      gipodEnteredOn: addDays(thisMonday, -42),
    },
    // A planning permit recorded as another kind, with the office's follow-up dates (ADR 0036
    // amendment of 5 December 2026); its crew reads it on Today with the note on keeping one.
    {
      worksiteId: siteIds.ghent,
      kind: 'other',
      label: planningLabel,
      // Granted by the municipal college, not the road authority: left out, as it is optional.
      authority: null,
      reference: 'SYNTH-PERMIT-0004',
      validFrom: addDays(thisMonday, -63),
      validUntil: addDays(thisMonday, 21 * 7),
      conditions: planningConditions,
      noticePostedOn: addDays(thisMonday, -60),
      mustStartBy: addDays(thisMonday, 96 * 7),
    },
  ];
  const ids: string[] = [];
  for (const permit of permits) {
    const id = randomUUID();
    ids.push(id);
    await api('admin', 'POST', '/site-permits', { id, authority, ...permit });
  }
  return { recorded: permits.length, container: ids[0] ?? '' };
}

/**
 * Permit reminders by e-mail (BC16, ADR 0052): the office turned them on, and the log shows the
 * container permit at the Mechelen flats reminded once, fourteen days before it ends. The demo
 * never sends e-mail, so the row is written as the mock provider would have answered; its page
 * says the list is invented. No address is stored. Vehicle paper reminders (BC45, ADR 0049
 * amendment of 7 December 2026) are turned on too, and van 1's certificate shows as reminded last
 * night, as the mock provider would have answered.
 */
async function permitReminders(
  container: string,
  van1: { paperId: string; vehicleId: string; validUntil: string },
): Promise<{ permits: number; papers: number }> {
  await api('admin', 'PUT', '/site-permit-settings', {
    emailReminders: true,
    vehiclePaperEmailReminders: true,
    version: 0,
  });
  const validUntil = addDays(thisMonday, 4);
  const at = `${addDays(validUntil, -14)}T03:17:00.000Z`;
  const sendKey = randomUUID();
  await executeSql('permit-reminders', [
    `INSERT INTO site_permit_reminders (id, permit_id, worksite_id, kind, valid_until, send_key, state, provider, provider_message_id, attempts, created_at, updated_at) VALUES ${row(randomUUID(), container, siteIds.mechelen, 'container', validUntil, sendKey, 'sent', 'mock', `mock-permit-reminder-${sendKey}`, 1, at, at)};`,
  ]);
  const log = await api<{ reminders: unknown[] }>('admin', 'GET', '/site-permit-reminders');
  const paperAt = `${today}T03:17:00.000Z`;
  const paperKey = randomUUID();
  await executeSql('vehicle-paper-reminders', [
    `INSERT INTO vehicle_paper_reminders (id, paper_id, vehicle_id, kind, valid_until, send_key, state, provider, provider_message_id, attempts, created_at, updated_at) VALUES ${row(randomUUID(), van1.paperId, van1.vehicleId, 'inspection-certificate', van1.validUntil, paperKey, 'sent', 'mock', `mock-vehicle-paper-reminder-${paperKey}`, 1, paperAt, paperAt)};`,
  ]);
  const paperLog = await api<{ reminders: unknown[] }>('admin', 'GET', '/vehicle-paper-reminders');
  return { permits: log.reminders.length, papers: paperLog.reminders.length };
}

/**
 * Prior notice and safety coordination per site (BC23, ADR 0046): the Bruges house, under
 * 500 m², gets roof work with a fall of 5 m or more over eight working days and one
 * subcontractor, starting in three weeks, with nothing done yet, so its page advises the notice
 * days and a coordinator before the start. The Ghent flats, from 500 m², have a notice and a
 * coordinator recorded, so both read as done. Leuven records the crew and duration but not the
 * risk activities, so its prior notice reads unknown; it started two weeks ago with a second
 * contractor and no coordinator recorded, so its page and the ready-to-start check show the coordinator as
 * a gap
 * (ADR 0046 amendment of 7 December 2026). Invented references only; nothing is sent.
 * Mechelen, with its roofer and electrician, has the administrator recorded as its coordinator
 * by a link to his member record (ADR 0046 amendment of 6 December 2026), so its supervisor
 * sees whom to contact.
 */
async function siteCoordination(): Promise<string[]> {
  const sites: [SiteKey, Record<string, unknown>][] = [
    [
      'bruges',
      {
        startsOn: addDays(today, 21),
        surface: 'under-500',
        annexV: false,
        riskActivities: ['burial-sinking-falling'],
        riskActivityDays: { 'burial-sinking-falling': 4 },
        workingDays: 8,
        peakWorkers: 4,
        contractors: 2,
      },
    ],
    [
      'ghent',
      {
        startsOn: addDays(thisMonday, -21),
        surface: '500-or-more',
        annexV: false,
        riskActivities: ['heavy-prefabricated'],
        workingDays: 120,
        peakWorkers: 12,
        manDays: 900,
        contractors: 4,
        noticeSentOn: addDays(thisMonday, -40),
        noticeReference: 'SYNTH-NOTICE-0001',
        coordinatorAppointedOn: addDays(thisMonday, -60),
        coordinatorCompany: text.coordinatorCompany,
      },
    ],
    // Under way for two weeks with a second contractor and no coordinator recorded: the site page
    // and the ready-to-start check show the gap (ADR 0046 amendment of 7 December 2026).
    [
      'leuven',
      { startsOn: addDays(thisMonday, -14), workingDays: 12, peakWorkers: 3, contractors: 2 },
    ],
    [
      'mechelen',
      {
        contractors: 3,
        coordinatorAppointedOn: addDays(thisMonday, -30),
        coordinatorMemberId: userOf('admin'),
      },
    ],
  ];
  const states: string[] = [];
  for (const [site, facts] of sites) {
    const saved = await api<{ version: number }>(
      'admin',
      'PUT',
      `/worksites/${siteIds[site]}/coordination`,
      { ...facts, version: 0 },
    );
    states.push(`${site}:${String(saved.version)}`);
  }
  return states;
}

/**
 * Risk assessments and toolbox talks as references (BC37, ADR 0089): Bruges has an assessment for
 * its roof work, Mechelen one whose own review day has come and a talk its supervisor held this
 * Monday or, on a Monday, today. Invented references; no copy, no names.
 */
async function safetyRecords(): Promise<number> {
  const lines: [PersonKey, SiteKey, Record<string, unknown>][] = [
    [
      'admin',
      'bruges',
      {
        kind: 'risk-assessment',
        subject: text.safetyRecords.roof,
        reference: 'SYNTH-RA-0001',
        doneOn: addDays(today, -7),
        reviewOn: addDays(today, 90),
      },
    ],
    [
      'admin',
      'mechelen',
      {
        kind: 'risk-assessment',
        subject: text.safetyRecords.stairs,
        reference: 'SYNTH-RA-0002',
        doneOn: addDays(today, -120),
        reviewOn: addDays(today, -2),
      },
    ],
    [
      supervisorOf.mechelen ?? 'admin',
      'mechelen',
      { kind: 'toolbox-talk', subject: text.safetyRecords.ladders, doneOn: thisMonday },
    ],
  ];
  for (const [as, site, line] of lines)
    await api(as, 'POST', `/worksites/${siteIds[site]}/safety-records`, {
      id: randomUUID(),
      ...line,
    });
  const kept = await api<{ records: unknown[] }>(
    'admin',
    'GET',
    `/worksites/${siteIds.mechelen}/safety-records`,
  );
  return kept.records.length;
}

/**
 * Money in and out (BC66, BC69, BC70 and BC77; ADRs 0133 to 0136): the first invoice moved fifty
 * days back, partly paid and reminded once; the flats' quotation to ask about today; the roofer's
 * invoice settled by its payment, the facade company's still open beside one; and a file for an
 * invented bankrupt customer. Invented days and amounts; nothing is sent, paid or claimed.
 */
async function officeMoney(): Promise<{
  readonly lateInvoices: number;
  readonly quotationsToAsk: number;
  readonly supplierInvoicesDue: number;
  readonly claimDays: readonly string[];
}> {
  const wording = INVOICE_TEXT[language];
  const { invoices: issued } = await api<{
    invoices: { id: string; number: string; dueOn: string | null; creditedCents: number }[];
  }>('admin', 'GET', '/customer-payments');
  const late = issued.find((invoice) => invoice.creditedCents === 0);
  if (late === undefined) throw new Error('no issued invoice to pay');
  await executeSql('late-invoice', [
    `UPDATE invoices SET issued_on = '${addDays(today, -50)}', due_on = '${addDays(today, -20)}'
     WHERE id = '${late.id}'`,
  ]);
  await api('admin', 'PUT', `/invoices/${late.id}/collection`, {
    customerKind: 'consumer',
    disputedSince: null,
    version: 0,
  });
  for (const entry of [
    { kind: 'payment', happenedOn: addDays(today, -18), amountCents: 250_000, channel: null },
    { kind: 'reminder', happenedOn: addDays(today, -7), amountCents: null, channel: 'electronic' },
  ])
    await api('admin', 'POST', `/invoices/${late.id}/payment-entries`, {
      id: randomUUID(),
      ...entry,
    });

  const { followUps } = await api<{ followUps: { revisionId: string; title: string }[] }>(
    'admin',
    'GET',
    '/quotation-follow-ups',
  );
  const waiting = followUps.find((each) => each.title === text.quotation.planTitle);
  if (waiting === undefined) throw new Error('no quotation without an answer');
  await api('admin', 'PUT', `/quotation-revisions/${waiting.revisionId}/follow-up`, {
    validUntil: addDays(today, 9),
    askAgainOn: today,
    lostReason: null,
    version: 0,
  });

  const { documents, payments } = await api<{
    documents: { id: string; number: string; openCents: number }[];
    payments: { paymentId: string; invoiceReference: string | null }[];
  }>('admin', 'GET', '/supplier-invoices-to-pay');
  const roofing = documents.find((each) => each.number === 'SYNTH-DAK-0002');
  const paid = payments.find((each) => each.invoiceReference === 'SYNTH-DAK-0002');
  if (roofing === undefined || paid === undefined) throw new Error('no roofer invoice to settle');
  await api('admin', 'POST', `/supplier-invoices/${roofing.id}/settlements`, {
    id: randomUUID(),
    paymentId: paid.paymentId,
    creditNoteId: null,
    paidOn: null,
    amountCents: roofing.openCents,
  });

  await api('admin', 'POST', '/bankruptcy-files', {
    id: randomUUID(),
    partyKind: 'customer',
    partyName: wording.bankruptCustomer,
    companyNumber: null,
    judgmentOn: addDays(today, -12),
    claimBy: addDays(today, 18),
    court: null,
    trustee: wording.trustee,
    enteredOn: null,
    reference: null,
    closedOn: null,
    lines: [
      {
        kind: 'work',
        invoiceId: null,
        description: wording.bankruptWork,
        amountCents: 184_000,
      },
      {
        kind: 'material',
        invoiceId: null,
        description: wording.bankruptMaterial,
        amountCents: null,
      },
    ],
  });
  return api('admin', 'GET', '/office-reminders');
}

/**
 * A request to name who drove the first van (BC60, ADR 0128), still to answer, and an answered
 * parking letter. Invented; the kind of offence, the place and an amount are never recorded.
 */
async function vehicleLetters(vehicleId: string): Promise<number> {
  const common = { vehicleId, holder: 'company', notifiedOn: null, workerId: null, closedOn: null };
  const letters = [
    {
      ...common,
      factsOn: addDays(today, -14),
      factsAt: '07:45',
      sender: 'federal',
      sentOn: addDays(today, -6),
      receivedOn: addDays(today, -3),
      reference: 'SYNTH-2026-0060',
      outcome: 'open',
      answeredOn: null,
    },
    {
      ...common,
      factsOn: addDays(today, -40),
      factsAt: '11:10',
      sender: 'parking-charge',
      sentOn: addDays(today, -30),
      receivedOn: addDays(today, -27),
      reference: 'SYNTH-2026-0061',
      outcome: 'passed-on',
      answeredOn: addDays(today, -25),
    },
  ];
  for (const letter of letters)
    await api('admin', 'POST', '/vehicle-letters', { id: randomUUID(), ...letter });
  return (await api<{ letters: unknown[] }>('admin', 'GET', '/vehicle-letters')).letters.length;
}

/**
 * The street and the house next to Mechelen, looked at before the work (BC54, ADR 0127), and a
 * scaffold on the neighbour's land whose notice is not sent yet. No photos, as the public demo
 * has no storage. All invented.
 */
async function siteCondition(): Promise<{ places: number; notices: number }> {
  const site = `/worksites/${siteIds.mechelen}`;
  const roundId = randomUUID();
  await api('admin', 'POST', `${site}/condition-rounds`, {
    id: roundId,
    kind: 'before',
    takenOn: addDays(today, -20),
    remarks: text.condition.remarks,
  });
  for (const place of text.condition.places)
    await api('admin', 'POST', `/condition-rounds/${roundId}/places`, {
      id: randomUUID(),
      ...place,
      interior: false,
    });
  await api('admin', 'POST', `${site}/access-notices`, {
    id: randomUUID(),
    address: text.condition.address,
    purpose: text.condition.purpose,
    fromOn: addDays(today, 21),
    untilOn: addDays(today, 32),
    area: text.condition.area,
    protection: text.condition.protection,
  });
  const read = await api<{ rounds: { places: unknown[] }[]; access: unknown[] }>(
    'admin',
    'GET',
    `${site}/condition`,
  );
  return { places: read.rounds[0]?.places.length ?? 0, notices: read.access.length };
}

/**
 * The register of equipment inspections (BC37, ADR 0111): Mechelen's hoist, inspected with remarks
 * and due again later, and a forklift whose report named a day that has passed. All invented.
 */
async function equipmentRegister(): Promise<number> {
  const lines = [
    {
      kind: 'lifting',
      equipment: text.equipment.hoist,
      identifier: 'SYNTH-HOIST-1',
      worksiteId: siteIds.mechelen,
      inspectedOn: addDays(today, -20),
      result: 'remarks',
      reference: 'SYNTH-EI-0001',
      nextOn: addDays(today, 70),
    },
    {
      kind: 'lifting',
      equipment: text.equipment.forklift,
      inspectedOn: addDays(today, -95),
      result: 'clear',
      reference: 'SYNTH-EI-0002',
      nextOn: addDays(today, -4),
    },
  ];
  for (const line of lines)
    await api('admin', 'POST', '/equipment-inspections', {
      id: randomUUID(),
      inspectedBy: text.equipment.inspector,
      ...line,
    });
  return (await api<{ inspections: unknown[] }>('admin', 'GET', '/equipment-inspections'))
    .inspections.length;
}

/**
 * Appliances in service (BC57, ADR 0116): a gas boiler at Mechelen, in Flanders, serviced and not
 * yet reported, and a heat pump whose CO2 equivalent nobody typed, so its leak checks stay
 * unknown, with a top-up whose reason is missing. A work order for a worker of the site is linked to
 * the heat pump, so that worker sees the technician's screen (ADR 0176). All invented.
 */
async function appliances(): Promise<number> {
  const add = async (appliance: object, visit: object): Promise<string> => {
    const id = randomUUID();
    await api('admin', 'POST', '/maintained-appliances', {
      id,
      worksiteId: siteIds.mechelen,
      ...appliance,
    });
    await api('admin', 'POST', `/maintained-appliances/${id}/visits`, {
      id: randomUUID(),
      companyNumber: 'SYNTH-COMPANY-1',
      ...visit,
    });
    return id;
  };
  await add(
    {
      kind: 'boiler',
      label: text.maintenance.boiler,
      identifier: 'SYNTH-BOILER-1',
      buildYear: 2021,
      fuel: 'gas',
      powerWatts: 24_000,
    },
    {
      kind: 'full-service',
      doneOn: addDays(today, -12),
      reference: 'SYNTH-CERT-0001',
      parts: text.maintenance.boilerParts,
    },
  );
  const heatPump = await add(
    {
      kind: 'heat-pump',
      label: text.maintenance.heatPump,
      refrigerant: 'R-32',
      gasGroup: 'hfc',
      chargeGrams: 1_600,
    },
    {
      kind: 'refrigerant-added',
      doneOn: addDays(today, -30),
      refrigerant: 'R-32',
      quantityGrams: 300,
      gasOrigin: 'new',
    },
  );
  let date = today;
  while (!isWorkday(date)) date = addDays(date, -1);
  const { workOrder } = await api<{ workOrder: { id: string; version: number } }>(
    'admin',
    'POST',
    `/worksites/${siteIds.mechelen}/work-orders`,
    { id: randomUUID(), title: text.maintenance.job, description: '', plannedOn: date },
  );
  await api('admin', 'POST', `/work-orders/${workOrder.id}/actions`, {
    mutationId: randomUUID(),
    action: 'assign',
    version: workOrder.version,
    workerId: workerOf('e4'),
  });
  await api('admin', 'PUT', `/maintained-appliances/${heatPump}/work-orders/${workOrder.id}`);
  return (await api<{ appliances: unknown[] }>('admin', 'GET', '/maintained-appliances')).appliances
    .length;
}

/**
 * A subcontractor in Mechelen who did not finish the roof (BC86, ADR 0146), with the notice sent and
 * a term that still runs. All invented. True once the list holds it.
 */
async function undelivered(): Promise<boolean> {
  const { parties } = await api<{
    parties: { kind: string; id: string; days: { date: string }[]; snags: { id: string }[] }[];
  }>('admin', 'GET', `/worksites/${siteIds.mechelen}/shortcoming-parties`);
  const party = parties.find((one) => one.kind === 'employer') ?? parties[0];
  if (party === undefined) return false;
  const id = randomUUID();
  await api('admin', 'POST', '/shortcomings', {
    id,
    worksiteId: siteIds.mechelen,
    employerId: party.kind === 'employer' ? party.id : null,
    orderId: party.kind === 'order' ? party.id : null,
    agreed: text.shortcoming.agreed,
    missing: text.shortcoming.missing,
    since: addDays(today, -6),
    days: party.days.slice(0, 2).map((day) => day.date),
    snagIds: party.snags.map((snag) => snag.id),
    sentOn: addDays(today, -2),
    sentHow: 'registered',
    termOn: addDays(today, 8),
  });
  const { files } = await api<{ files: { id: string }[] }>('admin', 'GET', '/shortcomings');
  return files.some((file) => file.id === id);
}

/**
 * Work that was handed over (BC64, BC65, BC68, BC76): the house accepted with a reservation under a
 * Breyne deposit whose first half was asked eighteen days ago, a leak on the archived site of a
 * finished project with a step that is late, and a consumer's maintenance contract that renews.
 * All invented. Counts what the Overview then names.
 */
async function afterHandover(): Promise<number> {
  await api('admin', 'PUT', `/projects/${projectIds.house}/acceptance`, {
    version: 0,
    contractOn: addDays(today, -700),
    singleAcceptance: false,
    provisionalOn: addDays(today, -325),
    reserved: true,
    reservations: text.afterHandover.reservation,
    finalOn: null,
    guaranteeEndsOn: addDays(today, 40),
  });
  // The garden was accepted on its own, on paper: a drawing would need a key the demo lacks.
  await api('admin', 'POST', `/projects/${projectIds.house}/acceptance-records`, {
    id: randomUUID(),
    part: text.afterHandover.phase,
    kind: 'provisional',
    acceptedOn: addDays(today, -300),
    outcome: 'without',
  });
  const heldId = randomUUID();
  await api('admin', 'POST', '/held-amounts', {
    id: heldId,
    projectId: projectIds.house,
    side: 'ours',
    party: text.afterHandover.buyer,
    form: 'bank-guarantee',
    amountCents: 1_250_000,
    rule: 'breyne',
    reference: 'SYNTH-BANK-1',
    heldOn: addDays(today, -700),
  });
  await api('admin', 'POST', `/held-amounts/${heldId}/releases`, {
    id: randomUUID(),
    part: 'provisional',
    amountCents: 625_000,
    askedOn: addDays(today, -18),
  });
  await api('admin', 'POST', '/after-sales', {
    id: randomUUID(),
    worksiteId: siteIds.mons,
    reportedOn: addDays(today, -9),
    reportedBy: text.afterHandover.customer,
    description: text.afterHandover.leak,
    basis: 'undecided',
    state: 'waiting',
    nextStep: text.afterHandover.nextStep,
    nextBy: addDays(today, -1),
    employerId: employerIds.roofer,
  });
  await api('admin', 'POST', '/maintenance-contracts', {
    id: randomUUID(),
    worksiteId: siteIds.mechelen,
    label: text.afterHandover.contract,
    reference: 'SYNTH-CONTRACT-1',
    customer: text.afterHandover.customer,
    customerKind: 'consumer',
    startsOn: addDays(today, -300),
    endsOn: addDays(today, 64),
    renewalMonths: 12,
    objectBy: addDays(today, 34),
    noticeMonths: 2,
    billingMonths: 3,
    priceCents: 18_000,
    // One yearly visit, a month early: it falls in about five weeks and is not planned yet (ADR 0181).
    visitMonths: 11,
  });
  // Five hundred euro the customer holds on an invoice (BC68, ADR 0172).
  const { invoices: issued } = await api<{
    invoices: { id: string; billToName: string; creditedCents: number }[];
  }>('admin', 'GET', '/customer-payments');
  const heldOn = issued.find(
    (invoice) => invoice.creditedCents === 0 && invoice.billToName === text.customer,
  );
  if (heldOn === undefined) throw new Error('no issued invoice to hold money on');
  await api('admin', 'POST', '/held-amounts', {
    id: randomUUID(),
    projectId: projectIds.house,
    side: 'ours',
    party: text.customer,
    form: 'money',
    amountCents: 50_000,
    rule: 'contract',
    condition: text.afterHandover.reservation,
    invoiceId: heldOn.id,
    heldOn: addDays(today, -18),
  });
  const reminders = await api<{
    ending: { guarantees: unknown[] };
    afterSales: unknown[];
    held: unknown[];
    contracts: unknown[];
  }>('admin', 'GET', '/handover-reminders');
  const { ending, afterSales, held, contracts } = reminders;
  return ending.guarantees.length + afterSales.length + held.length + contracts.length;
}

/**
 * Energy evidence of the flats project (BC62, ADR 0117): insulation with a product, a thickness
 * and the first record Flie offers, and glazing with nothing, which the sheet names. True once kept.
 */
async function energyEvidence(): Promise<boolean> {
  const path = `/projects/${projectIds.flats}/energy-evidence`;
  const { records } = await api<{
    records: { kind: string; recordId: string; line: number }[];
  }>('admin', 'GET', path);
  const links = records
    .filter((record) => record.kind === 'delivery')
    .slice(0, 1)
    .map(({ kind, recordId, line }) => ({ kind, recordId, line }));
  const { file } = await api<{ file: { parts: { links: unknown[] }[] } }>('admin', 'PUT', path, {
    version: 0,
    askedOn: addDays(today, -3),
    givenOn: null,
    parts: [
      { part: 'insulation', product: text.maintenance.product, thicknessMm: 100, links },
      { part: 'glazing' },
    ],
  });
  return file.parts[0]?.links.length === 1;
}

/**
 * Hazardous products (BC49, ADR 0114): a foam with diisocyanates and a primer nobody checked yet,
 * both used in Mechelen, where one of the crew has the training. The names and links are invented.
 */
async function hazardousProducts(): Promise<number> {
  const foam = randomUUID();
  const primer = randomUUID();
  await api('admin', 'POST', '/hazardous-products', {
    id: foam,
    name: text.products.foam,
    supplier: text.products.supplier,
    sheetUrl: 'https://supplier.example.invalid/pu-foam',
    sheetOn: addDays(today, -200),
    sheetLanguage: language,
    diisocyanates: 'yes',
    transportLine: text.office.transportLine,
  });
  await api('admin', 'POST', '/hazardous-products', {
    id: primer,
    name: text.products.primer,
    supplier: null,
    sheetUrl: null,
    sheetOn: null,
    sheetLanguage: null,
    diisocyanates: 'unknown',
  });
  for (const product of [foam, primer])
    await api('admin', 'PUT', `/worksites/${siteIds.mechelen}/products/${product}`, {
      workOrderId: null,
      deliveryId: null,
    });
  await api('admin', 'POST', '/safety-qualifications', {
    id: randomUUID(),
    workerId: workerOf('e3'),
    kind: 'diisocyanate-training',
    trainingLevel: 'general',
    issuer: text.safety.issuer,
    reference: 'SYNTH-DI-E3',
    obtainedOn: addDays(today, -300),
    validUntil: addDays(today, 1500),
  });
  return (
    await api<{ products: unknown[] }>('sup1', 'GET', `/worksites/${siteIds.mechelen}/products`)
  ).products.length;
}

/**
 * The office's registers (ADRs 0137 to 0140): a policy, a lease to give notice on, a yearly task
 * and a tick; a hired digger due back soon and an own drill; a harness and a key handed over; a
 * theft to report, without photos; and what is on board of a van, one product without its
 * transport line. All invented. Returns how many lines ask for a look.
 */
async function officeRegisters(vehicleId: string): Promise<number> {
  const words = text.office;
  const add = async (path: string, line: object): Promise<string> => {
    const id = randomUUID();
    await api('admin', 'POST', path, { id, ...line });
    return id;
  };
  const renewedId = await add('/company-papers', {
    kind: 'insurance',
    name: words.policy,
    otherParty: words.insurer,
    startsOn: addDays(today, -530),
    endsOn: addDays(today, -166),
  });
  for (const sentTo of [words.architect, words.bank])
    await add('/company-paper-copies', {
      paperId: renewedId,
      sentTo,
      sentOn: addDays(today, -520),
    });
  const paperId = await add('/company-papers', {
    kind: 'insurance',
    name: words.policy,
    otherParty: words.insurer,
    reference: 'SYNTH-POLICY-1',
    startsOn: addDays(today, -165),
    endsOn: addDays(today, 200),
    noticeBy: addDays(today, 110),
    keptAt: words.binder,
    replacesId: renewedId,
  });
  await add('/company-paper-copies', {
    paperId,
    sentTo: words.architect,
    sentOn: addDays(today, -160),
  });
  await add('/company-papers', {
    kind: 'lease',
    name: words.lease,
    otherParty: words.lessor,
    reference: 'SYNTH-LEASE-1',
    endsOn: addDays(today, 195),
    noticeBy: addDays(today, 12),
    keptAt: words.binder,
  });
  const year = Number(today.slice(0, 4));
  await add('/office-tasks', { name: words.task, dueDay: 30, dueMonth: 6, firstYear: year });
  await add('/office-ticks', {
    year,
    line: 'replacement-days',
    outcome: 'done',
    doneOn: addDays(today, -6),
    proof: words.binder,
  });
  await add('/tools', {
    kind: 'machine',
    name: words.digger,
    identifier: 'SYNTH-DIGGER-1',
    ownership: 'hired',
    owner: words.hirer,
    worksiteId: siteIds.mechelen,
    placedOn: addDays(today, -9),
    hiredOn: addDays(today, -9),
    hireEndsOn: addDays(today, 4),
    dayCostCents: 14_500,
    conformity: 'yes',
    conformityPlace: words.binder,
  });
  const toolId = await add('/tools', {
    kind: 'tool',
    name: words.drill,
    identifier: 'SYNTH-DRILL-1',
    ownership: 'own',
    worksiteId: siteIds.mechelen,
    placedOn: addDays(today, -30),
    conformity: 'unknown',
  });
  // It went to the van last week, so the page shows where it was (ADR 0138).
  await api('admin', 'PUT', `/tools/${toolId}`, {
    version: 1,
    kind: 'tool',
    name: words.drill,
    identifier: 'SYNTH-DRILL-1',
    ownership: 'own',
    vehicleId,
    placedOn: addDays(today, -7),
    conformity: 'unknown',
  });
  const handed = { workerId: workerOf('e3'), quantity: 1, givenOn: addDays(today, -60) };
  await add('/worker-items', { ...handed, kind: 'protective', name: words.harness });
  await add('/worker-items', { ...handed, kind: 'key', name: words.key, identifier: 'SYNTH-K7' });
  await add('/damage-files', {
    kind: 'theft',
    happenedOn: addDays(today, -2),
    place: words.place,
    description: words.theft,
    worksiteId: siteIds.mechelen,
    toolId,
    paperId,
    policeReference: 'SYNTH-PV-1',
    reportBy: addDays(today, 6),
    estimatedCents: 118_000,
  });
  const { products } = await api<{ products: { id: string }[] }>(
    'admin',
    'GET',
    '/hazardous-products',
  );
  for (const [index, product] of products.entries())
    await add('/vehicle-loads', {
      vehicleId,
      productId: product.id,
      packages: 6 - index * 4,
      amountThousandths: 750 + index * 4250,
      unit: 'l',
      countedOn: addDays(today, -3),
    });
  // What the van cost (BC45, ADR 0215): invented invoices.
  for (const [kind, daysAgo, amountCents, reading, entry = 'cost'] of [
    ['insurance', 150, 78_000, null],
    ['service', 60, 31_250, 41_180],
    ['fuel', 30, 9_140, 42_010],
    ['fuel', 9, 8_875, 42_760],
    // A credit note of the garage.
    ['service', 45, 4_500, null, 'credit'],
  ] as const)
    await add('/vehicle-costs', {
      vehicleId,
      kind,
      entry,
      costOn: addDays(today, -daysAgo),
      amountCents,
      reading,
      note: 'SYNTH-INV',
    });
  // An own yard over three Flemish limits, its dates and fire file (BC100, BC120), and the pay days
  // the office follows, with a payment plan (BC105). No tick on a line's own day: the snapshot
  // moves every date by the same number of days, and a line has fixed days of the month.
  const notificationId = await add('/company-papers', {
    kind: 'permit',
    name: words.notification,
    reference: 'SYNTH-OMV-1',
    startsOn: addDays(today, -700),
    keptAt: words.binder,
  });
  const premiseId = await add('/own-premises', {
    name: words.yard,
    region: 'flanders',
    paperId: notificationId,
    vehicleCount: 5,
    dieselKg: 1_000,
    dieselFlame: 'yes',
    gasLitres: 330,
    smallPacks: 35,
  });
  for (const [kind, lastAgo, nextIn] of [
    ['tank', 1_075, 20],
    ['extinguishers', 295, 70],
    ['electricity', 900, 925],
  ] as const)
    await add('/premise-checks', {
      premiseId,
      kind,
      lastOn: addDays(today, -lastAgo),
      nextOn: addDays(today, nextIn),
    });
  for (const part of ['risk-analysis', 'evacuation-plan', 'equipment-list'])
    await add('/fire-parts', {
      premiseId,
      part,
      keptAt: words.binder,
      updatedOn: addDays(today, -295),
    });
  await add('/fire-parts', { premiseId, part: 'derogations', notForUs: words.noDerogation });
  await add('/fire-drills', {
    premiseId,
    heldOn: addDays(today, -240),
    minutes: 4,
    people: 12,
    findings: words.drillFindings,
  });
  for (const line of ['advance', 'stamps'])
    await add('/pay-lines', { line, firstOn: addDays(today, 1) });
  for (const days of [5, 35, 66])
    await add('/pay-days', { kind: 'plan', dueOn: addDays(today, days), amountCents: 62_500 });
  // The prevention service's bill (BC107), the work rules (BC108) and quartz dust (BC94), invented.
  await add('/prevention-service-years', {
    year,
    tariffGroup: 5,
    rateCents: 12_000,
    billedCents: 138_000,
    invoiceNumber: 'SYNTH-PREV-1',
    ownAdviser: 'no',
    visitedOn: addDays(today, -90),
  });
  for (const [item, answer] of [
    ['review', 'yes'],
    ['works-council', 'no'],
    ['sick-contact', 'no'],
  ])
    await add('/work-rules-items', { item, answer, checkedOn: addDays(today, -20) });
  await add('/work-rules-changes', {
    name: words.rulesChange,
    procedure: 'posting',
    postedOn: addDays(today, -6),
    remarks: null,
    startsOn: null,
    sentOn: null,
    handedOn: null,
  });
  await add('/work-rules-copies', { worksiteId: siteIds.mechelen, placedOn: addDays(today, -40) });
  await add('/dust-kinds', {
    kind: 'quartz',
    work: words.dustWork,
    water: 'yes',
    extraction: 'yes',
    vacuum: 'yes',
    mask: 'ffp3',
    analysisOn: addDays(today, -340),
  });
  await add('/safety-qualifications', {
    workerId: workerOf('e3'),
    kind: 'dust-instruction',
    obtainedOn: addDays(today, -120),
    validUntil: addDays(today, 244),
  });
  // Its tachograph, to download again within days (BC119, ADR 0248).
  await api('admin', 'PUT', `/vehicles/${vehicleId}/tachograph`, {
    needed: true,
    downloadedOn: addDays(today, -56),
    inspectedOn: addDays(today, -300),
    version: 0,
  });
  // A second drill that stayed on the site in the Netherlands (BC122, ADR 0249).
  const { worksites } = await api<{ worksites: { id: string; country: string }[] }>(
    'admin',
    'GET',
    '/worksites',
  );
  await add('/equipment-abroad', {
    number: 1,
    worksiteId: worksites.find(({ country }) => country === 'NL')?.id ?? null,
    leftOn: addDays(today, -14),
    country: 'NL',
    recipient: text.abroad.address,
    name: words.drill,
    identifier: 'SYNTH-DRILL-2',
    quantity: 1,
    valueCents: 42_000,
  });
  const due = await api<Record<'papers' | 'tools' | 'damage' | 'premises', number>>(
    'admin',
    'GET',
    '/office-due',
  );
  return due.papers + due.tools + due.damage + due.premises;
}

/**
 * Waste removals in Mechelen (BC52, ADR 0115): a container of rubble with its receipt, and a van
 * load of timber whose receipt has not come. Every company named is invented.
 */
async function wasteRemovals(): Promise<number> {
  const missing = {
    description: null,
    wasteCode: null,
    kilograms: null,
    transportMode: null,
    collectorRole: null,
    collectorName: null,
    collectorAddress: null,
    collectorNumber: null,
    destinationName: null,
    destinationAddress: null,
    destinationNumber: null,
    processing: null,
    documentKind: null,
    documentNumber: null,
    paperPlace: null,
    supplierInvoiceId: null,
  };
  const record = (line: object): Promise<unknown> =>
    api('sup1', 'POST', `/worksites/${siteIds.mechelen}/waste-removals`, {
      id: randomUUID(),
      ...missing,
      ...line,
    });
  await record({
    removedOn: addDays(today, -18),
    stream: 'rubble',
    description: text.waste.rubble,
    wasteCode: '170107',
    kilograms: 6400,
    carrier: 'collector',
    transportMode: 'road',
    collectorRole: 'collector',
    collectorName: text.waste.collector,
    collectorAddress: text.waste.address,
    destinationName: text.waste.destination,
    destinationAddress: text.waste.address,
    processing: 'recycling',
    documentKind: 'receipt',
    documentNumber: 'SYNTH-W-0001',
    paperPlace: text.waste.paperPlace,
  });
  await record({
    removedOn: addDays(today, -5),
    stream: 'wood',
    description: text.waste.timber,
    kilograms: 350,
    carrier: 'own',
    destinationName: text.waste.destination,
  });
  return (
    await api<{ removals: { documentKind: string | null }[] }>(
      'admin',
      'GET',
      `/worksites/${siteIds.mechelen}/waste-removals`,
    )
  ).removals.filter((removal) => removal.documentKind === null).length;
}

/**
 * Whether the ready-to-start check reads Leuven's facts, so the browser shows its coordinator gap
 * (ADR 0046 amendment of 7 December 2026), on today or tomorrow, whichever plans the site; true
 * when neither does, as on a weekend.
 */
async function coordinationGap(): Promise<boolean> {
  for (const date of [today, addDays(today, 1)]) {
    const answer = await api<{
      shifts: { worksiteId: string }[];
      coordination: {
        worksiteId: string;
        contractors: number | null;
        coordinatorAppointedOn: string | null;
        noticeReference?: unknown;
      }[];
    }>('admin', 'GET', `/ready-check?date=${date}`);
    if (!answer.shifts.some((shift) => shift.worksiteId === siteIds.leuven)) continue;
    return answer.coordination.some(
      (facts) =>
        facts.worksiteId === siteIds.leuven &&
        facts.contractors === 2 &&
        facts.coordinatorAppointedOn === null &&
        !('noticeReference' in facts),
    );
  }
  return true;
}

async function regionsAndScope(): Promise<number> {
  let recorded = 0;
  for (const [site, region] of Object.entries(SITE_REGION) as [SiteKey, string][]) {
    const current = await api<{ version: number }>('admin', 'GET', `/worksites/${siteIds[site]}`);
    await api('admin', 'PATCH', `/worksites/${siteIds[site]}`, {
      region,
      version: current.version,
    });
    recorded++;
  }
  const { projects } = await api<{ projects: { id: string; version: number }[] }>(
    'admin',
    'GET',
    '/projects',
  );
  for (const [key, scope] of Object.entries(PROJECT_SCOPE) as [
    ProjectKey,
    Record<string, unknown>,
  ][]) {
    const current = projects.find((project) => project.id === projectIds[key]);
    if (current === undefined) throw new Error(`Project ${key} is missing.`);
    await api('admin', 'PATCH', `/projects/${current.id}`, { ...scope, version: current.version });
    recorded++;
  }
  return recorded;
}

/**
 * Yesterday's obligations kept as evidence (BC1, ADR 0025 amendment). At the school, CIaO for
 * cleaning was required; the administrator kept it and recorded it as confirmed with a
 * synthetic reference. At Gent the CIAW result was kept, and afterwards the declaration's amount
 * was corrected, so the kept result stays as it was and shows as stale.
 */
async function keptEvidence(
  declared: ReadonlyMap<SiteKey, { id: string; version: number }>,
): Promise<number> {
  const yesterday = addDays(today, -1);
  const keep = (
    site: SiteKey,
    obligation: string,
  ): Promise<{ kept: { id: string; version: number } }> =>
    api<{ kept: { id: string; version: number } }>('admin', 'POST', '/compliance/evidence', {
      id: randomUUID(),
      worksiteId: siteIds[site],
      date: yesterday,
      obligation,
    });
  const school = await keep('leuven', 'attendance-ciao-cleaning');
  await api('admin', 'POST', `/compliance/evidence/${school.kept.id}/status`, {
    mutationId: randomUUID(),
    version: school.kept.version,
    status: 'confirmed',
    reference: 'SYNTH-0001',
  });
  await keep('ghent', 'attendance-ciaw');
  const ghent = declared.get('ghent');
  if (ghent === undefined) throw new Error('Gent has no declaration to correct.');
  await api('admin', 'DELETE', `/declarations/${ghent.id}`, { version: ghent.version });
  await api('admin', 'POST', `/worksites/${siteIds.ghent}/declarations`, {
    activity: 'construction',
    amountExclVatEur: 760_000,
    declarationReference: 'SYNTHDEM00004',
    startsOn: weeks[0],
    endsOn: null,
  });
  return 2;
}

/**
 * The homeowner of the house renovation follows it as a customer (BC18, ADR 0029): a visit
 * done last week, a confirmed visit with what to prepare that the office moved, and a planned
 * visit she does not see yet. She said she can't be there on the moved day, and the office has
 * not handled it. No invitation is created, so a snapshot carries no token that could be used.
 */
async function customerVisits(): Promise<number> {
  const customerId = randomUUID();
  await api('admin', 'POST', '/customers', {
    id: customerId,
    displayName: text.customer,
    email: text.homeowner.email,
  });
  await api('admin', 'POST', `/customers/${customerId}/projects`, {
    id: randomUUID(),
    projectId: projectIds.house,
    startsOn: weeks[0],
    endsOn: null,
  });
  interface Visit {
    readonly id: string;
    readonly version: number;
  }
  const add = (
    date: string,
    window: string,
    prepareNote: string,
    state: 'planned' | 'confirmed',
  ): Promise<Visit> =>
    api<Visit>('admin', 'POST', `/projects/${projectIds.house}/visits`, {
      id: randomUUID(),
      worksiteId: siteIds.bruges,
      date,
      window,
      prepareNote,
      state,
    });
  const act = (visit: Visit, action: Record<string, unknown>): Promise<Visit> =>
    api<Visit>('admin', 'POST', `/visits/${visit.id}/actions`, {
      mutationId: randomUUID(),
      expectedVersion: visit.version,
      action,
    });

  const past = await add(addDays(lastWeek, 1), 'morning', text.homeowner.done, 'confirmed');
  await act(past, { type: 'done' });
  const first = workdayFrom(addDays(today, 7));
  const moved = await add(first, 'morning', text.homeowner.prepare, 'confirmed');
  await act(moved, { type: 'move', date: workdayFrom(addDays(first, 1)), window: 'afternoon' });
  await add(workdayFrom(addDays(today, 14)), 'day', text.homeowner.planned, 'planned');

  // The customer's own session, as after accepting an invitation; never part of a snapshot.
  const signedIn = await fetch(`${base}/api/v1/dev/customer-sign-in`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
    body: JSON.stringify({ customerId }),
  });
  if (signedIn.status !== 204)
    throw new Error(`customer sign-in answered ${String(signedIn.status)}`);
  const flagged = await fetch(`${base}/api/v1/customer/visits/${moved.id}/flags`, {
    method: 'POST',
    headers: {
      cookie: (signedIn.headers.get('set-cookie') ?? '').split(';')[0] ?? '',
      'content-type': 'application/json',
      'sec-fetch-site': 'same-origin',
    },
    body: JSON.stringify({ id: randomUUID(), note: text.homeowner.cantBeThere }),
  });
  if (flagged.status !== 201) throw new Error(`the flag answered ${String(flagged.status)}`);

  // A former customer whose access ended last week. The nightly run deactivates such a customer;
  // the script does it directly, so an administrator can try Export data and Erase on them.
  const formerId = randomUUID();
  const former = await api<{ version: number }>('admin', 'POST', '/customers', {
    id: formerId,
    displayName: text.formerCustomer.name,
    email: text.formerCustomer.email,
  });
  await api('admin', 'POST', `/customers/${formerId}/projects`, {
    id: randomUUID(),
    projectId: projectIds.house,
    startsOn: weeks[0],
    endsOn: addDays(lastWeek, 4),
  });
  await api('admin', 'POST', `/customers/${formerId}/deactivate`, {
    expectedVersion: former.version,
  });
  return 3;
}

/**
 * Extra work and the handover file for the homeowner (BC10, BC18, BC40, ADRs 0163 and 0164): one
 * extra approved on paper, one waiting for an answer in the customer area, and a first version of
 * the handover file, as the office's page would assemble it. Nothing is sent to anyone.
 */
async function customerApprovals(taxCodeId: string): Promise<{ extras: string; shares: number }> {
  const { customers } = await api<{ customers: { id: string; displayName: string }[] }>(
    'admin',
    'GET',
    '/customers',
  );
  const customerId = customers.find((each) => each.displayName === text.customer)?.id ?? null;
  const extra = async (title: string, unitPriceCents: number): Promise<string> => {
    const id = randomUUID();
    const revisionId = randomUUID();
    await api('admin', 'POST', '/quotations', {
      id,
      revisionId,
      projectId: projectIds.house,
      title,
    });
    await api('admin', 'PUT', `/quotation-revisions/${revisionId}`, {
      version: 1,
      lines: [
        {
          id: randomUUID(),
          kind: 'other',
          description: title,
          quantityThousandths: 1_000,
          unit: 'lump-sum',
          unitPriceCents,
          unitCostCents: Math.round(unitPriceCents * 0.7),
          taxCodeId,
        },
      ],
    });
    await api('admin', 'PUT', `/quotation-revisions/${revisionId}/state`, {
      version: 2,
      state: 'in-review',
    });
    await api('admin', 'PUT', `/quotations/${id}/extra`, { version: 0, customerId });
    return revisionId;
  };
  const approved = await extra(text.quotation.extraApproved, 28_500);
  const { answers } = await api<{ answers: { way: string }[] }>(
    'admin',
    'PUT',
    `/quotation-revisions/${approved}/approval`,
    { version: 3, answeredOn: addDays(today, -1), reference: text.quotation.extraPaper },
  );
  await extra(text.quotation.extraWaiting, 64_000);

  await api('admin', 'POST', `/projects/${projectIds.house}/certificates`, {
    id: randomUUID(),
    kind: 'electrical-inspection',
    state: 'present',
    reference: 'SYNTH-ELEC-02',
    issuer: 'Inspection body (demo)',
  });
  const line = (key: string, state: string, detail = ''): Record<string, unknown> => ({
    section: 'certificates',
    key,
    name: key,
    state,
    detail,
  });
  const shared = await api<{ number: number }>(
    'admin',
    'POST',
    `/projects/${projectIds.house}/handover-shares`,
    {
      id: randomUUID(),
      sections: ['certificates'],
      lines: [
        line('electrical-inspection', 'present', 'SYNTH-ELEC-02 · Inspection body (demo)'),
        ...[
          'gas-installer',
          'gas-inspection',
          'energy-performance',
          'airtightness',
          'asbestos',
          'demolition',
        ].map((kind) => line(kind, 'not-recorded')),
      ],
    },
  );
  return { extras: answers.map((each) => each.way).join(), shares: shared.number };
}

/**
 * Crew messages (BC20, ADR 0034): the school site's supervisor sends today's crew a safety note
 * in the demo's language with a version in the other one, typed as a person would, and asks
 * them to confirm; one worker has confirmed in the other language. The administrator sends the
 * house's crew an instruction for tomorrow without a translation. Returns the recipients of the
 * safety note.
 */
async function crewMessages(): Promise<number> {
  const other: DemoLanguage = language === 'nl' ? 'fr' : 'nl';
  interface Sent {
    readonly id: string;
    readonly recipients: readonly { readonly workerId: string }[];
  }
  const note = await api<Sent>('sup2', 'POST', `/worksites/${siteIds.leuven}/crew-messages`, {
    id: randomUUID(),
    date: today,
    kind: 'safety',
    originalLanguage: language,
    body: CREW_MESSAGES[language].safety,
    requiresConfirmation: true,
    translations: [{ language: other, body: CREW_MESSAGES[other].safety }],
  });
  await api('e6', 'POST', `/me/crew-messages/${note.id}/confirm`, { language: other });
  await api('admin', 'POST', `/worksites/${siteIds.bruges}/crew-messages`, {
    id: randomUUID(),
    date: addDays(today, 1),
    kind: 'instruction',
    originalLanguage: language,
    body: CREW_MESSAGES[language].instruction,
    requiresConfirmation: false,
    translations: [],
  });
  return note.recipients.length;
}

/**
 * The site diary (BC7, ADR 0051): the Mechelen flats' supervisor writes the weather and a note
 * for the two last working days before today, where the crew recorded time. The rest of each
 * day's diary is assembled in the browser from what the generator already recorded. Returns the
 * number of entries written.
 */
async function siteDiary(): Promise<number> {
  const days: string[] = [];
  for (let day = addDays(today, -1); days.length < 2; day = addDays(day, -1)) {
    if (isWorkday(day)) days.push(day);
  }
  for (const [index, date] of days.entries()) {
    const entry = DIARY_NOTES[language][index];
    if (entry === undefined) throw new Error('Two demo diary notes expected.');
    await api('sup1', 'PUT', `/worksites/${siteIds.mechelen}/diary`, {
      date,
      version: 0,
      weather: entry.weather,
      note: entry.note,
      // The frost day's tick list (BC37), as the foreman left it.
      ...(entry.weather === 'frost'
        ? { dayMark: 'cold', measures: ['heating', 'heating-on', 'warm-drinks'] }
        : {}),
    });
  }
  return days.length;
}

/**
 * A weather stop (BC6, ADR 0091) on the last working day before today at the Mechelen flats: the
 * supervisor stopped the crew for rain at 10:00, kept them under shelter and let them resume at
 * 10:45. Everyone stayed, so the time counts as worked and no hours are lost.
 */
async function weatherStop(): Promise<{ workers: number; resumed: boolean }> {
  let date = addDays(today, -1);
  while (!isWorkday(date)) date = addDays(date, -1);
  const stop = await api<{ id: string; workers: readonly unknown[] }>(
    'sup1',
    'POST',
    `/worksites/${siteIds.mechelen}/weather-stops`,
    {
      id: randomUUID(),
      date,
      weather: 'rain',
      stoppedAt: instant(date, 10 * 60),
      keptAvailable: true,
    },
  );
  const resumed = await api<{ resumedAt: string | null }>(
    'sup1',
    'POST',
    `/weather-stops/${stop.id}/actions`,
    {
      mutationId: randomUUID(),
      action: 'resume',
      version: 1,
      resumedAt: instant(date, 10 * 60 + 45),
    },
  );
  return { workers: stop.workers.length, resumed: resumed.resumedAt !== null };
}

/**
 * Snags at the Bruges house's handover (BC19): one open for the roofer, to be ready within a week, one fixed and waiting
 * for acceptance, one accepted. Recorded by the administrator, who may act on every site, so the
 * list does not depend on who works there today. No photos: the public demo has no storage.
 */
async function snags(): Promise<number> {
  interface Recorded {
    readonly id: string;
    readonly version: number;
  }
  const site = siteIds.bruges;
  const recorded: Recorded[] = [];
  for (const [index, item] of SNAGS[language].entries()) {
    const body = {
      id: randomUUID(),
      location: item.location,
      description: item.description,
      responsibleEmployerId: index === 0 ? employerIds.roofer : employerIds.own,
      fixBy: index === 0 ? addDays(today, 6) : null,
    };
    recorded.push(await api<Recorded>('admin', 'POST', `/worksites/${site}/snags`, body));
  }
  const act = (id: string, action: string, version: number): Promise<unknown> =>
    api('admin', 'POST', `/snags/${id}/actions`, { mutationId: randomUUID(), action, version });
  const [, fixed, accepted] = recorded;
  if (fixed === undefined || accepted === undefined) throw new Error('Three demo snags expected.');
  await act(fixed.id, 'fix', fixed.version);
  await act(accepted.id, 'fix', accepted.version);
  await act(accepted.id, 'accept', accepted.version + 1);
  return recorded.length;
}

/**
 * Ground works at the Bruges house (BC27, ADR 0066): a drain trench for a worker who is at the
 * house, marked by the office as mechanical ground works with an invented plan request reference,
 * the day it was requested and the day the plans arrived. The worker recorded two findings: a
 * water pipe 40 cm from where the plans showed it, which the office reported to an invented
 * water network, and a telecom sleeve not on the plans, not yet reported. Records only; no
 * photos, as the public demo has no storage.
 */
async function groundWorks(): Promise<{ findings: number; told: number }> {
  const content = GROUND_WORKS[language];
  // The latest working day, today at the latest, that the worker is at the house.
  let date = today;
  for (let tries = 0; tries < 20 && (!isWorkday(date) || siteFor('e1', date) !== 'bruges'); tries++)
    date = addDays(date, -1);
  if (siteFor('e1', date) !== 'bruges') throw new Error('No day at the Bruges house for e1.');
  interface Order {
    readonly id: string;
    readonly version: number;
  }
  let order = (
    await api<{ workOrder: Order }>('admin', 'POST', `/worksites/${siteIds.bruges}/work-orders`, {
      id: randomUUID(),
      title: content.title,
      description: content.description,
      plannedOn: date,
    })
  ).workOrder;
  for (const [as, action, extra] of [
    ['admin', 'assign', { workerId: workerOf('e1') }],
    ['e1', 'start', {}],
  ] as const) {
    order = (
      await api<{ workOrder: Order }>(as, 'POST', `/work-orders/${order.id}/actions`, {
        mutationId: randomUUID(),
        action,
        version: order.version,
        ...extra,
      })
    ).workOrder;
  }
  await api('admin', 'PUT', `/work-orders/${order.id}/ground-works`, {
    version: 0,
    flagged: true,
    klipReference: content.reference,
    requestedOn: addDays(date, -14),
    plansReceivedOn: addDays(date, -7),
  });
  interface Finding {
    readonly id: string;
    readonly version: number;
  }
  const water = await api<Finding>('e1', 'POST', `/work-orders/${order.id}/ground-findings`, {
    id: randomUUID(),
    installation: 'water',
    situation: 'elsewhere',
    offsetCm: 40,
    damaged: false,
    note: content.waterNote,
  });
  await api('e1', 'POST', `/work-orders/${order.id}/ground-findings`, {
    id: randomUUID(),
    installation: 'telecom',
    situation: 'not-on-plan',
    damaged: false,
    note: content.telecomNote,
  });
  const told = await api<{ toldWhom: string | null }>(
    'admin',
    'POST',
    `/ground-findings/${water.id}/report`,
    {
      mutationId: randomUUID(),
      version: water.version,
      toldWhom: content.toldWhom,
      toldAt: new Date(Date.now() - 60_000).toISOString(),
    },
  );
  const page = await api<{ findings: unknown[] }>(
    'admin',
    'GET',
    `/work-orders/${order.id}/ground-works`,
  );
  return { findings: page.findings.length, told: told.toldWhom === null ? 0 : 1 };
}

/**
 * Work in a customer's business (BC61, ADR 0121): welding planned for tomorrow at the Namur
 * offices, which stay in use. The office sent its risks and the signed paper is not back, so
 * tomorrow's ready-to-start check asks about it. Nothing waits for the paper.
 */
async function firePermission(): Promise<boolean> {
  const content = FIRE_WORK[language];
  const id = randomUUID();
  await api('admin', 'POST', `/worksites/${siteIds.namur}/work-orders`, {
    id,
    title: content.title,
    plannedOn: addDays(today, 1),
  });
  await api('admin', 'PUT', `/work-orders/${id}/fire-permission`, {
    version: 0,
    inBusiness: true,
    customerEmploys: 'yes',
    fireRisk: true,
    kinds: ['welding'],
    risks: content.risks,
    measures: content.measures,
    risksSentOn: addDays(today, -2),
  });
  const { fireWorks } = await api<{ fireWorks: { workOrderId: string; signed: boolean }[] }>(
    'admin',
    'GET',
    `/ready-check?date=${addDays(today, 1)}`,
  );
  return fireWorks.some((order) => order.workOrderId === id && !order.signed);
}

/**
 * The installer's notices (BC56, ADR 0122): at the Gent flats two solar installations and a battery
 * from last month, one without its EAN code, and an oil boiler. The Overview says that last month's
 * list is not marked as sent. Invented connections and customers.
 */
async function installedDevices(): Promise<boolean> {
  const content = INSTALLED_WORK[language];
  const installedOn = addDays(`${today.slice(0, 7)}-01`, -8);
  const order = async (title: string): Promise<string> => {
    const id = randomUUID();
    await api('admin', 'POST', `/worksites/${siteIds.ghent}/work-orders`, {
      id,
      title,
      plannedOn: today,
    });
    return id;
  };
  const add = (orderId: string, fields: Record<string, unknown>): Promise<unknown> =>
    api('admin', 'POST', `/work-orders/${orderId}/installed-devices`, {
      id: randomUUID(),
      installedOn,
      ...fields,
    });
  const customer = {
    customerName: content.customer,
    customerEmail: 'klant@example.invalid',
    placement: 'new',
    route: 'own-list',
  };
  const solar = await order(content.solar);
  await add(solar, {
    ...customer,
    device: 'solar',
    ean: '541448820000000001',
    inServiceOn: addDays(installedOn, 1),
    inverterVa: 4600,
    panelsWp: 5250,
  });
  await add(solar, { ...customer, device: 'solar', inverterVa: 3000, panelsWp: 3280 });
  await add(solar, {
    ...customer,
    device: 'battery',
    ean: '541448820000000001',
    inServiceOn: addDays(installedOn, 1),
    inverterVa: 3000,
    capacityWh: 9600,
  });
  await add(await order(content.boiler), { device: 'oil-boiler' });
  const { devices } = await api<{ devices: { ean: string | null; sentOn: string | null }[] }>(
    'admin',
    'GET',
    '/installer-notices',
  );
  return devices.length === 4 && devices.filter((device) => device.ean === null).length === 2;
}

/**
 * The office's ground-works notes (BC27, ADR 0069). At the Gent flats (Flanders), an order
 * planned for tomorrow is marked as mechanical ground works with the plans requested and not yet
 * received: tomorrow's ready-to-start check shows "ground works planned, no plans recorded as
 * received" to the office and to the site's supervisor. At the Namur offices (Wallonia), the
 * site's supervisor recorded a gas pipe not on the plans: the office and the supervisor see the
 * 24-hour note on it; the worker's screens show nothing new. Invented reference, no photos.
 */
async function groundWorksNotes(): Promise<{ klip: boolean; pipeline: boolean; walloon: boolean }> {
  const content = GROUND_WORKS[language];
  interface Order {
    readonly id: string;
  }
  const klip = (
    await api<{ workOrder: Order }>('admin', 'POST', `/worksites/${siteIds.ghent}/work-orders`, {
      id: randomUUID(),
      title: content.klipTitle,
      plannedOn: addDays(today, 1),
    })
  ).workOrder;
  await api('admin', 'PUT', `/work-orders/${klip.id}/ground-works`, {
    version: 0,
    flagged: true,
    klipReference: 'DEMO-KLIP-0002',
    requestedOn: addDays(today, -3),
    plansReceivedOn: null,
  });
  // Near a transport pipeline (ADR 0090): the operators answered, the start is not confirmed yet.
  const pipeline = (
    await api<{ workOrder: Order }>('admin', 'POST', `/worksites/${siteIds.ghent}/work-orders`, {
      id: randomUUID(),
      title: content.pipelineTitle,
      plannedOn: addDays(today, 1),
    })
  ).workOrder;
  await api('admin', 'PUT', `/work-orders/${pipeline.id}/ground-works`, {
    version: 0,
    flagged: true,
    klipReference: 'DEMO-KLIP-0003',
    requestedOn: addDays(today, -28),
    plansReceivedOn: addDays(today, -21),
    nearPipeline: true,
    operatorsNotifiedOn: addDays(today, -21),
    operatorsAnsweredOn: addDays(today, -7),
    nearGas: true,
  });
  const walloon = (
    await api<{ workOrder: Order }>('admin', 'POST', `/worksites/${siteIds.namur}/work-orders`, {
      id: randomUUID(),
      title: content.walloonTitle,
      plannedOn: today,
    })
  ).workOrder;
  await api('admin', 'PUT', `/work-orders/${walloon.id}/ground-works`, {
    version: 0,
    flagged: true,
    klipReference: null,
    requestedOn: null,
    plansReceivedOn: null,
  });
  await api('sup2', 'POST', `/work-orders/${walloon.id}/ground-findings`, {
    id: randomUUID(),
    installation: 'gas',
    situation: 'not-on-plan',
    damaged: false,
    note: content.walloonNote,
  });
  const check = await api<{
    groundWorks: { workOrderId: string; region: string | null; plansReceived: boolean }[];
    pipelineWorks: { workOrderId: string; answered: boolean; startConfirmed: boolean }[];
  }>('admin', 'GET', `/ready-check?date=${addDays(today, 1)}`);
  const page = await api<{ workOrder: { region?: string | null }; findings: unknown[] }>(
    'sup2',
    'GET',
    `/work-orders/${walloon.id}/ground-works`,
  );
  return {
    klip: check.groundWorks.some(
      (entry) =>
        entry.workOrderId === klip.id && entry.region === 'flanders' && !entry.plansReceived,
    ),
    pipeline: check.pipelineWorks.some(
      (entry) => entry.workOrderId === pipeline.id && entry.answered && !entry.startConfirmed,
    ),
    walloon: page.workOrder.region === 'wallonia' && page.findings.length === 1,
  };
}

/**
 * The asbestos check (BC48, ADR 0096). At the Gent flats a roof order for tomorrow has no answer, so
 * the ready-to-start check asks; the two trenches there touch nothing that already stood. At the
 * Bruges house the crew found a broken board behind the boiler and the office told the customer;
 * the analysis is still to come. In twenty days the company takes asbestos cement sheets away
 * itself: the notice is still to be sent, and one worker followed the training (ADR 0198).
 */
async function asbestosCheck(): Promise<{ asked: boolean; told: boolean }> {
  const content = ASBESTOS[language];
  const order = async (
    site: string,
    title: string,
    plannedOn: string,
    description = '',
  ): Promise<string> =>
    (
      await api<{ workOrder: { id: string } }>('admin', 'POST', `/worksites/${site}/work-orders`, {
        id: randomUUID(),
        title,
        description,
        plannedOn,
      })
    ).workOrder.id;
  const tomorrow = addDays(today, 1);
  const planned = await api<{ asbestos: { workOrderId: string }[] }>(
    'admin',
    'GET',
    `/ready-check?date=${tomorrow}`,
  );
  for (const { workOrderId } of planned.asbestos)
    await api('admin', 'PUT', `/work-orders/${workOrderId}/asbestos`, {
      version: 0,
      answer: 'no-existing',
      answeredOn: today,
      reference: null,
    });
  const open = await order(siteIds.ghent, content.openTitle, tomorrow);
  const kitchen = await order(siteIds.bruges, content.title, today, content.description);
  const removal = await order(siteIds.bruges, content.removalTitle, addDays(today, 20));
  await api('admin', 'PUT', `/work-orders/${removal}/asbestos-removal`, {
    version: 0,
    method: 'simple',
  });
  await api('admin', 'POST', '/safety-qualifications', {
    id: randomUUID(),
    workerId: workerOf('e3'),
    kind: 'asbestos-simple-training',
    issuer: text.safety.issuer,
    reference: 'SYNTH-AS-E3',
    obtainedOn: addDays(today, -60),
    validUntil: addDays(today, 304),
  });
  await api('admin', 'PUT', `/work-orders/${kitchen}/asbestos`, {
    version: 0,
    answer: 'identified',
    answeredOn: addDays(today, -7),
    reference: content.reference,
  });
  const find = await api<{ id: string; version: number }>(
    'sup1',
    'POST',
    `/work-orders/${kitchen}/asbestos-finds`,
    { id: randomUUID(), damaged: true, note: content.note },
  );
  await api('admin', 'POST', `/ground-findings/${find.id}/report`, {
    mutationId: randomUUID(),
    version: find.version,
    toldWhom: content.toldWhom,
    toldAt: new Date().toISOString(),
  });
  const check = await api<{ asbestos: { workOrderId: string }[] }>(
    'admin',
    'GET',
    `/ready-check?date=${tomorrow}`,
  );
  const page = await api<{ finds: { toldWhom: string | null }[] }>(
    'admin',
    'GET',
    `/work-orders/${kitchen}/asbestos`,
  );
  return {
    asked: check.asbestos.length === 1 && check.asbestos[0]?.workOrderId === open,
    told: page.finds.length === 1 && page.finds[0]?.toldWhom === content.toldWhom,
  };
}

/**
 * A read-only snag link for the roofer at the Bruges house (BC19 second slice), opened twice and
 * then revoked: the office's list shows how it was used. A snapshot holds no working link, as it
 * holds no working project link; a link made locally works until it expires.
 */
async function snagLink(): Promise<number> {
  interface Created {
    readonly link: { readonly id: string };
    readonly token: string | null;
  }
  const created = await api<Created>('admin', 'POST', `/worksites/${siteIds.bruges}/snag-links`, {
    id: randomUUID(),
    employerId: employerIds.roofer,
    label: SNAG_LINK_LABEL[language],
    expiresOn: addDays(today, 30),
  });
  if (created.token === null) throw new Error('A new snag link returns its token.');
  let snags = 0;
  for (let opening = 0; opening < 2; opening += 1) {
    const response = await fetch(`${base}/api/v1/snag-link/view`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ token: created.token }),
    });
    if (!response.ok) throw new Error(`Opening the snag link answered ${String(response.status)}.`);
    snags = ((await response.json()) as { snags: unknown[] }).snags.length;
  }
  await api('admin', 'POST', `/snag-links/${created.link.id}/revoke`, {});
  return snags;
}

async function today_(): Promise<number> {
  if (!isWorkday(today) || nowMinutes < 6 * 60 + 30 || nowMinutes > 21 * 60) return 0;
  let clockedIn = 0;
  for (const [key] of Object.entries(crewSites) as [PersonKey, SiteKey[]][]) {
    const site = siteFor(key, today);
    const p = person(key);
    if (site === null || p.deactivated) continue;
    if (key === 'e5') continue; // Not started yet.
    const start = Math.min(SITE_HOURS[site].start, nowMinutes - 20) + between(-5, 10);
    const at = (minutes: number): string => instant(today, Math.min(minutes, nowMinutes - 1));
    if (p.userId === null) {
      await api(supervisorOf[site] ?? 'admin', 'POST', '/timesheets/corrections', {
        id: randomUUID(),
        workerId: workerOf(key),
        kind: 'add',
        type: 'start',
        occurredAt: at(start),
        worksiteId: siteIds[site],
        reason: text.noPhone,
      });
      clockedIn += 1;
      continue;
    }
    const event = async (type: string, minutes: number, worksiteId?: string): Promise<void> => {
      await api(key, 'POST', '/me/time-events', {
        id: randomUUID(),
        type,
        occurredAt: at(minutes),
        ...(worksiteId === undefined ? {} : { worksiteId }),
      });
    };
    // One worker starts without choosing a site; they can set it on Today afterwards.
    await event('start', start, key === 'e3' ? undefined : siteIds[site]);
    clockedIn += 1;
    if (nowMinutes >= 12 * 60 + 5) await event('break', 12 * 60);
    if (nowMinutes >= 12 * 60 + 35 && key !== 'e2') await event('resume', 12 * 60 + 30);
    if (nowMinutes >= 15 * 60 + 45 && !['sup1', 'e3', 'e2'].includes(key)) {
      await event('stop', 15 * 60 + 30 + between(0, 10));
      clockedIn -= 1;
    }
  }
  return clockedIn;
}

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// 5. The public demo's snapshot (ADR 0016): every table, with expressions that move dates.

/** Tables a snapshot never carries: migration history, SQLite internals, sign-ins and refusals. */
const NOT_IN_SNAPSHOT = new Set([
  'd1_migrations',
  'sqlite_sequence',
  'sessions',
  'auth_flows',
  // Customers' sessions (BC18): sign-ins, like members'.
  'customer_sessions',
  // Demo reviewers and their sessions (ADR 0016 amendment): never part of the company.
  'demo_reviewers',
  'demo_sessions',
  // Operational records of refused requests: the build's own throttling is not demo data.
  'rate_limit_refusals',
  // Sealed with this installation's key, which the public demo does not have (ADR 0151).
  'sign_records',
  // Sealed too (BC102, ADR 0237).
  'scaffold_inspections',
  'street_records',
]);
const DATE_COLUMNS = new Set([
  // Own buildings with their fire file, and pay days (BC100, BC105, BC120).
  'first_on',
  'last_on',
  'updated_on',
  // The last day to have a snag ready (BC19).
  'fix_by',
  // After-sales, acceptances, guarantees and held money (BC64 to BC68), and payments (BC66).
  'accepted_on',
  'contract_on',
  'guarantee_ends_on',
  'held_on',
  'next_by',
  'object_by',
  'released_on',
  'reminded_on',
  // Expense money paid back (BC14).
  'repaid_on',
  // Notices about unpaid wages (BC46).
  'liability_from',
  'liability_until',
  'posted_on',
  // Events on public works (BC43).
  'occurred_on',
  'answer_by',
  'figures_sent_on',
  // The term of a public works contract, a late payment (BC97, BC117) and references (BC114).
  'start_letter_on',
  'start_on',
  'balance_paid_on',
  'slow_notice_on',
  'certificate_asked_on',
  'certificate_received_on',
  // The statement on wages due in the chain (BC36).
  'wage_statement_signed_on',
  // Appliances in service and energy evidence (BC57, BC62).
  'ended_on',
  'reported_on',
  'asked_on',
  'given_on',
  // Requests and incidents about personal data (BC63).
  'people_told_on',
  'ordered_on',
  'guarantee_posted_on',
  'changing_from',
  'completed_on',
  'provisional_on',
  'final_on',
  'received_on',
  'record_on',
  'invoice_on',
  'paid_on',
  'starts_on',
  'ends_on',
  'week_start',
  'planned_on',
  'shift_date',
  'absence_date',
  'from_date',
  'trip_date',
  // Daily travel (BC35).
  'travel_date',
  // Collective agreements the company adds (BC30).
  'concluded_on',
  'notice_on',
  'decree_signed_on',
  'decree_published_on',
  // Expense receipts (BC14): the day of the expense.
  'spent_on',
  // Purchases (BC13): when material is needed, ordered, expected and delivered.
  'needed_on',
  'expected_on',
  'delivered_on',
  'first_date',
  'last_date',
  'day_date',
  // The days of a public tender (BC58).
  'closes_on',
  'price_question_on',
  'price_answered_on',
  'refused_on',
  'reasons_asked_on',
  'reasons_sent_on',
  'effective_from',
  'evaluation_date',
  // Low-emission zones (BC21): when a rule's source was read, and a kept plan's day.
  'source_checked_on',
  'day',
  'declared_on',
  // The day a contract's art. 31 instructions clause was signed (BC26).
  'instructions_clause_on',
  'statement_received_on',
  'limosa_seen_on',
  'evidence_asked_on',
  'evidence_complete_on',
  'evidence_reported_on',
  // Crew messages (BC20).
  'message_date',
  // A new worker's welcome and an agency worker's workstation sheet (BC44).
  'welcomed_on',
  'sheet_date',
  // Site diary entries (BC7).
  'diary_date',
  // Equipment inspections (BC37).
  'inspected_on',
  'next_on',
  // Safety data sheets (BC49) and waste removals (BC52).
  'sheet_on',
  'removed_on',
  // The office's registers (BC67, BC72, BC73, BC78).
  'notice_by',
  'placed_on',
  'hired_on',
  'hire_ends_on',
  'gone_on',
  'next_inspection_on',
  'returned_on',
  'report_by',
  'answer_by',
  'counted_on',
  'cost_on',
  // Damaged goods, recycled material and recalled products (BC104, BC106, BC116, BC124).
  'found_on',
  'laid_on',
  'acceptance_on',
  'solved_on',
  'through',
  // The prevention registers (BC94, BC107, BC108).
  'analysis_on',
  'handed_on',
  'visited_on',
  // The energy declaration of a project built to sell (BC101).
  'reporter_on',
  'start_declared_on',
  'permit_on',
  'first_use_on',
  'works_ended_on',
  'deed_clause_on',
  'interim_report_on',
  'data_given_on',
  'certificate_given_on',
  // Site power, tachographs and equipment abroad (BC112, BC119, BC122).
  'promised_on',
  'connected_on',
  'claimed_on',
  'end_asked_on',
  'downloaded_on',
  'left_on',
  // Damage files (BC73).
  'happened_on',
  // Pollution notices (BC84).
  'told_on',
  'stop_date',
  // Letters on weekend work (BC22): the day of work and the day of the letter.
  'work_date',
  'notified_on',
  'valid_from',
  'valid_until',
  'checked_on',
  'withdrawn_on',
  // Safety qualifications (BC8).
  'obtained_on',
  // The day a PC 124 blue-collar worker entered the construction sector (ADR 0039 amendment).
  'sector_entry_on',
  // A vehicle's first registration (ADR 0035 amendment): moved with the rest, years from any
  // date in the estimate tables.
  'first_registered_on',
  'service_due_on',
  // Customer visits (BC18) and their history.
  'visit_date',
  // Read-only snag links (BC19): the last day a link works.
  'expires_on',
  'moved_from_date',
  'date_before',
  'date_after',
  // The office's follow-up dates of a site permit (ADR 0036 amendment of 5 December 2026).
  'notice_posted_on',
  'start_letter_sent_on',
  'must_start_by',
  'gipod_requested_on',
  'gipod_entered_on',
  // Prior notice and coordination per site (BC23, ADR 0046).
  'notice_sent_on',
  'coordinator_appointed_on',
  // Risk assessments and toolbox talks (BC37, ADR 0089).
  'done_on',
  'review_on',
  // Ground works and utility plans (BC27, ADR 0066): the office's request and receipt days.
  'requested_on',
  'plans_received_on',
  'operators_notified_on',
  'operators_answered_on',
  'start_confirmed_on',
  'findings_signed_on',
  // The asbestos check (BC48, ADR 0096).
  'answered_on',
  'result_on',
  'restart_on',
  // Invoices (B3): the issue and due dates. The number keeps the year it was given in.
  'issued_on',
  'due_on',
  // When the works on a renovation premium sheet were done (BC17, ADR 0088).
  'works_done_on',
  // Economic unemployment notices (BC42 Part B, ADR 0064): the period, the notice day and the
  // RVA number's date as the office states them.
  'first_day',
  'last_day',
  'notice_date',
  'rva_date',
  // Work in a customer's business (BC61) and installed devices (BC56).
  'risks_sent_on',
  'information_received_on',
  'crew_told_on',
  'signed_on',
  'installed_on',
  'in_service_on',
  'sent_on',
  // Trainings, apprentices and the sick-pay list (BC74, BC75, ADR 0141).
  'training_date',
  'plan_sent_on',
  'plan_approved_on',
  'outcome_on',
  'confirmed_on',
  'adult_on',
  // Street photos, access notices and vehicle fine letters (BC54, BC60).
  'closed_on',
  'facts_on',
  'from_on',
  'invited_on',
  'link_ended_on',
  'restored_on',
  'taken_on',
  'until_on',
  // Quotations to follow up and bankruptcy files (BC69, BC77).
  'ask_again_on',
  'claim_by',
  'disputed_since',
  'entered_on',
  'judgment_on',
  // What stands on a site, pollution and pumping (BC80, BC84, BC88).
  'toilets_from',
  'urinals_from',
  'taps_from',
  'showers_from',
  'canteen_from',
  'first_aid_from',
  'decision_on',
  'acknowledged_on',
  'started_on',
  'stopped_on',
  'consent_on',
  'read_on',
  // Private customers, shortcomings, stopped jobs, facilities and the site's logs (BC79 to BC93).
  'withdrawal_info_on',
  'early_start_asked_on',
  'since',
  'term_on',
  'counts_from',
]);
/** Columns that hold dates inside other values, and how to move them. */
const JSON_DATES: Record<string, 'plan' | 'audit' | 'week-suffix' | 'days' | 'stops'> = {
  // The accepted bad-weather days and the stops of a public works contract (BC97, BC117).
  'public_terms.accepted_days': 'days',
  'public_terms.stoppages': 'stops',
  'schedule_revisions.shifts': 'plan',
  'schedule_revision_parts.shifts': 'plan',
  'audit_events.metadata': 'audit',
  // A week's audit events name it as `<workerId>/<week start>`, or as the week start alone when
  // they are about several workers (ADR 0199); retention matches on it.
  'audit_events.resource_id': 'week-suffix',
  // An invoice line billing approved hours names the week the same way (B3, ADR 0068).
  'invoice_lines.source_key': 'week-suffix',
};
/** `_at` columns that hold a local clock time (HH:MM), which never moves. */
const CLOCK_TIMES = new Set([
  'public_events.occurred_at',
  'weekend_work_notices.starts_at',
  'weekend_work_notices.ends_at',
  'shifts.starts_at',
  'shifts.ends_at',
  'absences.starts_at',
  'absences.ends_at',
  'absence_request_days.starts_at',
  'absence_request_days.ends_at',
  'damage_files.happened_at',
  'vehicle_letters.facts_at',
]);
const ISO_TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
const STATEMENT_BYTES = 90_000; // D1 allows 100 KB per statement.
const DATE_LIKE = /\d{4}-\d{2}-\d{2}/;

type Cell = string | number | null;

async function writeSnapshot(file: string): Promise<string> {
  const tableNames = (
    JSON.parse(
      await wrangler([
        'd1',
        'execute',
        'DB',
        '--json',
        '--command',
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE '\\_cf\\_%' ESCAPE '\\' ORDER BY name",
      ]),
    ) as { results: { name: string }[] }[]
  )
    .flatMap((part) => part.results.map((r) => r.name))
    .filter((name) => !NOT_IN_SNAPSHOT.has(name));
  const sql = tableNames
    .map(
      (t) =>
        `SELECT json_group_array(name) AS columns FROM (SELECT name FROM pragma_table_info('${t}') ORDER BY cid); SELECT * FROM "${t}" ORDER BY 1;`,
    )
    .join(' ');
  const parts = JSON.parse(await wrangler(['d1', 'execute', 'DB', '--json', '--command', sql])) as {
    results: Record<string, Cell>[];
  }[];

  const dates = new Set<string>();
  const statements: string[] = [];
  let rows = 0;
  tableNames.forEach((table, index) => {
    const columns = JSON.parse(
      String(parts[index * 2]?.results[0]?.['columns'] ?? '[]'),
    ) as string[];
    const records = parts[index * 2 + 1]?.results ?? [];
    if (
      (table === 'work_order_photos' ||
        table === 'shared_photos' ||
        table === 'snag_photos' ||
        table === 'ground_finding_photos' ||
        table === 'condition_photos' ||
        table === 'site_log_photos' ||
        table === 'after_sales_photos' ||
        table === 'damage_photos') &&
      records.length > 0
    ) {
      throw new Error('A demo snapshot must not contain photos: the public demo has no storage.');
    }
    if (table === 'expense_receipts' && records.some((r) => r['object_key'] !== null)) {
      throw new Error(
        'A demo snapshot must not contain receipt photos: the public demo has no storage.',
      );
    }
    if (table === 'purchase_deliveries' && records.some((r) => r['object_key'] !== null)) {
      throw new Error(
        'A demo snapshot must not contain photos of delivery notes: the public demo has no storage.',
      );
    }
    if (table === 'customer_invitations' && records.some((r) => r['state'] === 'pending')) {
      throw new Error('A demo snapshot must not contain an invitation a customer could accept.');
    }
    if (table === 'snag_links' && records.some((r) => r['revoked_at'] === null)) {
      throw new Error('A demo snapshot must not contain a read-only snag link that still works.');
    }
    if (table === 'project_links' && records.some((r) => r['revoked_at'] === null)) {
      throw new Error(
        'A demo snapshot must not contain a read-only project link that still works.',
      );
    }
    const timestamp = (expr: string): string =>
      `strftime('%Y-%m-%dT%H:%M:%fZ', ${expr}, (SELECT m FROM demo_shift WHERE d = substr(${expr}, 1, 10)))`;
    const expressions = columns.map((column, i) => {
      const c = `column${String(i + 1)}`;
      const json = JSON_DATES[`${table}.${column}`];
      if (json === 'plan') {
        return `(SELECT json_group_array(json_set(j.value, '$.date', date(json_extract(j.value, '$.date'), '{{DAYS}} days'))) FROM json_each(${c}) AS j)`;
      }
      if (json === 'days') {
        return `(SELECT json_group_array(date(j.value, '{{DAYS}} days')) FROM json_each(${c}) AS j)`;
      }
      if (json === 'stops') {
        const moved = (field: string): string =>
          `date(json_extract(j.value, '$.${field}'), '{{DAYS}} days')`;
        return `(SELECT json_group_array(json_object('from', ${moved('from')}, 'restartedOn', ${moved('restartedOn')})) FROM json_each(${c}) AS j)`;
      }
      if (json === 'audit') {
        const at = `json_extract(${c}, '$.occurredAt')`;
        // Weeks marked as given to payroll are a list of Mondays (ADR 0199).
        const weeksMoved = `(SELECT json_group_array(date(w.value, '{{DAYS}} days')) FROM json_each(${c}, '$.weeks') AS w)`;
        return `CASE WHEN json_type(${c}, '$.weeks') = 'array' THEN json_set(${c}, '$.weeks', json(${weeksMoved})) WHEN ${at} IS NULL THEN ${c} ELSE json_set(${c}, '$.occurredAt', ${timestamp(at)}) END`;
      }
      if (json === 'week-suffix') {
        const slash = `instr(${c}, '/')`;
        return `CASE WHEN ${c} GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' THEN date(${c}, '{{DAYS}} days') WHEN ${slash} = 0 THEN ${c} ELSE substr(${c}, 1, ${slash}) || date(substr(${c}, ${slash} + 1), '{{DAYS}} days') END`;
      }
      if (
        (table === 'leave_allowances' || table === 'prevention_service_years') &&
        column === 'year'
      ) {
        // The year the demo's current week moves to (BC71, BC107).
        return `CAST(strftime('%Y', '${thisMonday}', '{{DAYS}} days') AS INTEGER)`;
      }
      if (table === 'company_choice_values' && column === 'value') {
        // One column for every choice (ADR 0045): only a value that is a day moves.
        return `CASE WHEN ${c} GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' THEN date(${c}, '{{DAYS}} days') ELSE ${c} END`;
      }
      if (DATE_COLUMNS.has(column)) return `date(${c}, '{{DAYS}} days')`;
      if (column.endsWith('_at') && !CLOCK_TIMES.has(`${table}.${column}`)) return timestamp(c);
      return c;
    });
    // Every date must be moved: refuse values that look like dates in a column we do not move.
    for (const record of records) {
      columns.forEach((column) => {
        const value = record[column] ?? null;
        if (typeof value !== 'string') return;
        const json = JSON_DATES[`${table}.${column}`];
        if (CLOCK_TIMES.has(`${table}.${column}`)) return;
        if (table === 'company_choice_values' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
          dates.add(value);
          return;
        }
        if (column.endsWith('_at')) {
          if (!ISO_TIMESTAMP.test(value)) {
            throw new Error(`${table}.${column} holds "${value}", not a timestamp: classify it.`);
          }
          dates.add(value.slice(0, 10));
        } else if (json === 'audit') {
          const at = (JSON.parse(value) as { occurredAt?: string }).occurredAt;
          if (at !== undefined) dates.add(at.slice(0, 10));
        } else if (json === 'week-suffix') {
          if (DATE_LIKE.test(value) && !/^([^/]+\/)?\d{4}-\d{2}-\d{2}$/.test(value)) {
            throw new Error(`Unexpected date in ${table}.${column}: ${value}`);
          }
        } else if (json === undefined && !DATE_COLUMNS.has(column) && DATE_LIKE.test(value)) {
          // Free text may mention a date only in invented notes; none of ours do.
          throw new Error(`Unclassified date in ${table}.${column}: classify it in writeSnapshot.`);
        }
      });
    }
    const head = `INSERT INTO "${table}" (${columns.map((c) => `"${c}"`).join(', ')}) SELECT ${expressions.join(', ')} FROM (VALUES `;
    let chunk: string[] = [];
    let size = head.length;
    const flush = (): void => {
      if (chunk.length > 0) statements.push(`${head}${chunk.join(',\n')})`);
      chunk = [];
      size = head.length;
    };
    for (const record of records) {
      const values = row(...columns.map((column) => record[column] ?? null));
      if (size + values.length + 2 > STATEMENT_BYTES) flush();
      chunk.push(values);
      size += values.length + 2;
      rows += 1;
    }
    flush();
  });
  const header = [
    `-- flie-demo-snapshot reference=${today} timezone=${TZ}`,
    `tables=${tableNames.join(',')}`,
    `dates=${[...dates].sort().join(',')}`,
  ].join(' ');
  const comment =
    '-- Generated by node scripts/demo-data.ts --snapshot. Synthetic data only; do not edit by hand.';
  writeFileSync(join(root, file), `${header}\n${comment}\n${statements.join('\n--;;\n')}\n`);
  return `${String(rows)} rows in ${String(tableNames.length)} tables, ${String(statements.length)} statements`;
}

interface Dashboard {
  readonly workingNow: unknown[];
  readonly pendingSites: unknown[];
  readonly awaitingApproval: unknown[];
  readonly awaitingAcceptance: unknown[];
}

async function main(): Promise<void> {
  process.exitCode = 1;
  const started = performance.now();
  if (!existsSync(join(root, 'frontend', 'dist', 'frontend', 'browser', 'index.html'))) {
    throw new Error('Frontend build missing: run "npm run build -w frontend" first.');
  }
  if (!throwaway) {
    if (options.reset) {
      rmSync(persistDir, { recursive: true, force: true });
    } else if ((await existingUsers()) > 0) {
      throw new Error('The local database already has data. Run again with --reset to replace it.');
    }
  }
  // A throwaway database starts as a copy of the cached migrated one; the developer's own
  // database gets only the migrations it lacks.
  if (throwaway) freshLocalDatabase(persistDir, false);
  else await wrangler(['d1', 'migrations', 'apply', 'DB']);
  await executeSql('base', baseStatements());
  await executeSql('history', historyStatements());
  await executeSql('agency', agencyStatements());

  const dev = await startServer();
  try {
    const approvedWeeks = await timesheets();
    const orders = await workOrders();
    const daysOff = await companyCalendar();
    const agencyEngagement = await newcomers();
    const shifts = await plan();
    const sheetHealth = await workstationSheet(agencyEngagement);
    await catchUpRest();
    await workingTimeArrangements();
    await wageCategories();
    await travelDays();
    await jointCommittee();
    const economicDays = await economicUnemployment();
    const crewDays = await crewEconomicUnemployment();
    await workRulesHours();
    const trips = await vehicles();
    const zones = await lowEmissionZone();
    const papers = await vehiclePapers();
    const receipts = await expenseReceipts();
    const purchased = await purchases();
    const requests = await timeOffRequests();
    const mappings = await payrollMappings();
    const declared = await declarations();
    const scoped = await regionsAndScope();
    const chained = await projectChain();
    await projectCertificates();
    await publicContract();
    const lending = await lendingChain();
    const lent = await lendingNote();
    const quoted = await quotation();
    const planned = await safetyPlanQuotation(quoted.codes.standard);
    const tendered = await publicTender(quoted.codes.standard);
    const withholding = await withholdingChecks();
    const paid = await counterpartyPayments();
    const received = await supplierInvoices();
    const choices = await companyChoices();
    await schoolOrder();
    await payRecords();
    await privacyPapers();
    const partTimeLate = await partTimeWork();
    const teamDays = await teamWork();
    const registers = await peopleRegisters();
    const logs = await siteLogs();
    const firstAiders = await firstAidCard();
    // What the next nightly cleanup would delete with each number of years kept (ADR 0045).
    const checkRetention = await api<{ deletable: number[] }>(
      'admin',
      'GET',
      '/withholding-check-retention',
    );
    const { documents: dossierDocuments, domestic } = await dossier();
    const abroad = await crewAbroad();
    const abroadCountry = (
      await api<{ country: string }>('admin', 'GET', `/worksites/${abroad.site}`)
    ).country;
    const agency = await agencyInvoices();
    const agencyTeam = await agencyTeamWork();
    const givenWeeks = await payrollGiven();
    const billed = await invoices(quoted.codes);
    const money = await officeMoney();
    const safe = await safety();
    const { recorded: permits, container } = await sitePermits();
    const reminded = await permitReminders(container, papers.van1);
    const coordinated = await siteCoordination();
    const coordinationGapShown = await coordinationGap();
    const mechelenSafety = await safetyRecords();
    const inspected = await equipmentRegister();
    const products = await hazardousProducts();
    const receiptsMissing = await wasteRemovals();
    const officeDue = await officeRegisters(papers.van1.vehicleId);
    const maintained = await appliances();
    const handedOver = await afterHandover();
    const noticed = await undelivered();
    const energyKept = await energyEvidence();
    const condition = await siteCondition();
    const letters = await vehicleLetters(papers.van1.vehicleId);
    const kept = await keptEvidence(declared);
    const visits = await customerVisits();
    const approvals = await customerApprovals(quoted.codes.renovation);
    const messaged = await crewMessages();
    const snagged = await snags();
    const grounded = await groundWorks();
    const groundNotes = await groundWorksNotes();
    const asbestos = await asbestosCheck();
    const fireAsked = await firePermission();
    const installed = await installedDevices();
    const linkedSnags = await snagLink();
    const diaryEntries = await siteDiary();
    const stopped = await weatherStop();
    const letterRecorded = await weekendLetter();
    await api('admin', 'POST', '/invitations', { displayName: invitedName, role: 'employee' });
    // A snapshot is replayed on later days, so it records nothing of today.
    const working = snapshotFile === undefined ? await today_() : 0;
    const dashboard = await api<Dashboard>('admin', 'GET', '/dashboard');
    const obligations = await api<{
      sites: {
        evaluations: { obligation: string; state: string; reason: string }[];
        inputs: { region?: string | null; contractValueExclVatCents?: number | null };
      }[];
    }>('admin', 'GET', '/compliance');
    const states = obligations.sites.flatMap((site) => site.evaluations.map((e) => e.state));
    const worksDeclarations = obligations.sites.flatMap((site) =>
      site.evaluations.filter((e) => e.obligation === 'declaration-of-works'),
    );
    const inputs = obligations.sites.map((site) => site.inputs);
    const yesterdays = await api<{
      sites: { kept: { status: string; stale: boolean }[] }[];
    }>('admin', 'GET', `/compliance?date=${addDays(today, -1)}`);
    const keptRows = yesterdays.sites.flatMap((site) => site.kept);
    const receiptStates = (
      await api<{
        receipts: {
          state: string;
          decisionReason: string | null;
          rejections: unknown[];
          supplierName: string | null;
          invoiceNumber: string | null;
        }[];
      }>('admin', 'GET', `/expense-receipts?from=${addDays(today, -30)}&to=${today}`)
    ).receipts;
    const purchaseList = await api<{
      requests: { state: string }[];
      orders: { deliveries: { lines: { quantityThousandths: number }[] }[] }[];
      invoices: { state: string }[];
    }>('admin', 'GET', `/purchases?from=${addDays(today, -30)}&to=${today}`);
    const houseVisits = (
      await api<{
        visits: {
          state: string;
          movedFrom: unknown;
          prepareNote: string | null;
          flags: { resolvedAt: string | null }[];
        }[];
      }>('admin', 'GET', `/projects/${projectIds.house}/visits`)
    ).visits;

    // The art. 31 note (ADR 0047 amendment of 7 December 2026), as the flats' supervisor's form
    // reads it: Brugge's roofers with no clause recorded, Mechelen's electrician with one.
    type CrewRead = {
      crew: { ownCompany: boolean; temporaryAgency: boolean }[];
      instructionsClauseRecorded: boolean;
    };
    const othersIn = (read: CrewRead): number =>
      read.crew.filter((member) => !member.ownCompany && !member.temporaryAgency).length;
    const brugesCrew = await api<CrewRead>(
      'sup1',
      'GET',
      `/worksites/${siteIds.bruges}/crew-messages/crew?date=${today}`,
    );
    const mechelenCrew = await api<CrewRead>(
      'sup1',
      'GET',
      `/worksites/${siteIds.mechelen}/crew-messages/crew?date=${today}`,
    );
    const instructionsNote =
      othersIn(brugesCrew) > 0 &&
      !brugesCrew.instructionsClauseRecorded &&
      othersIn(mechelenCrew) > 0 &&
      mechelenCrew.instructionsClauseRecorded;

    const leuvenMessages = (
      await api<{
        messages: {
          kind: string;
          versions: unknown[];
          recipients: { confirmedAt: string | null }[];
        }[];
      }>('admin', 'GET', `/worksites/${siteIds.leuven}/crew-messages`)
    ).messages;

    const agencyOpen = (
      await api<{ lines: { decision: string; invoicedMinutes: number }[] }>(
        'admin',
        'GET',
        `/agency-invoices?week=${lastWeek}`,
      )
    ).lines.filter(
      (line) =>
        line.decision === 'open' &&
        line.invoicedMinutes === (agencyMinutes.get(lastWeek) ?? 0) + 120,
    );

    // Last week's payroll file leaves the agency worker out by default and lists him as paid by
    // the agency (ADR 0038, amendment of 3 December 2026); the browser applies the choice.
    const payrollWeek = await api<{
      agencyWorkers: string;
      workers: { workerId: string; engagements: { temporaryAgency: boolean }[] }[];
    }>('admin', 'GET', `/payroll/week?week=${lastWeek}`);
    const agencyPaid =
      payrollWeek.agencyWorkers === 'leave-out' &&
      payrollWeek.workers.some(
        (worker) =>
          worker.workerId === agencyIds.worker &&
          worker.engagements.every((engagement) => engagement.temporaryAgency),
      );

    // The rest day's payroll week: the calendar and the PC 124 mark the browser needs to keep the
    // holiday over it a holiday line for a worker not marked (ADR 0024 amendment).
    const restWeek = await api<{
      daysOff: { kind: string; startsOn: string }[];
      workers: {
        workerId: string;
        pc124BlueCollar: boolean;
        absences: { date: string; category: string }[];
      }[];
    }>('admin', 'GET', `/payroll/week?week=${addDays(thisMonday, 14)}`);
    const restDayHoliday =
      restWeek.daysOff.some((day) => day.kind === 'rest-day' && day.startsOn === restDay) &&
      restWeek.workers.some(
        (worker) =>
          worker.workerId === workerOf('e3') &&
          !worker.pc124BlueCollar &&
          worker.absences.some((day) => day.date === restDay && day.category === 'holiday'),
      );

    // The catch-up rest ledger's facts: two Sundays worked, one rest day planned and marked.
    const sundayTimes = await Promise.all(
      SUNDAY_WORK.map(async (s) => {
        const sheet = await api<{ timesheets: { workerId: string; dailyMs: number[] }[] }>(
          'admin',
          'GET',
          `/timesheets?week=${mondayOf(s.sunday)}`,
        );
        return (sheet.timesheets.find((r) => r.workerId === workerOf(s.key))?.dailyMs[6] ?? 0) > 0;
      }),
    );
    const restPlan = await api<{ absences: { workerId: string; catchUpRest: boolean }[] }>(
      'admin',
      'GET',
      `/plan?from=${catchUpRestDay}&to=${catchUpRestDay}`,
    );
    const catchUpPlanned = restPlan.absences.some(
      (a) => a.workerId === workerOf('e2') && a.catchUpRest,
    );

    // The working-time arrangements: last Saturday worked in Gent, with both agreements.
    const saturdaySheet = await api<{ timesheets: { workerId: string; dailyMs: number[] }[] }>(
      'admin',
      'GET',
      `/timesheets?week=${lastWeek}`,
    );
    const saturdayWorked =
      (saturdaySheet.timesheets.find((r) => r.workerId === workerOf(SATURDAY_WORK.key))
        ?.dailyMs[5] ?? 0) > 0;
    const arranged = await api<{ arrangements: { kind: string; workerId: string | null }[] }>(
      'admin',
      'GET',
      '/working-time/arrangements',
    );
    const bothAgreements = ['saturday-agreement', 'overtime-agreement'].every((kind) =>
      arranged.arrangements.some(
        (a) => a.kind === kind && a.workerId === workerOf(SATURDAY_WORK.key),
      ),
    );

    // The joint committee: the construction committee for manual workers, none for other staff.
    const committees = await api<{
      committees: { staffGroup: string; committee: string | null }[];
    }>('admin', 'GET', '/joint-committees');
    const categories = await api<{
      engagements: { workerId: string; endsOn: string | null; workerCategory: string }[];
    }>('admin', 'GET', '/worker-categories');
    const categoryOf = (key: PersonKey): string | undefined =>
      categories.engagements.find((e) => e.workerId === workerOf(key) && e.endsOn === null)
        ?.workerCategory;
    const committeeRecorded =
      committees.committees.some((c) => c.staffGroup === 'manual' && c.committee === '124') &&
      !committees.committees.some((c) => c.staffGroup === 'other') &&
      categoryOf('e5') === 'manual' &&
      categoryOf('sup1') === 'other' &&
      categoryOf('r1') === 'unknown';

    // Economic unemployment (BC42 Part B): the days on the plan and both notices, one with the RVA
    // number; the supervisor of the site reads them.
    const economic = await api<{
      days: { workerId: string }[];
      notices: { form: string; rvaNumber: string | null }[];
    }>(
      'sup2',
      'GET',
      `/economic-unemployment?from=${economicMonday}&to=${addDays(economicMonday, 13)}`,
    );
    const economicShown =
      economic.days.length === economicDays &&
      economic.notices.length === 2 &&
      economic.notices.some((n) => n.form === 'letter' && n.rvaNumber === ECONOMIC_RVA_NUMBER);

    // The Mechelen crew's two days, planned in one action and read by the site's supervisor.
    const crewEconomic = await api<{ days: { workerId: string }[] }>(
      'sup1',
      'GET',
      `/economic-unemployment?from=${String(crewEconomicDays[0])}&to=${String(crewEconomicDays[1])}`,
    );
    const crewEconomicShown =
      crewDays === 4 &&
      (['e3', 'e4'] as const).every(
        (key) => crewEconomic.days.filter((day) => day.workerId === workerOf(key)).length === 2,
      );

    // The work rules' hours: a framework in force and next Saturday planned outside it (BC41).
    const workRules = await api<{ workRules: { hours: { days: number[] } | null }[] }>(
      'admin',
      'GET',
      '/working-time/work-rules',
    );
    const saturdayPlan = await api<{ shifts: { workerId: string; date: string }[] }>(
      'admin',
      'GET',
      `/plan?from=${workRulesSaturday}&to=${workRulesSaturday}`,
    );
    const workRulesNote =
      workRules.workRules.some((w) => w.hours !== null && !w.hours.days.includes(6)) &&
      saturdayPlan.shifts.some((s) => s.workerId === workerOf(SATURDAY_WORK.key));

    const checks: [string, boolean][] = [
      [
        'economic unemployment: a full week and partial work planned at Leuven, two notices, one with the RVA number',
        economicShown,
      ],
      [
        'economic unemployment for a crew: two days for two workers at Mechelen in one action',
        crewEconomicShown,
      ],
      [
        'work rules hours: Monday to Friday recorded, next Saturday planned outside them',
        workRulesNote,
      ],
      [
        'weekend work: a letter to the inspector recorded, next Saturday still without one',
        letterRecorded && workRulesNote,
      ],
      [
        'joint committee: 124 for manual workers this year, nothing for other staff; the crew manual, a site manager other staff',
        committeeRecorded,
      ],
      [
        'working-time arrangements: a Saturday worked under a recorded Saturday agreement',
        saturdayWorked && bothAgreements,
      ],
      [
        'catch-up rest: two Sundays worked, one with a planned catch-up rest day',
        sundayTimes.every(Boolean) && catchUpPlanned,
      ],
      ['weeks waiting for approval', dashboard.awaitingApproval.length > 0],
      ['a start without a site today', working === 0 || dashboard.pendingSites.length > 0],
      ['work orders waiting for acceptance', dashboard.awaitingAcceptance.length >= 2],
      ['material booked, with one booking undone', materialRows >= 7],
      [
        'two progress claims, the second corrected by a credit note, numbered in order, and two drafts',
        billed.issued.length === 3 &&
          /^\d{4}-0001$/.test(billed.issued[0] ?? '') &&
          /^\d{4}-0002$/.test(billed.issued[1] ?? '') &&
          /^C\d{4}-0001$/.test(billed.issued[2] ?? '') &&
          billed.drafts === 2,
      ],
      [
        'two accepted quotation lines on a draft invoice, one billed above its quote',
        billed.quoted.length === 2 &&
          billed.quoted.filter((each) => each.billedThousandths > each.quantityThousandths)
            .length === 1,
      ],
      ['a renovation premium sheet on that draft', billed.premium === 1],
      ['a project chain with a declaration recorded', chained === 4],
      [
        "the art. 31 note: Brugge's roofers without a clause, Mechelen's electrician with one",
        instructionsNote,
      ],
      ['the school chain without the company, so the plan asks about lending', lending === 2],
      ['a lending note that answers the question for one Leuven worker', lent === 1],
      [
        'two newcomers to welcome, an agency one with a sheet number and health surveillance unknown',
        agencyEngagement !== '' && sheetHealth === 'unknown',
      ],
      ['a first-aid card on the phone with two people who give first aid', firstAiders === 2],
      [
        'a quotation for the house: version 1 accepted as the budget, version 2 in draft',
        quoted.revisions === 2 && quoted.budget,
      ],
      [
        "that quotation's contract checks, with the company's ten-year insurance",
        quoted.checks === 1,
      ],
      [
        "a quotation for the flats' roof that answers the safety plan, with two measures marked",
        planned.prevention === 2 && planned.state === 'in-review',
      ],
      [
        'withholding checks: one fresh for the flats project, one stale and a hired company never checked, both hired companies linked by a project',
        withholding.checks === 2 &&
          withholding.counterparties === 2 &&
          withholding.linked === 2 &&
          withholding.named === 1,
      ],
      ['an invented low-emission zone with a kept plan', zones === 1],
      ['a dossier with an A1 ending next week', dossierDocuments === 7],
      [
        'an agency invoice two hours over the approved week, to decide',
        agency.lines === 2 && agency.open === 1 && agencyOpen.length === 1,
      ],
      ['an agency worker left out of last week’s payroll file', agencyPaid],
      [
        'safety qualifications, with a site that requires two kinds and its crew, recorded as a temporary or mobile site, and two PC 124 blue-collar workers',
        safe.records === 9 &&
          safe.warned > 0 &&
          safe.temporaryMobile === 'yes' &&
          safe.profiles === 2,
      ],
      [
        'a rest day and a building holiday in the company calendar, and a day off of one site',
        daysOff === 3,
      ],
      [
        'a holiday over the rest day, kept as a holiday line with the day named for a worker not marked PC 124',
        restDayHoliday,
      ],
      [
        'site permits, one ending this Friday before planned work, and a signalling authorisation',
        permits === 5,
      ],
      [
        'permit reminders by e-mail turned on, with one reminder in the log',
        reminded.permits === 1,
      ],
      [
        'vehicle paper reminders by e-mail turned on, with van 1 reminded in the log',
        reminded.papers === 1,
      ],
      [
        'vehicle papers, with a van planned after its inspection certificate ended',
        papers.papers === 3 && papers.after > 0,
      ],
      [
        'prior notice and coordination facts at four sites: advice due, done, unknown, and a linked coordinator',
        coordinated.join() === 'bruges:1,ghent:1,leuven:1,mechelen:1',
      ],
      [
        "the ready-to-start check reads Leuven's coordination facts for its coordinator gap",
        coordinationGapShown,
      ],
      ['a risk assessment and a toolbox talk recorded at Mechelen', mechelenSafety === 2],
      ['a quotation for a public tender that is still open', tendered === 1],
      [
        'extra work approved on paper, and a handover file shared with the homeowner',
        approvals.extras === 'paper' && approvals.shares === 1,
      ],
      ['two equipment inspections, one past the day its report names', inspected === 2],
      ['two appliances in service, one with an unknown leak check', maintained === 2],
      [
        'a guarantee ending, an open complaint, a deposit, money held on an invoice and a contract that renews',
        handedOver === 5,
      ],
      ['a file about a subcontractor who did not finish, with its term', noticed],
      ['energy evidence of the flats, linked to a delivery', energyKept],
      ['two hazardous products in Mechelen, one with diisocyanates', products === 2],
      ['two waste removals in Mechelen, one without its receipt', receiptsMissing === 1],
      [
        'a lease, a hired digger, a theft and a fuel tank for the office to look at',
        officeDue === 4,
      ],
      ['a letter about a van to answer, and one answered', letters === 2],
      [
        'one late customer invoice, one quotation to ask about, one overdue supplier invoice and one claim to enter',
        money.lateInvoices === 1 &&
          money.quotationsToAsk === 1 &&
          money.supplierInvoicesDue === 1 &&
          money.claimDays.length === 1,
      ],
      [
        'two places next to Mechelen looked at before the work, and one access notice to send',
        condition.places === 2 && condition.notices === 1,
      ],
      ['a part-time shift announced late', partTimeLate],
      ['one day of team work and one of separate tasks confirmed', teamDays === 2],
      ['the agency worker in a confirmed team of three or more', agencyTeam >= 3],
      ['the week two weeks back marked as given to payroll', givenWeeks > 1],
      [
        "the office's lists: a certificate to send, holiday days, two trainings, an apprentice",
        registers === '1,6,2,1',
      ],
      [
        'a spill with the client told, pumping with six readings, and a power card',
        logs === '1,1,1,6,1',
      ],
      [
        'the own crew employed in Belgium, for the ready-to-start check',
        // Plus the own newcomer to welcome (BC44), engaged before the dossier is filled.
        domestic ===
          [...people.values()].filter(
            (p) => p.employer === 'own' && p.workerId !== null && !p.deactivated,
          ).length +
            1,
      ],
      [
        'a site in a Dutch town with two own workers planned, one with a Belgian A1 (BC28)',
        abroad.shifts > 0 && abroadCountry === 'NL',
      ],
      [
        'their last two weeks there entered and approved, so the months abroad are counted (BC28)',
        abroad.approvedWeeks === 4,
      ],
      ['a completed order signed by the customer', signatures >= 1],
      ['three snags at the Bruges house, open, fixed and accepted', snagged === 3],
      [
        'a ground-works order at the Bruges house with two findings, one reported',
        grounded.findings === 2 && grounded.told === 1,
      ],
      [
        'ground works at the Gent flats tomorrow with no plans received, and a Walloon finding (ADR 0069)',
        groundNotes.klip && groundNotes.pipeline && groundNotes.walloon,
      ],
      [
        'an unanswered asbestos question for tomorrow, and a find told to the customer (ADR 0096)',
        asbestos.asked && asbestos.told,
      ],
      ['welding tomorrow in offices that stay in use, signed permission not back', fireAsked],
      [
        "last month's solar panels, battery and oil boiler to tell, one without EAN code",
        installed,
      ],
      ['a revoked snag link that showed the roofer only its own snag', linkedSnags === 1],
      ['site diary notes on the two last working days at the Mechelen flats', diaryEntries === 2],
      [
        'a weather stop at the Mechelen flats with its crew, resumed the same morning',
        stopped.workers > 0 && stopped.resumed,
      ],
      [
        'people working now (on a working day during working hours)',
        working === 0 || dashboard.workingNow.length > 0,
      ],
      [
        'obligations required, not applicable and unknown',
        ['required', 'not-applicable', 'unknown'].every((state) => states.includes(state)),
      ],
      [
        'a declaration of works required above €30,000 and with two subcontractors',
        worksDeclarations.some((e) => e.reason === 'threshold-reached') &&
          worksDeclarations.some((e) => e.reason === 'several-subcontractors'),
      ],
      [
        'three payments to counterparties recorded by hand, one corrected',
        paid.payments === 3 && paid.corrected === 1,
      ],
      [
        'four documents received from suppliers, one linked to a project',
        received.recorded === 4 && received.linked === 1,
      ],
      [
        'a company choice away from its default: evidence asked on every withholding check',
        choices.withholdingEvidence === 'every-check' && choices.withholdingYears === 10,
      ],
      [
        'the company’s own count of the economic-unemployment notice days (ADR 0064)',
        choices.economicNoticeCount === 'weekdays',
      ],
      [
        'a withholding check of nine years ago, kept under ten years and deleted under eight',
        checkRetention.deletable[9] === 0 && checkRetention.deletable[7] === 1,
      ],
      [
        'regions and project scope, recorded and not recorded',
        inputs.some((i) => i.region === 'flanders') &&
          inputs.some((i) => i.region === null) &&
          inputs.some((i) => typeof i.contractValueExclVatCents === 'number') &&
          inputs.some((i) => i.contractValueExclVatCents === null),
      ],
      [
        "yesterday's evidence: one confirmed, one stale",
        keptRows.some((row) => row.status === 'confirmed' && !row.stale) &&
          keptRows.some((row) => row.stale),
      ],
      [
        'a translated safety note to the crew, confirmed by one of them',
        messaged >= 2 &&
          leuvenMessages.some(
            (m) =>
              m.kind === 'safety' &&
              m.versions.length === 2 &&
              m.recipients.filter((r) => r.confirmedAt !== null).length === 1,
          ),
      ],
      [
        'expense receipts: approved, rejected with a reason, waiting, and one sent again corrected',
        receipts === 6 &&
          receiptStates.some(
            (r) => r.state === 'approved' && r.supplierName !== null && r.invoiceNumber !== null,
          ) &&
          receiptStates.some((r) => r.state === 'approved') &&
          receiptStates.some((r) => r.state === 'rejected' && r.decisionReason !== null) &&
          receiptStates.some((r) => r.state === 'submitted') &&
          receiptStates.some((r) => r.state === 'submitted' && r.rejections.length === 1),
      ],
      [
        'purchases: ten boards ordered and invoiced, eight delivered, pipes expected, and a request to order',
        purchased === 3 &&
          purchaseList.invoices.filter((invoice) => invoice.state === 'open').length === 1 &&
          purchaseList.requests.filter((r) => r.state === 'open').length === 1 &&
          purchaseList.orders.length === 3 &&
          purchaseList.orders.some((o) => o.deliveries[0]?.lines[0]?.quantityThousandths === 8_000),
      ],
      [
        'customer visits: done, planned, and moved with a note and an open flag',
        houseVisits.some((v) => v.state === 'done') &&
          houseVisits.some((v) => v.state === 'planned') &&
          houseVisits.some(
            (v) =>
              v.state === 'confirmed' &&
              v.movedFrom !== null &&
              v.prepareNote !== null &&
              v.flags.some((flag) => flag.resolvedAt === null),
          ),
      ],
    ];
    const seconds = ((performance.now() - started) / 1000).toFixed(1);
    console.log(
      `\nDemo company "${text.company}" ready in ${seconds} s (${language}, today ${today}).`,
    );
    console.log(
      `  ${String(approvedWeeks)} approved weeks, ${String(dashboard.awaitingApproval.length)} waiting for approval, ${String(orders)} work orders with ${String(photos)} photos and ${String(materialRows)} material rows, ${String(shifts)} planned shifts, ${String(dashboard.workingNow.length)} working now.`,
    );
    console.log(
      `  ${String(trips)} trips in 3 vehicles, ${String(receipts)} expense receipts, ${String(requests)} time-off requests, ${String(mappings)} payroll mapping versions, ${String(declared.size)} declarations of works, ${String(scoped)} regions and project scopes, ${String(kept)} kept evaluations, ${String(visits)} customer visits, a crew message to ${String(messaged)} people, ${String(zones)} invented low-emission zone.`,
    );
    for (const [name, ok] of checks) console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name}`);
    if (checks.some(([, ok]) => !ok)) return;

    if (snapshotFile !== undefined) {
      const written = await writeSnapshot(snapshotFile);
      console.log(`  Snapshot written to ${snapshotFile}: ${written}.`);
    }
    if (!throwaway) {
      console.log('\nSign in on the demo sign-in page as:');
      for (const p of people.values()) {
        if (p.userId === null || extraSites.has(p.key)) continue;
        const role = p.deactivated ? 'former employee' : (p.role ?? '');
        const supervised = (Object.entries(supervisorOf) as [SiteKey, PersonKey][])
          .filter(([, key]) => key === p.key)
          .map(([site]) => text.siteLabels[site]);
        const crew = (crewSites[p.key] ?? []).map((site) => text.siteLabels[site]);
        const sites = p.role === 'supervisor' ? supervised : crew;
        console.log(`  ${p.name.padEnd(20)} ${role.padEnd(16)} ${sites.join(', ')}`);
      }
      if (extraCrew > 0)
        console.log(`  … and ${String(extraCrew)} more employees across the sites`);
      console.log('\nWhat to try with each role: docs/demo-guide.md');
      console.log('Start the app with "npm run dev -w backend" and open http://localhost:8787.');
    }
    process.exitCode = 0;
    if (options.serve) {
      console.log(`Serving the demo company on ${base} until stopped.`);
      await new Promise<void>((resolve) => {
        process.once('SIGTERM', resolve);
        process.once('SIGINT', resolve);
      });
    }
  } finally {
    dev.kill('SIGTERM');
    if (workDir !== null) rmSync(workDir, { recursive: true, force: true });
  }
}

await main();
