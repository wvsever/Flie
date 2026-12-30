/**
 * Reading safety qualifications on the page (BC8, ADR 0039): whether a record is valid on a day,
 * and which kinds the company requires at a planned site that a worker does not hold that day.
 * The requirement is the company's own choice per site. Since the amendment of 5 December 2026
 * (as corrected after the AI second reading) basic safety training is also shown as a duty in the
 * royal decree of 25 January 2001, art. 50bis, on a site recorded as temporary or mobile: the
 * decree asks for it, never "required here for certain". Every worker needs the site information
 * before the first day; a worker without the training needs it within a month of the first day
 * Flie knows of, and is a gap only after the month. For a worker the company marked as a PC 124 blue-collar worker, a
 * refresher-due date is worked out from the PC 124 agreements. All of it is advice: a warning
 * never blocks planning or time recording. The server keeps the records; this only reads them.
 */
import type {
  ExemptionGround,
  FirstSiteDay,
  SafetyAnswer,
  SafetyKind,
  SafetyProfile,
  SafetyQualification,
  SafetyRequirements,
  SafetyValidity,
  SiteTemporaryMobile,
  TemporaryMobile,
  TrainingLevel,
} from '../api/models';
import { ENDING_DAYS, type Validity } from './dossier-rules';
import { shiftDays } from '../shared/today';

export const SAFETY_KINDS: readonly SafetyKind[] = [
  'basic-safety',
  'work-at-height',
  'scaffolding',
  'forklift',
  'crane',
  'first-aid',
  'diisocyanate-training',
  'road-signs',
  'asbestos-training',
  'asbestos-simple-training',
  'asbestos-refresher',
  'dust-instruction',
  'other',
];
/** Removing asbestos: the basic training, the short one and the refresher (BC48, ADR 0198). */
const ASBESTOS_KINDS: readonly SafetyKind[] = [
  'asbestos-training',
  'asbestos-simple-training',
  'asbestos-refresher',
];
export const isAsbestosKind = (kind: SafetyKind): boolean => ASBESTOS_KINDS.includes(kind);
/** Trainings without an exemption Flie read. */
export const noExemption = (kind: SafetyKind): boolean =>
  kind === 'diisocyanate-training' || kind === 'dust-instruction' || isAsbestosKind(kind);
/**
 * 'other' has no meaning a plan could check, so a site cannot require it; nor the diisocyanate and
 * asbestos trainings, since the site's products and work orders say whether they matter there (BC49,
 * ADR 0114; BC48, ADR 0198).
 */
export const REQUIRABLE_KINDS: readonly SafetyKind[] = SAFETY_KINDS.filter(
  (kind) => kind !== 'other' && !noExemption(kind),
);
export const TRAINING_LEVELS: readonly TrainingLevel[] = ['general', 'intermediate', 'advanced'];

/**
 * The last day of five years after a diisocyanate training, for the form to suggest: the training
 * is renewed at least every five years (Flie's reading, not checked by a specialist, ADR 0114).
 */
export const trainingEnds = (obtainedOn: string): string => shiftDays(addYears(obtainedOn, 5), -1);

/**
 * The day five years after a training in placing road signs, for the form to suggest: contracts on
 * the Flemish standard specification SB250 ask proof of at most five years (BC87, ADR 0151).
 */
export const signTrainingEnds = (obtainedOn: string): string => addYears(obtainedOn, 5);

/**
 * The last day of one year: the asbestos refresher is yearly (Code of well-being at work, art.
 * VI.3-68), and so is the dust instruction (art. VI.2-12, § 1; BC94, ADR 0238). Whether that means twelve months or a calendar year is not said; Flie takes the earlier.
 */
export const yearlyEnd = (obtainedOn: string): string => shiftDays(addYears(obtainedOn, 1), -1);

