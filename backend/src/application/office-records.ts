/**
 * The office's registers about workers: sick-pay certificates (ADR 0141), yearly leave (BC71,
 * ADR 0142), trainings (BC74, ADR 0143), apprentices (BC75, ADR 0144) and, encrypted (ADR 0153),
 * flexi-jobs, student contracts, written requests (BC89 to BC91, ADRs 0154 to 0156) and the RVA's
 * numbers for bad-weather notices (BC6, ADR 0091), Dimona references and permit renewals (ADR 0202), the answers of the nine-points sheet (ADR 0212), work away from home (ADR 0214), claims on a wage (ADR 0250),
 * kinds of contract (ADR 0240), long service (ADR 0241),
 * and people at a company (ADR 0203). Each is a company choice that is off by default, for administrators only. While it is off nothing is listed, added or
 * changed; a record can still be removed. The browser chooses a record's id, so a repeated request
 * returns the same one, and a change names the version read.
 */
import type { LocalDate } from '../domain/dates';
import { readDriverCard, type DriverCard } from '../domain/tachographs';
import { readAwayStay, sameStay, type AwayStay } from '../domain/away-stays';
import type { CompanyChoiceValues } from '../domain/company-choices';
import { readApprentice, type Apprentice } from '../domain/apprentices';
import { readContractKind, type ContractKind } from '../domain/contract-kinds';
import {
  readCompanyContact,
  readWorkingPartner,
  type CompanyContact,
  type WorkingPartner,
} from '../domain/employer-people';
import {
  readDimonaReference,
  readPermitRenewal,
  type DimonaReference,
  type PermitRenewal,
} from '../domain/engagement-papers';
import { readFitnessDecision, type FitnessDecision } from '../domain/fitness-decisions';
import { readFlexiJob, type FlexiJob } from '../domain/flexi-jobs';
import { isLeaveYear, readLeaveAllowance, type LeaveAllowance } from '../domain/leave-allowances';
import { readLongService, type LongService } from '../domain/long-service';
import { isUuid, sameFields, type Body, type ReadFields } from '../domain/office-records';
import { readNinePoints, type NinePointsAnswers } from '../domain/nine-points';
import { hasPermission } from '../domain/roles';
import { readSickPayClaim, type SickPayClaim } from '../domain/sick-pay-claims';
import { readStudentContract, type StudentContract } from '../domain/student-contracts';
import { readPreventionContact, type PreventionContact } from '../domain/prevention-contacts';
import { readCompetentPerson, type CompetentPerson } from '../domain/risky-work';
import { readTraining, type Training } from '../domain/trainings';
import {
  readWeatherNoticeNumber,
  sameNotice,
  type WeatherNoticeNumber,
} from '../domain/weather-notice-numbers';
import { readWageClaim, type WageClaim } from '../domain/wage-claims';
import { readWorkerRequest, type WorkerRequest } from '../domain/worker-requests';
import { checkCutoffDay } from '../domain/withholding-checks';
import type { AbsenceRequest, AbsenceRequestStore } from './absence-request-ports';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export type OfficeRecord<F> = F & { readonly id: string; readonly version: number };

export interface OfficeRecordStore<F> {
  /** Newest first, at most `RECORDS_MAX`. */
  list(): Promise<OfficeRecord<F>[]>;
  get(id: string): Promise<OfficeRecord<F> | null>;
  /** Taken: the id, or what must be unique, such as a worker and day, is there already. */
  add(id: string, fields: F, actorId: string, at: string): Promise<'added' | 'taken'>;
  update(
    id: string,
    fields: F,
    version: number,
    actorId: string,
    at: string,
  ): Promise<'updated' | 'stale' | 'taken'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  /** Records that somebody read the list, for health data. */
  viewed(actorId: string, at: string, records: number): Promise<void>;
}

/** It only bounds a listing: ten years of records of a company of fifty. */
export const RECORDS_MAX = 2000;

