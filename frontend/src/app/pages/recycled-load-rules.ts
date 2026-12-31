import type { MaterialUnit } from '../api/models';

/**
 * What a region asks of recycled or reused material on site (BC104, ADR 0229). Flanders: VLAREMA,
 * art. 5.3.3.5: a paper, not for raising ground or filling an excavation unless the declaration says
 * so, and a temporary layer gone before handover unless it is used on the site. Brussels: Brudalex,
 * art. 4.8.1, § 5: gone at the end of the site and at most three years after it was laid, also when
 * used again. The Walloon text was not read, so nothing is said there.
 */
export interface RecycledFacts {
  readonly paper: 'delivery-note' | 'declaration' | null;
  readonly paperReference: string | null;
  readonly usedFor: 'access' | 'foundation' | 'fill' | 'raise' | 'other';
  readonly temporary: boolean;
  readonly place: string | null;
  readonly laidOn: string | null;
  readonly acceptanceOn: string | null;
  readonly outcome: 'removed' | 'reused' | null;
  readonly outcomeOn: string | null;
}
export interface RecycledLoad {
  readonly id: string;
  readonly version: number;
  readonly facts: RecycledFacts | null;
  readonly supplierName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly region: 'flanders' | 'brussels' | 'wallonia' | null;
  readonly deliveredOn: string;
  readonly noteNumber: string | null;
  readonly hasImage: boolean;
  readonly items: readonly {
    readonly item: string;
    readonly quantityThousandths: number;
    readonly unit: MaterialUnit;
  }[];
}
type Marked = Pick<RecycledLoad, 'region'> & { readonly facts: RecycledFacts };

/** Used again on the site ends it in Flanders; the Brussels text asks a complete removal. */
export const isLying = ({ region, facts }: Marked): boolean =>
  facts.temporary &&
  facts.outcome !== 'removed' &&
  (facts.outcome === null || region === 'brussels');

/** The same day three years later; 28 February for a 29th. */
export function threeYearsAfter(day: string): string {
  const year = String(Number(day.slice(0, 4)) + 3);
  return year + (day.slice(4) === '-02-29' ? '-02-28' : day.slice(4));
}

/** The day a temporary layer must be gone; null when no day is known or the region has no rule. */
export function removeBy({ region, facts }: Marked): string | null {
  if (region === 'flanders') return facts.acceptanceOn;
  if (region !== 'brussels') return null;
  const limits = [facts.acceptanceOn, facts.laidOn === null ? null : threeYearsAfter(facts.laidOn)];
  return limits.filter((day) => day !== null).sort()[0] ?? null;
}

/** The planned acceptance the layers still there share; '' when none is planned or they differ. */
export function sharedAcceptance(lying: readonly Marked[]): string {
  const days = new Set(lying.map(({ facts }) => facts.acceptanceOn));
  return days.size === 1 ? ([...days][0] ?? '') : '';
}

export type LoadNote =
  | 'noPaper'
  | 'noPaperBrussels'
  | 'checkUse'
  | 'lying'
  | 'lyingBy'
  | 'lyingPassed'
  | 'lyingUntil'
  | 'noText'
  | 'noRegion';

/** What is still to do or to know about a marked load; nothing here stops anybody. */
export function loadNotes(load: Marked, today: string): LoadNote[] {
  const { region, facts } = load;
  if (region === null) return ['noRegion'];
  if (region === 'wallonia') return ['noText'];
  const by = removeBy(load);
  return [
    ...(facts.paper === null
      ? ([region === 'brussels' ? 'noPaperBrussels' : 'noPaper'] as const)
      : []),
    ...(region === 'flanders' && (facts.usedFor === 'fill' || facts.usedFor === 'raise')
      ? (['checkUse'] as const)
      : []),
    ...(!isLying(load)
      ? []
      : by === null
        ? (['lying'] as const)
        : by < today
          ? (['lyingPassed'] as const)
          : region === 'brussels'
            ? (['lyingUntil'] as const)
            : (['lyingBy'] as const)),
  ];
}
