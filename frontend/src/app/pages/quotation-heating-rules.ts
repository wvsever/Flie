/**
 * What the region and the European regulation on fluorinated gases say about the boiler, heat pump
 * or air conditioner on a quotation (BC98, ADR 0219). Dated rules only: Flie never says that a
 * device is allowed, and names what it did not find. An AI reading, not legal validation.
 *
 * Flanders: Energy Decree of 8 May 2009, arts. 4.1.16/2 and 11.1/1.3. Brussels: the energy code of
 * 2 May 2013, art. 2.2.28. Wallonia: decree of 28 November 2013, art. 71/1. Europe: Regulation (EU)
 * 2024/573, art. 13(19) and (20), and annex IV, point 9.
 */
export const DEVICES = ['oil', 'gas', 'air-water', 'air-air', 'other-pump'] as const;
export type Device = (typeof DEVICES)[number];
export const PUMPS = ['air-water', 'air-air', 'other-pump'] as const;
/** A line of `GET /heat-pump-models`; null is not known. */
export interface HeatPumpModel {
  readonly id: string;
  readonly version: number;
  readonly name: string;
  readonly kind: (typeof PUMPS)[number];
  readonly powerW: number | null;
  readonly refrigerant: string | null;
  readonly gwp: number | null;
}
export const WORKS = ['existing', 'new', 'major'] as const;
export type Works = (typeof WORKS)[number];
export const HEATING_REGIONS = ['flanders', 'brussels', 'wallonia'] as const;
export type HeatingRegion = (typeof HEATING_REGIONS)[number];

export interface HeatingFacts {
  readonly device: Device | null;
  readonly region: HeatingRegion | null;
  readonly works: Works | null;
  /** The day the permit was asked, or will be. */
  readonly permitOn: string | null;
  /** The planned day of placing. */
  readonly placedOn: string;
  /** Tenths of a kilowatt. */
  readonly powerDeciKw: number | null;
  /** Of the refrigerant; 0 when it is not a fluorinated gas. */
  readonly gwp: number | null;
}

export type HeatingNote =
  | 'flanders.oilNew'
  | 'flanders.oilNewDay'
  | 'flanders.oilReplace'
  | 'flanders.gasNew'
  | 'flanders.gasNewDay'
  | 'brussels.oil'
  | 'brussels.new'
  | 'brussels.newDay'
  | 'brussels.unclear'
  | 'brussels.major'
  | 'brussels.majorDay'
  | 'wallonia.oil'
  | 'wallonia.oilLater'
  | 'wallonia.unknown'
  | 'europe.since2025'
  | 'europe.from'
  | 'europe.passed'
  | 'europe.none'
  | 'europe.labelMissing'
  | 'europe.other'
  | 'askWorks'
  | 'askRegion'
  | 'nothingFound';
export interface HeatingLine {
  readonly note: HeatingNote;
  readonly warn: boolean;
  readonly date?: string;
}

const line = (note: HeatingNote, warn = false): HeatingLine => ({ note, warn });

/** A rule for permits asked from a day on: it applies, does not, or depends on a day not typed. */
function fromPermit(
  permitOn: string | null,
  from: string,
  applies: HeatingNote,
  depends: HeatingNote,
): HeatingLine[] {
  if (permitOn === null) return [line(depends, true)];
  return permitOn >= from ? [line(applies, true)] : [];
}

/** The code dates the heating system, not clearly the request, so an older permit stays open. */
function brusselsUnits(
  { permitOn, placedOn }: HeatingFacts,
  from: string,
  applies: HeatingNote,
  depends: HeatingNote,
): HeatingLine[] {
  return permitOn !== null && permitOn < from && placedOn >= from
    ? [line('brussels.unclear', true)]
    : fromPermit(permitOn, from, applies, depends);
}

