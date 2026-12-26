/**
 * Municipal and road-authority permits per site, recorded by hand (BC16, ADR 0036): the kind,
 * who issued it, the reference, the days it is valid and its conditions, and since ADR 0167 the
 * permit itself as a PDF. Flie requests no permit and decides no permit duty: no rule reads these facts, and a
 * site with no permit recorded says nothing. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { addDays } from './timesheets';

export const SITE_PERMIT_KINDS = [
  'container',
  'scaffold',
  'crane',
  'parking-ban',
  'road-closure',
  // A signalling authorisation for works on the public road (ADR 0036 update of 6 December 2026).
  'signalling',
  'other',
] as const;
export type SitePermitKind = (typeof SITE_PERMIT_KINDS)[number];

/** Permits recorded per site, ended ones included; enough for years of renewals. */
export const PERMITS_PER_SITE = 50;
/** The largest PDF of a permit (ADR 0167). */
export const PERMIT_FILE_MAX_BYTES = 5 * 1024 * 1024;
/** Years after its last day a permit's file is kept while ended records have no period. */
export const PERMIT_FILE_YEARS = 5;
/** The Overview reminds the office this many days before a permit's last day by default. */
export const DEFAULT_REMINDER_DAYS = 14;
export const REMINDER_DAYS_RANGE = [1, 90] as const;

export interface SitePermit {
  readonly id: string;
  readonly worksiteId: string;
  readonly kind: SitePermitKind;
  /** The name of another kind of permit; null for the listed kinds. */
  readonly label: string | null;
  /** Who issued it, as the office typed it; null when not given (no duty asks for it). */
  readonly authority: string | null;
  readonly reference: string | null;
  readonly validFrom: LocalDate;
  readonly validUntil: LocalDate;
  readonly conditions: string | null;
  /**
   * Three optional dates the office types for its own follow-up (ADR 0036 amendment of
   * 5 December 2026): when the notice was posted, when the start letter was sent, and the day
   * the works must start by. Flie counts no term from them and nothing depends on them.
   */
  readonly noticePostedOn: LocalDate | null;
  readonly startLetterSentOn: LocalDate | null;
  readonly mustStartBy: LocalDate | null;
  /**
   * What the office typed about GIPOD for a permit on the road of a Flemish site (ADR 0036
   * amendment of 23 December 2026): the reference, the day a project request was entered and the
   * day the works were. No term is counted from them either.
   */
  readonly gipodReference: string | null;
  readonly gipodRequestedOn: LocalDate | null;
  readonly gipodEnteredOn: LocalDate | null;
  /** Whether the permit itself is kept as a PDF (ADR 0167). */
  readonly hasFile: boolean;
  readonly version: number;
}

export type SitePermitFields = Pick<
  SitePermit,
  | 'kind'
  | 'label'
  | 'authority'
  | 'reference'
  | 'validFrom'
  | 'validUntil'
  | 'conditions'
  | 'noticePostedOn'
  | 'startLetterSentOn'
  | 'mustStartBy'
  | 'gipodReference'
  | 'gipodRequestedOn'
  | 'gipodEnteredOn'
>;

/** What the crew on a site that day reads: no authority, no office dates, no GIPOD, no version. */
export type CrewSitePermit = Pick<
  SitePermit,
  'id' | 'worksiteId' | 'kind' | 'label' | 'reference' | 'validFrom' | 'validUntil' | 'conditions'
>;
export type PermitProblem = { readonly field: string; readonly reason: string };

