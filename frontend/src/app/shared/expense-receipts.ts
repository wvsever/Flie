import type { ExpenseReceipt, ReceiptSitePeriod } from '../api/models';
import { csvField } from './trip-csv';

/**
 * Expense receipts on the device (BC14, ADR 0037): reading a typed amount, the cost per project
 * and the accountant's file are made here from what the server let this reader see. The server
 * checks every amount again; Flie decides nothing about VAT or deductibility.
 */

/**
 * The sites a person worked on during one day, from their assignment periods, each once, in the
 * order the server gave (latest period first). The server checks the day again on arrival.
 */
export function sitesOn(
  periods: readonly ReceiptSitePeriod[],
  day: string,
): { id: string; label: string }[] {
  const sites = new Map<string, string>();
  for (const period of periods)
    if (period.from <= day && day <= period.to && !sites.has(period.worksiteId))
      sites.set(period.worksiteId, period.worksiteLabel);
  return [...sites].map(([id, label]) => ({ id, label }));
}

/** Where a correction of a rejected receipt waits in the outbox (ADR 0037 amendment). */
export function resubmissionPath(receiptId: string): string {
  return `/expense-receipts/${receiptId}/resubmission`;
}

/** Euro typed with a comma or a point, at most two decimals, as whole cents; null otherwise. */
export function parseEuroCents(text: string): number | null {
  const match = /^(\d{1,6})(?:[.,](\d{1,2}))?$/.exec(text.trim().replace(/\s/g, ''));
  if (match === null) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return cents >= 1 && cents <= 10_000_000 ? cents : null;
}

export function formatEuro(cents: number, locale: string): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(cents / 100);
}

/** Cents as a plain decimal with a point, the form spreadsheets and accounting tools import. */
export function plainEuro(cents: number): string {
  return `${String(Math.trunc(cents / 100))}.${String(cents % 100).padStart(2, '0')}`;
}

export interface ProjectCost {
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly cents: number;
  readonly count: number;
}

/** Approved receipts per project, largest first; a rejected or waiting receipt adds nothing. */
export function costByProject(receipts: readonly ExpenseReceipt[]): ProjectCost[] {
  const totals = new Map<string | null, ProjectCost>();
  for (const receipt of receipts) {
    if (receipt.state !== 'approved') continue;
    const current = totals.get(receipt.projectId);
    totals.set(receipt.projectId, {
      projectId: receipt.projectId,
      projectLabel: receipt.projectLabel,
      cents: (current?.cents ?? 0) + receipt.amountCents,
      count: (current?.count ?? 0) + 1,
    });
  }
  return [...totals.values()].sort((a, b) => b.cents - a.cents);
}

export interface PersonToRepay {
  readonly key: string;
  readonly name: string;
  readonly receipts: readonly ExpenseReceipt[];
}

/** Approved receipts with nothing recorded about a repayment, per person by name, oldest expense first. */
export function toRepay(receipts: readonly ExpenseReceipt[]): PersonToRepay[] {
  const people = new Map<string, { name: string; receipts: ExpenseReceipt[] }>();
  for (const receipt of receipts) {
    if (receipt.state !== 'approved' || receipt.repaidOn !== null || receipt.repaymentNotNeeded)
      continue;
    // Someone without a worker record, such as an office member, is told apart by name.
    const key = receipt.workerId ?? `name:${receipt.submitterName}`;
    const person = people.get(key) ?? { name: receipt.submitterName, receipts: [] };
    person.receipts.push(receipt);
    people.set(key, person);
  }
  return [...people]
    .map(([key, { name, receipts: own }]) => ({
      key,
      name,
      receipts: own.sort((a, b) => a.spentOn.localeCompare(b.spentOn) || a.id.localeCompare(b.id)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Stable English column keys for accounting tools, whatever the interface language. The worker
 * reference is the worker record's id, as in the mileage and payroll files.
 */
export const RECEIPT_CSV_COLUMNS = [
  'spentOn',
  'amount',
  'currency',
  'category',
  'project',
  'worksite',
  'workOrder',
  'workerReference',
  'workerName',
  'note',
  'approvedBy',
  'approvedAt',
  'receiptId',
  'receiptImage',
  // Added at the end so the columns before them keep their place (ADR 0037 amendment).
  'supplierName',
  'invoiceNumber',
  // The day the person was paid back, when an administrator recorded it (24 December 2026).
  'repaidOn',
] as const;

/**
 * Approved receipts only, by day; one header line; CRLF line ends as RFC 4180 asks. The last
 * column links to the receipt's photo in Flie while it is kept (ADR 0037 amendment of 4 December
 * 2026): the link opens only for someone signed in who may see the receipt, so the file exposes
 * no image; it is empty once retention has deleted the photo.
 */
export function receiptsCsv(receipts: readonly ExpenseReceipt[], origin = ''): string {
  const approved = receipts
    .filter((receipt) => receipt.state === 'approved')
    .sort((a, b) => a.spentOn.localeCompare(b.spentOn) || a.id.localeCompare(b.id));
  const lines = [RECEIPT_CSV_COLUMNS.map(csvField).join(',')];
  for (const receipt of approved)
    lines.push(
      [
        receipt.spentOn,
        plainEuro(receipt.amountCents),
        'EUR',
        receipt.category,
        receipt.projectLabel ?? '',
        receipt.worksiteLabel,
        receipt.workOrderTitle ?? '',
        receipt.workerId ?? '',
        receipt.submitterName,
        receipt.note ?? '',
        receipt.decidedByName ?? '',
        receipt.decidedAt ?? '',
        receipt.id,
        receipt.hasImage ? `${origin}/api/v1/expense-receipts/${receipt.id}/image` : '',
        receipt.supplierName ?? '',
        receipt.invoiceNumber ?? '',
        receipt.repaidOn ?? '',
      ]
        .map(csvField)
        .join(','),
    );
  return `${lines.join('\r\n')}\r\n`;
}
