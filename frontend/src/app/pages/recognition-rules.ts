/**
 * Contractor recognition for public works, worked out in the browser (BC31, ADR 0083) from the Act
 * of 20 March 1991, the royal decree of 26 September 1991 and the royal decree of 14 January 2013,
 * arts. 12/1, 12/3 and 78/1. Advice only: the office types the category, and nothing is looked up.
 */
import type { ChainParty } from '../api/models';
import { shiftDays } from '../shared/today';
import { addMonths } from './public-contract-rules';

export interface CompanyRecognition {
  readonly id: string;
  readonly category: string;
  readonly recognitionClass: number;
  readonly registerNumber: string | null;
  readonly provisional: boolean;
  readonly validUntil: string | null;
}
/** A recognition document in the dossier of a company in the chain. */
export interface PartyRecognition {
  readonly partyId: string;
  readonly label: string | null;
  readonly reference: string | null;
  readonly validFrom: string;
  readonly validUntil: string | null;
}

/** The codes of art. 4 of the royal decree of 26 September 1991; the server keeps the same list. */
export const CATEGORY_CODES: readonly string[] = [
  'A A1 B B1 C C1 C2 C3 C5 C6 C7',
  'D D1 D4 D5 D6 D7 D8 D10 D11 D12 D13 D14 D15 D16 D17 D18 D20 D21 D22 D23 D24 D25 D29',
  'E E1 E2 E4 F F1 F2 F3 G G1 G2 G3 G4 G5 H H1 H2 K K1 K2 K3 L L1 L2 M M1 N N1 N2',
  'P1 P2 P3 P4 S S1 S2 S3 S4 T2 T3 T4 T6 U V',
].flatMap((line) => line.split(' '));

export const isSubcategory = (code: string): boolean => code.length > 1;

/** Art. 2: the estimated value, without VAT, above which a recognition is needed. */
export const thresholdCents = (code: string): number =>
  isSubcategory(code) ? 5_000_000 : 7_500_000;

/** Art. 3, § 2: the highest contract without VAT per class, 1 to 7; class 8 has none. */
const CLASS_MAX_CENTS = [
  16_200_000, 33_000_000, 60_000_000, 108_000_000, 217_200_000, 387_000_000, 639_600_000,
];
/** Art. 3, § 3: the most works at the same time per class, 1 to 8, public and private, without VAT. */
const SIMULTANEOUS_MAX_CENTS = [
  81_900_000, 264_000_000, 480_000_000, 840_000_000, 1_740_000_000, 3_120_000_000, 5_160_000_000,
  31_200_000_000,
];
/** The amounts above apply from this day; earlier ones are not recorded in Flie. */
export const CLASSES_FROM = '2024-06-01';

export function classFor(amountCents: number): number {
  const index = CLASS_MAX_CENTS.findIndex((max) => amountCents <= max);
  return index === -1 ? 8 : index + 1;
}

/** Art. 11, § 2, 2°: the categories that need fewer workers ("type B"); art. 12 adds U, V and D23. */
const FEWER_WORKERS = 'D17 K3 L L1 L2 M M1 P2 P3 P4 S S1 S2 S3 S4 T3 T4 T6 U V D23'.split(' ');
/** Art. 12: 30% less turnover, references and staff; for D23 also half the own equity. */
export const LOWER_NEEDS: readonly string[] = ['U', 'V', 'D23'];

