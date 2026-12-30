/**
 * The office's plain registers (ADRs 0137 to 0140), for administrators: list, add, change against
 * the version read, and remove. One set of rules for all of them; what each holds is described in
 * the domain. A register behind a company choice lists, adds and changes nothing while the choice
 * is off; a line can still be removed. Nothing here blocks other work.
 */
import type { LocalDate } from '../domain/dates';
import {
  averagePeople,
  HEADCOUNT_LIMITS,
  headcountState,
  type HeadcountState,
} from '../domain/headcount';
import {
  isRecordId,
  readRegisterFields,
  type RegisterFields,
  type RegisterSpec,
} from '../domain/office-registers';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** A line as stored: its fields beside its id and version. */
export type RegisterRecord = RegisterFields & {
  readonly id: string;
  readonly version: number;
};

/** `unknown`: a record it names does not exist. `taken`: another line already has its place. */
export type RegisterRefusal = 'unknown' | 'taken';

/** A thing the company handed to the worker who reads it. */
export interface OwnItem {
  readonly id: string;
  readonly kind: string;
  readonly name: string;
  readonly identifier: string | null;
  readonly quantity: number;
  readonly givenOn: LocalDate;
}

/** Where a tool was, from a day the office typed, or else from when it was recorded. */
export interface ToolPlace {
  readonly worksiteId: string | null;
  readonly vehicleId: string | null;
  readonly placedOn: LocalDate | null;
  readonly recordedAt: string;
}

/** A tool as its site sees it: no hire company, cost or paper, which stay with the office. */
export interface SiteTool {
  readonly id: string;
  readonly kind: string;
  readonly name: string;
  readonly identifier: string | null;
  readonly placedOn: LocalDate | null;
  /** Null for an own tool, or when the office typed none. */
  readonly hireEndsOn: LocalDate | null;
  readonly nextInspectionOn: LocalDate | null;
}

/** Own equipment on the VAT list for a site abroad (BC122), without its value or VAT number. */
export interface SiteAbroad {
  readonly id: string;
  readonly number: number;
  readonly name: string;
  readonly identifier: string | null;
  readonly quantity: number;
  readonly leftOn: LocalDate;
  readonly returnedOn: LocalDate | null;
}

export interface OfficeRegisterStore {
  list(spec: RegisterSpec): Promise<RegisterRecord[]>;
  get(spec: RegisterSpec, id: string): Promise<RegisterRecord | null>;
  add(
    spec: RegisterSpec,
    record: RegisterRecord,
    actorId: string,
    at: string,
    /** `reported`: a supervisor entered it from the site (ADR 0200). */
    action?: 'added' | 'reported',
  ): Promise<'added' | 'duplicate' | 'full' | RegisterRefusal>;
  update(
    spec: RegisterSpec,
    record: RegisterRecord,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<'changed' | 'stale' | RegisterRefusal>;
  /** False when there was nothing to remove. */
  remove(spec: RegisterSpec, id: string, actorId: string, at: string): Promise<boolean>;
  /** The newest place first; null when there is no such tool. */
  toolPlaces(id: string): Promise<ToolPlace[] | null>;
  /** What is at a site and not gone, by name. */
  siteTools(worksiteId: string): Promise<SiteTool[]>;
  siteAbroad(worksiteId: string): Promise<SiteAbroad[]>;
  /** What a worker was handed and did not return, newest first. */
  itemsWith(workerId: string): Promise<OwnItem[]>;
  due(today: LocalDate): Promise<OfficeDue>;
  headcount(day: LocalDate): Promise<HeadcountFound>;
}

/** How many lines of each register ask for a look; the Overview and the weekly e-mail show them. */
export interface OfficeDue {
  readonly papers: number;
  readonly tasks: number;
  readonly tools: number;
  readonly damage: number;
  /** Days that come back at the company's own buildings (BC100, BC120). */
  readonly premises: number;
  /** The company's own pay days, near or late (BC105). */
  readonly payDays: number;
  /** What to look at now the company nears 20 or 50 people (BC115); 0 while the choice is off. */
  readonly headcount: number;
  /** 1 when the yearly notice about the company doctor is due (BC110). */
  readonly doctorNotice: number;
  /** Work rules (BC108): changes in force without a noted copy, and a look older than a year. */
  readonly workRules: number;
  /** Kinds of dust whose last risk analysis is almost a year old, or older (BC94). */
  readonly dust: number;
}

/** Counts only: never who. */
export interface HeadcountFound {
  /** Days in service over the last 365 days, twice for full time (`headcount.ts`). */
  readonly halfDays: number;
  readonly today: number;
}

export interface OfficeRegisterDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly registers: OfficeRegisterStore;
}

export interface RegisterList {
  /** False while the company choice it needs is off. */
  readonly enabled: boolean;
  readonly records: readonly RegisterRecord[];
}

const now = (deps: OfficeRegisterDeps): string => new Date(deps.clock.now()).toISOString();

const enabled = async (deps: OfficeRegisterDeps, spec: RegisterSpec): Promise<boolean> =>
  spec.choice === undefined || (await currentChoices(deps.choices))[spec.choice];

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