/** The last day a form fills in for a kind obtained on a day; '' where Flie suggests none. */
export function suggestedEnd(kind: SafetyKind, obtainedOn: string): string {
  if (obtainedOn === '') return '';
  if (kind === 'road-signs') return signTrainingEnds(obtainedOn);
  if (isAsbestosKind(kind) || kind === 'dust-instruction') return yearlyEnd(obtainedOn);
  return kind === 'diisocyanate-training' ? trainingEnds(obtainedOn) : '';
}

/** How a record stands on a day: the dossier's four states, with the same 30-day window. */
export function safetyValidity(record: SafetyValidity, day: string): Validity {
  if (record.obtainedOn > day) return 'future';
  if (record.validUntil === null) return 'valid';
  if (record.validUntil < day) return 'ended';
  return record.validUntil <= shiftDays(day, ENDING_DAYS) ? 'ending' : 'valid';
}

export const covers = (record: SafetyValidity, day: string): boolean => {
  const state = safetyValidity(record, day);
  return state === 'valid' || state === 'ending';
};

/**
 * Basic safety training on a temporary or mobile construction site: the royal decree of
 * 25 January 2001, arts. 50bis to 50septies, inserted by the royal decree of 7 April 2023, in
 * force 15 April 2023. Accepted by the owner from an AI reading of the saved text, not a legal
 * validation (REG-1f24a830, D-f0be888f); shown as what the decree asks, never as certain.
 */
export const BASIC_SAFETY_DECREE = {
  kind: 'basic-safety',
  register: 'REG-1f24a830-60a9-4314-9290-4bfaa728e3d2',
} as const;

/**
 * What the decree says about basic safety training on a site: it asks for it on a temporary or
 * mobile site, the site fact is unknown, or the site is recorded as not being one.
 */
export type DecreeStatus = 'asks' | 'unknown' | 'not-applicable';

export function basicSafetyByDecree(answer: TemporaryMobile): DecreeStatus {
  if (answer === 'yes') return 'asks';
  return answer === 'unknown' ? 'unknown' : 'not-applicable';
}

/** A site's recorded answer, unknown without one. */
export function temporaryMobileAt(
  answers: readonly SiteTemporaryMobile[] | undefined,
  worksiteId: string,
): TemporaryMobile {
  return answers?.find((entry) => entry.worksiteId === worksiteId)?.answer ?? 'unknown';
}

/**
 * The grounds offered when the company records an exemption from basic safety training, each
 * needing proof the company keeps: the decree's (art. 50bis, § 2, and art. 50septies) for
 * everyone, and the PC 124 agreement's (art. 6) for a worker marked as a PC 124 blue-collar
 * worker. Flie records the ground picked and does not judge it. `agency-safety-pass` is art. 6's
 * fifth dash: the worker meets the conditions of art. 3 of the agency-work agreement of
 * 4 December 2014 (125614/CO/124) (owner decision of 8 December 2026,
 * D-470ba215-7ab8-42d4-859a-212bd28412c4).
 */
export const DECREE_GROUNDS: readonly ExemptionGround[] = [
  'other-training',
  'experience',
  'established-abroad',
];
export const PC124_GROUNDS: readonly ExemptionGround[] = [
  'vca-certificate',
  'constructiv',
  'sector-experience',
  'agency-safety-pass',
];

/** The grounds offered for a kind: none but for basic safety training. */
export function exemptionReasonsFor(kind: SafetyKind, pc124 = false): readonly ExemptionGround[] {
  if (kind !== 'basic-safety') return [];
  return pc124 ? [...DECREE_GROUNDS, ...PC124_GROUNDS] : DECREE_GROUNDS;
}

/**
 * Whether Flie may suggest an end date for a kind: never for basic safety training, which the
 * decree gives no fixed date (repeated regularly, art. 50bis, § 3); the office enters one only
 * when the certificate states it. The PC 124 refresher date is not an end date.
 */
export const hasFixedValidity = (kind: SafetyKind): boolean => kind !== 'basic-safety';

/**
 * The last day of a worker's first month on a construction site: the same day a month later,
 * or the month's last day when it has none (31 January gives 28 or 29 February).
 */