export interface ClassNeeds {
  readonly equityCents: number;
  readonly turnoverCents: number;
  /** The amount per work when the company shows 2, 3, 4 or 5 of them. */
  readonly referenceCents: readonly number[];
  readonly workers: number;
  readonly managers: number;
}
/** Per class, 2 to 8, in euros: equity, turnover, references, workers type A and B, managers. */
const CLASS_NEEDS = [
  [45_000, 400_000, [89_000, 55_000, 37_500, 27_500], 3, 3, 1],
  [85_000, 750_000, [178_000, 110_000, 75_000, 55_000], 5, 4, 1],
  [150_000, 1_350_000, [325_000, 200_000, 137_000, 100_000], 8, 5, 1],
  [308_000, 2_750_000, [580_000, 360_000, 246_000, 179_000], 13, 8, 2],
  [550_000, 5_000_000, [1_177_000, 725_000, 500_000, 365_000], 23, 12, 5],
  [895_000, 10_700_000, [2_100_000, 1_300_000, 887_000, 645_000], 44, 23, 9],
  [1_800_000, 18_600_000, [3_465_000, 2_150_000, 1_470_000, 1_070_000], 83, 44, 15],
] as const;

/**
 * What a recognition of this class asks (royal decree of 26 September 1991, arts. 10 and 11);
 * null for class 1, which asks only the general conditions (Act, art. 8, § 2). The lower figures of
 * art. 12 are not worked out: how they combine with those for a subcategory is not said.
 */
export function classNeeds(category: string, recognitionClass: number): ClassNeeds | null {
  const row = CLASS_NEEDS[recognitionClass - 2];
  if (row === undefined) return null;
  const [equity, turnover, references, typeA, typeB, managers] = row;
  // Art. 11, § 2, 1°: 30% less for a subcategory.
  const part = isSubcategory(category) ? 70 : 100;
  return {
    equityCents: equity * 100,
    turnoverCents: turnover * 100,
    referenceCents: references.map((amount) => amount * part),
    workers: FEWER_WORKERS.includes(category) ? typeB : typeA,
    managers,
  };
}

/** Art. 5, §§ 2 to 4: what one recognition also brings, with how many classes less. */
const BRINGS: Readonly<Record<string, Readonly<Record<string, number>>>> = {
  B: { B1: 0, A: 3, E: 3, G: 3 },
  C: { C1: 0, C5: 3, G: 3 },
  D: { D1: 0, E: 3, G: 3 },
  E: { E1: 0, D: 3, G: 3 },
  F: { F2: 0 },
  E1: { C1: 0 },
  P1: { P2: 2, P3: 2, S1: 2 },
  P2: { P1: 2, P3: 2, S1: 2 },
};

/** The highest class the valid recognitions give for a category, or null for none. */
export function classHeld(
  recognitions: readonly CompanyRecognition[],
  code: string,
  today: string,
): number | null {
  let best = 0;
  for (const one of recognitions) {
    if (one.validUntil !== null && one.validUntil < today) continue;
    // Art. 5, § 5: a provisional recognition brings no other.
    const less =
      one.category === code ? 0 : one.provisional ? undefined : BRINGS[one.category]?.[code];
    if (less !== undefined) best = Math.max(best, one.recognitionClass - less);
  }
  return best > 0 ? best : null;
}

export type ClassAdvice =
  | { readonly kind: 'no-category' | 'no-value' | 'older' }
  | { readonly kind: 'below'; readonly thresholdCents: number }
  | {
      readonly kind: 'covered' | 'not-covered';
      readonly needed: number;
      readonly held: number | null;
      readonly amountCents: number;
    };

/**
 * The threshold looks at the estimated value (Act, art. 3); the class at the amount of the tender
 * to approve (decree, art. 3, § 4), for which the project's contract value stands here.
 */
export function classAdvice(
  contract: {
    readonly category: string | null;
    readonly estimatedValueCents: number | null;
    readonly orderedOn: string | null;
  },
  valueCents: number | null,
  recognitions: readonly CompanyRecognition[],
  today: string,
): ClassAdvice {
  const { category, estimatedValueCents, orderedOn } = contract;
  if (category === null) return { kind: 'no-category' };
  const estimated = estimatedValueCents ?? valueCents;
  if (estimated === null) return { kind: 'no-value' };
  const threshold = thresholdCents(category);
  if (estimated <= threshold) return { kind: 'below', thresholdCents: threshold };
  if (orderedOn !== null && orderedOn < CLASSES_FROM) return { kind: 'older' };
  if (valueCents === null) return { kind: 'no-value' };
  const needed = classFor(valueCents);
  const held = classHeld(recognitions, category, today);
  const kind = held !== null && held >= needed ? 'covered' : 'not-covered';
  return { kind, needed, held, amountCents: valueCents };
}

