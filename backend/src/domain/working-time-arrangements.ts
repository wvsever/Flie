/**
 * The company's working-time arrangements (BC22, ADR 0044 amendment of 6 December 2026): dated
 * choices that change the wording of the working-time notes, never the hours. The company's
 * normal week and a 9-hour day apply to everyone; a voluntary overtime agreement (Labour Act,
 * art. 25bis) and a Saturday agreement (royal decree no. 213, art. 7, § 2) belong to one worker.
 * Saturday, Sunday or public-holiday work that is a regime in the work rules needs no notice to
 * the social inspector (Act of 6 April 1960, art. 5; amendment of 23 December 2026).
 */
import { isLocalDate } from './dates';

export const ARRANGEMENT_KINDS = [
  'normal-week',
  'nine-hour-day',
  'overtime-agreement',
  'saturday-agreement',
  'saturday-in-rules',
  'sunday-in-rules',
  'holiday-in-rules',
] as const;
export type ArrangementKind = (typeof ARRANGEMENT_KINDS)[number];

/** The kinds that belong to one worker; the others apply to the whole company. */
export const WORKER_KINDS: readonly ArrangementKind[] = [
  'overtime-agreement',
  'saturday-agreement',
];

export interface Arrangement {
  readonly id: string;
  readonly kind: ArrangementKind;
  /** The worker an agreement belongs to; null for the company's choices. */
  readonly workerId: string | null;
  readonly startsOn: string;
  /** Null while it runs with no end date. */
  readonly endsOn: string | null;
  /** The company's normal week in minutes; only for 'normal-week'. */
  readonly weeklyMinutes: number | null;
  /** Where the document is kept, as a person named it. */
  readonly reference: string | null;
}

/** Art. 19: a normal week below 40 hours; 40 itself is the Act's own limit. */
export const MIN_WEEKLY_MINUTES = 60;
export const MAX_WEEKLY_MINUTES = 40 * 60 - 1;
export const MAX_REFERENCE = 160;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export type ArrangementProblem =
  | { readonly field: 'id' | 'workerId'; readonly reason: 'uuid' }
  | { readonly field: 'kind'; readonly reason: 'unknown' }
  | { readonly field: 'workerId'; readonly reason: 'required' | 'not-allowed' }
  | { readonly field: 'startsOn' | 'endsOn'; readonly reason: 'date' }
  | { readonly field: 'endsOn'; readonly reason: 'before-start' }
  | { readonly field: 'weeklyMinutes'; readonly reason: 'required' | 'range' | 'not-allowed' }
  | { readonly field: 'reference'; readonly reason: 'format' | 'too-long' };

const isKind = (value: unknown): value is ArrangementKind =>
  typeof value === 'string' && (ARRANGEMENT_KINDS as readonly string[]).includes(value);

/** Reads one arrangement from an untrusted body. Absent end, minutes and reference mean none. */
export function readArrangement(
  input: unknown,
): { ok: true; arrangement: Arrangement } | { ok: false; problem: ArrangementProblem } {
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const fail = (problem: ArrangementProblem): { ok: false; problem: ArrangementProblem } => ({
    ok: false,
    problem,
  });
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id)) return fail({ field: 'id', reason: 'uuid' });
  const kind = body['kind'];
  if (!isKind(kind)) return fail({ field: 'kind', reason: 'unknown' });

  const rawWorker = body['workerId'] ?? null;
  const forWorker = WORKER_KINDS.includes(kind);
  if (forWorker && rawWorker === null) return fail({ field: 'workerId', reason: 'required' });
  if (!forWorker && rawWorker !== null) return fail({ field: 'workerId', reason: 'not-allowed' });
  if (rawWorker !== null && (typeof rawWorker !== 'string' || !UUID.test(rawWorker)))
    return fail({ field: 'workerId', reason: 'uuid' });

  const startsOn = body['startsOn'];
  if (!isLocalDate(startsOn)) return fail({ field: 'startsOn', reason: 'date' });
  const endsOn = body['endsOn'] ?? null;
  if (endsOn !== null && !isLocalDate(endsOn)) return fail({ field: 'endsOn', reason: 'date' });
  if (endsOn !== null && endsOn < startsOn)
    return fail({ field: 'endsOn', reason: 'before-start' });

  const minutes = body['weeklyMinutes'] ?? null;
  if (kind === 'normal-week') {
    if (minutes === null) return fail({ field: 'weeklyMinutes', reason: 'required' });
    if (
      typeof minutes !== 'number' ||
      !Number.isInteger(minutes) ||
      minutes < MIN_WEEKLY_MINUTES ||
      minutes > MAX_WEEKLY_MINUTES
    )
      return fail({ field: 'weeklyMinutes', reason: 'range' });
  } else if (minutes !== null) return fail({ field: 'weeklyMinutes', reason: 'not-allowed' });

  const rawReference = body['reference'] ?? null;
  if (rawReference !== null && typeof rawReference !== 'string')
    return fail({ field: 'reference', reason: 'format' });
  const reference =
    rawReference === null || rawReference.trim() === '' ? null : rawReference.trim();
  if (reference !== null && reference.length > MAX_REFERENCE)
    return fail({ field: 'reference', reason: 'too-long' });

  return {
    ok: true,
    arrangement: {
      id,
      kind,
      workerId: rawWorker,
      startsOn,
      endsOn: endsOn,
      weeklyMinutes: minutes,
      reference,
    },
  };
}

export const sameArrangement = (a: Arrangement, b: Arrangement): boolean =>
  a.id === b.id &&
  a.kind === b.kind &&
  a.workerId === b.workerId &&
  a.startsOn === b.startsOn &&
  a.endsOn === b.endsOn &&
  a.weeklyMinutes === b.weeklyMinutes &&
  a.reference === b.reference;
