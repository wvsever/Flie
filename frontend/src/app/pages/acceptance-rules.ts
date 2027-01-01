/**
 * What the saved texts say about the days on Acceptance and guarantee dates (BC65, ADR 0129),
 * worked out in the browser as advice. A missing day gives no date, never a guess. Pure functions.
 */
import { shiftDays } from '../shared/today';
import { addMonths } from './maintenance-rules';

export interface AcceptanceFields {
  readonly contractOn: string | null;
  readonly singleAcceptance: boolean | null;
  readonly provisionalOn: string | null;
  readonly reserved: boolean | null;
  readonly reservations: string | null;
  readonly finalOn: string | null;
  readonly guaranteeEndsOn: string | null;
}
interface Days {
  readonly provisionalOn: string | null;
  readonly finalOn: string | null;
}
export interface Warranty {
  readonly id: string;
  readonly projectId: string;
  readonly projectLabel: string;
  readonly label: string;
  readonly endsOn: string;
}
export interface AcceptancePage {
  readonly projectLabel: string;
  readonly acceptance:
    (AcceptanceFields & { readonly projectId: string; readonly version: number }) | null;
  readonly publicContract: Days | null;
  readonly breyne: (Days & { readonly signedOn: string | null }) | null;
  readonly warranties: readonly Warranty[];
}

/** Book 7 of the Civil Code applies to contracts concluded from this day. */
export const NEW_LAW_FROM = '2027-09-01';

/** The days that count: a public works contract holds its own. */
export const acceptanceDays = (
  page: Pick<AcceptancePage, 'acceptance' | 'publicContract'>,
): Days => ({
  provisionalOn: (page.publicContract ?? page.acceptance)?.provisionalOn ?? null,
  finalOn: (page.publicContract ?? page.acceptance)?.finalOn ?? null,
});

export interface TenYears {
  readonly from: 'provisional' | 'final' | 'single';
  readonly start: string;
  /** Ten years later. */
  readonly until: string;
  /** Three months more to bring a claim: only under the new law. */
  readonly claimUntil: string | null;
}
export type Liability =
  /** Nothing to count from yet. */
  | { readonly kind: 'no-day' }
  /** The day of the contract decides which law applies, and is not recorded. */
  | { readonly kind: 'contract-unknown' }
  /** The old articles, 1792 and 2270, do not say from which acceptance the ten years run. */
  | { readonly kind: 'old'; readonly periods: readonly TenYears[] }
  /**
   * A public works contract: the royal decree of 14 January 2013, art. 84, § 2, counts from the
   * provisional acceptance. Under the new law `other` is what the Civil Code gives, which differs.
   */
  | {
      readonly kind: 'public';
      readonly period: TenYears;
      readonly newLaw: boolean;
      readonly other: TenYears | null;
    }
  /** Art. 7.4.56 and 7.4.57: from the final acceptance, or the only one. */
  | { readonly kind: 'new'; readonly period: TenYears | null };

/** The ten years for defects that threaten the stability of the building. */
export function liability(
  fields: Pick<AcceptanceFields, 'contractOn' | 'singleAcceptance'> & Days,
  publicWorks = false,
): Liability {
  const { contractOn, singleAcceptance, provisionalOn, finalOn } = fields;
  const first = provisionalOn ?? finalOn;
  if (first === null) return { kind: 'no-day' };
  // A contract is concluded before its work is accepted, so an early acceptance settles it too.
  const old = contractOn === null ? first < NEW_LAW_FROM : contractOn < NEW_LAW_FROM;
  if (contractOn === null && !old) return { kind: 'contract-unknown' };
  const period = (from: TenYears['from'], start: string): TenYears => {
    const until = addMonths(start, 120);
    return { from, start, until, claimUntil: old ? null : addMonths(until, 3) };
  };
  const last = singleAcceptance === true ? 'single' : 'final';
  if (publicWorks && provisionalOn !== null)
    return {
      kind: 'public',
      period: { ...period('provisional', provisionalOn), claimUntil: null },
      newLaw: !old,
      other: old || finalOn === null ? null : period(last, finalOn),
    };
  if (!old) return { kind: 'new', period: finalOn === null ? null : period(last, finalOn) };
  return {
    kind: 'old',
    periods: [
      ...(provisionalOn === null ? [] : [period('provisional', provisionalOn)]),
      ...(finalOn === null ? [] : [period(last, finalOn)]),
    ],
  };
}

/** The Breyne Act, art. 9: a final acceptance falls a year after the provisional one at least. */
export const breyneFinalFrom = (provisionalOn: string | null): string | null =>
  provisionalOn === null ? null : addMonths(provisionalOn, 12);

/**
 * Whether the final acceptance can be asked for: two acceptances, the provisional one a year ago or
 * more, and no final one. A year is usual; the contract decides. Not for a public works contract.
 */
export function finalToAsk(
  {
    singleAcceptance,
    provisionalOn,
    finalOn,
  }: Pick<AcceptanceFields, 'singleAcceptance' | 'provisionalOn' | 'finalOn'>,
  today: string,
): boolean {
  return (
    singleAcceptance !== true &&
    finalOn === null &&
    provisionalOn !== null &&
    addMonths(provisionalOn, 12) <= today
  );
}

export type EndState = 'ended' | 'soon' | 'running';
/** Whether a guarantee's last day has passed, or falls within sixty days. */
export function endState(endsOn: string, today: string): EndState {
  if (endsOn < today) return 'ended';
  return endsOn <= shiftDays(today, 60) ? 'soon' : 'running';
}

/** An acceptance record of the whole works or one phase (ADR 0194). */
export interface AcceptanceRecordFields {
  /** The phase or building; null is the whole works. */
  readonly part: string | null;
  readonly kind: 'provisional' | 'final' | 'single';
  readonly acceptedOn: string;
  readonly outcome: 'without' | 'with' | 'refused';
  readonly remarks: string | null;
}
export interface Signer {
  readonly name: string;
  readonly strokes: string;
}
export interface AcceptanceRecord extends AcceptanceRecordFields {
  readonly id: string;
  readonly snags: readonly string[];
  readonly createdAt: string;
  readonly signed: {
    readonly client: Signer;
    readonly contractor: Signer;
    readonly digest: string;
  } | null;
  /** Signed, but the installation's key does not open it. */
  readonly locked: boolean;
}
export interface ShownAcceptance extends AcceptanceRecordFields {
  readonly project: string;
  readonly contractor: string;
  readonly snags: readonly string[];
}

/** The chosen snags as the record names them; the same order as the server's. */
export const snagLines = (
  snags: readonly {
    readonly id: string;
    readonly siteLabel: string;
    readonly location: string;
    readonly description: string;
  }[],
): string[] =>
  [...snags]
    .sort((a, b) => (a.id < b.id ? -1 : 1))
    .map((snag) => `${snag.siteLabel}, ${snag.location}: ${snag.description}`);

/** What both parties sign, as text; the server refuses a signature for any other. */
export const canonicalAcceptance = (shown: ShownAcceptance): string =>
  JSON.stringify({
    project: shown.project,
    contractor: shown.contractor,
    part: shown.part,
    kind: shown.kind,
    acceptedOn: shown.acceptedOn,
    outcome: shown.outcome,
    remarks: shown.remarks,
    snags: shown.snags,
  });