/** The company's own share of a contract it carries out in a temporary partnership. */
export interface PartnershipShare {
  readonly projectId: string;
  readonly basisPoints: number;
}

export interface SimultaneousWorks {
  readonly maxCents: number;
  readonly totalCents: number;
  /** Active projects that count in the total, and those without a recorded value. */
  readonly counted: number;
  readonly withoutValue: number;
  /** Of those counted, the ones that count only for the company's share in a partnership. */
  readonly shared: number;
  readonly over: boolean;
}

/**
 * The recorded contract values of the active projects, in a temporary partnership only the company's
 * own share, against the limit of the class held. A rough
 * sum: Flie does not know how much of each project is still to be carried out, nor other works.
 */
export function simultaneousWorks(
  held: number,
  projects: readonly {
    readonly id: string;
    readonly state: string;
    readonly contractValueExclVatCents: number | null;
  }[],
  shares: readonly PartnershipShare[],
): SimultaneousWorks | null {
  const maxCents = SIMULTANEOUS_MAX_CENTS[held - 1];
  if (maxCents === undefined) return null;
  const shareOf = new Map(shares.map((share) => [share.projectId, share.basisPoints]));
  const active = projects.filter((project) => project.state === 'active');
  const known = active.filter((project) => project.contractValueExclVatCents !== null);
  const totalCents = known.reduce(
    (sum, { id, contractValueExclVatCents }) =>
      sum + Math.round(((contractValueExclVatCents ?? 0) * (shareOf.get(id) ?? 10_000)) / 10_000),
    0,
  );
  return {
    maxCents,
    totalCents,
    counted: known.length,
    withoutValue: active.length - known.length,
    shared: known.filter((project) => shareOf.has(project.id)).length,
    over: totalCents > maxCents,
  };
}

/** Royal decree of 26 September 1991, art. 14, § 6: ask for the extension by this day. */
export const renewBy = (validUntil: string): string => addMonths(validUntil, -3);
/** Shown a month before the last day to ask. */
export const renewSoon = (one: CompanyRecognition, today: string): boolean =>
  one.provisional &&
  one.validUntil !== null &&
  one.validUntil >= today &&
  shiftDays(renewBy(one.validUntil), -30) <= today;

/** Art. 12/3, § 2: three levels for a category, two for a subcategory. */
export const maxLevels = (category: string): number => (isSubcategory(category) ? 2 : 3);

export interface SubcontractorLine {
  readonly party: ChainParty;
  /** 1 for a direct subcontractor of the authority's contractor; null when that is not recorded. */
  readonly level: number | null;
  readonly hiredBy: string | null;
}

/** Every subcontractor in the chain with its level under the main contractor. */
export function subcontractors(parties: readonly ChainParty[]): SubcontractorLine[] {
  const byId = new Map(parties.map((party) => [party.id, party]));
  const levelOf = (party: ChainParty): number | null => {
    let at = party;
    for (let level = 1; level <= parties.length; level += 1) {
      const above = at.parentId === null ? undefined : byId.get(at.parentId);
      if (above === undefined || above.role === 'client') return null;
      if (above.role === 'main-contractor') return level;
      at = above;
    }
    return null;
  };
  return parties
    .filter((party) => party.role === 'subcontractor')
    .map((party) => ({
      party,
      level: levelOf(party),
      hiredBy: party.parentId === null ? null : (byId.get(party.parentId)?.name ?? null),
    }))
    .sort((a, b) => (a.level ?? 99) - (b.level ?? 99));
}
