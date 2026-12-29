/**
 * An inspection dossier per site and period (BC37, from BC7, ADR 0110), for administrators.
 *
 * The server decides what each kind of inspector's dossier holds and records in the audit that it
 * was made before it returns anything, so none exists unrecorded. A field outside the scope is
 * null and never leaves the server: the social inspection's holds hours, posting papers and
 * insurance; the well-being inspection's holds safety facts and neither hours nor those papers.
 * No national number, health data, note, weather or snag is in either. The browser words the
 * evidence list and says what is not recorded. Nothing is sent to an authority.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import type { Diisocyanates } from '../domain/hazardous-products';
import type { DocumentKind } from '../domain/dossier';
import type { EquipmentInspection } from '../domain/equipment-inspections';
import { hasPermission } from '../domain/roles';
import type { PreventionFields } from '../domain/prevention-documents';
import type { SafetyKind } from '../domain/safety';
import type { SiteSafetyRecord } from '../domain/site-safety-records';
import { addDays } from '../domain/timesheets';
import type { DossierDeps } from './dossier';
import type { HazardousProductStore } from './hazardous-products';
import type { Actor } from './identity-ports';
import type { DeclarationDeps } from './declarations';
import { listEquipmentInspections, type EquipmentInspectionDeps } from './equipment-inspections';
import type { Submission, SubmissionStore } from './official-attendance-ports';
import type { PreventionDocumentStore } from './prevention-documents';
import { fail, ok, type Result } from './result';
import type { SafetyDeps } from './safety';
import type { SiteCoordinationDeps } from './site-coordination';
import { siteSessionsBetween } from './site-diary';
import type { SiteSafetyRecordDeps } from './site-safety-records';
import { today } from './sites';
import type { TimeDeps } from './time';

export const INSPECTORS = ['social', 'well-being'] as const;
export type Inspector = (typeof INSPECTORS)[number];
/** Longest period, first and last day included; it bounds the time records read. */
export const DOSSIER_DAYS = 31;

/** The recorded papers a social inspector may ask for (SIOD checklist, items 9 and 16). */
const SOCIAL_KINDS: readonly DocumentKind[] = [
  'limosa',
  'a1',
  'work-permit',
  'accident-insurance',
  'liability-insurance',
];

export interface InspectionDossier {
  readonly worksiteId: string;
  readonly inspector: Inspector;
  readonly from: LocalDate;
  readonly to: LocalDate;
  readonly madeAt: string;
  readonly site: { readonly label: string; readonly address: string };
  /** Everyone assigned to the site, or with time or a registration there in the period. */
  readonly people: readonly {
    readonly workerId: string;
    readonly name: string;
    /** False for a former worker, whose papers are not read. */
    readonly active: boolean;
    readonly engagements: readonly {
      readonly employerId: string;
      readonly startsOn: LocalDate;
      readonly endsOn: LocalDate | null;
      readonly postingStatus: string;
    }[];
  }[];
  readonly employers: readonly {
    readonly employerId: string;
    readonly name: string;
    readonly ownCompany: boolean;
    readonly active: boolean;
  }[];
  readonly qualifications: readonly {
    readonly workerId: string;
    readonly kind: SafetyKind;
    readonly reference: string | null;
    readonly obtainedOn: LocalDate;
    readonly validUntil: LocalDate | null;
    readonly exempt: boolean;
  }[];
  readonly riskAssessments: readonly SiteSafetyRecord[];
  /** Inspections of equipment at this site up to the last day; null while the register is off. */
  readonly equipment: readonly EquipmentInspection[] | null;
  /** The hazardous products recorded for the site now (BC49, ADR 0114), with what each sheet says. */
  readonly products: readonly {
    readonly name: string;
    readonly diisocyanates: Diisocyanates;
    readonly sheetOn: LocalDate | null;
    /** Whether a link or a file of the safety data sheet is recorded. */
    readonly hasSheet: boolean;
  }[];
  readonly social: {
    readonly sessions: readonly {
      readonly workerId: string;
      readonly startedAt: string;
      readonly endedAt: string | null;
      readonly workedMs: number;
      readonly breakMs: number;
    }[];
    readonly documents: readonly {
      readonly workerId: string | null;
      readonly employerId: string | null;
      readonly kind: DocumentKind;
      readonly reference: string | null;
      readonly validFrom: LocalDate;
      readonly validUntil: LocalDate | null;
    }[];
    readonly declarations: readonly {
      readonly reference: string;
      readonly startsOn: LocalDate;
      readonly endsOn: LocalDate | null;
    }[];
    /** Official registrations sent from Flie for this site, whatever the service answered. */
    readonly registrations: readonly Pick<
      Submission,
      | 'workerId'
      | 'provider'
      | 'action'
      | 'occurredAt'
      | 'registrationDate'
      | 'state'
      | 'receiptReference'
      | 'problems'
    >[];
  } | null;
  readonly wellBeing: {
    readonly toolboxTalks: readonly SiteSafetyRecord[];
    /** The company's prevention plans and external service of the period (ADR 0084). */
    readonly prevention: readonly PreventionFields[];
    readonly temporaryMobile: string;
    readonly requiredKinds: readonly SafetyKind[];
    readonly noticeSentOn: LocalDate | null;
    readonly noticeReference: string | null;
    readonly coordinatorAppointedOn: LocalDate | null;
    readonly coordinatorCompany: string | null;
  } | null;
}

