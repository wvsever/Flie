/**
 * Money held back and guarantees (BC68, ADR 0131) as the page shows them: what is still held, and
 * for a Breyne deposit which half can be asked back and the interest on a late release (ADR 0177).
 * Advice worked out in the browser; Flie decides nothing about a contract. Pure functions.
 */
import { shiftDays } from '../shared/today';
import { interestOn, type Interest, type InterestRate } from './interest-rules';

export const SIDES = ['ours', 'theirs'] as const;
export type Side = (typeof SIDES)[number];
export const FORMS = ['money', 'bank-guarantee', 'insurance', 'deposit'] as const;
export type HeldForm = (typeof FORMS)[number];
export const PARTS = ['provisional', 'final', 'other'] as const;
export type Part = (typeof PARTS)[number];

export interface HeldFields {
  readonly projectId: string;
  readonly side: Side;
  readonly party: string;
  readonly form: HeldForm;
  readonly amountCents: number;
  readonly rule: 'breyne' | 'contract';
  readonly condition: string | null;
  readonly reference: string | null;
  readonly heldOn: string | null;
  readonly endsOn: string | null;
  readonly invoiceId: string | null;
  readonly supplierInvoiceId: string | null;
}
/** An invoice money can be held back from: ours to a customer, or a subcontractor's to us. */
export interface HeldDocument {
  readonly id: string;
  readonly side: Side;
  /** Null while nobody linked a subcontractor's invoice to a project. */
  readonly projectId: string | null;
  readonly label: string;
}
export interface Release {
  readonly id: string;
  readonly heldId: string;
  readonly part: Part;
  readonly amountCents: number;
  readonly askedOn: string;
  readonly releasedOn: string | null;
}
export interface HeldAmount extends HeldFields {
  readonly id: string;
  readonly version: number;
  readonly projectLabel: string;
  readonly provisionalOn: string | null;
  readonly finalOn: string | null;
  readonly invoiceNumber: string | null;
  readonly releases: readonly Release[];
}

const sum = (releases: readonly Release[]): number =>
  releases.reduce((total, release) => total + release.amountCents, 0);

/** What has not come back yet. */
export const outstanding = (held: Pick<HeldAmount, 'amountCents' | 'releases'>): number =>
  held.amountCents - sum(held.releases.filter((release) => release.releasedOn !== null));

/** What nobody asked for yet. */
export const unasked = (held: Pick<HeldAmount, 'amountCents' | 'releases'>): number =>
  held.amountCents - sum(held.releases);

/** Royal decree of 21 October 1971, art. 3: half at each acceptance; an odd cent comes last. */
export const breyneHalf = (amountCents: number, part: 'provisional' | 'final'): number =>
  part === 'provisional' ? Math.floor(amountCents / 2) : Math.ceil(amountCents / 2);

export interface Askable {
  readonly part: 'provisional' | 'final';
  readonly amountCents: number;
  /** The day of the acceptance. */
  readonly since: string;
}
/** The halves of a Breyne deposit whose acceptance is recorded and that nobody asked for yet. */
export function askable(held: HeldAmount): Askable[] {
  if (held.rule !== 'breyne') return [];
  let left = unasked(held);
  return (['provisional', 'final'] as const).flatMap((part) => {
    const since = part === 'provisional' ? held.provisionalOn : held.finalOn;
    if (since === null || held.releases.some((release) => release.part === part)) return [];
    const amountCents = Math.min(left, breyneHalf(held.amountCents, part));
    left -= amountCents;
    return amountCents <= 0 ? [] : [{ part, amountCents, since }];
  });
}

/** The buyer releases a Breyne deposit within fifteen days of the request (art. 3). */
export const releaseBy = (held: HeldAmount, release: Release): string | null =>
  held.rule === 'breyne' && release.part !== 'other' && release.releasedOn === null
    ? shiftDays(release.askedOn, 15)
    : null;

/**
 * Interest at the legal rate on a Breyne deposit released late: from the day after the fifteen days
 * up to the day it came, or today (royal decree of 21 October 1971, art. 3). Null while on time.
 */
export function releaseInterest(
  held: HeldAmount,
  release: Release,
  today: string,
  typed: readonly InterestRate[],
): Interest | null {
  if (held.rule !== 'breyne' || release.part === 'other') return null;
  const first = shiftDays(release.askedOn, 16);
  const last = release.releasedOn ?? today;
  return last < first
    ? null
    : interestOn([{ from: first, cents: release.amountCents }], first, last, 'legal', typed);
}

export type HeldTask =
  | { readonly kind: 'ask'; readonly askable: Askable }
  | { readonly kind: 'late'; readonly by: string }
  | { readonly kind: 'ends'; readonly on: string };
/** What needs the office's attention: ask a half, chase a release, or an end that is near. */
export function heldTasks(held: HeldAmount, today: string): HeldTask[] {
  if (outstanding(held) <= 0) return [];
  const { endsOn } = held;
  return [
    ...askable(held).map((half): HeldTask => ({ kind: 'ask', askable: half })),
    ...held.releases.flatMap((release): HeldTask[] => {
      const by = releaseBy(held, release);
      return by !== null && by < today ? [{ kind: 'late', by }] : [];
    }),
    ...(endsOn !== null && endsOn <= shiftDays(today, 60)
      ? [{ kind: 'ends', on: endsOn } as const]
      : []),
  ];
}

/** Euros as typed, in cents; null when it is not an amount above zero. */
export function readCents(text: string): number | null {
  const match = /^(\d{1,9})(?:[.,](\d{1,2}))?$/.exec(text.replace(/[\s\u00a0\u202f]/g, ''));
  if (match === null) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return cents > 0 && cents <= 100_000_000_000 ? cents : null;
}
/** Cents as a field holds them. */
export const centsText = (cents: number): string =>
  `${String(Math.floor(cents / 100))},${String(cents % 100).padStart(2, '0')}`;