export function firstMonthEnds(firstDay: string): string {
  const [year = 1970, month = 1, day = 1] = firstDay.split('-').map(Number);
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(day, last))).toISOString().slice(0, 10);
}

/** A worker's first day on a construction site, as the server worked it out; null without one. */
export function firstSiteDayOf(
  days: readonly FirstSiteDay[] | undefined,
  workerId: string,
): string | null {
  return days?.find((entry) => entry.workerId === workerId)?.firstDay ?? null;
}

/** A required kind a worker does not hold on a day, and why. */
export interface SafetyLack {
  readonly kind: SafetyKind;
  /**
   * none: nothing recorded; ended: the newest ended on `on`; future: valid only from `on`;
   * due: basic safety training in the worker's first month, due by `on` (null while the worker
   * has no first day on a construction site), with the site information before the first day;
   * info: covered by a training or an exemption, but the site information is still needed
   * before the first day, `on` (royal decree of 25 January 2001, art. 50bis, § 4: "in elk geval",
   * "voorafgaand aan de tewerkstelling op de bouwplaats", saved copy royal-decree-2023-04-07;
   * art. 50septies exempts only §§ 1 to 3). The decree does not say whether once or for each
   * site, so Flie reminds of it up to the first day on each site (owner decision of 8 December
   * 2026, D-470ba215-7ab8-42d4-859a-212bd28412c4), for a worker still in the first month too.
   * `due` and `info` are advice, never a gap.
   */
  readonly why: 'none' | 'ended' | 'future' | 'due' | 'info';
  readonly on: string | null;
}

/** A record as the rules read it; the ground is known to administrators only. */
export type SafetyRecord = SafetyValidity & { readonly exemptionGround?: ExemptionGround | null };

/** Whether advice is due, not a gap: in the first month, or site information only. */
export const isAdvice = (lack: SafetyLack): boolean => lack.why === 'due' || lack.why === 'info';

/**
 * The required kinds not covered on the day by a record or an exemption, in the fixed order.
 * With a first day on a construction site (null while there is none yet), basic safety training
 * not yet obtained is due, not lacking, until a month after it; and a worker covered by a training
 * or an exemption ground (art. 50bis § 2 presumes the training; art. 50septies exempts only §§ 1
 * to 3) still needs the site information of § 4 up to the first day on this site, `firstDayHere`
 * (null while there is none; left out, the first day on any site). A worker in the first month
 * starting on a further site needs it there as well. Left out, neither applies.
 */
export function lacking(
  required: readonly SafetyKind[],
  records: readonly SafetyRecord[],
  day: string,
  firstDay?: string | null,
  firstDayHere?: string | null,
): SafetyLack[] {
  const here = firstDayHere === undefined ? firstDay : firstDayHere;
  const newSite = here !== undefined && (here === null || day <= here);
  const lacks: SafetyLack[] = [];
  for (const kind of SAFETY_KINDS) {
    if (!required.includes(kind)) continue;
    const own = records.filter((record) => record.kind === kind);
    const covering = own.filter((record) => covers(record, day));
    if (covering.length > 0) {
      if (kind === 'basic-safety' && firstDay !== undefined && newSite)
        lacks.push({ kind, why: 'info', on: here ?? null });
      continue;
    }
    const ended = own
      .map((record) => record.validUntil)
      .filter((until): until is string => until !== null && until < day)
      .sort();
    const later = own
      .map((record) => record.obtainedOn)
      .filter((from) => from > day)
      .sort();
    if (ended.length > 0) lacks.push({ kind, why: 'ended', on: ended[ended.length - 1] ?? null });
    else if (
      kind === 'basic-safety' &&
      firstDay !== undefined &&
      (firstDay === null || day <= firstMonthEnds(firstDay))
    ) {
      lacks.push({ kind, why: 'due', on: firstDay === null ? null : firstMonthEnds(firstDay) });
      // Without a first day, the due text already names the site information; with one, it is
      // named for each new site (owner decision of 8 December 2026).
      if (firstDay !== null && firstDayHere !== undefined && newSite)
        lacks.push({ kind, why: 'info', on: here ?? null });
    } else if (later.length > 0) lacks.push({ kind, why: 'future', on: later[0] ?? null });
    else lacks.push({ kind, why: 'none', on: null });
  }
  return lacks;
}