/** What one register is about. */
export interface Register<F> {
  readonly choice:
    | 'sickPayList'
    | 'leaveBalance'
    | 'trainingRecords'
    | 'apprentices'
    | 'flexiJobs'
    | 'studentContracts'
    | 'workerRequests'
    | 'weatherAbsences'
    | 'dimonaReferences'
    | 'permitRenewals'
    | 'ninePointsAnswers'
    | 'fitnessDecisions'
    | 'awayStays'
    | 'wageClaims'
    | 'preventionContacts'
    | 'competentPersons'
    | 'temporaryContracts'
    | 'longService'
    | 'driverCards'
    | 'workingPartners'
    | 'companyContacts';
  read(body: Body, today: LocalDate): ReadFields<F>;
  /** The workers a record names, and in which field. */
  workers(fields: F): readonly { readonly field: string; readonly ids: readonly string[] }[];
  /** The engagement a record is about: the worker's own, with the company itself. */
  engagement?(fields: F): { readonly workerId: string; readonly engagementId: string };
  /** Whether that engagement may be with another company too. */
  readonly anyEmployer?: true;
  /** Only an engagement with another company that is no temporary work agency. */
  readonly otherCompany?: true;
  /** The company a record is about; an archived one takes no new record and no change. */
  employer?(fields: F): string;
  /** Whether two records are about the same thing, where the table itself can't tell. */
  readonly same?: (a: F, b: F) => boolean;
  /** Whether each reading is audited. */
  readonly audited?: true;
  refuse?(fields: F, choices: CompanyChoiceValues, today: LocalDate): [string, string] | null;
}

export const SICK_PAY_REGISTER: Register<SickPayClaim> = {
  choice: 'sickPayList',
  read: readSickPayClaim,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  audited: true,
  // Such a line would be deleted the next night.
  refuse: ({ firstDay }, { sickPayListYears }, day) =>
    firstDay < checkCutoffDay(day, sickPayListYears) ? ['firstDay', 'past-period'] : null,
};
export const LEAVE_REGISTER: Register<LeaveAllowance> = {
  choice: 'leaveBalance',
  read: readLeaveAllowance,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
};
export const TRAINING_REGISTER: Register<Training> = {
  choice: 'trainingRecords',
  read: readTraining,
  workers: ({ attendance }) => [
    { field: 'attendance', ids: [...new Set(attendance.map((line) => line.workerId))] },
  ],
};
export const APPRENTICE_REGISTER: Register<Apprentice> = {
  choice: 'apprentices',
  read: readApprentice,
  workers: ({ workerId, mentorWorkerId }) => [
    { field: 'workerId', ids: [workerId] },
    { field: 'mentorWorkerId', ids: mentorWorkerId === null ? [] : [mentorWorkerId] },
  ],
};

export const FLEXI_JOB_REGISTER: Register<FlexiJob> = {
  choice: 'flexiJobs',
  read: readFlexiJob,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
};
export const STUDENT_CONTRACT_REGISTER: Register<StudentContract> = {
  choice: 'studentContracts',
  read: readStudentContract,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
};
export const WORKER_REQUEST_REGISTER: Register<WorkerRequest> = {
  choice: 'workerRequests',
  read: readWorkerRequest,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  // A request often touches on care or illness.
  audited: true,
};

export const NOTICE_NUMBER_REGISTER: Register<WeatherNoticeNumber> = {
  choice: 'weatherAbsences',
  read: readWeatherNoticeNumber,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  same: sameNotice,
};

