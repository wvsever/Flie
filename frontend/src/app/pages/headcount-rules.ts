/**
 * What may change at 20 and 50 people (BC115, ADR 0232). The server counts, in `headcount.ts`;
 * the browser holds the words and knows which line belongs to which limit.
 */
export const HEADCOUNT_LINES = [
  { line: 'own-adviser', limit: 20 },
  { line: 'disconnection', limit: 20 },
  { line: 'committee', limit: 50 },
  { line: 'adviser-course', limit: 50 },
] as const;
export type HeadcountLine = (typeof HEADCOUNT_LINES)[number]['line'];

export interface Headcount {
  readonly enabled: boolean;
  readonly average: number;
  readonly today: number;
  readonly limits: readonly {
    readonly limit: number;
    readonly state: 'below' | 'near' | 'reached';
  }[];
}
export interface HeadcountTick {
  readonly id: string;
  readonly version: number;
  readonly line: HeadcountLine;
  readonly outcome: 'done' | 'not-needed';
  readonly doneOn: string;
  readonly note: string | null;
}

/** Lines of a limit that is near or reached, and lines ticked before: falling back closes none. */
export const shownLines = (
  { limits }: Pick<Headcount, 'limits'>,
  ticks: readonly HeadcountTick[],
): readonly (typeof HEADCOUNT_LINES)[number][] =>
  HEADCOUNT_LINES.filter(
    ({ line, limit }) =>
      limits.some((one) => one.limit === limit && one.state !== 'below') ||
      ticks.some((tick) => tick.line === line),
  );
