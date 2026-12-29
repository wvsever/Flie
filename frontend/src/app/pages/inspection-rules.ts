/**
 * The evidence list of an inspection dossier (BC37, from BC7, ADR 0110), worked out in the browser
 * from what the server returned for one kind of inspector: what is recorded for the period, for
 * whom, and what is not recorded or needs a look. It never says that a document is required or
 * that a dossier is complete. Pure functions.
 */
import type { OfficialSubmission, SafetyKind } from '../api/models';
import { shiftDays } from '../shared/today';
import type { SiteSafetyRecord } from './site-safety-records';

export type Inspector = 'social' | 'well-being';
export const INSPECTORS: readonly Inspector[] = ['social', 'well-being'];
/** Longest period, first and last day included; the server refuses a longer one. */
export const DOSSIER_DAYS = 31;

export type EquipmentKind = 'lifting' | 'scaffold' | 'fall-protection' | 'electrical' | 'other';
export const EQUIPMENT_KINDS: readonly EquipmentKind[] = [
  'lifting',
  'scaffold',
  'fall-protection',
  'electrical',
  'other',
];
export type InspectionResult = 'clear' | 'remarks' | 'out-of-use';
export const INSPECTION_RESULTS: readonly InspectionResult[] = ['clear', 'remarks', 'out-of-use'];
/** A line of the company's register of equipment inspections (ADR 0111). */
export interface EquipmentInspection {
  readonly id: string;
  readonly kind: EquipmentKind;
  readonly equipment: string;
  readonly identifier: string | null;
  readonly worksiteId: string | null;
  readonly inspectedOn: string;
  readonly inspectedBy: string;
  readonly result: InspectionResult;
  readonly reference: string | null;
  /** The day the report names for the next one. */
  readonly nextOn: string | null;
}

