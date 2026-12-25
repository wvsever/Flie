import type { Api } from '../api/api';
import type { InvoiceSummary, TaxCode } from '../api/models';

/** `GET /invoices`, as far as a page needs it to start a draft. */
export interface InvoiceList {
  readonly invoices: readonly InvoiceSummary[];
  readonly taxCodes: readonly TaxCode[];
}
export interface DraftHeader {
  readonly projectId: string;
  readonly billToName: string;
  readonly billToAddress: string;
  readonly billToVatNumber: string | null;
}
/** One line at a fixed amount without VAT; below zero for what was invoiced before. */
export interface DraftLine {
  readonly description: string;
  readonly amountCents: number;
  readonly taxCodeId: string;
}
export type DraftOrigin =
  | { readonly kind: 'project-stop' }
  | {
      readonly kind: 'contract-period';
      readonly contractId: string;
      readonly from: string;
      readonly to: string;
    };

/** Who the project's latest invoice went to; with a name, the latest one to that customer. */
export function lastCustomer(
  invoices: readonly InvoiceSummary[],
  projectId: string,
  name: string | null = null,
): InvoiceSummary | null {
  const same = (one: string): boolean =>
    name === null || one.trim().toLowerCase() === name.trim().toLowerCase();
  return invoices
    .filter((one) => one.kind === 'invoice' && one.projectId === projectId && same(one.billToName))
    .reduce<InvoiceSummary | null>(
      (last, one) => (last === null || one.createdAt > last.createdAt ? one : last),
      null,
    );
}

/**
 * Makes a draft invoice with its lines and gives its id (ADR 0173). A line that is refused takes
 * the whole draft back, so no half of one stays behind.
 */
export async function draftInvoice(
  api: Api,
  header: DraftHeader,
  origin: DraftOrigin,
  lines: readonly DraftLine[],
): Promise<string> {
  const id = crypto.randomUUID();
  await api.send('POST', '/invoices', { id, ...header, origin });
  let version = 1;
  try {
    for (const { description, amountCents, taxCodeId } of lines) {
      await api.send('POST', `/invoices/${id}/lines`, {
        id: crypto.randomUUID(),
        version,
        // Only a line of the kind "other" can be below zero.
        kind: amountCents < 0 ? 'other' : 'fixed',
        description: description.slice(0, 200),
        quantityThousandths: 1000,
        unit: 'lump-sum',
        unitPriceCents: amountCents,
        taxCodeId,
      });
      version += 1;
    }
  } catch (error: unknown) {
    // When this fails too, the page lists the draft and the office discards it there.
    await api.send('POST', `/invoices/${id}/discard`, { version }).catch(() => undefined);
    throw error;
  }
  return id;
}
