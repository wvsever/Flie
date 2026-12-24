/**
 * Certificates sent and refunds received for sick workers (ADR 0141, on top of BC50's page). That
 * someone was ill is health data (GDPR, art. 9): a line holds the first day, which term applies and
 * the days the office did something, and nothing about the illness. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { bad, isUuid, oneOf, optionalDate, type Body, type ReadFields } from './office-records';

export const SICK_PAY_KINDS = ['certificate', 'specialist', 'one-day'] as const;
export type SickPayKind = (typeof SICK_PAY_KINDS)[number];
export const SICK_PAY_OUTCOMES = ['refunded', 'refused', 'not-asked'] as const;
export type SickPayOutcome = (typeof SICK_PAY_OUTCOMES)[number];

export interface SickPayClaim {
  readonly workerId: string;
  /** The first day on the certificate, or the one day without one. */
  readonly firstDay: LocalDate;
  readonly kind: SickPayKind;
  readonly sentOn: LocalDate | null;
  /** The day the compensation office said that it has the certificate. */
  readonly confirmedOn: LocalDate | null;
  readonly outcome: SickPayOutcome | null;
  readonly outcomeOn: LocalDate | null;
}

export function readSickPayClaim(body: Body, today: LocalDate): ReadFields<SickPayClaim> {
  const { workerId, firstDay } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isLocalDate(firstDay)) return bad('firstDay', 'date');
  if (firstDay > today) return bad('firstDay', 'not-after-today');
  const kind = oneOf(SICK_PAY_KINDS, body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const days = { sentOn: null, confirmedOn: null, outcomeOn: null } as Record<
    'sentOn' | 'confirmedOn' | 'outcomeOn',
    LocalDate | null
  >;
  for (const field of ['sentOn', 'confirmedOn', 'outcomeOn'] as const) {
    const value = optionalDate(body[field]);
    if (value === undefined) return bad(field, 'date');
    if (value !== null && value > today) return bad(field, 'not-after-today');
    if (value !== null && value < firstDay) return bad(field, 'before-first-day');
    days[field] = value;
  }
  const { sentOn, confirmedOn, outcomeOn } = days;
  if (confirmedOn !== null && sentOn === null) return bad('sentOn', 'required');
  if (confirmedOn !== null && sentOn !== null && confirmedOn < sentOn)
    return bad('confirmedOn', 'before-sent');
  const raw = body['outcome'] ?? null;
  const outcome = raw === null ? null : oneOf(SICK_PAY_OUTCOMES, raw);
  if (outcome === undefined) return bad('outcome', 'unknown');
  if ((outcome === null) !== (outcomeOn === null))
    return bad('outcomeOn', outcome === null ? 'not-allowed' : 'required');
  if (outcome !== null && outcome !== 'not-asked') {
    if (sentOn === null) return bad('sentOn', 'required');
    if (outcomeOn !== null && outcomeOn < sentOn) return bad('outcomeOn', 'before-sent');
  }
  return {
    ok: true,
    fields: { workerId, firstDay, kind, sentOn, confirmedOn, outcome, outcomeOn },
  };
}