export const DIMONA_REGISTER: Register<DimonaReference> = {
  choice: 'dimonaReferences',
  read: readDimonaReference,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
  anyEmployer: true,
};
export const PERMIT_RENEWAL_REGISTER: Register<PermitRenewal> = {
  choice: 'permitRenewals',
  read: readPermitRenewal,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
  anyEmployer: true,
};
export const NINE_POINTS_REGISTER: Register<NinePointsAnswers> = {
  choice: 'ninePointsAnswers',
  read: readNinePoints,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
  otherCompany: true,
  // It says how somebody works, and an inspector may ask for it.
  audited: true,
};
/** Health data (ADR 0210): each reading is audited, and only the company's own engagements count. */
export const FITNESS_REGISTER: Register<FitnessDecision> = {
  choice: 'fitnessDecisions',
  read: readFitnessDecision,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
  audited: true,
};
/** Days on which a worker could not go home (BC35, ADR 0214): one line per worker and day. */
export const AWAY_STAY_REGISTER: Register<AwayStay> = {
  choice: 'awayStays',
  read: readAwayStay,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  same: sameStay,
};
/** Letters that claim a worker's wage (BC82, ADR 0250). They show a debt: each reading is audited. */
export const WAGE_CLAIM_REGISTER: Register<WageClaim> = {
  choice: 'wageClaims',
  read: readWageClaim,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  audited: true,
};
/** Whom the company considers competent for risky work (BC102, ADR 0237), by its own judgement. */
export const COMPETENT_PERSON_REGISTER: Register<CompetentPerson> = {
  choice: 'competentPersons',
  read: readCompetentPerson,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
  anyEmployer: true,
};
/** Whom workers can turn to about safety and health (BC110, ADR 0235); few are workers here. */
export const PREVENTION_CONTACT_REGISTER: Register<PreventionContact> = {
  choice: 'preventionContacts',
  read: readPreventionContact,
  workers: ({ workerId }) => [{ field: 'workerId', ids: workerId === null ? [] : [workerId] }],
};
/** The kind, end and signing day of the company's own contracts (BC121, ADR 0240). */
export const CONTRACT_KIND_REGISTER: Register<ContractKind> = {
  choice: 'temporaryContracts',
  read: readContractKind,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
};
/** The day from which the office counts somebody's years of service (BC126, ADR 0241). */
export const LONG_SERVICE_REGISTER: Register<LongService> = {
  choice: 'longService',
  read: readLongService,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
};
/** The end and last download of a driver's tachograph card (BC119, ADR 0248), one line per engagement. */
export const DRIVER_CARD_REGISTER: Register<DriverCard> = {
  choice: 'driverCards',
  read: readDriverCard,
  workers: ({ workerId }) => [{ field: 'workerId', ids: [workerId] }],
  engagement: (fields) => fields,
};
export const WORKING_PARTNER_REGISTER: Register<WorkingPartner> = {
  choice: 'workingPartners',
  read: readWorkingPartner,
  workers: () => [],
  employer: ({ employerId }) => employerId,
};
export const COMPANY_CONTACT_REGISTER: Register<CompanyContact> = {
  choice: 'companyContacts',
  read: readCompanyContact,
  workers: () => [],
  employer: ({ employerId }) => employerId,
};

export interface OfficeRecordDeps<F> extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly records: OfficeRecordStore<F>;
}

const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

const now = (deps: SiteDeps): string => new Date(deps.clock.now()).toISOString();

export interface OfficeRecordList<F> {
  /** Whether the company keeps this register in Flie; nothing is read while it does not. */
  readonly enabled: boolean;
  readonly records: readonly OfficeRecord<F>[];
}

export async function listOfficeRecords<F>(
  register: Register<F>,
  deps: OfficeRecordDeps<F>,
  actor: Actor | null,
): Promise<Result<OfficeRecordList<F>>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices))[register.choice])
    return ok({ enabled: false, records: [] });
  const records = await deps.records.list();
  if (register.audited && records.length > 0)
    await deps.records.viewed(allowed.value.userId, now(deps), records.length);
  return ok({ enabled: true, records });
}

