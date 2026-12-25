/**
 * Whether the Act makes an advance due on a public works contract, how much, and when it is taken
 * back (BC81, ADR 0157), worked out in the browser as advice: Public Procurement Act of 17 June
 * 2016, arts. 12/1 to 12/8, in force since 1 January 2024. The contract documents and the
 * office's adviser decide; a fact nobody typed is named, never guessed.
 */
import type { PublicClaim } from './public-contract-rules';

export interface PublicAdvance {
  readonly projectId: string;
  readonly authorityKind: 'public' | 'other' | null;
  readonly procedure: 'published' | 'unpublished' | 'unpublished-other' | null;
  readonly excludedKind: boolean;
  readonly durationTenths: number | null;
  readonly documentsBasisPoints: number | null;
  readonly vat: '21' | '12' | '6' | '0' | 'reverse';
  readonly ownSetOff: boolean;
  readonly higherAdvance: boolean;
  readonly higherBasisPoints: number | null;
  readonly askedOn: string | null;
  readonly receivedOn: string | null;
  readonly receivedCents: number | null;
  readonly version: number;
}
export type CompanySize = 'micro' | 'small' | 'medium' | 'large';
export interface PublicAdvanceFacts {
  readonly projectLabel: string;
  readonly authority: string;
  readonly reference: string | null;
  readonly valueCents: number | null;
  readonly estimatedValueCents: number | null;
  readonly claimedCents: number;
  readonly advance: PublicAdvance | null;
  readonly size: CompanySize | null;
}

/** Art. 12/1: no more than this, save for the higher advance of art. 12/4, § 2. */
export const ADVANCE_CAP_CENTS = 22_500_000;
/** Art. 92 of the Act: below this estimate the articles on advances do not apply. */
const SMALL_VALUE_CENTS = 3_000_000;
/** Art. 12/4, § 2, 4°: at most half of the original contract amount, read without VAT (art. 16). */
const HIGHER_LIMIT_BASIS_POINTS = 5000;
const TWO_MONTHS = 20;
const YEAR = 120;
/** With the VAT charged by the authority, the rate shown beside the amount without VAT. */
export const REVERSE_RATE = 21;

/** Why the Act itself does not make an advance due. */
export type NotDue = 'authority' | 'kind' | 'procedure' | 'short' | 'small-value' | 'size';
export type MissingFact = 'authority' | 'procedure' | 'duration' | 'size' | 'estimate' | 'value';

export interface AdvanceAmount {
  readonly withVat: boolean;
  readonly referenceCents: number;
  readonly amountCents: number;
  readonly capped: boolean;
}
export interface AdvanceOutcome {
  readonly kind: 'due' | 'documents' | 'missing' | 'higher';
  readonly notDue: NotDue | null;
  readonly missing: readonly MissingFact[];
  /** The percentage that applies; null when none does or it is not known. */
  readonly basisPoints: number | null;
  /** Empty without a contract value or length; two with the VAT charged by the authority. */
  readonly amounts: readonly AdvanceAmount[];
  /** The estimate is not recorded and was taken to be at least €30,000, as the value is. */
  readonly checkEstimate: boolean;
  /** Without VAT; null without a higher advance or a contract value. */
  readonly higher: { readonly limitCents: number; readonly grantedCents: number | null } | null;
}

type Facts = Pick<PublicAdvanceFacts, 'valueCents' | 'estimatedValueCents' | 'size'> & {
  readonly advance: PublicAdvance;
};

function notDue({ advance, estimatedValueCents, size }: Facts): NotDue | null {
  if (advance.authorityKind === 'other') return 'authority';
  if (advance.excludedKind) return 'kind';
  if (advance.procedure === 'unpublished-other') return 'procedure';
  if (advance.durationTenths !== null && advance.durationTenths < TWO_MONTHS) return 'short';
  if (estimatedValueCents !== null && estimatedValueCents < SMALL_VALUE_CENTS) return 'small-value';
  return advance.procedure === 'published' && size === 'large' ? 'size' : null;
}

function missingFacts({ advance, valueCents, estimatedValueCents, size }: Facts): MissingFact[] {
  const missing: MissingFact[] = [];
  if (advance.authorityKind === null) missing.push('authority');
  if (advance.procedure === null) missing.push('procedure');
  if (advance.durationTenths === null) missing.push('duration');
  // Without prior publication the size plays no part (art. 12/2).
  if (size === null && advance.procedure !== 'unpublished') missing.push('size');
  if (estimatedValueCents === null) {
    if (valueCents === null) missing.push('value');
    else if (valueCents < SMALL_VALUE_CENTS) missing.push('estimate');
  }
  return missing;
}

/** Arts. 12/2 and 12/3; the documents may set more, except for a micro-enterprise's flat 20%. */
function percentage({ advance, size }: Facts): number {
  const base =
    advance.procedure === 'unpublished'
      ? 1500
      : size === 'micro'
        ? 2000
        : size === 'small'
          ? 1000
          : 500;
  return Math.max(base, advance.documentsBasisPoints ?? 0);
}

/** Art. 12/5: the whole amount up to twelve months, otherwise twelve months' share of it. */
function amountsOf({ advance, valueCents }: Facts, basisPoints: number): AdvanceAmount[] {
  const { durationTenths, vat } = advance;
  if (valueCents === null || durationTenths === null) return [];
  const one = (withVat: boolean, rate: number): AdvanceAmount => {
    const whole = (valueCents * (100 + rate)) / 100;
    const reference = durationTenths > YEAR ? (whole * YEAR) / durationTenths : whole;
    const amount = Math.round((reference * basisPoints) / 10_000);
    return {
      withVat,
      referenceCents: Math.round(reference),
      amountCents: Math.min(amount, ADVANCE_CAP_CENTS),
      capped: amount > ADVANCE_CAP_CENTS,
    };
  };
  return vat === 'reverse' ? [one(false, 0), one(true, REVERSE_RATE)] : [one(true, Number(vat))];
}

