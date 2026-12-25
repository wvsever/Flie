/**
 * Facts a PC 124 payroll office needs beside hours, wage category and travel (BC35, ADR 0118):
 * the time a worker spent on work with a supplement, and whether they use their own tools. The
 * office states both; Flie holds no rate, works out no pay and refuses nothing because of them.
 */
import { isLocalDate } from './dates';

/**
 * The supplements of agreement 123049/CO/124 by chapter, each with the number of cases its text
 * names. The words and percentages are in the browser's list (sector-allowances-data.ts);
 * `browser-lists.test.ts` compares the two.
 */
export const SUPPLEMENT_CASES = {
  hours: {
    'shift-morning': 1,
    'shift-afternoon': 1,
    'shift-night': 1,
    night: 1,
    tide: 1,
  },
  danger: {
    'scaffold-10': 1,
    'scaffold-15': 1,
    'high-rise': 4,
    'cooling-towers': 4,
    'slate-roofs': 1,
    'steel-painting': 1,
    slipform: 1,
    trenches: 1,
    galleries: 1,
    'rock-rippers': 1,
    gutters: 1,
    'spindle-moulder': 1,
    'unstable-demolition': 1,
    refineries: 1,
    'rock-scalers': 1,
    'spires-build': 1,
    'spires-repair': 1,
    'chimneys-build': 1,
    'chimneys-repair': 1,
    weathercocks: 1,
    'rolling-frame': 1,
  },
  unhealthy: {
    torch: 1,
    spray: 1,
    sandblasting: 1,
    tar: 1,
    'cutting-disc': 1,
    cement: 1,
    'plaster-scraping': 1,
    'wood-treatment': 1,
    boilers: 1,
    tunnels: 1,
    exposure: 1,
    cesspits: 1,
    'cesspits-tar': 1,
  },
  heavy: {
    roofing: 1,
    'glass-wool': 1,
    breakers: 1,
    'heavy-breakers': 1,
    paving: 1,
    asphalt: 1,
    lime: 1,
    'thermal-lance': 2,
    'compressed-air': 4,
  },
} as const satisfies Readonly<Record<string, Readonly<Record<string, number>>>>;

/** `hours`: shifts, night and tide (arts. 5 to 7). The rest is special work (arts. 2 and 3). */
export type SupplementGroup = keyof typeof SUPPLEMENT_CASES;

const KINDS: ReadonlyMap<string, { readonly group: SupplementGroup; readonly cases: number }> =
  new Map(
    (Object.keys(SUPPLEMENT_CASES) as SupplementGroup[]).flatMap((group) =>
      Object.entries(SUPPLEMENT_CASES[group]).map(
        ([id, cases]: [string, number]) => [id, { group, cases }] as const,
      ),
    ),
  );

export const supplementGroup = (supplement: string): SupplementGroup | null =>
  KINDS.get(supplement)?.group ?? null;

export const DAY_MINUTES = 24 * 60;

export interface SupplementHours {
  readonly id: string;
  readonly workerId: string;
  readonly date: string;
  readonly supplement: string;
  /** Which of the cases the text names, from 0; 0 when it names one. */
  readonly caseNo: number;
  /** The time that work really took that day (art. 4). */
  readonly minutes: number;
}

/** Each trade is one item of art. 3, A of agreement 123026/CO/124, 1° to 8° in this order. */
export const TOOL_TRADES = [
  'marble-stone',
  'joinery',
  'plumbing',
  'plastering',
  'structural-carpentry',
  'bricklaying',
  'white-stone',
  'floor-tiling',
] as const;
export type ToolTrade = (typeof TOOL_TRADES)[number];

export interface OwnTools {
  readonly id: string;
  readonly workerId: string;
  /** Null: from this date the worker no longer owns every tool on a list. */
  readonly trade: ToolTrade | null;
  readonly startsOn: string;
}

export interface PayRecordProblem {
  readonly field: string;
  readonly reason: 'uuid' | 'date' | 'unknown' | 'range';
}
type Read<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly problem: PayRecordProblem };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const isUuid = (value: unknown): value is string => typeof value === 'string' && UUID.test(value);
const asBody = (input: unknown): Readonly<Record<string, unknown>> =>
  typeof input === 'object' && input !== null && !Array.isArray(input)
    ? (input as Readonly<Record<string, unknown>>)
    : {};
const refuse = (
  field: string,
  reason: PayRecordProblem['reason'],
): { ok: false; problem: PayRecordProblem } => ({ ok: false, problem: { field, reason } });
const whole = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max;

/** Reads one day's time on one kind of work from an untrusted body. */
export function readSupplementHours(input: unknown): Read<SupplementHours> {
  const { id, workerId, date, supplement, caseNo = 0, minutes } = asBody(input);
  if (!isUuid(id)) return refuse('id', 'uuid');
  if (!isUuid(workerId)) return refuse('workerId', 'uuid');
  if (!isLocalDate(date)) return refuse('date', 'date');
  const kind = typeof supplement === 'string' ? KINDS.get(supplement) : undefined;
  if (typeof supplement !== 'string' || kind === undefined) return refuse('supplement', 'unknown');
  if (!whole(caseNo, 0, kind.cases - 1)) return refuse('caseNo', 'range');
  if (!whole(minutes, 1, DAY_MINUTES)) return refuse('minutes', 'range');
  return { ok: true, value: { id, workerId, date, supplement, caseNo, minutes } };
}

/** Reads one dated statement about a worker's tools from an untrusted body. */
export function readOwnTools(input: unknown): Read<OwnTools> {
  const { id, workerId, trade = null, startsOn } = asBody(input);
  if (!isUuid(id)) return refuse('id', 'uuid');
  if (!isUuid(workerId)) return refuse('workerId', 'uuid');
  const known = TOOL_TRADES.find((one) => one === trade) ?? null;
  if (trade !== null && known === null) return refuse('trade', 'unknown');
  if (!isLocalDate(startsOn)) return refuse('startsOn', 'date');
  return { ok: true, value: { id, workerId, trade: known, startsOn } };
}

export const sameSupplementHours = (a: SupplementHours, b: SupplementHours): boolean =>
  a.id === b.id &&
  a.workerId === b.workerId &&
  a.date === b.date &&
  a.supplement === b.supplement &&
  a.caseNo === b.caseNo &&
  a.minutes === b.minutes;

export const sameOwnTools = (a: OwnTools, b: OwnTools): boolean =>
  a.id === b.id && a.workerId === b.workerId && a.trade === b.trade && a.startsOn === b.startsOn;
