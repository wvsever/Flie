/**
 * The list of own tools and machines sent to a site in another EU country (BC122, ADR 0249; royal
 * decree no. 1 on VAT, arts. 23 and 24): which tools ask for a line, which came back, and the file for
 * the bookkeeper. AI review, no lawyer. Pure functions; Flie sends nothing and works out no VAT.
 */
import type { Worksite } from '../api/models';
import { csvField } from '../shared/trip-csv';
import { shiftDays } from '../shared/today';
import { addMonths } from './maintenance-rules';
import type { Tool } from './office-rules';

/** The EU states beside Belgium, as the server knows them. */
export const OTHER_EU_COUNTRIES: readonly string[] = [
  ...['AT', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE'],
  ...['IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK'],
  // Northern Ireland, for goods (VAT Code, art. 1, § 3bis).
  'XI',
];

export interface AbroadLine {
  readonly id: string;
  readonly version: number;
  readonly number: number;
  readonly toolId: string | null;
  readonly worksiteId: string | null;
  readonly leftOn: string;
  readonly country: string;
  readonly recipient: string;
  readonly vatNumber: string | null;
  readonly name: string;
  readonly identifier: string | null;
  readonly quantity: number;
  readonly valueCents: number | null;
  readonly document: string | null;
  readonly returnedOn: string | null;
  /** All that came back so far, up to and on `returnedOn`. */
  readonly returnedQuantity: number | null;
  /** The parts before the last, as '2027-02-10: 2; 2027-02-20: 1'; absent from an older server. */
  readonly earlierReturns?: string | null;
  readonly notReturned: string | null;
  readonly invoices: string | null;
}

export interface PartBack {
  readonly on: string;
  readonly count: number;
}
export const readParts = (text: string | null | undefined): PartBack[] =>
  (text ?? '')
    .split('; ')
    .filter(Boolean)
    .map((part) => ({ on: part.slice(0, 10), count: Number(part.slice(12)) }));
export const total = (parts: readonly PartBack[]): number =>
  parts.reduce((sum, { count }) => sum + count, 0);

/** Every part that came back, oldest first. */
export function partsBack(line: AbroadLine): PartBack[] {
  const { returnedOn, quantity } = line;
  if (returnedOn === null) return [];
  const earlier = readParts(line.earlierReturns);
  const count = (line.returnedQuantity ?? quantity) - total(earlier);
  return [...earlier, { on: returnedOn, count: Math.max(0, count) }];
}

/** The fields of a line for these parts: the last day, all that came back, and the parts before. */
export function storedParts(
  parts: readonly PartBack[],
): Pick<AbroadLine, 'returnedOn' | 'returnedQuantity' | 'earlierReturns'> {
  const real = parts.filter(({ count }) => count > 0).sort((a, b) => a.on.localeCompare(b.on));
  const last = real.at(-1);
  if (last === undefined) return { returnedOn: null, returnedQuantity: null, earlierReturns: null };
  const before = real.slice(0, -1).map(({ on, count }) => `${on}: ${count}`);
  return {
    returnedOn: last.on,
    returnedQuantity: total(real),
    earlierReturns: before.length === 0 ? null : before.join('; '),
  };
}

/** Nothing is out any more: all came back, or a reason says why the rest did not. */
export const closed = (line: AbroadLine): boolean =>
  line.notReturned !== null ||
  (line.returnedOn !== null && (line.returnedQuantity ?? line.quantity) >= line.quantity);

/** How many are still there after a part came back; null when nothing or everything did. */
export const rest = (line: AbroadLine): number | null =>
  closed(line) || line.returnedOn === null || line.returnedQuantity === null
    ? null
    : line.quantity - line.returnedQuantity;

export const nextNumber = (lines: readonly AbroadLine[]): number =>
  Math.max(0, ...lines.map(({ number }) => number)) + 1;

export interface ToolAbroad {
  readonly tool: Tool;
  readonly site: Worksite;
  /** False in a country outside the EU: that is for customs, not for this list. */
  readonly listed: boolean;
}
/** Own tools at a site in another country now, without an open line for that site. */
export function toolsAbroad(
  tools: readonly Tool[],
  sites: readonly Worksite[],
  lines: readonly AbroadLine[],
): ToolAbroad[] {
  return tools.flatMap((tool) => {
    const site = sites.find(({ id }) => id === tool.worksiteId);
    if (tool.ownership !== 'own' || tool.goneOn !== null || site === undefined) return [];
    if (site.country === 'BE') return [];
    const open = lines.some(
      (line) => line.toolId === tool.id && line.worksiteId === site.id && !closed(line),
    );
    return open ? [] : [{ tool, site, listed: OTHER_EU_COUNTRIES.includes(site.country) }];
  });
}

/** The day an open line's tool was placed somewhere else; null while it is still there. */
export function movedOn(line: AbroadLine, tools: readonly Tool[], today: string): string | null {
  const tool = tools.find(({ id }) => id === line.toolId);
  if (closed(line) || tool === undefined || tool.worksiteId === line.worksiteId) return null;
  const day = tool.placedOn ?? today;
  return day < line.leftOn || day > today ? today : day;
}

/** The value typed last for the same tool, to start a new line with. */
export const earlierValue = (lines: readonly AbroadLine[], toolId: string): number | null =>
  [...lines]
    .sort((a, b) => b.number - a.number)
    .find((line) => line.toolId === toolId && line.valueCents !== null)?.valueCents ?? null;

/** Open for almost 24 months: some uses are on the list for at most that long (art. 23). */
export const nearLimit = (line: AbroadLine, today: string): boolean =>
  !closed(line) && addMonths(line.leftOn, 24) <= shiftDays(today, 60);

const HEADER = [
  'number',
  'left_on',
  'country',
  'recipient',
  'vat_number',
  'goods',
  'identifier',
  'quantity',
  'value',
  'currency',
  'document',
  'returned_on',
  'returned_quantity',
  'not_returned',
  'invoices',
  'earlier_returns',
];
export function abroadCsv(lines: readonly AbroadLine[]): string {
  const rows = [...lines]
    .sort((a, b) => a.number - b.number)
    .map((line) => [
      line.number,
      line.leftOn,
      line.country,
      line.recipient,
      line.vatNumber ?? '',
      line.name,
      line.identifier ?? '',
      line.quantity,
      line.valueCents === null ? '' : line.valueCents / 100,
      line.valueCents === null ? '' : 'EUR',
      line.document ?? '',
      line.returnedOn ?? '',
      line.returnedQuantity ?? '',
      line.notReturned ?? '',
      line.invoices ?? '',
      line.earlierReturns ?? '',
    ]);
  return [HEADER, ...rows].map((row) => `${row.map(csvField).join(',')}\r\n`).join('');
}
