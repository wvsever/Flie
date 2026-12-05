/**
 * A worksite's declaration of works, as far as official attendance needs it (BE2, ADR 0017):
 * the activity, the declaration reference, the total amount excluding VAT and, for cleaning,
 * the subcontracting level, valid over a date range. The resolver decides from it; nothing
 * here decides applicability.
 */
import type { LocalDate } from './dates';
import type { OfficialActivity } from './official-attendance';

export interface SiteDeclaration {
  readonly id: string;
  readonly worksiteId: string;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly activity: OfficialActivity;
  readonly declarationReference: string;
  /** In euro cents, so amounts are exact. */
  readonly amountExclVatCents: number;
  /** Cleaning only: 0, 1, or 2 for two or more. */
  readonly subcontractingLevels: number | null;
  readonly version: number;
}

export const DECLARED_ACTIVITIES: readonly OfficialActivity[] = [
  'construction',
  'ready-mixed-concrete',
  'cleaning',
  'other',
];

/** 13 characters, digits or letters without I and O, as the CIaO contract requires. */
export const DECLARATION_REFERENCE = /^[A-HJ-NP-Z0-9]{13}$/;

/**
 * A declaration-of-works reference as typed, in capitals without spaces, or null when it is not
 * one. The one rule for a site's declaration and a chain party's (ADR 0030 amendment of
 * 4 December 2026): RSZ's 13 characters, as the CIaO contract records them. The check digit
 * that CIaO verifies since release 1.4 is not recorded, so it is not checked here.
 */
export function readDeclarationReference(raw: string): string | null {
  const reference = raw.replace(/\s+/g, '').toUpperCase();
  return DECLARATION_REFERENCE.test(reference) ? reference : null;
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** Large enough for any works; stays an exact integer in cents. */
export const MAX_AMOUNT_EUR = 10_000_000_000;

export type DeclarationProblem = { readonly field: string; readonly reason: string };

export type DeclarationDraft = Omit<SiteDeclaration, 'id' | 'worksiteId' | 'version'>;

/** Reads and checks a declaration from untrusted input. */
export function readDeclaration(
  raw: Readonly<Record<string, unknown>>,
): { readonly draft: DeclarationDraft } | { readonly problem: DeclarationProblem } {
  const { activity, declarationReference, amountExclVatEur, subcontractingLevels, startsOn } = raw;
  const endsOn = raw['endsOn'] ?? null;
  if (typeof activity !== 'string' || !DECLARED_ACTIVITIES.includes(activity as OfficialActivity))
    return { problem: { field: 'activity', reason: 'unknown-activity' } };
  if (typeof declarationReference !== 'string')
    return { problem: { field: 'declarationReference', reason: 'required' } };
  const reference = readDeclarationReference(declarationReference);
  if (reference === null) return { problem: { field: 'declarationReference', reason: 'format' } };
  if (
    typeof amountExclVatEur !== 'number' ||
    !Number.isFinite(amountExclVatEur) ||
    amountExclVatEur < 0 ||
    amountExclVatEur > MAX_AMOUNT_EUR
  )
    return { problem: { field: 'amountExclVatEur', reason: 'range' } };
  let levels: number | null = null;
  if (activity === 'cleaning') {
    if (
      typeof subcontractingLevels !== 'number' ||
      !Number.isInteger(subcontractingLevels) ||
      subcontractingLevels < 0 ||
      subcontractingLevels > 2
    )
      return { problem: { field: 'subcontractingLevels', reason: 'required-for-cleaning' } };
    levels = subcontractingLevels;
  } else if (subcontractingLevels !== undefined && subcontractingLevels !== null) {
    return { problem: { field: 'subcontractingLevels', reason: 'cleaning-only' } };
  }
  if (typeof startsOn !== 'string' || !DATE.test(startsOn) || Number.isNaN(Date.parse(startsOn)))
    return { problem: { field: 'startsOn', reason: 'date' } };
  if (
    endsOn !== null &&
    (typeof endsOn !== 'string' || !DATE.test(endsOn) || Number.isNaN(Date.parse(endsOn)))
  )
    return { problem: { field: 'endsOn', reason: 'date' } };
  if (typeof endsOn === 'string' && endsOn < startsOn)
    return { problem: { field: 'endsOn', reason: 'before-start' } };
  return {
    draft: {
      activity: activity as OfficialActivity,
      declarationReference: reference,
      amountExclVatCents: Math.round(amountExclVatEur * 100),
      subcontractingLevels: levels,
      startsOn,
      endsOn: typeof endsOn === 'string' ? endsOn : null,
    },
  };
}

/** True when two date ranges share a day; an open end runs on for ever. */
export function overlaps(
  a: Pick<SiteDeclaration, 'startsOn' | 'endsOn'>,
  b: Pick<SiteDeclaration, 'startsOn' | 'endsOn'>,
): boolean {
  return (
    (a.endsOn === null || b.startsOn <= a.endsOn) && (b.endsOn === null || a.startsOn <= b.endsOn)
  );
}

/** The declaration in force on a day, if any. */
export function declarationOn(
  declarations: readonly SiteDeclaration[],
  date: LocalDate,
): SiteDeclaration | null {
  return (
    declarations.find((d) => d.startsOn <= date && (d.endsOn === null || d.endsOn >= date)) ?? null
  );
}
