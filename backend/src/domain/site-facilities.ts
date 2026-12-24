/**
 * Who provides the toilets, washing place, canteen and first aid on a site (BC80, ADR 0149). The
 * office's own facts; the numbers the sector agreement asks for are worked out in the browser. Pure
 * functions, no I/O.
 */
import type { LocalDate } from './dates';
import { day, oneOf, reading, text, whole, type Body, type Read } from './record-fields';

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
export type FacilityProvider = (typeof FACILITY_PROVIDERS)[number];

export interface FacilityAnswer {
  readonly by: FacilityProvider | null;
  readonly from: LocalDate | null;
  /** Where the written agreement is kept. */
  readonly paper: string | null;
}
export interface FacilityFields {
  /** People of other companies there together with the crew; null while nobody counted them. */
  readonly otherWorkers: number | null;
  /** Whether the work is of a kind the agreement asks showers for; null while not known. */
  readonly showerWork: 'yes' | 'no' | null;
  readonly items: Readonly<Record<FacilityItem, FacilityAnswer>>;
}

const asObject = (value: unknown): Body =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Body) : {};

export const readFacilities = (body: Body): Read<FacilityFields> =>
  reading(() => {
    const items = asObject(body['items']);
    return {
      otherWorkers: whole(body, 'otherWorkers', 0, 999),
      showerWork: oneOf(body, 'showerWork', ['yes', 'no'] as const),
      items: Object.fromEntries(
        FACILITY_ITEMS.map((item) => {
          const one = asObject(items[item]);
          return [
            item,
            {
              by: oneOf(one, 'by', FACILITY_PROVIDERS),
              from: day(one, 'from'),
              paper: text(one, 'paper', 120),
            },
          ];
        }),
      ) as Record<FacilityItem, FacilityAnswer>,
    };
  });