export interface InspectionDossierLog {
  made(entry: {
    readonly worksiteId: string;
    readonly actorId: string;
    readonly at: string;
    readonly inspector: Inspector;
    readonly from: LocalDate;
    readonly to: LocalDate;
    readonly people: number;
  }): Promise<void>;
  /** The latest ones made for a site, newest first, read back from the audit. */
  list(worksiteId: string, limit: number): Promise<readonly MadeDossier[]>;
}

/** That a dossier was made: never its contents, which are not stored. */
export interface MadeDossier {
  readonly madeAt: string;
  readonly inspector: Inspector;
  readonly from: LocalDate;
  readonly to: LocalDate;
  readonly people: number;
  /** The member as named now; null when nobody is known any more. */
  readonly byName: string | null;
}

export type InspectionDossierDeps = TimeDeps &
  DossierDeps &
  SafetyDeps &
  SiteCoordinationDeps &
  SiteSafetyRecordDeps &
  EquipmentInspectionDeps &
  Pick<DeclarationDeps, 'declarations'> & {
    readonly products: Pick<HazardousProductStore, 'forSites'>;
    readonly dossiers: InspectionDossierLog;
    readonly submissions: Pick<SubmissionStore, 'listForSite'>;
    readonly prevention: Pick<PreventionDocumentStore, 'list'>;
  };

/** Enough for one page; older ones stay in the audit. */
const LISTED = 50;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function office(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') && hasPermission(actor.role, 'workers:manage')
    ? ok(actor)
    : fail({ kind: 'forbidden' });
}

/** Which dossiers were made for a site before: for whom, which days, when and by which member. */
export async function listInspectionDossiers(
  deps: Pick<InspectionDossierDeps, 'store' | 'dossiers'>,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly dossiers: readonly MadeDossier[] }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(worksiteId) || (await deps.store.getWorksite(worksiteId)) === null)
    return fail({ kind: 'not-found' });
  return ok({ dossiers: await deps.dossiers.list(worksiteId, LISTED) });
}