/** The fields of a body, checked against the choices and the workers they name. */
async function checked<F>(
  register: Register<F>,
  deps: OfficeRecordDeps<F>,
  choices: CompanyChoiceValues,
  body: Body,
): Promise<Result<F>> {
  const day = await today(deps);
  const read = register.read(body, day);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const refused = register.refuse?.(read.fields, choices, day) ?? null;
  if (refused !== null) return fail({ kind: 'invalid', field: refused[0], reason: refused[1] });
  const named = register.workers(read.fields);
  if (named.length > 0) {
    const { workers } = await deps.store.crewRecords([...new Set(named.flatMap(({ ids }) => ids))]);
    const known = new Set(workers.filter((worker) => !worker.erased).map((worker) => worker.id));
    for (const { field, ids } of named)
      if (ids.some((id) => !known.has(id)))
        return fail({ kind: 'invalid', field, reason: 'unknown' });
  }
  const company = register.employer?.(read.fields);
  if (company !== undefined && (await deps.store.getEmployer(company))?.state !== 'active')
    return fail({ kind: 'invalid', field: 'employerId', reason: 'unknown' });
  const about = register.engagement?.(read.fields);
  if (about !== undefined) {
    const engagement = await deps.store.getEngagement(about.engagementId);
    if (engagement?.workerId !== about.workerId)
      return fail({ kind: 'invalid', field: 'engagementId', reason: 'unknown' });
    if (register.otherCompany === true) {
      const employer = await deps.store.getEmployer(engagement.employerId);
      if (employer === null || employer.ownCompany || employer.temporaryAgency)
        return fail({ kind: 'invalid', field: 'engagementId', reason: 'not-another-company' });
    } else if (
      // An agency or another contractor makes its own contracts.
      register.anyEmployer !== true &&
      (await deps.store.getEmployer(engagement.employerId))?.ownCompany !== true
    )
      return fail({ kind: 'invalid', field: 'engagementId', reason: 'other-employer' });
  }
  return ok(read.fields);
}

/** Whether another record is already about the same thing; read only where a register says so. */
async function alreadyThere<F>(
  { same }: Register<F>,
  deps: OfficeRecordDeps<F>,
  fields: F,
  id: string,
): Promise<boolean> {
  if (same === undefined) return false;
  return (await deps.records.list()).some((other) => other.id !== id && same(other, fields));
}

