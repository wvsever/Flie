/**
 * The lines of a supplier's invoice file beside the lines of the orders it charges (BC13, ADR
 * 0086): which belong together, and the quantity each order line gets. Pure functions, no I/O.
 */
import type { MaterialUnit } from '../api/models';
import { unitOfCode } from './e-invoice-rules';
import type { InvoiceFileLine, SupplierInvoiceFile } from './supplier-invoice-file';

/** One line of an order in the form. */
export interface OrderTarget {
  readonly key: string;
  readonly item: string;
  readonly unit: MaterialUnit;
}

const plain = (text: string): string => text.toLowerCase().replace(/\s+/g, ' ').trim();

/** Whether the file is the document on the page: the same kind, number and supplier. */
export function isDocument(
  file: Pick<SupplierInvoiceFile, 'kind' | 'number' | 'companyNumber'>,
  invoice: { readonly kind: string; readonly number: string; readonly companyNumber: string },
): boolean {
  return (
    file.kind === invoice.kind &&
    plain(file.number) === plain(invoice.number) &&
    (file.companyNumber === null || file.companyNumber === invoice.companyNumber)
  );
}

/** The order lines a file's line may count for: not one in another unit that Flie knows. */
export function targetsFor(
  line: InvoiceFileLine,
  targets: readonly OrderTarget[],
): readonly OrderTarget[] {
  const unit = unitOfCode(line.unitCode);
  return targets.filter((target) => unit === null || target.unit === unit);
}

/** The one order line with the same name and unit; null when there is none, or more than one. */
export function sameLine(line: InvoiceFileLine, targets: readonly OrderTarget[]): string | null {
  if (unitOfCode(line.unitCode) === null) return null;
  const same = targetsFor(line, targets).filter(({ item }) => plain(item) === plain(line.name));
  return same.length === 1 ? (same[0]?.key ?? null) : null;
}

/**
 * What the file charges per order line, several lines added up. An order line whose lines come to
 * nothing or less is left out, because the form takes no such quantity.
 */
export function quantities(
  lines: readonly InvoiceFileLine[],
  chosen: readonly (string | null)[],
): ReadonlyMap<string, number> {
  const sums = new Map<string, number>();
  for (const [at, line] of lines.entries()) {
    const key = chosen[at] ?? null;
    if (key !== null && line.quantityThousandths !== null)
      sums.set(key, (sums.get(key) ?? 0) + line.quantityThousandths);
  }
  return new Map([...sums].filter(([, sum]) => sum > 0));
}
