import type { ExpenseReceipt } from '../api/models';
import { csvField } from './trip-csv';

/**
 * Expense receipts on the device (BC14, ADR 0037): reading a typed amount, the cost per project
 * and the accountant's file are made here from what the server let this reader see. The server
 * checks every amount again; Flie decides nothing about VAT or deductibility.
 */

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
] as const;

/** Approved receipts only, by day; one header line; CRLF line ends as RFC 4180 asks. */
export function receiptsCsv(receipts: readonly ExpenseReceipt[]): string {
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
      ]
        .map(csvField)
        .join(','),
    );
  return `${lines.join('\r\n')}\r\n`;
}
