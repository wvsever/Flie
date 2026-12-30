/**
 * The company's own yards, workshops and offices (BC100, ADR 0230) and their fire file (BC120,
 * ADR 0233). The limits are those of VLAREM II, annex 1, as saved on 3 November 2026, for Flemish
 * places only: Flie says where a typed count stands and whom to ask, never that somebody must
 * notify or is exempt. The server counts the same days for the Overview (`PREMISES_DUE`).
 */
import { shiftDays } from '../shared/today';

interface Stored {
  readonly id: string;
  readonly version: number;
}
export const REGIONS = ['flanders', 'brussels', 'wallonia'] as const;
export interface Premise extends Stored {
  readonly name: string;
  readonly region: (typeof REGIONS)[number];
  readonly paperId: string | null;
  /** Null: nobody counted it yet. */
  readonly vehicleCount: number | null;
  readonly dieselKg: number | null;
  readonly dieselFlame: 'yes' | 'no' | null;
  readonly gasLitres: number | null;
  readonly smallPacks: number | null;
  readonly compressorWatts: number | null;
  readonly woodWatts: number | null;
  readonly closedOn: string | null;
}
const PREMISE_FIELDS = [
  'name',
  'region',
  'paperId',
  'vehicleCount',
  'dieselKg',
  'dieselFlame',
  'gasLitres',
  'smallPacks',
  'compressorWatts',
  'woodWatts',
  'closedOn',
] as const satisfies readonly (keyof Premise)[];
/** Everything that is sent for a place, so a form with some of the fields changes only those. */
export const premiseFields = (premise: Premise | null): Record<string, string | number | null> =>
  Object.fromEntries(PREMISE_FIELDS.map((name) => [name, premise?.[name] ?? null]));

export const COUNTS = [
  'vehicleCount',
  'dieselKg',
  'gasLitres',
  'smallPacks',
  'compressorWatts',
  'woodWatts',
] as const;
export type Count = (typeof COUNTS)[number];
interface Step {
  /** The class starts at this number. */
  readonly from: number;
  readonly level: Level;
}
export type Level = 'below' | 'class3' | 'class2-area' | 'class2' | 'class1' | 'other';
/** The article of annex 1 and where each class starts. */
export const LIMITS: Readonly<
  Record<Count, { readonly article: string; readonly steps: readonly [Step, ...Step[]] }>
> = {
  vehicleCount: {
    article: '15.1',
    steps: [
      { from: 3, level: 'class3' },
      { from: 26, level: 'class2' },
    ],
  },
  dieselKg: {
    article: '17.3.2.1.1',
    steps: [
      { from: 100, level: 'class3' },
      { from: 20_001, level: 'class2' },
      { from: 500_001, level: 'class1' },
    ],
  },
  gasLitres: {
    article: '17.1.2.1',
    steps: [
      { from: 300, level: 'class3' },
      { from: 1_001, level: 'class2' },
      { from: 10_001, level: 'class1' },
    ],
  },
  smallPacks: {
    article: '17.4',
    steps: [
      { from: 50, level: 'class3' },
      { from: 5_001, level: 'other' },
    ],
  },
  compressorWatts: {
    article: '16.3.2',
    steps: [
      { from: 5_000, level: 'class3' },
      { from: 200_001, level: 'class2' },
    ],
  },
  // Class 3 ends at 200 kW wholly in an industrial area and at 100 kW elsewhere.
  woodWatts: {
    article: '19.3',
    steps: [
      { from: 5_000, level: 'class3' },
      { from: 100_001, level: 'class2-area' },
      { from: 200_001, level: 'class2' },
    ],
  },
};

/** Where a count stands: not known, not on this list, or its class. */
export function countLevel(
  premise: Pick<Premise, Count | 'dieselFlame'>,
  count: Count,
): Level | 'unknown' | 'other-list' {
  const value = premise[count];
  if (value === null) return 'unknown';
  if (count === 'dieselKg' && value > 0 && premise.dieselFlame !== 'yes')
    return premise.dieselFlame === null ? 'unknown' : 'other-list';
  return LIMITS[count].steps.filter(({ from }) => value >= from).at(-1)?.level ?? 'below';
}
export const atLimit = (level: string): boolean =>
  ['class3', 'class2-area', 'class2', 'class1', 'other', 'other-list'].includes(level);