export async function addOfficeRecord<F extends object>(
  register: Register<F>,
  deps: OfficeRecordDeps<F>,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly record: OfficeRecord<F>; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const choices = await currentChoices(deps.choices);
  if (!choices[register.choice]) return fail({ kind: 'conflict', reason: 'choice-off' });
  const body = asBody(raw);
  const id = body['id'];
  if (!isUuid(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const fields = await checked(register, deps, choices, body);
  if (!fields.ok) return fields;
  const replay = (
    stored: OfficeRecord<F>,
  ): Result<{ readonly record: OfficeRecord<F>; readonly replayed: boolean }> =>
    sameFields<F>(stored, fields.value)
      ? ok({ record: stored, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const existing = await deps.records.get(id);
  if (existing !== null) return replay(existing);
  if (await alreadyThere(register, deps, fields.value, id))
    return fail({ kind: 'conflict', reason: 'already-there' });
  if ((await deps.records.add(id, fields.value, allowed.value.userId, now(deps))) === 'taken') {
    // Either the same request arrived twice at once, or there is another record for this.
    const stored = await deps.records.get(id);
    return stored === null ? fail({ kind: 'conflict', reason: 'already-there' }) : replay(stored);
  }
  return ok({ record: { ...fields.value, id, version: 1 }, replayed: false });
}

/** Replaces a record's fields against the version read; the same fields again change nothing. */
export async function updateOfficeRecord<F extends object>(
  register: Register<F>,
  deps: OfficeRecordDeps<F>,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<OfficeRecord<F>>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const choices = await currentChoices(deps.choices);
  if (!choices[register.choice]) return fail({ kind: 'conflict', reason: 'choice-off' });
  const existing = isUuid(id) ? await deps.records.get(id) : null;
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const fields = await checked(register, deps, choices, body);
  if (!fields.ok) return fields;
  if (sameFields<F>(existing, fields.value)) return ok(existing);
  if (await alreadyThere(register, deps, fields.value, id))
    return fail({ kind: 'conflict', reason: 'already-there' });
  const done = await deps.records.update(
    id,
    fields.value,
    version,
    allowed.value.userId,
    now(deps),
  );
  if (done === 'updated') return ok({ ...fields.value, id, version: version + 1 });
  return fail({
    kind: 'conflict',
    reason: done === 'stale' ? 'stale-version' : 'already-there',
  });
}

/** Removes a record, also while the choice is off; the audit keeps that it was there. */
export async function removeOfficeRecord<F>(
  deps: OfficeRecordDeps<F>,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return isUuid(id) && (await deps.records.remove(id, allowed.value.userId, now(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** What the Overview's reminder needs about certificates still to send: no person. */
export type DueCertificate = Pick<SickPayClaim, 'firstDay' | 'kind'>;

export async function dueCertificates(
  deps: OfficeRecordDeps<SickPayClaim>,
  actor: Actor | null,
): Promise<Result<readonly DueCertificate[]>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).sickPayList) return ok([]);
  return ok(
    (await deps.records.list())
      .filter(({ sentOn, outcome }) => sentOn === null && outcome === null)
      .map(({ firstDay, kind }) => ({ firstDay, kind })),
  );
}

/** Days one worker was engaged by the company itself. */
export interface OwnEngagement {
  readonly workerId: string;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
}

export interface LeaveYear {
  readonly enabled: boolean;
  readonly year: number;
  readonly allowances: readonly OfficeRecord<LeaveAllowance>[];
  /** Approved holiday requests that touch the year; their days carry times, never a reason. */
  readonly holidays: readonly Pick<AbsenceRequest, 'workerId' | 'days'>[];
  readonly engagements: readonly OwnEngagement[];
  /** Who follows other rules during a closure (BC109, ADR 0239), with the days it is about. */
  readonly apart: readonly ApartEngagement[];
}

/** An agency worker, or an own engagement recorded as a student contract or flexi-job. */
export interface ApartEngagement extends OwnEngagement {
  readonly kind: 'agency' | 'student-contract' | 'flexi-job';
}

export interface LeaveYearDeps extends OfficeRecordDeps<LeaveAllowance> {
  readonly absenceRequests: Pick<AbsenceRequestStore, 'approvedHolidaysBetween'>;
  readonly engagements: {
    /** The company's own engagements that touch the range, without erased workers. */
    ownBetween(from: LocalDate, to: LocalDate): Promise<OwnEngagement[]>;
    apartBetween(from: LocalDate, to: LocalDate): Promise<ApartEngagement[]>;
  };
}

/** What the browser needs to say who has holiday days left in a year. */
export async function readLeaveYear(
  deps: LeaveYearDeps,
  actor: Actor | null,
  raw: string | null,
): Promise<Result<LeaveYear>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const year = Number(raw);
  if (!isLeaveYear(year)) return fail({ kind: 'invalid', field: 'year', reason: 'range' });
  const choices = await currentChoices(deps.choices);
  if (!choices.leaveBalance)
    return ok({ enabled: false, year, allowances: [], holidays: [], engagements: [], apart: [] });
  const [from, to] = [`${year}-01-01`, `${year}-12-31`];
  const [allowances, holidays, engagements, apart] = await Promise.all([
    deps.records.list(),
    deps.absenceRequests.approvedHolidaysBetween(from, to),
    deps.engagements.ownBetween(from, to),
    deps.engagements.apartBetween(from, to),
  ]);
  return ok({
    enabled: true,
    year,
    allowances: allowances.filter((allowance) => allowance.year === year),
    holidays: holidays.map(({ workerId, days }) => ({ workerId, days })),
    engagements,
    // A list the company switched off says nothing here either.
    apart: apart.filter(
      ({ kind }) =>
        kind === 'agency' || (kind === 'flexi-job' ? choices.flexiJobs : choices.studentContracts),
    ),
  });
}
