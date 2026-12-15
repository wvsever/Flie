/**
 * What the ready-to-start check reads (BC11, ADR 0032, amendment of 3 December 2026), in one
 * answer per day: the shifts planned that day with the planned workers' engagement that day,
 * their dossier entries the check uses, the planned sites and their permits. The check itself is
 * worked out in the browser; this read only decides what the caller may see.
 *
 * An administrator reads the draft plan for every site. A supervisor reads the published plan,
 * the one the crew was told, and only for the sites they supervise on that day: the scope comes
 * from their own assignments, never from the request. Of the dossier a supervisor sees only what
 * the check needs, for the people planned at those sites: the kind, the name of a qualification
 * and the first and last day; never a reference, a country, a note or who checked it. Of the
 * safety records (BC8, ADR 0039) only the kind and its days, with the planned sites' required
 * kinds; never the issuer, reference or reason for an exemption. An administrator, who reads the
 * whole dossier anyway, also gets an A1 entry's issuing country (BC28, ADR 0048).
 * Workers are refused. Only today and tomorrow, in the company's time zone, can be read.
 */
import { isActiveOn, isLocalDate } from '../domain/dates';
import { diffShifts, type PlannedShift } from '../domain/planning';
import { hasPermission } from '../domain/roles';
import type { SitePermit } from '../domain/site-permits';
import type { Worksite } from '../domain/sites';
import { addDays } from '../domain/timesheets';
import type { DossierStore } from './dossier';
import type { Actor } from './identity-ports';
import type { PlanningStore } from './planning-ports';
import {
  firstDayPerWorker,
  type FirstSiteDay,
  type SafetyStore,
  type SiteRequirements,
  type SiteTemporaryMobile,
} from './safety';
import { fail, ok, type Result } from './result';
import type { SitePermitStore } from './site-permits';
import { today, type SiteDeps } from './sites';
import type { WelcomeStore } from './welcome';

export interface ReadyCheckDeps extends SiteDeps {
  readonly planning: PlanningStore;
  readonly dossier: DossierStore;
  readonly permits: SitePermitStore;
  readonly safety: SafetyStore;
  readonly welcome: WelcomeStore;
}

/** The dossier kinds the check reads. */
const KINDS: ReadonlySet<string> = new Set(['limosa', 'a1', 'qualification']);

export interface ReadyShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

export interface ReadyWorker {
  readonly id: string;
  readonly displayName: string;
  readonly active: boolean;
  /** Only the engagements that cover the day. */
  readonly engagements: readonly {
    readonly startsOn: string;
    readonly endsOn: string | null;
    readonly postingStatus: 'unknown' | 'domestic' | 'posted' | 'exempt';
    /**
     * Whether the employer is the company itself (amendment of 4 December 2026): its own
     * employees raise no posting question, even on an engagement recorded before new ones
     * started as domestic.
     */
    readonly ownCompany: boolean;
  }[];
}

export interface ReadyDocument {
  readonly workerId: string;
  readonly kind: string;
  readonly label: string | null;
  readonly validFrom: string;
  readonly validUntil: string | null;
  /**
   * For an A1 entry, to administrators only (BC28, ADR 0048): the issuing country, so the check
   * can ask whether an own worker planned on a site outside Belgium has a Belgian A1 that day.
   */
  readonly issuingCountry?: string | null;
}

/** A safety record as the check reads it (BC8, ADR 0039): the kind and its days only. */
export interface ReadySafetyRecord {
  readonly workerId: string;
  readonly kind: string;
  readonly obtainedOn: string;
  readonly validUntil: string | null;
}

/**
 * A planned worker's engagement that day with its welcome (BC44, ADR 0065): who organised it,
 * who accompanied the newcomer and the day. The workstation sheet of an agency engagement goes to
 * administrators only (`sheet` is absent for a supervisor). Whether a welcome is missing is
 * worked out in the browser.
 */