export const YARD_KINDS = ['tank', 'separator', 'declaration', 'soil', 'other'] as const;
export const FIRE_KINDS = ['extinguishers', 'heating', 'electricity'] as const;
export type CheckKind = (typeof YARD_KINDS)[number] | (typeof FIRE_KINDS)[number];
export interface PremiseCheck extends Stored {
  readonly premiseId: string;
  readonly kind: CheckKind;
  readonly name: string | null;
  readonly lastOn: string | null;
  readonly nextOn: string | null;
  readonly note: string | null;
}
/** Days ahead that a building's day asks for a look. */
export const PREMISE_DAYS = 30;

/** The same day some years later; 29 February becomes 1 March, as in the server's query. */
export function yearsLater(day: string, years: number): string {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(Date.UTC((year ?? 0) + years, (month ?? 1) - 1, date ?? 1))
    .toISOString()
    .slice(0, 10);
}
/**
 * The next day when the office leaves it open: extinguishers and other fire equipment each year (Code on well-being at
 * work, art. III.3-22), a Walloon declaration each ten years (decree of 11 March 1999, art. 11).
 * Every other day is typed from the certificate or permit.
 */
export function suggestedNext(
  kind: CheckKind,
  region: Premise['region'],
  lastOn: string | null,
): string | null {
  if (lastOn === null) return null;
  if (kind === 'extinguishers') return yearsLater(lastOn, 1);
  return kind === 'declaration' && region === 'wallonia' ? yearsLater(lastOn, 10) : null;
}

const sameThing = (a: PremiseCheck, b: PremiseCheck): boolean =>
  a.premiseId === b.premiseId &&
  a.kind === b.kind &&
  (a.name ?? '').toLowerCase() === (b.name ?? '').toLowerCase();
/**
 * The checks that still say something: each one to plan, and the latest done of each kind and name.
 * The register comes with the latest done first.
 */
export const currentChecks = (checks: readonly PremiseCheck[]): PremiseCheck[] =>
  checks.filter(
    (check, index) =>
      check.lastOn === null ||
      !checks.slice(0, index).some((other) => other.lastOn !== null && sameThing(other, check)),
  );

export type DayMark = 'late' | 'soon' | null;
export function dayMark(day: string | null, today: string, ahead = PREMISE_DAYS): DayMark {
  if (day === null) return null;
  if (day < today) return 'late';
  return day <= shiftDays(today, ahead) ? 'soon' : null;
}

/** The eleven parts of the fire prevention file: Code on well-being at work, art. III.3-24. */
export const FIRE_PARTS = [
  'risk-analysis',
  'fire-service',
  'procedures',
  'evacuation-plan',
  'intervention-file',
  'exercise-findings',
  'equipment-list',
  'check-days',
  'derogations',
  'advice',
  'information',
] as const;
export interface FirePart extends Stored {
  readonly premiseId: string;
  readonly part: (typeof FIRE_PARTS)[number];
  readonly keptAt: string | null;
  readonly updatedOn: string | null;
  readonly notForUs: string | null;
}
export interface FireDrill extends Stored {
  readonly premiseId: string;
  readonly heldOn: string;
  readonly minutes: number | null;
  readonly people: number | null;
  readonly findings: string | null;
}
/** The next exercise: a year after the last one (art. III.3-26, § 2); null when none is known. */
export function nextDrill(drills: readonly FireDrill[]): string | null {
  const last = drills.reduce((latest, { heldOn }) => (heldOn > latest ? heldOn : latest), '');
  return last === '' ? null : yearsLater(last, 1);
}

export interface PremiseDay {
  readonly premise: Premise;
  readonly kind: CheckKind | 'exercise';
  readonly name: string | null;
  readonly day: string;
}
/** The days to come or missed at places still in use, earliest first. */
export function premiseDays(
  premises: readonly Premise[],
  checks: readonly PremiseCheck[],
  drills: readonly FireDrill[],
): PremiseDay[] {
  const current = currentChecks(checks);
  return premises
    .filter(({ closedOn }) => closedOn === null)
    .flatMap((premise): PremiseDay[] => {
      const exercise = nextDrill(drills.filter(({ premiseId }) => premiseId === premise.id));
      return [
        ...current.flatMap(({ premiseId, kind, name, nextOn }) =>
          premiseId === premise.id && nextOn !== null ? [{ premise, kind, name, day: nextOn }] : [],
        ),
        ...(exercise === null
          ? []
          : [{ premise, kind: 'exercise' as const, name: null, day: exercise }]),
      ];
    })
    .sort((a, b) => a.day.localeCompare(b.day));
}