const REFUSED: Readonly<Record<RegisterRefusal, Result<never>>> = {
  unknown: fail({ kind: 'invalid', field: 'reference', reason: 'unknown' }),
  taken: fail({ kind: 'conflict', reason: 'already-recorded' }),
};

const asBody = (raw: unknown): Readonly<Record<string, unknown>> =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw)
    ? (raw as Readonly<Record<string, unknown>>)
    : {};

const sameFields = (spec: RegisterSpec, a: RegisterFields, b: RegisterFields): boolean =>
  Object.keys(spec.fields).every((name) => a[name] === b[name]);

export async function listRegister(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
  spec: RegisterSpec,
): Promise<Result<RegisterList>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const on = await enabled(deps, spec);
  return ok({ enabled: on, records: on ? await deps.registers.list(spec) : [] });
}

/** Adds a line. The browser chooses the id, so a repeated request returns the same one. */
export async function addToRegister(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
  spec: RegisterSpec,
  raw: unknown,
): Promise<Result<{ readonly record: RegisterRecord; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await enabled(deps, spec))) return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const id = body['id'];
  if (!isRecordId(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readRegisterFields(spec, body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const record: RegisterRecord = { ...read.fields, id, version: 1 };
  const added = await deps.registers.add(spec, record, allowed.value.userId, now(deps));
  switch (added) {
    case 'added':
      return ok({ record, replayed: false });
    case 'full':
      return fail({ kind: 'conflict', reason: 'too-many-records' });
    case 'duplicate': {
      const stored = await deps.registers.get(spec, id);
      return stored !== null && sameFields(spec, stored, record)
        ? ok({ record: stored, replayed: true })
        : fail({ kind: 'conflict', reason: 'mutation-reused' });
    }
    default:
      return REFUSED[added];
  }
}

export async function changeInRegister(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
  spec: RegisterSpec,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly record: RegisterRecord }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await enabled(deps, spec))) return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readRegisterFields(spec, body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = isRecordId(id) ? await deps.registers.get(spec, id) : null;
  if (stored === null) return fail({ kind: 'not-found' });
  // A retried save that already arrived changes nothing.
  if (sameFields(spec, stored, read.fields)) return ok({ record: stored });
  const record: RegisterRecord = { ...read.fields, id, version: version + 1 };
  const changed = await deps.registers.update(
    spec,
    record,
    version,
    allowed.value.userId,
    now(deps),
  );
  if (changed === 'changed') return ok({ record });
  return changed === 'stale'
    ? fail({ kind: 'conflict', reason: 'stale-version' })
    : REFUSED[changed];
}

/** Removes a line, also while its choice is off; the audit keeps that it was there. */
export async function removeFromRegister(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
  spec: RegisterSpec,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return isRecordId(id) && (await deps.registers.remove(spec, id, allowed.value.userId, now(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Where a tool was before (BC72, ADR 0138): sites and vehicles, never a person. */
export async function listToolPlaces(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly places: readonly ToolPlace[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const places = isRecordId(id) ? await deps.registers.toolPlaces(id) : null;
  return places === null ? fail({ kind: 'not-found' }) : ok({ places });
}

export interface SiteToolList {
  readonly siteLabel: string;
  readonly today: LocalDate;
  readonly tools: readonly SiteTool[];
  readonly abroad: readonly SiteAbroad[];
}

/** For administrators and the site's supervisors today (BC72); another site is "not found". */
export async function listSiteTools(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteToolList>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = isRecordId(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const day = await today(deps);
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  return ok({
    siteLabel: site.label,
    today: day,
    tools: await deps.registers.siteTools(worksiteId),
    abroad: await deps.registers.siteAbroad(worksiteId),
  });
}

/**
 * What the signed-in worker still has from the company (BC72, ADR 0138 amendment of 26 December
 * 2026): their own lines only, while the company keeps the list and shows it to workers.
 */
export async function myWorkerItems(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
): Promise<Result<{ readonly enabled: boolean; readonly items: readonly OwnItem[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const [choices, worker] = await Promise.all([
    currentChoices(deps.choices),
    deps.store.findWorkerByUser(actor.userId),
  ]);
  if (!choices.workerItems || !choices.workerOwnItems || worker === null)
    return ok({ enabled: false, items: [] });
  return ok({ enabled: true, items: await deps.registers.itemsWith(worker.id) });
}

/** What asks for a look, as counts only. */
export async function officeDue(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
): Promise<Result<OfficeDue>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok(await deps.registers.due(await today(deps))) : allowed;
}

export interface Headcount {
  /** False while the company choice `headcountNotice` is off; nothing is counted then. */
  readonly enabled: boolean;
  readonly average: number;
  readonly today: number;
  readonly limits: readonly { readonly limit: number; readonly state: HeadcountState }[];
}

/** An estimate of the number of people (BC115, ADR 0232), for administrators. */
export async function headcount(
  deps: OfficeRegisterDeps,
  actor: Actor | null,
): Promise<Result<Headcount>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).headcountNotice)
    return ok({ enabled: false, average: 0, today: 0, limits: [] });
  const found = await deps.registers.headcount(await today(deps));
  return ok({
    enabled: true,
    average: averagePeople(found.halfDays),
    today: found.today,
    limits: HEADCOUNT_LIMITS.map((limit) => ({
      limit,
      state: headcountState(found.halfDays, limit),
    })),
  });
}