/** A planned shift as the Plan page shows it. */
export interface PlannedVisit {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

/**
 * What a worker lacks at one site over the days shown, said once (ADR 0039 amendment of
 * 4 December 2026): the planned days with the same missing kinds, from the first to the last.
 */
export interface SafetyWarning {
  readonly key: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** The first and last planned day it applies to, and how many planned days that is. */
  readonly from: string;
  readonly to: string;
  readonly days: number;
  readonly lacks: readonly SafetyLack[];
}

/** The kinds the company requires at a site; none when it recorded nothing. */
export function requiredAt(
  requirements: readonly SafetyRequirements[],
  worksiteId: string,
): readonly SafetyKind[] {
  return requirements.find((entry) => entry.worksiteId === worksiteId)?.kinds ?? [];
}

/**
 * What a site asks for: the company's choice, with basic safety training added on a site
 * recorded as temporary or mobile, where the decree asks for it. Never from an unknown fact.
 */
export function requiredKinds(
  requirements: readonly SafetyRequirements[],
  answers: readonly SiteTemporaryMobile[] | undefined,
  worksiteId: string,
): readonly SafetyKind[] {
  const own = requiredAt(requirements, worksiteId);
  const kind = BASIC_SAFETY_DECREE.kind;
  if (own.includes(kind)) return own;
  if (basicSafetyByDecree(temporaryMobileAt(answers, worksiteId)) !== 'asks') return own;
  return SAFETY_KINDS.filter((candidate) => candidate === kind || own.includes(candidate));
}

/** Whether any site asks for anything, by the company's choice or by the decree. */
export function anyRequired(safety: SafetyAnswer): boolean {
  return (
    safety.requirements.some((entry) => entry.kinds.length > 0) ||
    safety.temporaryMobile.some((entry) => entry.answer === 'yes')
  );
}

/** The same day some years later, the 28th for 29 February in a common year. */
export function addYears(date: string, years: number): string {
  const [year = 1970, month = 1, day = 1] = date.split('-').map(Number);
  const last = new Date(Date.UTC(year + years, month, 0)).getUTCDate();
  return new Date(Date.UTC(year + years, month - 1, Math.min(day, last)))
    .toISOString()
    .slice(0, 10);
}

/**
 * Training under chapter II of the PC 124 agreement of 12 May 2022 exists from that agreement's
 * start (art. 12: in force 1 April 2022). An earlier training meets the duty only through art. 6
 * (a VCA certificate, a Constructiv certificate or validated course, experience, or the agency-work
 * conditions). No saved text says whether a training before that day counts under art. 6 (Fable
 * review, 7 December 2026), so the refresher date is unknown, with the date it would be if it
 * does (owner decision of 8 December 2026, D-470ba215-7ab8-42d4-859a-212bd28412c4).
 */
const PC124_CHAPTER_II_FROM = '2022-04-01';
/** Art. 11/1, § 3: workers who entered the sector before this day (agreement of 19 March 2026). */
const PC124_REFRESHER_FROM = '2026-04-01';
/** Their first refresher is due by this day at the latest (art. 11/1, § 3, second paragraph). */
const PC124_FIRST_BY = '2035-12-31';

/**
 * The PC 124 refresher-due date for one worker (agreement of 12 May 2022, art. 11/1, added by
 * art. 4 of the agreement of 19 March 2026, in force 1 April 2026 (art. 5), made generally
 * binding by the royal decree of 3 September 2026; saved copy pc124-safety-cao-binding-2026-09-03):
 * shown only for a worker the company marked as a PC 124 blue-collar worker and who has a basic
 * safety training record. From a training recorded on or after 1 April 2022, the start of the
 * chapter II training, ten years after the latest day obtained (§ 2). A worker covered only by an
 * exemption on an art. 6 ground (`PC124_GROUNDS`) met the duty through art. 6 (§ 3, first
 * paragraph: "die overeenkomstig artikel 6 voldoen", saved copy
 * pc124-safety-cao-binding-2026-09-03): the first refresher is due by 31 December 2035 for someone
 * in the sector before 1 April 2026, or ten years after entry when later, unknown without the day
 * of entry. A training before 1 April 2022 with neither is `early`: unknown, since no saved text
 * says whether it counts under art. 6, with the § 3 date it would give if it does (`basis`
 * `by-2035` or `after-entry`, `on` that date; `entry-unknown`, `on` null). An exemption on any
 * other ground (the decree's, or own wording) is not an art. 6 ground, so § 3 gives no date:
 * `not-art6`. It is advice and not an end date.
 */
export type Refresher =
  | { readonly state: 'not-known' }
  | { readonly state: 'not-art6' }
  | { readonly state: 'unknown-entry' }
  | {
      readonly state: 'early';
      readonly basis: 'by-2035' | 'after-entry' | 'entry-unknown';
      readonly on: string | null;
    }
  | { readonly state: 'later' | 'soon' | 'past'; readonly on: string };

export function pc124Refresher(
  records: readonly Pick<
    SafetyQualification,
    'kind' | 'obtainedOn' | 'exemptionReason' | 'exemptionGround'
  >[],
  profile: Pick<SafetyProfile, 'pc124BlueCollar' | 'sectorEntryOn'> | null,
  today: string,
): Refresher | null {
  const basic = records.filter((record) => record.kind === 'basic-safety');
  if (basic.length === 0) return null;
  if (profile?.pc124BlueCollar !== true) return { state: 'not-known' };
  const trained = basic
    .filter((record) => record.exemptionReason === null)
    .map((record) => record.obtainedOn)
    .sort();
  const latest = trained[trained.length - 1];
  if (latest !== undefined && latest >= PC124_CHAPTER_II_FROM)
    return dueState(addYears(latest, 10), today);
  const art6 = basic.some(
    (record) =>
      record.exemptionReason !== null &&
      record.exemptionGround !== null &&
      PC124_GROUNDS.includes(record.exemptionGround),
  );
  // Only an earlier training or a non-art. 6 exemption is left.
  if (!art6 && latest === undefined) return { state: 'not-art6' };
  const entry = profile.sectorEntryOn;
  const before = entry !== null && entry < PC124_REFRESHER_FROM;
  if (!art6) {
    // A training before 1 April 2022: unknown, with what § 3 would give if it counts.
    if (entry === null) return { state: 'early', basis: 'entry-unknown', on: null };
    return before
      ? { state: 'early', basis: 'by-2035', on: PC124_FIRST_BY }
      : { state: 'early', basis: 'after-entry', on: addYears(entry, 10) };
  }
  if (entry === null) return { state: 'unknown-entry' };
  return dueState(before ? PC124_FIRST_BY : addYears(entry, 10), today);
}

function dueState(on: string, today: string): Refresher {
  const state = on < today ? 'past' : on <= shiftDays(today, ENDING_DAYS) ? 'soon' : 'later';
  return { state, on };
}

/**
 * One warning per planned worker, site and set of missing kinds, with the planned days it covers,
 * so a week of shifts does not repeat the same gap each day; by first day, then in planning order.
 */
export function planWarnings(
  shifts: readonly PlannedVisit[],
  safety: SafetyAnswer,
): SafetyWarning[] {
  const warnings = new Map<string, SafetyWarning>();
  const seen = new Set<string>();
  const ordered = [...shifts].sort((a, b) => a.date.localeCompare(b.date));
  const required = (worksiteId: string): readonly SafetyKind[] =>
    requiredKinds(safety.requirements, safety.temporaryMobile, worksiteId);
  // A shift shown at a site requiring basic safety training is a day on a construction site,
  // even before the server has counted it.
  // The same per worker and site, for the site information on each new site (owner decision of
  // 8 December 2026); without the server's days per site, only the first day on any site counts.
  const firstDays = new Map<string, string>();
  const siteDays = new Map<string, string>();
  const at = (workerId: string, worksiteId: string): string => `${workerId}/${worksiteId}`;
  for (const day of safety.firstSiteDays) firstDays.set(day.workerId, day.firstDay);
  for (const day of safety.siteFirstDays ?? [])
    siteDays.set(at(day.workerId, day.worksiteId), day.firstDay);
  for (const shift of ordered) {
    if (!required(shift.worksiteId).includes('basic-safety')) continue;
    if ((firstDays.get(shift.workerId) ?? '9') > shift.date)
      firstDays.set(shift.workerId, shift.date);
    const key = at(shift.workerId, shift.worksiteId);
    if ((siteDays.get(key) ?? '9') > shift.date) siteDays.set(key, shift.date);
  }
  const perSite = safety.siteFirstDays !== undefined;
  for (const shift of ordered) {
    const visit = `${shift.date}/${shift.workerId}/${shift.worksiteId}`;
    if (seen.has(visit)) continue;
    seen.add(visit);
    const kinds = required(shift.worksiteId);
    if (kinds.length === 0) continue;
    const records = safety.qualifications.filter((record) => record.workerId === shift.workerId);
    const lacks = lacking(
      kinds,
      records,
      shift.date,
      firstDays.get(shift.workerId) ?? null,
      perSite ? (siteDays.get(at(shift.workerId, shift.worksiteId)) ?? null) : undefined,
    );
    if (lacks.length === 0) continue;
    const what = lacks.map((lack) => `${lack.kind}:${lack.why}:${lack.on ?? ''}`).join(',');
    const key = `${shift.workerId}/${shift.worksiteId}/${what}`;
    const existing = warnings.get(key);
    warnings.set(
      key,
      existing === undefined
        ? {
            key,
            workerId: shift.workerId,
            workerName: shift.workerName,
            worksiteId: shift.worksiteId,
            worksiteLabel: shift.worksiteLabel,
            from: shift.date,
            to: shift.date,
            days: 1,
            lacks,
          }
        : { ...existing, to: shift.date, days: existing.days + 1 },
    );
  }
  return [...warnings.values()];
}

/** A worker planned where a product with diisocyanates is in use, without the training that day. */
export interface TrainingNote {
  readonly key: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteLabel: string;
  readonly from: string;
  readonly to: string;
  readonly days: number;
  readonly products: string;
}

/**
 * BC49, ADR 0114: the ready-to-start check's note for the whole week, once per worker and site with
 * the planned days it covers. Nobody recorded who handles the product, so it is a question only.
 */
export function trainingNotes(
  shifts: readonly PlannedVisit[],
  safety: Pick<SafetyAnswer, 'qualifications' | 'diisocyanateProducts'>,
): TrainingNote[] {
  const products = new Map<string, string[]>();
  for (const { worksiteId, name } of safety.diisocyanateProducts ?? [])
    products.set(worksiteId, [...(products.get(worksiteId) ?? []), name]);
  const notes = new Map<string, TrainingNote>();
  for (const shift of [...shifts].sort((a, b) => a.date.localeCompare(b.date))) {
    const names = products.get(shift.worksiteId);
    if (names === undefined) continue;
    const trained = safety.qualifications.some(
      (record) =>
        record.workerId === shift.workerId &&
        record.kind === 'diisocyanate-training' &&
        covers(record, shift.date),
    );
    if (trained) continue;
    const key = `${shift.workerId}/${shift.worksiteId}`;
    const before = notes.get(key);
    // A second shift on the same day adds no day.
    if (before?.to === shift.date) continue;
    notes.set(key, {
      key,
      workerId: shift.workerId,
      workerName: shift.workerName,
      worksiteLabel: shift.worksiteLabel,
      from: before?.from ?? shift.date,
      to: shift.date,
      days: (before?.days ?? 0) + 1,
      products: names.join(', '),
    });
  }
  return [...notes.values()];
}
