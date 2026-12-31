/**
 * Long service (BC126, ADR 0241) and the Overview's lines about contracts (BC121, ADR 0240), for
 * administrators only. Nothing is read while a choice is off. The browser words the days and the
 * amounts; the server says whether a day of work is recorded in the year before a bonus, and adds
 * the extra days to the leave figures so that a repeated press adds nothing.
 */
import type { ContractKind } from '../domain/contract-kinds';
import type { LocalDate } from '../domain/dates';
import type { JointCommittee } from '../domain/joint-committees';
import { HALF_DAYS_MAX, isLeaveYear, type LeaveAllowance } from '../domain/leave-allowances';
import {
  anniversary,
  BONUS_YEARS,
  LONG_SERVICE_YEARS,
  type LongService,
} from '../domain/long-service';
import type { Body } from '../domain/office-records';
import { hasPermission } from '../domain/roles';
import type { WorkerCategory } from '../domain/sites';
import { addDays } from '../domain/timesheets';
import { currentChoices } from './company-choices';
import type { Actor } from './identity-ports';
import type { OfficeRecord, OfficeRecordDeps, OfficeRecordStore } from './office-records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** One of the company's own engagements, with whether it is manual work (BC29). */
export interface ServiceEngagement {
  readonly id: string;
  readonly workerId: string;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly category: WorkerCategory;
}

/** From the first day up to, and without, the day the years are reached. */
export interface WorkWindow {
  readonly engagementId: string;
  readonly workerId: string;
  readonly from: LocalDate;
  readonly before: LocalDate;
}

export interface ServiceEngagementStore {
  /** The company's own engagements, without erased workers. */
  own(): Promise<ServiceEngagement[]>;
  /** The engagements of the windows in which a start of work is recorded. */
  worked(windows: readonly WorkWindow[]): Promise<string[]>;
}

export interface LongServiceStore extends OfficeRecordStore<LongService> {
  /** Both changes or none; false when one of the two changed since it was read. */
  addLeave(
    record: OfficeRecord<LongService>,
    year: number,
    allowance: Pick<OfficeRecord<LeaveAllowance>, 'id' | 'version'>,
    halfDays: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
}

export interface LongServiceDeps extends OfficeRecordDeps<LongService> {
  readonly records: LongServiceStore;
  readonly service: ServiceEngagementStore;
  readonly committees: { list(): Promise<JointCommittee[]> };
  readonly allowances: Pick<OfficeRecordStore<LeaveAllowance>, 'list'>;
}

export interface LongServiceYear {
  readonly enabled: boolean;
  readonly year: number;
  /** The committee recorded for manual workers today; null when none is. */
  readonly committee: string | null;
  readonly records: readonly OfficeRecord<LongService>[];
  /** Every own engagement of the people who may do manual work that year, or have a record. */
  readonly engagements: readonly ServiceEngagement[];
  /** Engagements that reach a bonus in the year and have a day of work in the year before it. */
  readonly worked: readonly string[];
  /** The year's leave figures; null while the company does not keep them. */
  readonly allowances:
    | readonly Pick<OfficeRecord<LeaveAllowance>, 'id' | 'version' | 'workerId' | 'halfDays'>[]
    | null;
}

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

const manualCommittee = (values: ServiceFacts['committees'], day: LocalDate): string | null =>
  values
    .filter((value) => value.staffGroup === 'manual' && value.startsOn <= day)
    .reduce<ServiceFacts['committees'][number] | null>(
      (last, value) => (last === null || value.startsOn > last.startsOn ? value : last),
      null,
    )?.committee ?? null;

export async function readLongServiceYear(
  deps: LongServiceDeps,
  actor: Actor | null,
  raw: string | null,
): Promise<Result<LongServiceYear>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const year = Number(raw ?? day.slice(0, 4));
  if (!isLeaveYear(year)) return fail({ kind: 'invalid', field: 'year', reason: 'range' });
  const choices = await currentChoices(deps.choices);
  if (!choices.longService)
    return ok({
      enabled: false,
      year,
      committee: null,
      records: [],
      engagements: [],
      worked: [],
      allowances: null,
    });
  const [records, own, committees, allowances] = await Promise.all([
    deps.records.list(),
    deps.service.own(),
    deps.committees.list(),
    choices.leaveBalance ? deps.allowances.list() : null,
  ]);
  const confirmed = new Map(records.map((record) => [record.engagementId, record.seniorityFrom]));
  const listed = own.filter(
    ({ id, startsOn, endsOn, category }) =>
      confirmed.has(id) ||
      (category !== 'other' &&
        startsOn <= `${year}-12-31` &&
        (endsOn === null || endsOn >= `${year}-01-01`)),
  );
  // With the earlier contracts of the same people, which may count along.
  const people = new Set(listed.map(({ workerId }) => workerId));
  const engagements = own.filter(({ workerId }) => people.has(workerId));
  const windows = engagements.flatMap(({ id, workerId, startsOn }) => {
    const from = confirmed.get(id) ?? startsOn;
    const years = year - Number(from.slice(0, 4));
    if (!BONUS_YEARS.includes(years)) return [];
    return [
      {
        engagementId: id,
        workerId,
        from: anniversary(from, years - 1),
        before: anniversary(from, years),
      },
    ];
  });
  return ok({
    enabled: true,
    year,
    committee: manualCommittee(committees, day),
    records,
    engagements,
    worked: windows.length === 0 ? [] : await deps.service.worked(windows),
    allowances:
      allowances
        ?.filter((allowance) => allowance.year === year)
        .map(({ id, version, workerId, halfDays }) => ({ id, version, workerId, halfDays })) ??
      null,
  });
}

