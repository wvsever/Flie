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
 *   node scripts/demo-data.ts [--reset] [--language nl|fr] [--port 8790]
 *   node scripts/demo-data.ts --rehearse   (throwaway database, then checks; used by npm run check)
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import {
  FIRST_NAMES,
  SITES,
  SURNAMES,
  TEXT,
  type DemoLanguage,
  type DemoText,
  type SiteKey,
} from './demo-fixtures.ts';
import { sitePhoto, type PhotoScene } from './demo-photos.ts';

const root = new URL('..', import.meta.url).pathname;
const backend = join(root, 'backend');
const wranglerBin = join(root, 'node_modules', '.bin', 'wrangler');
const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' };
const TZ = 'Europe/Brussels';

const { values: options } = parseArgs({
  options: {
    reset: { type: 'boolean', default: false },
    rehearse: { type: 'boolean', default: false },
    language: { type: 'string', default: 'nl' },
    port: { type: 'string', default: '8790' },
  },
});
if (options.language !== 'nl' && options.language !== 'fr') {
  throw new Error('--language must be nl or fr');
}
const language: DemoLanguage = options.language;
const text: DemoText = TEXT[language];
const workDir = options.rehearse ? mkdtempSync(join(tmpdir(), 'flie-demo-')) : null;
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