/** One line of text: trimmed, inner whitespace collapsed; undefined when not a string or too long. */
const line = (raw: unknown, max: number): string | null | undefined => {
  if (raw === null || raw === '') return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

/** Several lines: trimmed, line breaks kept, at most `max` characters. */
const block = (raw: unknown, max: number): string | null | undefined => {
  if (raw === null || raw === '') return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((part) => part.trim().replace(/[ \t]+/g, ' '))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return value === '' ? null : value.length <= max ? value : undefined;
};

/**
 * Reads a permit's fields over what is stored (`current`, absent for a new permit). A field left
 * out keeps its value; null clears an optional one.
 */
export function readSitePermit(
  body: Readonly<Record<string, unknown>>,
  current?: SitePermitFields,
):
  | { readonly ok: true; readonly fields: SitePermitFields }
  | ({ readonly ok: false } & PermitProblem) {
  const bad = (field: string, reason: string): { ok: false } & PermitProblem => ({
    ok: false,
    field,
    reason,
  });
  const kind = body['kind'] ?? current?.kind;
  if (typeof kind !== 'string' || !(SITE_PERMIT_KINDS as readonly string[]).includes(kind))
    return bad('kind', 'unknown-kind');
  const known = kind as SitePermitKind;

  const pick = <T>(key: keyof SitePermitFields, read: (raw: unknown) => T): T | null =>
    body[key] === undefined ? ((current?.[key] ?? null) as T | null) : read(body[key]);

  const label = pick('label', (raw) => line(raw, 60));
  if (label === undefined) return bad('label', 'length');
  if ((known === 'other') !== (label !== null))
    return bad('label', known === 'other' ? 'required' : 'not-allowed');
  const authority = pick('authority', (raw) => line(raw, 80));
  if (authority === undefined) return bad('authority', 'length');
  const reference = pick('reference', (raw) => line(raw, 40));
  if (reference === undefined) return bad('reference', 'length');
  const conditions = pick('conditions', (raw) => block(raw, 500));
  if (conditions === undefined) return bad('conditions', 'length');

  const from = pick('validFrom', (raw) => (isLocalDate(raw) ? raw : undefined));
  if (from === undefined || from === null) return bad('validFrom', 'date');
  const until = pick('validUntil', (raw) => (isLocalDate(raw) ? raw : undefined));
  if (until === undefined || until === null) return bad('validUntil', 'date');
  if (until < from) return bad('validUntil', 'before-start');
  // The office's own dates: optional, in any order, and never checked against a term.
  const optionalDate = (raw: unknown): LocalDate | null | undefined =>
    raw === null || raw === '' ? null : isLocalDate(raw) ? raw : undefined;
  const noticePostedOn = pick('noticePostedOn', optionalDate);
  if (noticePostedOn === undefined) return bad('noticePostedOn', 'date');
  const startLetterSentOn = pick('startLetterSentOn', optionalDate);
  if (startLetterSentOn === undefined) return bad('startLetterSentOn', 'date');
  const mustStartBy = pick('mustStartBy', optionalDate);
  if (mustStartBy === undefined) return bad('mustStartBy', 'date');
  const gipodReference = pick('gipodReference', (raw) => line(raw, 40));
  if (gipodReference === undefined) return bad('gipodReference', 'length');
  const gipodRequestedOn = pick('gipodRequestedOn', optionalDate);
  if (gipodRequestedOn === undefined) return bad('gipodRequestedOn', 'date');
  const gipodEnteredOn = pick('gipodEnteredOn', optionalDate);
  if (gipodEnteredOn === undefined) return bad('gipodEnteredOn', 'date');
  return {
    ok: true,
    fields: {
      kind: known,
      label,
      authority,
      reference,
      validFrom: from,
      validUntil: until,
      conditions,
      noticePostedOn,
      startLetterSentOn,
      mustStartBy,
      gipodReference,
      gipodRequestedOn,
      gipodEnteredOn,
    },
  };
}

/**
 * The permits the crew on a site reads on `today`: those not ended yet, without who issued
 * them or the office's dates. An ended permit helps nobody on site.
 */
export function crewPermits(permits: readonly SitePermit[], today: LocalDate): CrewSitePermit[] {
  return permits
    .filter((permit) => permit.validUntil >= today)
    .map(({ id, worksiteId, kind, label, reference, validFrom, validUntil, conditions }) => ({
      id,
      worksiteId,
      kind,
      label,
      reference,
      validFrom,
      validUntil,
      conditions,
    }));
}

/** The number of days before a permit's last day the office is reminded. */
export function readReminderDays(raw: unknown): number | null {
  const [min, max] = REMINDER_DAYS_RANGE;
  return typeof raw === 'number' && Number.isInteger(raw) && raw >= min && raw <= max ? raw : null;
}

/** Which audit action a change is: a later last day extends the permit. */
export function changeAction(
  before: SitePermitFields,
  after: SitePermitFields,
): 'site-permit.extended' | 'site-permit.changed' {
  return after.validUntil > before.validUntil ? 'site-permit.extended' : 'site-permit.changed';
}

/** Two permits are of the same kind when the kind, and for another kind its name, match. */
export function sameKind(a: SitePermitFields, b: SitePermitFields): boolean {
  return kindKey(a) === kindKey(b);
}

const kindKey = (permit: SitePermitFields): string =>
  permit.kind === 'other'
    ? `other:${(permit.label ?? '').trim().toLocaleLowerCase()}`
    : permit.kind;

/**
 * The permits the office is reminded of on `today` (ADR 0036, ADR 0052): those whose last day is
 * today or within `reminderDays`, leaving out those a later permit of the same kind on the same
 * site already continues; soonest first. The same rule as the Overview's reminder in the browser,
 * kept here because the nightly e-mail runs without one.
 */
export function remindersDue(
  permits: readonly SitePermit[],
  today: LocalDate,
  reminderDays: number,
): SitePermit[] {
  const horizon = addDays(today, reminderDays);
  return permits
    .filter((permit) => permit.validUntil >= today && permit.validUntil <= horizon)
    .filter((permit) => {
      const next = addDays(permit.validUntil, 1);
      return !permits.some(
        (other) =>
          other.id !== permit.id &&
          other.worksiteId === permit.worksiteId &&
          sameKind(other, permit) &&
          other.validFrom <= next &&
          other.validUntil >= next,
      );
    })
    .sort((a, b) => a.validUntil.localeCompare(b.validUntil) || a.id.localeCompare(b.id));
}
