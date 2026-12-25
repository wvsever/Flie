/**
 * When a privacy request must be answered and an incident told to the authority (BC63, ADR 0119):
 * GDPR arts. 12(3) and 33(1). Reminders only; the company decides on every answer.
 */
export const REQUEST_TYPES = [
  'access',
  'rectification',
  'erasure',
  'restriction',
  'portability',
  'objection',
  'other',
] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];
export const AUTHORITY_ANSWERS = ['open', 'notified', 'not-needed'] as const;
export type AuthorityAnswer = (typeof AUTHORITY_ANSWERS)[number];

interface Line {
  readonly id: string;
  readonly version: number;
  readonly recordedAt: string;
  readonly note: string | null;
  readonly closedOn: string | null;
}
export interface RequestLine extends Line {
  readonly kind: 'request';
  readonly receivedOn: string;
  readonly requestType: RequestType;
  readonly workerId: string | null;
  readonly who: string | null;
  readonly extended: boolean;
}
export interface IncidentLine extends Line {
  readonly kind: 'incident';
  readonly noticedAt: string;
  readonly authority: AuthorityAnswer;
  readonly authorityAt: string | null;
  readonly peopleToldOn: string | null;
}
export type PrivacyLogLine = RequestLine | IncidentLine;

/** The same day `months` later, or that month's last day when it is shorter. */
export function monthsAfter(date: string, months: number): string {
  const [year = 1970, month = 1, day = 1] = date.split('-').map(Number);
  const last = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return new Date(Date.UTC(year, month - 1 + months, Math.min(day, last)))
    .toISOString()
    .slice(0, 10);
}

/** One month, or three when the person was told that two more are needed. */
export const answerBy = (line: Pick<RequestLine, 'receivedOn' | 'extended'>): string =>
  monthsAfter(line.receivedOn, line.extended ? 3 : 1);

/** 72 hours on the clock after the company became aware, whatever the time of year. */
export const notifyBy = (noticedAt: string): string =>
  new Date(Date.parse(noticedAt) + 72 * 3_600_000).toISOString();