function boilerLines(facts: HeatingFacts, region: HeatingRegion, works: Works): HeatingLine[] {
  const { permitOn, placedOn } = facts;
  const oil = facts.device === 'oil';
  switch (region) {
    case 'flanders':
      if (oil)
        // A major renovation with an older permit is still an existing building.
        return works === 'existing' ||
          (works === 'major' && permitOn !== null && permitOn < '2022-01-01')
          ? [line('flanders.oilReplace', true)]
          : fromPermit(permitOn, '2022-01-01', 'flanders.oilNew', 'flanders.oilNewDay');
      return works === 'new'
        ? fromPermit(permitOn, '2025-01-01', 'flanders.gasNew', 'flanders.gasNewDay')
        : [];
    case 'brussels':
      return [
        // "placée après le 1er juin 2025".
        ...(oil ? [placedOn > '2025-06-01' ? line('brussels.oil', true) : null] : []),
        ...(works === 'new'
          ? brusselsUnits(facts, '2025-01-01', 'brussels.new', 'brussels.newDay')
          : works === 'major'
            ? brusselsUnits(facts, '2030-01-01', 'brussels.major', 'brussels.majorDay')
            : []),
      ].filter((each) => each !== null);
    case 'wallonia':
      if (works === 'new') return [line('wallonia.unknown')];
      if (!oil) return [];
      return [placedOn >= '2031-01-01' ? line('wallonia.oil', true) : line('wallonia.oilLater')];
  }
}

/** The days of annex IV, point 9, on which a split system may no longer be put on the market. */
export function splitEnds(
  device: 'air-water' | 'air-air',
  powerDeciKw: number,
  gwp: number,
): string | null {
  if (gwp === 0) return null;
  if (powerDeciKw <= 120)
    return gwp < 150 ? '2035-01-01' : device === 'air-water' ? '2027-01-01' : '2029-01-01';
  return gwp >= 750 ? '2029-01-01' : gwp >= 150 ? '2033-01-01' : null;
}

function pumpLines(facts: HeatingFacts): HeatingLine[] {
  const { device, powerDeciKw, gwp, placedOn } = facts;
  if (device !== 'air-water' && device !== 'air-air') return [line('europe.other')];
  if (gwp === 0) return [line('europe.none')];
  const since = gwp !== null && gwp >= 750 ? [line('europe.since2025', true)] : [];
  if (gwp === null || powerDeciKw === null) return [...since, line('europe.labelMissing')];
  const date = splitEnds(device, powerDeciKw, gwp);
  return [
    ...since,
    date === null
      ? line('europe.none')
      : placedOn >= date
        ? { note: 'europe.passed', warn: true, date }
        : { note: 'europe.from', warn: false, date },
  ];
}

export function heatingLines(facts: HeatingFacts): HeatingLine[] {
  const { device, region, works } = facts;
  if (device === null) return [];
  if (device !== 'oil' && device !== 'gas') return pumpLines(facts);
  if (region === null) return [line('askRegion')];
  if (works === null) return [line('askWorks')];
  const found = boilerLines(facts, region, works);
  return found.length > 0 ? found : [line('nothingFound')];
}

/** What the European dates say of a model of the list when it is placed on that day. */
export const modelLines = ({ kind, powerW, gwp }: HeatPumpModel, placedOn: string): HeatingLine[] =>
  heatingLines({
    device: kind,
    region: null,
    works: null,
    permitOn: null,
    placedOn,
    // Rounded up, so that 12.04 kW is above 12.
    powerDeciKw: powerW === null ? null : Math.ceil(powerW / 100),
    gwp,
  });

const HEATING_WORDS =
  /(?:stookolie|mazout|gas|condensatie|verwarmings|cv-)-?\s?ketel|\bketel\b|\bboiler\b|chaudi[eè]re|warmtepomp|heat pump|pompes? [aà] chaleur|\bairco|air.?condition|climatis/i;
/** Whether a line speaks of heating or cooling, so that a quotation for tiles shows nothing. */
export const mentionsHeating = (descriptions: readonly string[]): boolean =>
  descriptions.some((text) => HEATING_WORDS.test(text));

/** "8", "8,5" or "8.5" kilowatt as tenths, rounded up so that 12.04 is above 12. */
export function readKilowatt(text: string): number | null {
  const typed = text.trim().replace(',', '.');
  return /^\d{1,4}(?:\.\d{1,3})?$/.test(typed) ? Math.ceil(Number(typed) * 10 - 1e-9) : null;
}
