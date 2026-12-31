/**
 * Notes about temporary contracts (BC121, ADR 0240), worked out in the browser from what the office
 * typed. Advice only: Flie never says that a contract became one without an end. An AI reading of
 * the Employment Contracts Act (legal-sources/employment-contracts-act-1978-recopy-2026-12):
 *
 * - in writing at the latest when the worker starts: arts. 9 and 11ter;
 * - going on after the last day: art. 11;
 * - contracts in a row: art. 10, and the usual way out in art. 10bis, § 2: at most four contracts
 *   for a fixed term, each of three months or more, together no more than two years;
 * - replacement contracts, alone or mixed with others: two years together (arts. 11ter, 11quater).
 * Pure functions.
 */
import { shiftDays } from '../shared/today';

export const CONTRACT_KINDS = ['fixed-term', 'defined-work', 'replacement', 'no-end'] as const;
export type ContractKindName = (typeof CONTRACT_KINDS)[number];

export interface ContractKind {
  readonly workerId: string;
  readonly engagementId: string;
  readonly kind: ContractKindName;
  readonly endsOn: string | null;
  readonly signedOn: string | null;
}

/** A contract with the period of its engagement, as `GET /contract-dates/due` also gives it. */
export type DatedContract = Pick<ContractKind, 'kind' | 'endsOn' | 'signedOn'> & {
  readonly startsOn: string;
  readonly engagedUntil: string | null;
};

/** Days before the start and before the end that Flie starts to ask: its choice, no legal period. */
export const BEFORE_START_DAYS = 7;
export const BEFORE_END_DAYS = 28;

export type ContractNote =
  | 'unsigned'
  | 'unsigned-late'
  | 'signed-late'
  | 'ends-soon'
  | 'runs-on'
  | 'other-end'
  | 'two-years';

export function contractNotes(contract: DatedContract, today: string): readonly ContractNote[] {
  const { kind, startsOn, endsOn, signedOn, engagedUntil } = contract;
  if (kind === 'no-end') return [];
  const notes: ContractNote[] = [];
  const over = engagedUntil !== null && engagedUntil < today;
  if (signedOn !== null) {
    if (signedOn > startsOn) notes.push('signed-late');
  } else if (startsOn <= today) notes.push('unsigned-late');
  else if (startsOn <= shiftDays(today, BEFORE_START_DAYS)) notes.push('unsigned');
  if (over) return notes;
  if (endsOn === null) {
    if (kind === 'replacement' && twoYearsEnd(startsOn) <= shiftDays(today, BEFORE_END_DAYS))
      notes.push('two-years');
    return notes;
  }
  if (endsOn < today) notes.push('runs-on');
  else {
    if (endsOn <= shiftDays(today, BEFORE_END_DAYS)) notes.push('ends-soon');
    if (endsOn !== engagedUntil) notes.push('other-end');
  }
  return notes;
}

/** What the Overview counts: something the office can still do. */
const TO_DO: readonly ContractNote[] = [
  'unsigned',
  'unsigned-late',
  'ends-soon',
  'runs-on',
  'two-years',
];
export const asksForALook = (contract: DatedContract, today: string): boolean =>
  contractNotes(contract, today).some((note) => TO_DO.includes(note));

interface Length {
  readonly months: number;
  readonly days: number;
}

