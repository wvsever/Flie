/**
 * Municipal and road-authority permits per site, recorded by hand (BC16, ADR 0036): the kind,
 * who issued it, the reference, the days it is valid and its conditions. Never a copy of the
 * document. Flie requests no permit and decides no permit duty: no rule reads these facts, and a
 * site with no permit recorded says nothing. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export const SITE_PERMIT_KINDS = [
  'container',
  'scaffold',
  'crane',
  'parking-ban',
  'road-closure',
  'other',
] as const;
export type SitePermitKind = (typeof SITE_PERMIT_KINDS)[number];

/** Permits recorded per site, ended ones included; enough for years of renewals. */
export const PERMITS_PER_SITE = 50;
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
  readonly version: number;
}

export type SitePermitFields = Pick<
  SitePermit,
  'kind' | 'label' | 'authority' | 'reference' | 'validFrom' | 'validUntil' | 'conditions'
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
    },
  };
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