export interface ReadyWelcome {
  readonly workerId: string;
  readonly engagementId: string;
  readonly startsOn: string;
  /** The employer is a temporary work agency (ADR 0038). */
  readonly agency: boolean;
  readonly record: {
    readonly id: string;
    readonly welcomedOn: string;
    readonly accompaniedById: string | null;
    readonly accompaniedByName: string;
    readonly organiserName: string;
    readonly recordedAt: string;
    readonly version: number;
  } | null;
  readonly sheet?: {
    readonly sheetNumber: string | null;
    readonly sheetDate: string | null;
    readonly healthSurveillance: 'yes' | 'no' | 'unknown';
    readonly version: number;
  } | null;
}

export interface ReadyCheckAnswer {
  readonly date: string;
  /** Which plan was read: the draft (administrators) or the latest published one (supervisors). */
  readonly plan: 'draft' | 'published';
  /** For the draft: whether it differs from the published plan. Always false for 'published'. */
  readonly unpublished: boolean;
  readonly shifts: readonly ReadyShift[];
  readonly workers: readonly ReadyWorker[];
  readonly documents: readonly ReadyDocument[];
  readonly worksites: readonly Worksite[];
  readonly permits: readonly SitePermit[];
  /** The planned workers' safety records and the planned sites' required kinds (BC8). */
  readonly safety: {
    readonly qualifications: readonly ReadySafetyRecord[];
    readonly requirements: readonly SiteRequirements[];
    /** The planned sites' temporary or mobile answers (ADR 0039, amendment of 5 December 2026). */
    readonly temporaryMobile: readonly SiteTemporaryMobile[];
    /** The planned workers' first day on a construction site, for the first month. */
    readonly firstSiteDays: readonly FirstSiteDay[];
  };
  /** The planned workers' engagements that day with their welcome (BC44, ADR 0065). */
  readonly welcome: readonly ReadyWelcome[];
}

