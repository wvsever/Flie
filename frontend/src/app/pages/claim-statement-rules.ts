/**
 * The detailed statement of a claim on a public works contract, worked out in the browser (BC25,
 * ADR 0094) from the royal decree of 14 January 2013, art. 95, § 1. Amounts are whole cents, with
 * the same rounding per line as an invoice.
 */
import type { BillableSources } from '../api/models';
import { localDateOf } from '../shared/site-diary';
import { csvField } from '../shared/trip-csv';
import { divideRounded, lineNet } from './invoice-rules';
import type { PublicClaim } from './public-contract-rules';

export const CLAIM_LINE_KINDS = ['item', 'order', 'proposed', 'revision'] as const;
export type ClaimLineKind = (typeof CLAIM_LINE_KINDS)[number];
export const LINES_PER_STATEMENT = 300;

export interface ClaimLine {
  readonly kind: ClaimLineKind;
  readonly itemKey: string | null;
  readonly description: string;
  readonly unit: string;
  readonly unitPriceCents: number;
  readonly listedThousandths: number | null;
  readonly quantityThousandths: number;
  /** For a revision only: the coefficient times 100 000, and the amount it applies to. */
  readonly revisionFactor?: number | null;
  readonly revisionBaseCents?: number | null;
  /** What the authority's record accepts for this line; empty when no correction is noted. */
  readonly acceptedCents?: number | null;
}
export interface StoredStatement {
  readonly claimId: string;
  readonly lines: readonly ClaimLine[];
}
/** An item of the priced list, without this claim's quantity. */
export interface StatementItem {
  readonly key: string;
  readonly description: string;
  readonly unit: string;
  readonly unitPriceCents: number;
  readonly listedThousandths: number;
}

/** Whether `other` was received before `claim`; claims of one day follow their names. */
const isBefore = (other: PublicClaim, claim: PublicClaim): boolean =>
  other.receivedOn === claim.receivedOn
    ? other.label.localeCompare(claim.label, undefined, { numeric: true }) < 0
    : other.receivedOn < claim.receivedOn;

/** The statements of the claims before this one, the oldest first. */
export function earlierStatements(
  claim: PublicClaim,
  claims: readonly PublicClaim[],
  statements: readonly StoredStatement[],
): StoredStatement[] {
  return claims
    .filter((other) => other.id !== claim.id && isBefore(other, claim))
    .sort((a, b) => (isBefore(a, b) ? -1 : 1))
    .flatMap((other) => statements.find((each) => each.claimId === other.id) ?? []);
}

/** Each item's quantity over some statements. */
export function quantitiesOf(statements: readonly StoredStatement[]): Map<string, number> {
  const sums = new Map<string, number>();
  for (const { itemKey, quantityThousandths } of statements.flatMap(({ lines }) => lines))
    if (itemKey !== null) sums.set(itemKey, (sums.get(itemKey) ?? 0) + quantityThousandths);
  return sums;
}

/**
 * The items to show: the accepted quotations' lines, then those only a statement still knows. An
 * item of this statement keeps the text, unit and price it was saved with.
 */
export function itemsFor(
  quoted: BillableSources['quotationLines'],
  earlier: readonly StoredStatement[],
  own: readonly ClaimLine[],
): StatementItem[] {
  const items = new Map<string, StatementItem>();
  for (const line of quoted)
    items.set(line.key, {
      key: line.key,
      description: line.description,
      unit: line.unit,
      unitPriceCents: line.unitPriceCents,
      listedThousandths: line.quantityThousandths,
    });
  const add = (line: ClaimLine, replace: boolean): void => {
    if (line.itemKey === null || line.listedThousandths === null) return;
    if (!replace && items.has(line.itemKey)) return;
    items.set(line.itemKey, {
      key: line.itemKey,
      description: line.description,
      unit: line.unit,
      unitPriceCents: line.unitPriceCents,
      listedThousandths: line.listedThousandths,
    });
  };
  // The newest earlier statement first, since the first text found for an item stays.
  for (const { lines } of [...earlier].reverse()) for (const line of lines) add(line, false);
  for (const line of own) add(line, true);
  return [...items.values()];
}

/** One material over the project's work orders, in one unit. */
export interface RecordedMaterial {
  readonly name: string;
  readonly unit: string;
  readonly quantityThousandths: number;
}

const plainName = (name: string): string => name.trim().replace(/\s+/g, ' ').toLowerCase();

/**
 * What crews recorded up to the day the authority received the claim, added up per name and unit.
 * A booking that was taken back does not count. Capitals and spaces do not make another material.
 */
