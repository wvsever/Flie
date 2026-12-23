import { shiftDays } from '../shared/today';
import type { Agreement } from './agreement-sources-data';

/** Days before its end that an agreement is shown as ending soon. */
export const ENDING_SOON_DAYS = 90;

export type AgreementState = 'not-yet' | 'in-force' | 'ending' | 'ended';

type Dates = Pick<Agreement, 'start' | 'end' | 'notice' | 'decree'>;

const later = (one: string, other: string): string => (one > other ? one : other);

/** The same day a year earlier; 28 February for 29 February. */
function yearBefore(day: string): string {
  const year = String(Number(day.slice(0, 4)) - 1).padStart(4, '0');
  return day.endsWith('-02-29') ? `${year}-02-28` : `${year}${day.slice(4)}`;
}

/**
 * From when the agreement binds every employer and worker of the committee: its own start, but
 * never more than one year before the royal decree was published (Act of 5 December 1968,
 * arts. 31 and 32). Null without a decree.
 */
export function bindsGenerallyFrom(agreement: Dates): string | null {
  if (agreement.decree === null) return null;
  return later(agreement.start, yearBefore(agreement.decree.published));
}

/**
 * From when it binds employers who are not members of a signing organisation, unless a written
 * individual contract departs from it: fifteen days after the Gazette notice, and not before the
 * agreement starts (arts. 25 and 26). Null when no notice date is known.
 */
export function bindsByNoticeFrom(agreement: Dates): string | null {
  if (agreement.notice === null) return null;
  return later(agreement.start, shiftDays(agreement.notice.published, 15));
}

/** Whether the agreement runs on a day, whoever it binds then. */
export function agreementState(agreement: Dates, today: string): AgreementState {
  if (today < agreement.start) return 'not-yet';
  if (agreement.end === null) return 'in-force';
  if (today > agreement.end) return 'ended';
  return shiftDays(today, ENDING_SOON_DAYS) >= agreement.end ? 'ending' : 'in-force';
}