export function advanceOf(facts: Facts): AdvanceOutcome {
  const { advance, valueCents, estimatedValueCents } = facts;
  const none = {
    notDue: null,
    higher: null,
    missing: [],
    basisPoints: null,
    amounts: [],
    checkEstimate: false,
  };
  if (advance.higherAdvance) {
    // Neither the size, the length nor the kind of authority counts here; the €30,000 of art. 92 does.
    if (estimatedValueCents !== null && estimatedValueCents < SMALL_VALUE_CENTS)
      return { ...none, kind: 'documents', notDue: 'small-value' };
    const share = (basisPoints: number): number =>
      Math.round(((valueCents ?? 0) * basisPoints) / 10_000);
    const granted = advance.higherBasisPoints;
    return {
      ...none,
      kind: 'higher',
      higher:
        valueCents === null
          ? null
          : {
              limitCents: share(HIGHER_LIMIT_BASIS_POINTS),
              grantedCents: granted === null ? null : share(granted),
            },
    };
  }
  const reason = notDue(facts);
  if (reason !== null) {
    const basisPoints = advance.documentsBasisPoints;
    return {
      ...none,
      kind: 'documents',
      notDue: reason,
      basisPoints,
      amounts: basisPoints === null ? [] : amountsOf(facts, basisPoints),
    };
  }
  const missing = missingFacts(facts);
  if (missing.length > 0) return { ...none, kind: 'missing', missing };
  const basisPoints = percentage(facts);
  return {
    ...none,
    kind: 'due',
    basisPoints,
    amounts: amountsOf(facts, basisPoints),
    checkEstimate: estimatedValueCents === null && valueCents !== null,
  };
}

export interface SetOffStep {
  readonly percent: 30 | 60;
  /** The work done, VAT included unless the authority charges it, at which half is taken back. */
  readonly atCents: number;
  readonly reached: boolean;
  /** Half of what was received; null while no amount is recorded. */
  readonly halfCents: number | null;
}

/**
 * Art. 12/8: half of the advance is set off when the work done reaches 30% of the original amount
 * and the other half at 60%. Null when the documents set another rhythm, when no value is known, and
 * for a higher advance: the article names arts. 12/1 and 12/4, § 1, not § 2.
 * The work done is taken to be the sum of the claims, and says so.
 */
export function setOffSteps({
  advance,
  valueCents,
  claimedCents,
}: Pick<PublicAdvanceFacts, 'valueCents' | 'claimedCents'> & {
  readonly advance: PublicAdvance;
}): readonly SetOffStep[] | null {
  if (advance.ownSetOff || advance.higherAdvance || valueCents === null || valueCents === 0)
    return null;
  const rate = advance.vat === 'reverse' ? 0 : Number(advance.vat);
  const received = advance.receivedCents;
  const first = received === null ? null : Math.round(received / 2);
  return ([30, 60] as const).map((percent) => ({
    percent,
    atCents: Math.round((valueCents * percent * (100 + rate)) / 10_000),
    reached: claimedCents * 100 >= valueCents * percent,
    halfCents: percent === 30 || received === null || first === null ? first : received - first,
  }));
}

export type PaidClaim = Pick<PublicClaim, 'id' | 'label' | 'amountCents' | 'receivedOn' | 'paidOn'>;

export interface ClaimSetOff {
  readonly claim: PaidClaim;
  /** The claim with its VAT, unless the authority charges it. */
  readonly amountCents: number;
  /** What is set off against it, never more than the claim. */
  readonly takenCents: number;
  readonly leftCents: number;
}

/**
 * Which claims are paid lower because the advance is set off (art. 12/8): the one that brings the
 * work done to 30% or 60% of the original amount, and the next ones while something is left to take
 * back. A claim paid before the advance arrived is passed over. Empty when the documents set
 * another rhythm, or when the value, the day or the amount received is not known. Price revision and
 * fines are not counted.
 */
export function claimSetOffs(
  { advance, valueCents }: Pick<PublicAdvanceFacts, 'valueCents'> & { advance: PublicAdvance },
  claims: readonly PaidClaim[],
): readonly ClaimSetOff[] {
  const steps = setOffSteps({ advance, valueCents, claimedCents: 0 });
  const { receivedOn } = advance;
  if (steps === null || valueCents === null || receivedOn === null) return [];
  const rate = advance.vat === 'reverse' ? 0 : Number(advance.vat);
  const ahead = [...steps];
  const found: ClaimSetOff[] = [];
  let done = 0;
  let owed = 0;
  for (const claim of [...claims].sort(
    (a, b) =>
      a.receivedOn.localeCompare(b.receivedOn) ||
      a.label.localeCompare(b.label, 'en', { numeric: true }),
  )) {
    done += claim.amountCents;
    for (let step = ahead[0]; step && done * 100 >= valueCents * step.percent; step = ahead[0]) {
      owed += step.halfCents ?? 0;
      ahead.shift();
    }
    if (owed === 0 || (claim.paidOn !== null && claim.paidOn < receivedOn)) continue;
    const amountCents = Math.round((claim.amountCents * (100 + rate)) / 100);
    const takenCents = Math.min(owed, amountCents);
    if (takenCents <= 0) continue;
    owed -= takenCents;
    found.push({ claim, amountCents, takenCents, leftCents: amountCents - takenCents });
  }
  return found;
}