/** The ready-to-start check's reads for one day, today or tomorrow, within the caller's scope. */
export async function readyCheckInputs(
  deps: ReadyCheckDeps,
  actor: Actor | null,
  rawDate: string | null,
): Promise<Result<ReadyCheckAnswer>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const first = await today(deps);
  if (!isLocalDate(rawDate) || (rawDate !== first && rawDate !== addDays(first, 1)))
    return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const date = rawDate;

  let shifts: readonly PlannedShift[];
  let unpublished = false;
  if (admin) {
    const [draft, [latest], upcoming] = await Promise.all([
      deps.planning.shiftsBetween(date, date),
      deps.planning.latestRevisions(1),
      deps.planning.shiftsBetween(first, '9999-12-31'),
    ]);
    shifts = draft;
    const published = latest?.shifts.filter((shift) => shift.date >= first) ?? [];
    unpublished = diffShifts(published, upcoming).length > 0;
  } else {
    const [[latest], supervised] = await Promise.all([
      deps.planning.latestRevisions(1),
      deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor'),
    ]);
    const scope = new Set(supervised);
    shifts = (latest?.shifts ?? []).filter(
      (shift) => shift.date === date && scope.has(shift.worksiteId),
    );
  }

  const workerIds = new Set(shifts.map((shift) => shift.workerId));
  const siteIds = [...new Set(shifts.map((shift) => shift.worksiteId))];
  const [
    workers,
    engagements,
    employers,
    documents,
    worksites,
    permits,
    records,
    requirements,
    answers,
    firstSiteDays,
  ] = await Promise.all([
    deps.store.listWorkers(),
    deps.store.listEngagements(),
    workerIds.size === 0 ? Promise.resolve([]) : deps.store.listEmployers(),
    workerIds.size === 0 ? Promise.resolve([]) : deps.dossier.list(),
    siteIds.length === 0 ? Promise.resolve([]) : deps.store.listWorksites(siteIds),
    siteIds.length === 0 ? Promise.resolve([]) : deps.permits.list(siteIds),
    workerIds.size === 0 ? Promise.resolve([]) : deps.safety.listForWorkers([...workerIds]),
    siteIds.length === 0 ? Promise.resolve([]) : deps.safety.listRequirements(),
    siteIds.length === 0 ? Promise.resolve([]) : deps.safety.listTemporaryMobile(),
    workerIds.size === 0 ? Promise.resolve([]) : deps.safety.firstSiteDays([...workerIds]),
  ]);
  const workerName = new Map(workers.map((worker) => [worker.id, worker.displayName]));
  const siteLabel = new Map(worksites.map((site) => [site.id, site.label]));
  const own = new Set(employers.filter((employer) => employer.ownCompany).map((e) => e.id));
  const agencies = new Set(employers.filter((e) => e.temporaryAgency).map((e) => e.id));

  // BC44, ADR 0065: each planned worker's engagement that day, with its welcome and, for an
  // administrator, an agency engagement's workstation sheet.
  const covering = engagements.filter(
    (engagement) => workerIds.has(engagement.workerId) && isActiveOn(engagement, date),
  );
  const coveringIds = covering.map((engagement) => engagement.id);
  const agencyIds = covering
    .filter((engagement) => agencies.has(engagement.employerId))
    .map((engagement) => engagement.id);
  const [welcomes, sheets] = await Promise.all([
    deps.welcome.forEngagements(coveringIds),
    admin ? deps.welcome.sheets(agencyIds) : Promise.resolve([]),
  ]);

  return ok({
    date,
    plan: admin ? 'draft' : 'published',
    unpublished,
    shifts: shifts.map((shift) => ({
      workerId: shift.workerId,
      workerName: workerName.get(shift.workerId) ?? '',
      worksiteId: shift.worksiteId,
      worksiteLabel: siteLabel.get(shift.worksiteId) ?? '',
      date: shift.date,
    })),
    workers: workers
      .filter((worker) => workerIds.has(worker.id))
      .map((worker) => ({
        id: worker.id,
        displayName: worker.displayName,
        active: worker.active,
        engagements: engagements
          .filter((engagement) => engagement.workerId === worker.id && isActiveOn(engagement, date))
          .map((engagement) => ({
            startsOn: engagement.startsOn,
            endsOn: engagement.endsOn,
            postingStatus: engagement.postingStatus ?? 'unknown',
            ownCompany: own.has(engagement.employerId),
          })),
      })),
    documents: documents.flatMap((document) =>
      document.workerId !== null && workerIds.has(document.workerId) && KINDS.has(document.kind)
        ? [
            {
              workerId: document.workerId,
              kind: document.kind,
              label: document.label,
              validFrom: document.validFrom,
              validUntil: document.validUntil,
              ...(admin && document.kind === 'a1'
                ? { issuingCountry: document.issuingCountry }
                : {}),
            },
          ]
        : [],
    ),
    worksites,
    permits,
    safety: {
      qualifications: records.map((record) => ({
        workerId: record.workerId,
        kind: record.kind,
        obtainedOn: record.obtainedOn,
        validUntil: record.validUntil,
      })),
      requirements: requirements.filter((entry) => siteIds.includes(entry.worksiteId)),
      temporaryMobile: answers.filter((entry) => siteIds.includes(entry.worksiteId)),
      firstSiteDays: firstDayPerWorker(firstSiteDays),
    },
    welcome: covering.map((engagement) => {
      const record = welcomes.find((each) => each.engagementId === engagement.id);
      const agency = agencies.has(engagement.employerId);
      const sheet = sheets.find((each) => each.engagementId === engagement.id);
      return {
        workerId: engagement.workerId,
        engagementId: engagement.id,
        startsOn: engagement.startsOn,
        agency,
        record:
          record === undefined
            ? null
            : {
                id: record.id,
                welcomedOn: record.welcomedOn,
                accompaniedById: record.accompaniedByWorkerId,
                accompaniedByName:
                  record.accompaniedByWorkerId === null
                    ? ''
                    : (workerName.get(record.accompaniedByWorkerId) ?? ''),
                organiserName: record.organiserName,
                recordedAt: record.recordedAt,
                version: record.version,
              },
        ...(admin && agency
          ? {
              sheet:
                sheet === undefined
                  ? null
                  : {
                      sheetNumber: sheet.sheetNumber,
                      sheetDate: sheet.sheetDate,
                      healthSurveillance: sheet.healthSurveillance,
                      version: sheet.version,
                    },
            }
          : {}),
      };
    }),
  });
}
