/**
 * Finished works as references, worked out in the browser (BC114, ADR 0224): the list of the last
 * five years for a tender (royal decree of 18 April 2017, art. 68, § 4, 1°, a) and the works beside
 * what a recognition class asks (royal decree of 26 September 1991, art. 11). Flie counts what it
 * finds and never says that a class is reached.
 */
import { addMonths } from './public-contract-rules';
import { classNeeds, LOWER_NEEDS } from './recognition-rules';

export interface ProjectReference {
  readonly id: string;
  readonly version: number;
  readonly projectId: string | null;
  readonly title: string;
  readonly client: string | null;
  readonly category: string | null;
  /** The whole work without VAT. */
  readonly amountCents: number;
  /** The company's part of it in a partnership; null for all of it. */
  readonly shareBasisPoints: number | null;
  readonly startedOn: string | null;
  readonly endedOn: string;
  readonly certificateAskedOn: string | null;
  readonly certificateReceivedOn: string | null;
}
/** A finally accepted project without a reference, with what Flie knows for one. */
export interface FinishedProject {
  readonly projectId: string;
  readonly label: string;
  readonly client: string | null;
  readonly category: string | null;
  readonly amountCents: number | null;
  readonly shareBasisPoints: number | null;
  readonly startedOn: string | null;
  readonly endedOn: string;
  readonly refused: boolean;
}

const TENDER_YEARS = 5;
/** Art. 11, § 1, 1°: works carried out in the last eight years. */
const CLASS_YEARS = 8;

const since = (years: number, today: string): string => addMonths(today, -12 * years);

/** What counts for the company: its share of the amount. */
export const ownCents = ({
  amountCents,
  shareBasisPoints,
}: Pick<ProjectReference, 'amountCents' | 'shareBasisPoints'>): number =>
  Math.round((amountCents * (shareBasisPoints ?? 10_000)) / 10_000);

/** By its last day: a work that ended five years ago today is still on the list. */
export const lastFiveYears = <T extends Pick<ProjectReference, 'endedOn'>>(
  references: readonly T[],
  today: string,
): T[] => references.filter(({ endedOn }) => endedOn >= since(TENDER_YEARS, today));

export type CertificateState = 'received' | 'asked' | 'not-asked';
export const certificateState = ({
  certificateAskedOn,
  certificateReceivedOn,
}: Pick<ProjectReference, 'certificateAskedOn' | 'certificateReceivedOn'>): CertificateState =>
  certificateReceivedOn !== null ? 'received' : certificateAskedOn !== null ? 'asked' : 'not-asked';

export interface ClassReferences {
  /** The works of the category in the last eight years. */
  readonly works: number;
  /** Per way to show them: this many works, each of at least this amount, and how many are. */
  readonly ways: readonly {
    readonly needed: number;
    readonly minCents: number;
    readonly found: number;
  }[];
}
/** Null for class 1, which asks for no references. */
export function classReferences(
  references: readonly ProjectReference[],
  category: string,
  recognitionClass: number,
  today: string,
): ClassReferences | null {
  const needs = classNeeds(category, recognitionClass);
  if (needs === null) return null;
  // Art. 12: 30% less for U and V. How that goes with the 30% of a subcategory, D23, is not said.
  const reduced = LOWER_NEEDS.includes(category) && category !== 'D23';
  const from = since(CLASS_YEARS, today);
  const works = references.filter((one) => one.category === category && one.endedOn >= from);
  return {
    works: works.length,
    ways: needs.referenceCents
      .map((cents) => (reduced ? (cents * 70) / 100 : cents))
      .map((minCents, index) => ({
        needed: index + 2,
        minCents,
        found: works.filter((one) => ownCents(one) >= minCents).length,
      })),
  };
}