export function recordedMaterials(
  bookings: BillableSources['materials'],
  until: string,
  timeZone: string,
): RecordedMaterial[] {
  const sums = new Map<string, RecordedMaterial>();
  for (const { item, unit, quantityThousandths, reversed, bookedAt } of bookings) {
    if (reversed || localDateOf(bookedAt, timeZone) > until) continue;
    const key = `${unit}/${plainName(item)}`;
    const known = sums.get(key);
    sums.set(key, {
      name: known?.name ?? item.trim(),
      unit,
      quantityThousandths: (known?.quantityThousandths ?? 0) + quantityThousandths,
    });
  }
  return [...sums.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * The approved hours at the project's sites as something an item in hours can be. Nothing when the
 * job is longer than the server reads: less the earlier claims, a part would propose too little.
 */
export const recordedHours = (
  { minutes, complete }: { readonly minutes: number; readonly complete: boolean },
  name: string,
): RecordedMaterial[] =>
  complete && minutes > 0
    ? [{ name, unit: 'hour', quantityThousandths: Math.round((minutes * 1000) / 60) }]
    : [];

/** The materials an item can be, by its unit; `sameName` marks the one with the item's own name. */
export const recordedFor = (
  item: Pick<StatementItem, 'description' | 'unit'>,
  materials: readonly RecordedMaterial[],
): (RecordedMaterial & { readonly sameName: boolean })[] =>
  materials
    .filter(({ unit }) => unit === item.unit)
    .map((one) => ({ ...one, sameName: plainName(one.name) === plainName(item.description) }));

/** The part of a quantity to date above the listed one (art. 95, § 1, 2°). */
export const aboveListed = (toDate: number, listed: number): number => Math.max(0, toDate - listed);

export const lineCents = (
  line: Pick<ClaimLine, 'quantityThousandths' | 'unitPriceCents'>,
): number => lineNet(line.quantityThousandths, line.unitPriceCents);

/** The coefficient is typed with at most five decimals. */
export const FACTOR_DECIMALS = 5;
const FACTOR_ONE = 10 ** FACTOR_DECIMALS;
/** What a coefficient adds to an amount, rounded once to the cent; negative when it takes off. */
export const revisionCents = (baseCents: number, factor: number): number =>
  Number(divideRounded(BigInt(baseCents) * BigInt(factor - FACTOR_ONE), BigInt(FACTOR_ONE)));

/** The revision as a line of its own; null when it changes nothing. */
export function revisionLine(
  baseCents: number,
  factor: number,
  description: string,
): ClaimLine | null {
  const difference = revisionCents(baseCents, factor);
  if (difference === 0) return null;
  return {
    kind: 'revision',
    itemKey: null,
    description,
    unit: 'lump-sum',
    unitPriceCents: Math.abs(difference),
    listedThousandths: null,
    quantityThousandths: difference > 0 ? 1000 : -1000,
    revisionFactor: factor,
    revisionBaseCents: baseCents,
  };
}

export const statementCents = (lines: readonly ClaimLine[]): number =>
  lines.reduce((sum, line) => sum + lineCents(line), 0);

/** What the authority accepts over all lines: its corrections, and the other lines as claimed. */
export const acceptedCents = (lines: readonly ClaimLine[]): number =>
  lines.reduce((sum, line) => sum + (line.acceptedCents ?? lineCents(line)), 0);

/**
 * The typed lines with the corrections noted before. A correction belongs to the line as it was
 * claimed, so it goes when the line's text, price or quantity changes.
 */
export function withCorrections(
  typed: readonly ClaimLine[],
  stored: readonly ClaimLine[],
): ClaimLine[] {
  const corrected = stored.filter((line) => line.acceptedCents != null);
  return typed.map((line) => {
    const at = corrected.findIndex(
      (old) =>
        old.kind === line.kind &&
        old.itemKey === line.itemKey &&
        old.description === line.description &&
        old.unit === line.unit &&
        old.unitPriceCents === line.unitPriceCents &&
        old.quantityThousandths === line.quantityThousandths,
    );
    const [old] = at < 0 ? [] : corrected.splice(at, 1);
    return old === undefined ? line : { ...line, acceptedCents: old.acceptedCents ?? null };
  });
}

export const STATEMENT_CSV_HEADER = [
  'kind',
  'description',
  'unit',
  'unit_price_eur',
  'quantity_listed',
  'quantity_earlier_claims',
  'quantity_this_claim',
  'quantity_to_date',
  'quantity_above_listed',
  'amount_eur',
] as const;

/**
 * The saved statement as a file, in the order of the document. Only an item of the list has a
 * listed, earlier and cumulative quantity; the other columns stay empty for the rest, and a price
 * revision has its amount only.
 */
export function statementCsv(
  lines: readonly ClaimLine[],
  earlier: ReadonlyMap<string, number>,
): string {
  const rows = [STATEMENT_CSV_HEADER.map(csvField).join(',')];
  for (const kind of CLAIM_LINE_KINDS)
    for (const line of lines.filter((one) => one.kind === kind)) {
      const now = line.quantityThousandths;
      const listed = line.itemKey === null ? null : line.listedThousandths;
      const before = line.itemKey === null ? 0 : (earlier.get(line.itemKey) ?? 0);
      const cumulative =
        listed === null
          ? ['', '', kind === 'revision' ? '' : now / 1000, '', '']
          : [listed, before, now, before + now, aboveListed(before + now, listed)].map(
              (thousandths) => thousandths / 1000,
            );
      rows.push(
        [
          kind,
          line.description,
          ...(kind === 'revision' ? ['', ''] : [line.unit, line.unitPriceCents / 100]),
          ...cumulative,
          lineCents(line) / 100,
        ]
          .map(csvField)
          .join(','),
      );
    }
  return `${rows.join('\r\n')}\r\n`;
}