function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** 1 for Monday to 7 for Sunday. */
function isoWeekday(date: string): number {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return ((new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7) + 1;
}

const mondayOf = (date: string): string => addDays(date, 1 - isoWeekday(date));

/** Belgian public holidays: fixed dates and the Easter-based ones. */
function holidays(year: number): Set<string> {
  // Anonymous Gregorian algorithm for Easter Sunday.
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  const easter = `${String(year)}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return new Set([
    ...['01-01', '05-01', '07-21', '08-15', '11-01', '11-11', '12-25'].map(
      (md) => `${String(year)}-${md}`,
    ),
    addDays(easter, 1),
    addDays(easter, 39),
    addDays(easter, 50),
  ]);
}
const isWorkday = (date: string): boolean =>
  isoWeekday(date) <= 5 && !holidays(Number(date.slice(0, 4))).has(date);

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

type PersonKey =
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
    case 'sup1':
    case 'e3':
    case 'e4':
    case 'el1':
      return 'mechelen';
    case 'sup2':
    case 'e6':
      return 'leuven';
    case 'e1':
    case 'e2':
    case 'r1':
    case 'r2':
      return 'bruges';
    case 'former':
      return date <= formerLastDay ? 'bruges' : null;
    case 'e5':
      return 'ghent';
    case 'e7':
      return day <= 3 ? 'leuven' : 'namur';
    case 'admin':
      return null;
  }
}
const crewSites: Partial<Record<PersonKey, SiteKey[]>> = {
  sup1: ['mechelen'],
  sup2: ['leuven'],
  e1: ['bruges'],
  e2: ['bruges'],
  e3: ['mechelen'],
  e4: ['mechelen'],
  e5: ['ghent'],
  e6: ['leuven'],
  e7: ['leuven', 'namur'],
  el1: ['mechelen'],
  r1: ['bruges'],
  r2: ['bruges'],
  former: ['bruges'],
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

function wrangler(args: readonly string[]): string {
  const run = spawnSync(wranglerBin, [...args, '--local', '--persist-to', persistDir], {
    cwd: backend,
    env,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (run.status !== 0) {
    throw new Error(`wrangler ${args.join(' ')} failed:\n${run.stdout}${run.stderr}`);
  }
  return run.stdout;
}

function executeSql(name: string, statements: readonly string[]): void {
  const dir = workDir ?? mkdtempSync(join(tmpdir(), 'flie-demo-sql-'));
  const file = join(dir, `${name}.sql`);
  writeFileSync(file, statements.join('\n'));
  wrangler(['d1', 'execute', 'DB', '--file', file]);
  if (workDir === null) rmSync(dir, { recursive: true, force: true });
}

function existingUsers(): number {
  try {
    const output = wrangler([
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
    `INSERT INTO users (id, display_name, role, status, created_at, updated_at, deactivated_at) VALUES ${users
      .map((p) =>
        row(
          p.userId,
          p.name,
          p.role,
          p.deactivated ? 'deactivated' : 'active',
          setupAt,
          p.deactivated ? instant(addDays(formerLastDay, 3), 9 * 60) : setupAt,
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
    for (const site of sites) {
      if (supervisorOf[site] === key) continue; // Already assigned as the site's supervisor.
      assignments.push(
        row(
          randomUUID(),
          workerOf(key),
          siteIds[site],
          'crew',
          setupDate,
          key === 'former' ? formerLastDay : null,
          setupAt,
          setupAt,
        ),
      );
    }
  }
  statements.push(
    `INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES ${assignments.join(',\n')};`,
  );
  return statements;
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

function historyStatements(): string[] {
  const events: string[] = [];
  const adjustments: string[] = [];
  const audits: string[] = [];
  const workers = [...people.values()].filter((p) => p.workerId !== null);
  for (let date = weeks[0] ?? thisMonday; date < today; date = addDays(date, 1)) {
    if (!isWorkday(date)) continue;
    const friday = isoWeekday(date) === 5;
    for (const p of workers) {
      const site = siteFor(p.key, date);
      if (site === null) continue;
      if (random() < 0.04) continue; // Sick or on leave.
      const start = 7 * 60 + between(-8, 12);
      const pause = 12 * 60 + between(0, 5);
      const resume = pause + 30 + between(0, 3);
      const stop = (friday ? 14 * 60 : 15 * 60 + 30) + between(-5, 20);
      // Two weeks ago on Friday, one worker forgot to clock their lunch break.
      const noBreak = p.key === 'e1' && friday && mondayOf(date) === twoWeeksAgo;
      const day: HistoryEvent[] = [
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
      const health = await fetch(`${base}/api/v1/health`);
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
  // approved week, the supervisor adds the break with a reason, and approves it again.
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
    await approve('e1', twoWeeksAgo);
  }
  return approved;
}

interface WorkOrder {
  readonly id: string;
  readonly version: number;
  readonly state: string;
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
    for (const scene of PHOTOS[step.key] ?? []) {
      await uploadPhoto(step.assignee, order.id, sitePhoto(scene, photoSeed++));
      photos += 1;
    }
    if (step.until === 'in-progress') continue;
    await act(
      step.assignee,
      'complete',
      step.note === undefined ? {} : { note: text.completionNotes[step.note] },
    );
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

async function plan(): Promise<number> {
  const days: string[] = [];
  for (let date = today; date < addDays(thisMonday, 14); date = addDays(date, 1)) {
    if (isWorkday(date)) days.push(date);
  }
  const absenceDay = days.find((d) => d >= addDays(thisMonday, 7) && isoWeekday(d) === 2) ?? null;
  const helpDay = days.find((d) => d >= addDays(thisMonday, 7) && isoWeekday(d) === 4) ?? null;
  let helpShift: string | null = null;
  let shifts = 0;
  for (const date of days) {
    for (const [key] of Object.entries(crewSites) as [PersonKey, SiteKey[]][]) {
      const site = siteFor(key, date);
      if (site === null || person(key).deactivated) continue;
      const friday = isoWeekday(date) === 5;
      let startsAt = '07:00';
      if (key === 'e4' && date === absenceDay) {
        await api('admin', 'POST', '/plan/absences', {
          id: randomUUID(),
          workerId: workerOf(key),
          date,
          startsAt: '07:00',
          endsAt: '12:00',
          reason: text.absence,
        });
        startsAt = '12:30';
      }
      const id = randomUUID();
      await api('admin', 'POST', '/plan/shifts', {
        id,
        workerId: workerOf(key),
        worksiteId: siteIds[site],
        date,
        startsAt,
        endsAt: friday ? '14:00' : '15:30',
        note: site === 'mechelen' && date === days[1] ? text.concreteNote : '',
      });
      if (key === 'e5' && date === helpDay) helpShift = id;
      shifts += 1;
    }
  }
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
async function today_(): Promise<number> {
  if (!isWorkday(today) || nowMinutes < 6 * 60 + 30 || nowMinutes > 21 * 60) return 0;
  const startAt = Math.min(7 * 60, nowMinutes - 20);
  let clockedIn = 0;
  for (const [key] of Object.entries(crewSites) as [PersonKey, SiteKey[]][]) {
    const site = siteFor(key, today);
    const p = person(key);
    if (site === null || p.deactivated) continue;
    if (key === 'e5') continue; // Not started yet.
    const start = startAt + between(-5, 10);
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
  if (!options.rehearse) {
    if (options.reset) {
      rmSync(persistDir, { recursive: true, force: true });
    } else if (existingUsers() > 0) {
      throw new Error('The local database already has data. Run again with --reset to replace it.');
    }
  }
  wrangler(['d1', 'migrations', 'apply', 'DB']);
  executeSql('base', baseStatements());
  executeSql('history', historyStatements());

  const dev = await startServer();
  try {
    const approvedWeeks = await timesheets();
    const orders = await workOrders();
    const shifts = await plan();
    await api('admin', 'POST', '/invitations', { displayName: invitedName, role: 'employee' });
    const working = await today_();
    const dashboard = await api<Dashboard>('admin', 'GET', '/dashboard');

    const checks: [string, boolean][] = [
      ['weeks waiting for approval', dashboard.awaitingApproval.length > 0],
      ['a start without a site today', working === 0 || dashboard.pendingSites.length > 0],
      ['work orders waiting for acceptance', dashboard.awaitingAcceptance.length >= 2],
      [
        'people working now (on a working day during working hours)',
        working === 0 || dashboard.workingNow.length > 0,
      ],
    ];
    const seconds = ((performance.now() - started) / 1000).toFixed(1);
    console.log(
      `\nDemo company "${text.company}" ready in ${seconds} s (${language}, today ${today}).`,
    );
    console.log(
      `  ${String(approvedWeeks)} approved weeks, ${String(dashboard.awaitingApproval.length)} waiting for approval, ${String(orders)} work orders with ${String(photos)} photos, ${String(shifts)} planned shifts, ${String(dashboard.workingNow.length)} working now.`,
    );
    for (const [name, ok] of checks) console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name}`);
    if (checks.some(([, ok]) => !ok)) return;

    if (!options.rehearse) {
      console.log('\nSign in on the demo sign-in page as:');
      for (const p of people.values()) {
        if (p.userId === null) continue;
        const role = p.deactivated ? 'former employee' : (p.role ?? '');
        const supervised = (Object.entries(supervisorOf) as [SiteKey, PersonKey][])
          .filter(([, key]) => key === p.key)
          .map(([site]) => text.siteLabels[site]);
        const crew = (crewSites[p.key] ?? []).map((site) => text.siteLabels[site]);
        const sites = p.role === 'supervisor' ? supervised : crew;
        console.log(`  ${p.name.padEnd(20)} ${role.padEnd(16)} ${sites.join(', ')}`);
      }
      console.log('\nWhat to try with each role: docs/demo-guide.md');
      console.log('Start the app with "npm run dev -w backend" and open http://localhost:8787.');
    }
    process.exitCode = 0;
  } finally {
    dev.kill('SIGTERM');
    if (workDir !== null) rmSync(workDir, { recursive: true, force: true });
  }
}

await main();
