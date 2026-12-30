/**
 * An estimate of how many people work for the company, and the duties that may start at 20 and 50
 * (BC115, ADR 0232). It counts as art. II.1-2, § 2 of the Code on well-being at work does: the
 * calendar days in service divided by 365, and by two for somebody under three quarters of full
 * time. That article looks at the four quarters before the running one; Flie looks at the last 365
 * days, to be earlier. Other laws count in their own way, so this is never more than an estimate.
 */
export const HEADCOUNT_LINES = [
  'own-adviser',
  'disconnection',
  'committee',
  'adviser-course',
] as const;
export type HeadcountLine = (typeof HEADCOUNT_LINES)[number];
export const HEADCOUNT_LIMITS = [20, 50] as const;
export type HeadcountLimit = (typeof HEADCOUNT_LIMITS)[number];
export const LINE_LIMIT: Readonly<Record<HeadcountLine, HeadcountLimit>> = {
  'own-adviser': 20,
  disconnection: 20,
  committee: 50,
  'adviser-course': 50,
};

/** Half days in service of one person over the whole year. */
const YEAR = 730;
/** "Near" starts at nine tenths of a limit: 18 and 45 people. */
export const nearFrom = (limit: HeadcountLimit): number => (limit * YEAR * 9) / 10;

export type HeadcountState = 'below' | 'near' | 'reached';
export const headcountState = (halfDays: number, limit: HeadcountLimit): HeadcountState =>
  halfDays >= limit * YEAR ? 'reached' : halfDays >= nearFrom(limit) ? 'near' : 'below';
/** The average, to one decimal and never rounded up to a limit. */
export const averagePeople = (halfDays: number): number => Math.floor((halfDays * 10) / YEAR) / 10;