/** The same day so many months later, or the last day of a shorter month. */
function addMonths(day: string, months: number): string {
  const date = new Date(`${day.slice(0, 8)}01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + months + 1, 0);
  const last = date.toISOString().slice(0, 10);
  return Number(day.slice(8)) < Number(last.slice(8)) ? last.slice(0, 8) + day.slice(8) : last;
}

/** The last day of two years that start on a day: the longest a replacement may last. */
export const twoYearsEnd = (startsOn: string): string =>
  shiftDays(addMonths(startsOn, LONGEST_MONTHS), -1);

/** Whole months and the days left over, both ends counted. */
export function lengthOf(from: string, to: string): Length {
  const after = shiftDays(to, 1);
  let months =
    (Number(after.slice(0, 4)) - Number(from.slice(0, 4))) * 12 +
    Number(after.slice(5, 7)) -
    Number(from.slice(5, 7));
  if (addMonths(from, months) > after) months -= 1;
  const rest = Date.parse(after) - Date.parse(addMonths(from, months));
  return { months, days: Math.round(rest / 86_400_000) };
}

const SHORTEST_MONTHS = 3;
const MOST_CONTRACTS = 4;
const LONGEST_MONTHS = 24;

export type ChainLimit = 'four-contracts' | 'two-years' | 'short' | 'defined-work';
export interface ContractChain {
  readonly workerId: string;
  /** The engagement of the last contract in the row. */
  readonly lastEngagementId: string;
  readonly count: number;
  readonly total: Length;
  /** Days lie between two of the contracts. */
  readonly gap: boolean;
  /** Why to ask before the next one; none while the row is within the limits. */
  readonly limits: readonly ChainLimit[];
  /** More than four, or longer than two years: the contract under way is the question. */
  readonly over: boolean;
}

/**
 * A worker's temporary contracts in a row. A contract without an end closes the row. Days between
 * two contracts do not: only an interruption the worker caused does, and Flie cannot know that.
 */
export function contractChains(
  contracts: readonly (DatedContract & Pick<ContractKind, 'workerId' | 'engagementId'>)[],
  today: string,
): readonly ContractChain[] {
  const rows: (typeof contracts)[number][][] = [];
  let open: (typeof contracts)[number][] = [];
  const sorted = [...contracts].sort(
    (a, b) => a.workerId.localeCompare(b.workerId) || a.startsOn.localeCompare(b.startsOn),
  );
  for (const contract of sorted) {
    if (open[0]?.workerId !== contract.workerId || contract.kind === 'no-end') open = [];
    if (contract.kind === 'no-end') continue;
    if (open.length === 0) rows.push(open);
    open.push(contract);
  }
  return rows.flatMap((row): ContractChain[] => {
    const last = row.at(-1);
    // One contract is no row, but a replacement has a longest length of its own.
    if (last === undefined || (row.length === 1 && last.kind !== 'replacement')) return [];
    const spans: { from: string; to: string }[] = [];
    let gap = false;
    for (const { startsOn, endsOn, engagedUntil } of row) {
      const named = endsOn ?? engagedUntil ?? today;
      const to = named < startsOn ? startsOn : named;
      const before = spans.at(-1);
      if (before !== undefined && startsOn <= shiftDays(before.to, 1)) {
        if (to > before.to) before.to = to;
      } else {
        gap ||= before !== undefined;
        spans.push({ from: startsOn, to });
      }
    }
    const lengths = spans.map(({ from, to }) => lengthOf(from, to));
    const days = lengths.reduce((sum, length) => sum + length.days, 0);
    const total = {
      months: lengths.reduce((sum, length) => sum + length.months, 0) + Math.floor(days / 30),
      days: days % 30,
    };
    const fixed = row.filter(({ kind }) => kind === 'fixed-term');
    const limits: ChainLimit[] = [];
    if (fixed.length >= MOST_CONTRACTS) limits.push('four-contracts');
    if (total.months >= LONGEST_MONTHS) limits.push('two-years');
    if (row.length === 1) {
      if (limits.length === 0) return [];
    } else {
      // One short contract already closes the way out of art. 10bis, § 2.
      if (
        fixed.some(
          ({ startsOn, endsOn }) =>
            endsOn !== null && lengthOf(startsOn, endsOn).months < SHORTEST_MONTHS,
        )
      )
        limits.push('short');
      if (row.some(({ kind }) => kind === 'defined-work')) limits.push('defined-work');
    }
    return [
      {
        workerId: last.workerId,
        lastEngagementId: last.engagementId,
        count: row.length,
        total,
        gap,
        limits,
        over:
          fixed.length > MOST_CONTRACTS ||
          total.months > LONGEST_MONTHS ||
          (total.months === LONGEST_MONTHS && total.days > 0),
      },
    ];
  });
}

export interface ContractPeriod {
  readonly id: string;
  readonly workerId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
}
export interface PlanContractNote {
  readonly workerId: string;
  readonly engagementId: string;
  readonly kind: 'after-end' | 'after-two-years' | 'unsigned';
  /** The last day of the contract, or of a replacement's two years; null for an unsigned one. */
  readonly last: string | null;
  readonly dates: readonly string[];
}

/**
 * Planned days that a temporary contract does not cover, and planned days under a contract without
 * a signing day. A day counts for the engagement that started last before it, so a next contract
 * silences the note; a day without an engagement is left to the plan itself.
 */
export function planContractNotes(
  records: readonly ContractKind[],
  engagements: readonly ContractPeriod[],
  shifts: readonly { readonly workerId: string; readonly date: string }[],
): readonly PlanContractNote[] {
  const kinds = new Map(records.map((record) => [record.engagementId, record]));
  const notes = new Map<string, PlanContractNote & { readonly dates: string[] }>();
  const days = new Map(shifts.map((shift) => [`${shift.date} ${shift.workerId}`, shift]));
  for (const [, { workerId, date }] of [...days].sort(([a], [b]) => a.localeCompare(b))) {
    const engagement = engagements
      .filter(
        (one) =>
          one.workerId === workerId &&
          one.startsOn <= date &&
          (one.endsOn === null || one.endsOn >= date),
      )
      .reduce<ContractPeriod | null>(
        (last, one) => (last === null || one.startsOn > last.startsOn ? one : last),
        null,
      );
    const record = engagement === null ? undefined : kinds.get(engagement.id);
    if (engagement === null || record === undefined || record.kind === 'no-end') continue;
    const add = (kind: PlanContractNote['kind'], last: string | null): void => {
      const key = `${engagement.id} ${kind}`;
      const note = notes.get(key);
      if (note === undefined)
        notes.set(key, { workerId, engagementId: engagement.id, kind, last, dates: [date] });
      else note.dates.push(date);
    };
    if (record.signedOn === null) add('unsigned', null);
    if (record.endsOn !== null) {
      if (date > record.endsOn) add('after-end', record.endsOn);
    } else if (record.kind === 'replacement') {
      const last = twoYearsEnd(engagement.startsOn);
      if (date > last) add('after-two-years', last);
    }
  }
  return [...notes.values()];
}