/** Each equipment's latest inspection, from a list with the latest first. */
export function latestInspections(all: readonly EquipmentInspection[]): EquipmentInspection[] {
  const seen = new Set<string>();
  return all.filter((inspection) => {
    const key = JSON.stringify(
      [inspection.equipment, inspection.identifier ?? ''].map((text) => text.toLowerCase()),
    );
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

type PreventionKind = 'global-plan' | 'action-plan' | 'external-service';
const PREVENTION_KINDS: readonly PreventionKind[] = [
  'global-plan',
  'action-plan',
  'external-service',
];
type PaperKind = 'limosa' | 'a1' | 'work-permit' | 'accident-insurance' | 'liability-insurance';
interface Days {
  readonly from: string;
  readonly until: string | null;
}

export interface InspectionDossier {
  readonly worksiteId: string;
  readonly inspector: Inspector;
  readonly from: string;
  readonly to: string;
  readonly madeAt: string;
  readonly site: { readonly label: string; readonly address: string };
  readonly people: readonly {
    readonly workerId: string;
    readonly name: string;
    readonly active: boolean;
    readonly engagements: readonly {
      readonly employerId: string;
      readonly startsOn: string;
      readonly endsOn: string | null;
      readonly postingStatus: 'unknown' | 'domestic' | 'posted' | 'exempt';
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
    readonly obtainedOn: string;
    readonly validUntil: string | null;
    readonly exempt: boolean;
  }[];
  readonly riskAssessments: readonly SiteSafetyRecord[];
  /** Null while the company keeps no register of equipment inspections in Flie. */
  readonly equipment: readonly EquipmentInspection[] | null;
  /** The hazardous products recorded for the site now (BC49); absent from an older server. */
  readonly products?: readonly {
    readonly name: string;
    readonly diisocyanates: 'yes' | 'no' | 'unknown';
    readonly sheetOn: string | null;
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
      readonly kind: PaperKind;
      readonly reference: string | null;
      readonly validFrom: string;
      readonly validUntil: string | null;
    }[];
    readonly declarations: readonly {
      readonly reference: string;
      readonly startsOn: string;
      readonly endsOn: string | null;
    }[];
    /** Official registrations sent from Flie (ADR 0017); absent from an older server. */
    readonly registrations?: readonly Pick<
      OfficialSubmission,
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
    readonly prevention: readonly {
      readonly kind: PreventionKind;
      readonly reference: string | null;
      readonly organisation: string | null;
      readonly startsOn: string;
      readonly endsOn: string | null;
    }[];
    readonly temporaryMobile: 'yes' | 'no' | 'unknown';
    readonly requiredKinds: readonly SafetyKind[];
    readonly noticeSentOn: string | null;
    readonly noticeReference: string | null;
    readonly coordinatorAppointedOn: string | null;
    readonly coordinatorCompany: string | null;
  } | null;
}

export type EvidenceItem =
  | PaperKind
  | 'declaration'
  | 'engagement'
  | 'posting'
  | 'time'
  | 'registration'
  | 'risk-assessment'
  | 'equipment'
  | 'product-sheet'
  | 'toolbox-talk'
  | 'notice'
  | 'coordinator'
  | `prevention.${PreventionKind}`
  | `safety.${SafetyKind}`;

/**
 * `partly`: only some of the period's days, or a day not finished; `not-read`: the person or
 * company is no longer active, so Flie does not read their papers and cannot say.
 */
export type EvidenceState = 'recorded' | 'partly' | 'not-recorded' | 'not-read';

export interface EvidenceLine {
  readonly item: EvidenceItem;
  /** The person or company it is about; null for the site. */
  readonly who: string | null;
  readonly state: EvidenceState;
  /** References and names as recorded. */
  readonly detail: readonly string[];
  readonly days: readonly Days[];
  readonly exempt?: boolean;
  /** What an equipment inspection's report concluded. */
  readonly result?: InspectionResult;
}

/** Whether the ranges together hold every day, some day or no day from `from` to `to`. */
export function covered(ranges: readonly Days[], from: string, to: string): EvidenceState {
  const inside = ranges
    .filter((range) => range.from <= to && (range.until === null || range.until >= from))
    .sort((a, b) => a.from.localeCompare(b.from));
  if (inside.length === 0) return 'not-recorded';
  let next = from;
  for (const range of inside) {
    if (range.from > next) return 'partly';
    if (range.until === null) return 'recorded';
    const after = shiftDays(range.until, 1);
    if (after > next) next = after;
  }
  return next > to ? 'recorded' : 'partly';
}

const later = (a: string, b: string): string => (a > b ? a : b);
const present = (values: readonly (string | null)[]): string[] =>
  values.filter((value): value is string => value !== null);

/** The dossier's evidence, the site's lines first, then per company and per person. */
export function evidence(dossier: InspectionDossier): EvidenceLine[] {
  const { from, to, social, wellBeing } = dossier;
  const lines: EvidenceLine[] = [];
  const touches = (days: Days): boolean =>
    days.from <= to && (days.until === null || days.until >= from);

  if (social !== null) {
    const days = social.declarations.map((d) => ({ from: d.startsOn, until: d.endsOn }));
    lines.push({
      item: 'declaration',
      who: null,
      state: covered(days, from, to),
      detail: social.declarations.map((d) => d.reference),
      days,
    });
  }
  if (wellBeing !== null) {
    lines.push({
      item: 'notice',
      who: null,
      state: wellBeing.noticeSentOn === null ? 'not-recorded' : 'recorded',
      detail: present([wellBeing.noticeReference]),
      days: wellBeing.noticeSentOn === null ? [] : [once(wellBeing.noticeSentOn)],
    });
    lines.push({
      item: 'coordinator',
      who: null,
      state: wellBeing.coordinatorAppointedOn === null ? 'not-recorded' : 'recorded',
      detail: present([wellBeing.coordinatorCompany]),
      days:
        wellBeing.coordinatorAppointedOn === null ? [] : [once(wellBeing.coordinatorAppointedOn)],
    });
  }
  for (const kind of wellBeing === null ? [] : PREVENTION_KINDS) {
    const held = wellBeing?.prevention.filter((document) => document.kind === kind) ?? [];
    const days = held.map((document) => ({ from: document.startsOn, until: document.endsOn }));
    lines.push({
      item: `prevention.${kind}`,
      who: null,
      state: covered(days, from, to),
      detail: held.flatMap((document) => present([document.organisation, document.reference])),
      days,
    });
  }
  const records = (
    item: 'risk-assessment' | 'toolbox-talk',
    list: readonly SiteSafetyRecord[],
  ): void => {
    if (list.length === 0)
      lines.push({ item, who: null, state: 'not-recorded', detail: [], days: [] });
    for (const record of list)
      lines.push({
        item,
        who: null,
        state: 'recorded',
        detail: present([record.subject, record.reference]),
        days: [once(record.doneOn)],
      });
  };
  records('risk-assessment', dossier.riskAssessments);
  if (wellBeing !== null) records('toolbox-talk', wellBeing.toolboxTalks);
  if (dossier.equipment?.length === 0)
    lines.push({ item: 'equipment', who: null, state: 'not-recorded', detail: [], days: [] });
  for (const inspection of latestInspections(dossier.equipment ?? [])) {
    const days = { from: inspection.inspectedOn, until: inspection.nextOn };
    lines.push({
      item: 'equipment',
      who: null,
      // Equipment inspected during the period may have arrived then, so earlier days don't count.
      state: covered([days], later(from, inspection.inspectedOn), to),
      detail: present([
        inspection.equipment,
        inspection.identifier,
        inspection.inspectedBy,
        inspection.reference,
      ]),
      days: [days],
      result: inspection.result,
    });
  }

  // The list as it stands now, so a product without a sheet is named; its days are the sheet's own.
  if (dossier.products?.length === 0)
    lines.push({ item: 'product-sheet', who: null, state: 'not-recorded', detail: [], days: [] });
  for (const product of dossier.products ?? [])
    lines.push({
      item: 'product-sheet',
      who: null,
      state: product.hasSheet ? 'recorded' : 'not-recorded',
      detail: [product.name],
      days: product.sheetOn === null ? [] : [once(product.sheetOn)],
    });

  /** A company's or person's papers of one kind, over the days they matter. */
  const papers = (
    kind: PaperKind,
    subject: { readonly id: string; readonly name: string; readonly active: boolean },
    first: string,
    last: string,
    onlyIfRecorded = false,
  ): void => {
    const own = (social?.documents ?? []).filter(
      (document) =>
        document.kind === kind &&
        (document.workerId ?? document.employerId) === subject.id &&
        touches({ from: document.validFrom, until: document.validUntil }),
    );
    if (onlyIfRecorded && own.length === 0) return;
    const days = own.map((document) => ({ from: document.validFrom, until: document.validUntil }));
    lines.push({
      item: kind,
      who: subject.name,
      state: subject.active ? covered(days, first, last) : 'not-read',
      detail: present(own.map((document) => document.reference)),
      days,
    });
  };

  if (social !== null)
    for (const employer of dossier.employers) {
      const subject = { id: employer.employerId, name: employer.name, active: employer.active };
      papers('accident-insurance', subject, from, to);
      papers('liability-insurance', subject, from, to);
    }

  const trained: readonly SafetyKind[] = dossier.products?.some(
    (product) => product.diisocyanates === 'yes',
  )
    ? ['diisocyanate-training']
    : [];
  const kinds: readonly SafetyKind[] =
    wellBeing === null
      ? ['basic-safety', ...trained]
      : [
          ...new Set<SafetyKind>([
            ...(wellBeing.temporaryMobile === 'no' ? [] : (['basic-safety'] as const)),
            ...wellBeing.requiredKinds,
            ...trained,
          ]),
        ];
  for (const person of dossier.people) {
    const subject = { id: person.workerId, name: person.name, active: person.active };
    const engaged = person.engagements.map((e) => ({ from: e.startsOn, until: e.endsOn }));
    const names = person.engagements.map(
      (e) => dossier.employers.find((x) => x.employerId === e.employerId)?.name ?? '',
    );
    lines.push({
      item: 'engagement',
      who: person.name,
      state: engaged.length === 0 ? 'not-recorded' : 'recorded',
      detail: [...new Set(names.filter((name) => name !== ''))],
      days: engaged,
    });
    if (social !== null) {
      const sessions = social.sessions.filter((session) => session.workerId === person.workerId);
      lines.push({
        item: 'time',
        who: person.name,
        state:
          sessions.length === 0
            ? 'not-recorded'
            : sessions.some((session) => session.endedAt === null)
              ? 'partly'
              : 'recorded',
        detail: [],
        days: [],
      });
      const unconfirmed = unconfirmedDays(social.registrations ?? [], person.workerId);
      if (unconfirmed.length > 0)
        lines.push({
          item: 'registration',
          who: person.name,
          state: 'partly',
          detail: [],
          days: unconfirmed.map(once),
        });
      for (const engagement of person.engagements) {
        const own = dossier.employers.some(
          (employer) => employer.employerId === engagement.employerId && employer.ownCompany,
        );
        const first = later(from, engagement.startsOn);
        const last = engagement.endsOn !== null && engagement.endsOn < to ? engagement.endsOn : to;
        if (engagement.postingStatus === 'posted') {
          papers('limosa', subject, first, last);
          papers('a1', subject, first, last);
        } else if (engagement.postingStatus === 'unknown' && !own) {
          lines.push({
            item: 'posting',
            who: person.name,
            state: 'not-recorded',
            detail: [],
            days: [],
          });
        }
      }
      // Whether somebody needs a permit is not something Flie knows, so only a recorded one shows.
      papers('work-permit', subject, from, to, true);
    }
    for (const kind of kinds) {
      const held = dossier.qualifications.filter(
        (record) =>
          record.workerId === person.workerId &&
          record.kind === kind &&
          touches({ from: record.obtainedOn, until: record.validUntil }),
      );
      const days = held.map((record) => ({ from: record.obtainedOn, until: record.validUntil }));
      lines.push({
        item: `safety.${kind}`,
        who: person.name,
        state: covered(days, from, to),
        detail: present(held.map((record) => record.reference)),
        days,
        exempt: held.some((record) => record.exempt),
      });
    }
  }
  return lines;
}

/** Days with a registration that the service did not confirm, and no confirmed one of the same kind. */
function unconfirmedDays(
  registrations: NonNullable<NonNullable<InspectionDossier['social']>['registrations']>,
  workerId: string,
): string[] {
  const own = registrations.filter((registration) => registration.workerId === workerId);
  return [
    ...new Set(
      own
        .filter(
          (one) =>
            one.state !== 'received' &&
            !own.some(
              (other) =>
                other.state === 'received' &&
                other.registrationDate === one.registrationDate &&
                other.action === one.action,
            ),
        )
        .map((one) => one.registrationDate),
    ),
  ];
}

const once = (day: string): Days => ({ from: day, until: day });

/**
 * What an inspector may ask for that the dossier does not hold, by kind of inspector; `equipment`
 * is left out while the company keeps that register.
 */
export const OUTSIDE: Readonly<Record<Inspector, readonly string[]>> = {
  social: [
    'attendance',
    'dimona',
    'contracts',
    'pay',
    'work-rules',
    'permits',
    'control-cards',
    'company',
    'equipment',
    'health',
  ],
  'well-being': ['plan', 'equipment', 'accidents', 'health'],
};
