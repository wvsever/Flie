/**
 * The figures of the prior notice and coordination card worked out in the browser from what Flie
 * already holds (BC23, ADR 0046 amendment of 7 December 2026): the shifts planned on the site
 * (F1) and the companies in its project's chain (BC2). Shown beside the typed facts, never in
 * their place: the plan holds only the company's own crew, so other companies' workers are not
 * counted, and the advice keeps reading the typed facts. Kept out of the models so it loads with
 * the site page only.
 */
import type { ChainParty } from '../api/models';
import { shiftDays } from '../shared/today';
import type { SiteCoordination } from './site-coordination-rules';

/** `GET /plan` reads at most 63 days at once (from and to included). */
export const PLAN_WINDOW_DAYS = 63;
/** How many windows the card reads from the site's start: about six months. */
export const PLAN_WINDOWS = 3;

/** A planned shift as the card reads it from `GET /plan`. */
export interface PlannedDay {
  readonly workerId: string;
  readonly worksiteId: string;
  readonly date: string;
}

export interface PlanFigures {
  /** Days with at least one shift on the site. */
  readonly workingDays: number;
  /** The most of the company's workers planned on the site on one day. */
  readonly peakWorkers: number;
  /** One per worker and day planned on the site. */
  readonly manDays: number;
  /** The first day planned on the site in the period read, or null without any. */
  readonly firstDay: string | null;
}

/** The windows to read, from `from` on, each within what `GET /plan` accepts. */
export function planWindows(from: string): readonly { from: string; to: string }[] {
  return Array.from({ length: PLAN_WINDOWS }, (_, index) => {
    const start = shiftDays(from, index * PLAN_WINDOW_DAYS);
    return { from: start, to: shiftDays(start, PLAN_WINDOW_DAYS - 1) };
  });
}

/** Working days, peak crew and man-days of one site, from the shifts planned on it. */
export function planFigures(shifts: readonly PlannedDay[], worksiteId: string): PlanFigures {
  const byDay = new Map<string, Set<string>>();
  for (const shift of shifts) {
    if (shift.worksiteId !== worksiteId) continue;
    const workers = byDay.get(shift.date) ?? new Set<string>();
    workers.add(shift.workerId);
    byDay.set(shift.date, workers);
  }
  let peakWorkers = 0;
  let manDays = 0;
  for (const workers of byDay.values()) {
    peakWorkers = Math.max(peakWorkers, workers.size);
    manDays += workers.size;
  }
  const days = [...byDay.keys()].sort();
  return { workingDays: days.length, peakWorkers, manDays, firstDay: days[0] ?? null };
}

/**
 * The companies working on the project, as its chain records them: the main contractor and the
 * subcontractors, each company once (by company number, else by name), and the company itself
 * when the chain does not name it. Null when no chain is recorded, so it reads as unknown. The
 * client is not a contractor and is not counted.
 */
export function chainCompanies(parties: readonly ChainParty[]): number | null {
  if (parties.length === 0) return null;
  const companies = new Set<string>();
  let own = false;
  for (const party of parties) {
    if (party.role === 'client') continue;
    if (party.ownCompany) own = true;
    companies.add(
      party.ownCompany
        ? 'own'
        : (party.companyNumber ?? `name:${party.name.trim().toLocaleLowerCase()}`),
    );
  }
  return companies.size + (own ? 0 : 1);
}

export type ComparedFact = 'workingDays' | 'peakWorkers' | 'manDays' | 'contractors';

export interface ComparedFigure {
  readonly fact: ComparedFact;
  readonly typed: number | null;
  /** Null where nothing could be worked out: no chain, or the plan could not be read. */
  readonly derived: number | null;
  /** Both known and not the same. */
  readonly differs: boolean;
}

/** The typed facts next to the figures worked out from the plan and the chain. */
export function compareFigures(
  facts: Pick<SiteCoordination, ComparedFact>,
  plan: PlanFigures | null,
  companies: number | null,
): readonly ComparedFigure[] {
  const row = (fact: ComparedFact, derived: number | null): ComparedFigure => ({
    fact,
    typed: facts[fact],
    derived,
    differs: facts[fact] !== null && derived !== null && facts[fact] !== derived,
  });
  return [
    row('workingDays', plan?.workingDays ?? null),
    row('peakWorkers', plan?.peakWorkers ?? null),
    row('manDays', plan?.manDays ?? null),
    row('contractors', companies),
  ];
}
