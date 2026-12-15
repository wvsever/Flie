import type { InvoiceFile } from '../api/models';
import { plainEuro } from './expense-receipts';
import { csvField } from './trip-csv';

/**
 * The invoices for a period, for an inspector's request (VAT Code art. 60 § 2, "op ieder verzoek
 * en zonder onnodig uitstel", and § 5, integrity of the content until the period ends; ADR 0045
 * amendment), checked and packed on the device. Each file is checked against the SHA-256
 * recorded when it was sent; whatever does not match, or is not there, is named in the index
 * and on screen, never left out.
 */

/** Why an invoice's file could not be confirmed as the one sent; null when it was. */
export type InvoiceProblem =
  /** The file's SHA-256 now differs from the one recorded at upload. */
  | 'hash-mismatch'
  /** The record says there is a file, but storage did not return it. */
  | 'file-missing'
  /** No file is kept for it any more (a person's erasure, or a demo row). */
  | 'no-file-kept'
  /** The file is there but no SHA-256 was recorded when it was sent. */
  | 'no-hash-recorded';

export interface CheckedInvoice {
  readonly invoice: InvoiceFile;
  /** Its path in the zip; null when no file is in it. */
  readonly fileName: string | null;
  readonly sha256Now: string | null;
  readonly problem: InvoiceProblem | null;
}

const EXTENSIONS: Readonly<Record<string, string>> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

/** Where an invoice's file goes in the zip: by the day it was paid, then its receipt id. */
export function invoiceFileName(invoice: InvoiceFile): string {
  const extension = EXTENSIONS[invoice.contentType ?? ''] ?? 'bin';
  return `invoices/${invoice.spentOn}_${invoice.id}.${extension}`;
}

/** Lowercase hexadecimal SHA-256 of the bytes, as the server records it. */
export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes as BufferSource));
  return [...digest].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Compares what was fetched with what was recorded. `bytes` is null when storage did not return
 * the file. A file whose hash differs still goes into the zip, so the inspector sees it too.
 */
export async function checkInvoice(
  invoice: InvoiceFile,
  bytes: Uint8Array | null,
): Promise<CheckedInvoice> {
  if (!invoice.hasFile)
    return { invoice, fileName: null, sha256Now: null, problem: 'no-file-kept' };
  if (bytes === null) return { invoice, fileName: null, sha256Now: null, problem: 'file-missing' };
  const sha256Now = await sha256Hex(bytes);
  const problem =
    invoice.sha256 === null
      ? 'no-hash-recorded'
      : invoice.sha256 === sha256Now
        ? null
        : 'hash-mismatch';
  return { invoice, fileName: invoiceFileName(invoice), sha256Now, problem };
}

/** Stable English column keys, whatever the interface language, as in the accountant's file. */
export const INVOICE_CSV_COLUMNS = [
  'paidOn',
  'paidBy',
  'workerReference',
  'category',
  'amount',
  'currency',
  'project',
  'worksite',
  'receiptId',
  'fileName',
  'sha256Recorded',
  'sha256Now',
  'match',
  'problem',
  'archiveUntil',
  // Added at the end so the columns before them keep their place (ADR 0037 amendment).
  'supplierName',
  'invoiceNumber',
] as const;

/**
 * The index of the zip: one line per invoice, by day and id, whether or not its file is in the
 * zip. `match` is yes only when the file is there and its SHA-256 equals the recorded one; any
 * other line says no, and `problem` says why. CRLF line ends as RFC 4180 asks.
 */
export function invoicesCsv(checked: readonly CheckedInvoice[]): string {
  const sorted = [...checked].sort(
    (a, b) =>
      a.invoice.spentOn.localeCompare(b.invoice.spentOn) ||
      a.invoice.id.localeCompare(b.invoice.id),
  );
  const lines = [INVOICE_CSV_COLUMNS.map(csvField).join(',')];
  for (const { invoice, fileName, sha256Now, problem } of sorted)
    lines.push(
      [
        invoice.spentOn,
        invoice.submitterName,
        invoice.workerId ?? '',
        invoice.category,
        plainEuro(invoice.amountCents),
        'EUR',
        invoice.projectLabel ?? '',
        invoice.worksiteLabel,
        invoice.id,
        fileName ?? '',
        invoice.sha256 ?? '',
        sha256Now ?? '',
        problem === null ? 'yes' : 'no',
        problem ?? '',
        invoice.archiveUntil ?? '',
        invoice.supplierName ?? '',
        invoice.invoiceNumber ?? '',
      ]
        .map(csvField)
        .join(','),
    );
  return `${lines.join('\r\n')}\r\n`;
}
