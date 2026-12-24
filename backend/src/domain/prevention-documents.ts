/**
 * References to the company's prevention documents (BC37, ADR 0084): the global prevention plan
 * and yearly action plan of the Code of well-being at work, arts. I.2-8 and I.2-9, and the
 * external prevention service. Never a copy or a person's name. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export const PREVENTION_KINDS = ['global-plan', 'action-plan', 'external-service'] as const;
export type PreventionKind = (typeof PREVENTION_KINDS)[number];
/** Far more than a company makes; it only bounds the listing. */
export const PREVENTION_DOCUMENTS_MAX = 100;

export interface PreventionFields {
  readonly kind: PreventionKind;
  readonly reference: string | null;
  readonly organisation: string | null;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
}
export interface PreventionDocument extends PreventionFields {
  readonly id: string;
}

/** One line of text: trimmed, inner whitespace collapsed; undefined when not text or too long. */
const line = (raw: unknown, max: number): string | null | undefined => {
  if (raw === undefined || raw === null) return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

export function readPreventionDocument(
  body: Readonly<Record<string, unknown>>,
):
  | { readonly ok: true; readonly fields: PreventionFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const kind = PREVENTION_KINDS.find((known) => known === body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const reference = line(body['reference'], 60);
  if (reference === undefined) return bad('reference', 'length');
  const organisation = line(body['organisation'], 80);
  if (organisation === undefined) return bad('organisation', 'length');
  if ((kind === 'external-service') !== (organisation !== null))
    return bad('organisation', organisation === null ? 'required' : 'not-allowed');
  const startsOn = body['startsOn'];
  if (!isLocalDate(startsOn)) return bad('startsOn', 'date');
  const endsOn = body['endsOn'] ?? null;
  if (endsOn !== null && !isLocalDate(endsOn)) return bad('endsOn', 'date');
  if (endsOn === null && kind !== 'external-service') return bad('endsOn', 'required');
  if (endsOn !== null && endsOn < startsOn) return bad('endsOn', 'order');
  return { ok: true, fields: { kind, reference, organisation, startsOn, endsOn } };
}

export const samePreventionDocument = (a: PreventionDocument, b: PreventionDocument): boolean =>
  (['id', 'kind', 'reference', 'organisation', 'startsOn', 'endsOn'] as const).every(
    (key) => a[key] === b[key],
  );