/** Adds the extra days of a year to the worker's leave figure, once. */
export async function addServiceLeave(
  deps: LongServiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<OfficeRecord<LongService>>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const choices = await currentChoices(deps.choices);
  if (!choices.longService || !choices.leaveBalance)
    return fail({ kind: 'conflict', reason: 'choice-off' });
  const { year, days, version, allowanceVersion } = (raw ?? {}) as Body;
  if (!isLeaveYear(year)) return fail({ kind: 'invalid', field: 'year', reason: 'range' });
  if (days !== 1 && days !== 2 && days !== 3)
    return fail({ kind: 'invalid', field: 'days', reason: 'range' });
  const record = await deps.records.get(id);
  if (record === null) return fail({ kind: 'not-found' });
  if (record.leaveYears.includes(year))
    // The same press again, or somebody else was first.
    return typeof version === 'number' && record.version === version + 1
      ? ok(record)
      : fail({ kind: 'conflict', reason: 'already-there' });
  const allowance = (await deps.allowances.list()).find(
    (one) => one.workerId === record.workerId && one.year === year,
  );
  if (allowance === undefined) return fail({ kind: 'invalid', field: 'year', reason: 'required' });
  if (record.version !== version || allowance.version !== allowanceVersion)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  if (allowance.halfDays + 2 * days > HALF_DAYS_MAX)
    return fail({ kind: 'invalid', field: 'days', reason: 'range' });
  const added = await deps.records.addLeave(
    record,
    year,
    allowance,
    2 * days,
    allowed.value.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  return added
    ? ok({
        ...record,
        leaveYears: [...record.leaveYears, year].sort((a, b) => a - b),
        version: record.version + 1,
      })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** How many days ahead the Overview names somebody's 15, 25, 30 or 35 years. */
export const SERVICE_AHEAD_DAYS = 30;

export interface ContractDateDeps extends SiteDeps, Pick<LongServiceDeps, 'choices'> {
  readonly contractKinds: Pick<OfficeRecordStore<ContractKind>, 'list'>;
  readonly records: Pick<OfficeRecordStore<LongService>, 'list'>;
  readonly service: ServiceEngagementStore;
  readonly committees: LongServiceDeps['committees'];
  /** First days of building holidays whose six-week day is near (BC109, ADR 0239). */
  readonly closuresSoon: (today: LocalDate) => Promise<readonly LocalDate[]>;
}

/** What says who reaches 15, 25, 30 or 35 years. */
export interface ServiceFacts {
  readonly own: readonly ServiceEngagement[];
  readonly records: readonly Pick<LongService, 'engagementId' | 'seniorityFrom'>[];
  readonly committees: readonly Pick<JointCommittee, 'staffGroup' | 'committee' | 'startsOn'>[];
}

/** One day per person who reaches those years within 30 days, for the Overview and the e-mail. */
export function serviceDays(
  { own, records, committees }: ServiceFacts,
  day: LocalDate,
): LocalDate[] {
  const committee = manualCommittee(committees, day);
  if (committee !== null && committee !== '124') return [];
  const confirmed = new Map(records.map((record) => [record.engagementId, record.seniorityFrom]));
  const until = addDays(day, SERVICE_AHEAD_DAYS);
  return own
    .filter(({ endsOn }) => endsOn === null || endsOn >= day)
    .flatMap(({ id, workerId, endsOn, category }) => {
      if (category === 'other') return [];
      const known = confirmed.get(id);
      // An earlier contract may count until the office confirms a day.
      const starts =
        known === undefined
          ? own.filter((one) => one.workerId === workerId).map((one) => one.startsOn)
          : [known];
      return starts
        .flatMap((from) => LONG_SERVICE_YEARS.map((years) => anniversary(from, years)))
        .filter((on) => on >= day && on <= until && (endsOn ?? on) >= on)
        .sort()
        .slice(0, 1);
    })
    .sort();
}

/** A contract that is not over, without whose it is; the browser says what asks for a look. */
export type OpenContract = Pick<ContractKind, 'kind' | 'endsOn' | 'signedOn'> & {
  readonly startsOn: LocalDate;
  readonly engagedUntil: LocalDate | null;
};

export async function dueContractDates(
  deps: ContractDateDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly contracts: readonly OpenContract[];
    readonly service: readonly LocalDate[];
    readonly closures: readonly LocalDate[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { temporaryContracts, longService, leaveBalance } = await currentChoices(deps.choices);
  if (!temporaryContracts && !longService && !leaveBalance)
    return ok({ contracts: [], service: [], closures: [] });
  const day = await today(deps);
  const closures = leaveBalance ? await deps.closuresSoon(day) : [];
  if (!temporaryContracts && !longService) return ok({ contracts: [], service: [], closures });
  const [own, kinds, records, committees] = await Promise.all([
    deps.service.own(),
    temporaryContracts ? deps.contractKinds.list() : [],
    longService ? deps.records.list() : [],
    longService ? deps.committees.list() : [],
  ]);
  const current = own.filter(({ endsOn }) => endsOn === null || endsOn >= day);
  const byId = new Map(current.map((engagement) => [engagement.id, engagement]));
  const contracts = kinds.flatMap(({ engagementId, kind, endsOn, signedOn }) => {
    const engagement = byId.get(engagementId);
    return engagement === undefined || kind === 'no-end'
      ? []
      : [
          {
            kind,
            endsOn,
            signedOn,
            startsOn: engagement.startsOn,
            engagedUntil: engagement.endsOn,
          },
        ];
  });
  return ok({
    contracts,
    service: longService ? serviceDays({ own, records, committees }, day) : [],
    closures,
  });
}