export async function makeInspectionDossier(
  deps: InspectionDossierDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<InspectionDossier>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const inspector = INSPECTORS.find((known) => known === body['inspector']);
  if (inspector === undefined)
    return fail({ kind: 'invalid', field: 'inspector', reason: 'unknown' });
  const { from, to } = body;
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to)) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
  if (to < from) return fail({ kind: 'invalid', field: 'to', reason: 'order' });
  if (to > (await today(deps)))
    return fail({ kind: 'invalid', field: 'to', reason: 'not-after-today' });
  if (to > addDays(from, DOSSIER_DAYS - 1))
    return fail({ kind: 'invalid', field: 'to', reason: 'too-long' });

  const social = inspector === 'social';
  const inPeriod = (row: {
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
  }): boolean => row.startsOn <= to && (row.endsOn === null || row.endsOn >= from);
  // Time decides who was there for both kinds; only the social dossier shows the hours.
  const [assignments, sessions, records, registrations] = await Promise.all([
    deps.store.listAssignmentsForWorksite(worksiteId),
    siteSessionsBetween(deps, worksiteId, from, to),
    deps.safetyRecords.list(worksiteId),
    social ? deps.submissions.listForSite(worksiteId, from, to) : [],
  ]);
  const workerIds = [
    ...new Set([
      ...assignments.filter(inPeriod).map((assignment) => assignment.workerId),
      ...sessions.map((session) => session.workerId),
      ...registrations.map((registration) => registration.workerId),
    ]),
  ];
  const crew = await deps.store.crewRecords(workerIds);
  const engagements = crew.engagements.filter(inPeriod);
  const employerIds = [...new Set(engagements.map((engagement) => engagement.employerId))];

  const [
    qualifications,
    documents,
    declarations,
    temporaryMobile,
    required,
    coordination,
    prevention,
    products,
  ] = await Promise.all([
    deps.safety.listForWorkers(workerIds),
    social ? deps.dossier.listCurrentFor({ workerIds, employerIds }) : [],
    social ? deps.declarations.listForSite(worksiteId) : [],
    social ? null : deps.safety.getTemporaryMobile(worksiteId),
    social ? null : deps.safety.getRequirements(worksiteId),
    social ? null : deps.coordination.get(worksiteId),
    social ? [] : deps.prevention.list(),
    deps.products.forSites([worksiteId]),
  ]);

  const register = await listEquipmentInspections(deps, actor);
  if (!register.ok) return register;

  const madeAt = new Date(deps.clock.now()).toISOString();
  const dossier: InspectionDossier = {
    worksiteId,
    inspector,
    from,
    to,
    madeAt,
    site: { label: site.label, address: site.address },
    people: crew.workers
      .map((worker) => ({
        workerId: worker.id,
        name: worker.displayName,
        active: worker.active,
        engagements: engagements
          .filter((engagement) => engagement.workerId === worker.id)
          .map((engagement) => ({
            employerId: engagement.employerId,
            startsOn: engagement.startsOn,
            endsOn: engagement.endsOn,
            postingStatus: engagement.postingStatus ?? 'unknown',
          })),
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    employers: crew.employers
      .filter((employer) => employerIds.includes(employer.id))
      .map((employer) => ({
        employerId: employer.id,
        name: employer.displayName,
        ownCompany: employer.ownCompany,
        active: employer.state === 'active',
      })),
    qualifications: qualifications
      .filter(
        (record) =>
          !social ||
          record.kind === 'basic-safety' ||
          (record.kind === 'diisocyanate-training' &&
            products.some((product) => product.diisocyanates === 'yes')),
      )
      .map((record) => ({
        workerId: record.workerId,
        kind: record.kind,
        reference: record.reference,
        obtainedOn: record.obtainedOn,
        validUntil: record.validUntil,
        exempt: record.exemptionReason !== null || record.exemptionGround !== null,
      })),
    riskAssessments: records.filter(
      (record) => record.kind === 'risk-assessment' && record.doneOn <= to,
    ),
    equipment: register.value.enabled
      ? register.value.inspections.filter(
          (inspection) => inspection.worksiteId === worksiteId && inspection.inspectedOn <= to,
        )
      : null,
    products: products.map((product) => ({
      name: product.name,
      diisocyanates: product.diisocyanates,
      sheetOn: product.sheetOn,
      hasSheet: product.sheetUrl !== null || product.hasFile,
    })),
    social: social
      ? {
          sessions: sessions.map((session) => ({
            workerId: session.workerId,
            startedAt: session.startedAt,
            endedAt: session.endedAt,
            workedMs: session.workedMs,
            breakMs: session.breakMs,
          })),
          documents: documents
            .filter((document) => SOCIAL_KINDS.includes(document.kind))
            .map((document) => ({
              workerId: document.workerId,
              employerId: document.employerId,
              kind: document.kind,
              reference: document.reference,
              validFrom: document.validFrom,
              validUntil: document.validUntil,
            })),
          declarations: declarations.filter(inPeriod).map((declaration) => ({
            reference: declaration.declarationReference,
            startsOn: declaration.startsOn,
            endsOn: declaration.endsOn,
          })),
          registrations: registrations.map((registration) => ({
            workerId: registration.workerId,
            provider: registration.provider,
            action: registration.action,
            occurredAt: registration.occurredAt,
            registrationDate: registration.registrationDate,
            state: registration.state,
            receiptReference: registration.receiptReference,
            problems: registration.problems,
          })),
        }
      : null,
    wellBeing: social
      ? null
      : {
          toolboxTalks: records.filter(
            (record) =>
              record.kind === 'toolbox-talk' && record.doneOn >= from && record.doneOn <= to,
          ),
          prevention: prevention
            .filter(inPeriod)
            .map(({ kind, reference, organisation, startsOn, endsOn }) => ({
              kind,
              reference,
              organisation,
              startsOn,
              endsOn,
            })),
          temporaryMobile: temporaryMobile ?? 'unknown',
          requiredKinds: required?.kinds ?? [],
          noticeSentOn: coordination?.noticeSentOn ?? null,
          noticeReference: coordination?.noticeReference ?? null,
          coordinatorAppointedOn: coordination?.coordinatorAppointedOn ?? null,
          coordinatorCompany: coordination?.coordinatorCompany ?? null,
        },
  };
  await deps.dossiers.made({
    worksiteId,
    actorId: allowed.value.userId,
    at: madeAt,
    inspector,
    from,
    to,
    people: dossier.people.length,
  });
  return ok(dossier);
}
