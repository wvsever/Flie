/**
 * What the sector agreement of joint committee 124 asks on a site for the people there together
 * (agreement of 10 March 2016, 133006/CO/124; BC80, ADR 0149): advice worked out in the browser
 * from the plan and the number the office typed. Nobody validated the reading.
 */
export const FACILITY_ITEMS = [
  'toilets',
  'urinals',
  'taps',
  'showers',
  'canteen',
  'changing',
  'firstAid',
] as const;
export type FacilityItem = (typeof FACILITY_ITEMS)[number];
export const FACILITY_PROVIDERS = [
  'own',
  'main-contractor',
  'subcontractor',
  'client',
  'other',
] as const;

export interface FacilityAnswer {
  readonly by: (typeof FACILITY_PROVIDERS)[number] | null;
  readonly from: string | null;
  readonly paper: string | null;
}
export interface FacilityCard {
  readonly otherWorkers: number | null;
  readonly showerWork: 'yes' | 'no' | null;
  readonly items: Readonly<Record<FacilityItem, FacilityAnswer>>;
  readonly version: number;
}
export interface PlannedDay {
  readonly date: string;
  readonly workers: number;
}
export interface FacilitiesPage {
  readonly siteLabel: string;
  readonly today: string;
  readonly committee: string | null;
  readonly planned: readonly PlannedDay[];
  readonly card: FacilityCard | null;
  readonly previous: (FacilityCard & { readonly siteLabel: string }) | null;
}

export const facilitiesPath = (siteId: string): string => `/worksites/${siteId}/facilities`;

export interface FacilityNeeds {
  readonly toilets: number;
  readonly urinals: number;
  readonly taps: number;
  /** Only for the kinds of work art. 24 lists. */
  readonly showers: number;
  /** Floor area of the canteen in m². */
  readonly canteen: number;
}
/** Articles 27, 23, 24 and 17. */
export const needsFor = (people: number): FacilityNeeds => ({
  toilets: Math.ceil(people / 15),
  urinals: Math.ceil(people / 10),
  taps: Math.ceil(people / 3),
  showers: Math.ceil(people / 6),
  canteen: people * 1.5,
});

/** At most this many people: art. 30 lets the occupational physician advise something else. */
export const SMALL_SITE = 5;

export interface FacilityStep {
  readonly from: string;
  readonly people: number;
  readonly needs: FacilityNeeds;
}
/**
 * The first planned day, and each later day with more people together than on any day before it. A
 * quieter week takes nothing away: what stands there stays counted. Empty without a plan.
 */
export function facilitySteps(planned: readonly PlannedDay[], others: number): FacilityStep[] {
  const steps: FacilityStep[] = [];
  let most = 0;
  for (const { date, workers } of planned) {
    if (workers <= most) continue;
    most = workers;
    steps.push({ from: date, people: workers + others, needs: needsFor(workers + others) });
  }
  return steps;
}

/** The first later day the plan asks more toilets or urinals than its first planned day. */
export function moreToilets(planned: readonly PlannedDay[], others: number): FacilityStep | null {
  const [now, ...later] = facilitySteps(planned, others);
  return (
    later.find(
      ({ needs }) =>
        now !== undefined &&
        (needs.toilets > now.needs.toilets || needs.urinals > now.needs.urinals),
    ) ?? null
  );
}
