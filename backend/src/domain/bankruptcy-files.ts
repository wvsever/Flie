/**
 * The file for the claim when a customer or subcontractor goes bankrupt (BC77, ADR 0136): what the
 * judgment says, what the company is owed and when the office entered its claim. Flie enters no
 * claim, works out no last day, and says nothing about priority, set-off or stopping the work. Pure
 * functions, no I/O.
 */
import { readCompanyNumber } from './chain';
import { isLocalDate, type LocalDate } from './dates';
import { MAX_CENTS } from './invoices';
import { textLine } from './site-safety-records';

export const PARTY_KINDS = ['customer', 'subcontractor'] as const;
export type PartyKind = (typeof PARTY_KINDS)[number];
export const CLAIM_LINE_KINDS = ['invoice', 'work', 'material', 'other'] as const;
export type ClaimLineKind = (typeof CLAIM_LINE_KINDS)[number];
/** Lines on one file; keeps the printed file readable. */
export const CLAIM_LINES_MAX = 100;
/** It only bounds the listing. */
export const FILES_MAX = 500;

export interface ClaimLine {
  readonly kind: ClaimLineKind;
  /** An issued invoice of the company, on an 'invoice' line only. */
  readonly invoiceId: string | null;
  readonly description: string;
  /** Euro cents; null while the office has no amount. */
  readonly amountCents: number | null;
}
export interface BankruptcyFields {
  readonly partyKind: PartyKind;
  readonly partyName: string;
  readonly companyNumber: string | null;
  readonly judgmentOn: LocalDate;
  /** The last day to enter the claim, typed from the judgment. */
  readonly claimBy: LocalDate | null;
  readonly court: string | null;
  readonly trustee: string | null;
  readonly enteredOn: LocalDate | null;
  readonly reference: string | null;
  readonly closedOn: LocalDate | null;
  readonly lines: readonly ClaimLine[];
}
export interface BankruptcyFile extends BankruptcyFields {
  readonly id: string;
  readonly version: number;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function readBankruptcyFile(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: BankruptcyFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const partyKind = PARTY_KINDS.find((known) => known === body['partyKind']);
  if (partyKind === undefined) return bad('partyKind', 'unknown');
  const partyName = textLine(body['partyName'], 160);
  if (partyName === undefined) return bad('partyName', 'length');
  if (partyName === null) return bad('partyName', 'required');
  const rawNumber = body['companyNumber'] ?? null;
  const companyNumber = typeof rawNumber === 'string' ? readCompanyNumber(rawNumber) : null;
  if (rawNumber !== null && companyNumber === null) return bad('companyNumber', 'company-number');
  const judgmentOn = body['judgmentOn'];
  if (!isLocalDate(judgmentOn)) return bad('judgmentOn', 'date');
  if (judgmentOn > today) return bad('judgmentOn', 'not-after-today');
  const days: Record<'claimBy' | 'enteredOn' | 'closedOn', LocalDate | null> = {
    claimBy: null,
    enteredOn: null,
    closedOn: null,
  };
  for (const field of Object.keys(days) as (keyof typeof days)[]) {
    const value = body[field] ?? null;
    if (value === null) continue;
    if (!isLocalDate(value)) return bad(field, 'date');
    if (value < judgmentOn) return bad(field, 'before-judgment');
    if (field !== 'claimBy' && value > today) return bad(field, 'not-after-today');
    days[field] = value;
  }
  const court = textLine(body['court'], 120);
  if (court === undefined) return bad('court', 'length');
  const trustee = textLine(body['trustee'], 200);
  if (trustee === undefined) return bad('trustee', 'length');
  const reference = textLine(body['reference'], 60);
  if (reference === undefined) return bad('reference', 'length');

  const rawLines = body['lines'];
  if (!Array.isArray(rawLines) || rawLines.length > CLAIM_LINES_MAX) return bad('lines', 'length');
  const lines: ClaimLine[] = [];
  for (const raw of rawLines as unknown[]) {
    if (typeof raw !== 'object' || raw === null) return bad('lines', 'unknown');
    const line = raw as Readonly<Record<string, unknown>>;
    const kind = CLAIM_LINE_KINDS.find((known) => known === line['kind']);
    if (kind === undefined) return bad('lines', 'unknown');
    const description = textLine(line['description'], 200);
    if (typeof description !== 'string') return bad('lines', 'description');
    const invoiceId = line['invoiceId'] ?? null;
    if (invoiceId !== null) {
      if (kind !== 'invoice' || typeof invoiceId !== 'string' || !UUID.test(invoiceId))
        return bad('lines', 'invoice');
      if (lines.some((earlier) => earlier.invoiceId === invoiceId)) return bad('lines', 'twice');
    }
    const amountCents = line['amountCents'] ?? null;
    if (
      amountCents !== null &&
      (typeof amountCents !== 'number' ||
        !Number.isSafeInteger(amountCents) ||
        amountCents < 0 ||
        amountCents > MAX_CENTS)
    )
      return bad('lines', 'amount');
    lines.push({ kind, invoiceId, description, amountCents });
  }
  return {
    ok: true,
    fields: {
      partyKind,
      partyName,
      companyNumber,
      judgmentOn,
      court,
      trustee,
      reference,
      lines,
      ...days,
    },
  };
}

/** Whether a stored file holds exactly these fields. */
export const sameBankruptcy = (a: BankruptcyFields, b: BankruptcyFields): boolean => {
  const facts = ({ lines, ...rest }: BankruptcyFields): string =>
    JSON.stringify([
      rest.partyKind,
      rest.partyName,
      rest.companyNumber,
      rest.judgmentOn,
      rest.claimBy,
      rest.court,
      rest.trustee,
      rest.enteredOn,
      rest.reference,
      rest.closedOn,
      lines.map((line) => [line.kind, line.invoiceId, line.description, line.amountCents]),
    ]);
  return facts(a) === facts(b);
};
