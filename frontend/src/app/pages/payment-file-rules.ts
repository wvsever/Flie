/**
 * A file of credit transfers that the office gives to its bank (BC70, ADR 0179): ISO 20022
 * pain.001.001.09, SEPA transfers in euro. Made in the browser from what the office ticked and
 * typed; account numbers are never stored. Flie sends nothing: the bank asks for a signature.
 *
 * Read on 24 December 2026: Belfius, "Credit Transfer Initiation" (version 2023, after Febelfin),
 * and Febelfin's notice on addresses. The file holds no address, so the end of the unstructured
 * address on 15 November 2026 does not touch it. Pure functions.
 */
import { readIban } from './e-invoice-rules';

export interface Transfer {
  readonly invoiceId: string;
  readonly invoiceNumber: string;
  readonly name: string;
  readonly iban: string;
  readonly amountCents: number;
  /** What the supplier reads: a structured reference, or else free text. */
  readonly message: string;
}
export interface PaymentFile {
  /** A UUID; the file's own reference comes from it. */
  readonly id: string;
  readonly payerName: string;
  readonly payerIban: string;
  /** The day the bank is asked to pay. */
  readonly payOn: string;
}

const SPELLED: Readonly<Record<string, string>> = { ß: 'ss', æ: 'ae', œ: 'oe', ø: 'o', '’': "'" };

/** Text in the letters every bank takes, without accents, at most `max` long. */
export function bankText(text: string, max: number): string {
  return text
    .replace(/[ßæœø’]/gi, (letter) => {
      const spelled = SPELLED[letter.toLowerCase()] ?? '';
      return letter === letter.toLowerCase() ? spelled : spelled.toUpperCase();
    })
    .replaceAll('&', '+')
    .normalize('NFD')
    .replace(/\p{Mark}/gu, '')
    .replace(/[^A-Za-z0-9/\-?:().,'+ ]/g, ' ')
    .replace(/ +/g, ' ')
    .trim()
    .slice(0, max)
    .trim();
}

export type Reference =
  | { readonly kind: 'belgian' | 'iso'; readonly value: string }
  | { readonly kind: 'text'; readonly value: string }
  /** Looks structured, but its check digits are wrong. */
  | { readonly kind: 'wrong' };

/** Reads +++090/9337/55493+++ and RF references by their check digits; the rest is free text. */
export function readReference(raw: string): Reference {
  const text = raw.trim();
  const marked = /^(\+{3}|\*{3})(.*)\1$/.exec(text)?.[2] ?? text;
  if (/^\d{3}\/\d{4}\/\d{5}$/.test(marked) || marked !== text || /^\d{12}$/.test(text)) {
    const digits = marked.replace(/[/ ]/g, '');
    // Twelve bare digits may be the supplier's own number.
    const right =
      /^\d{12}$/.test(digits) &&
      Number(digits.slice(10)) === (Number(digits.slice(0, 10)) % 97 || 97);
    if (right) return { kind: 'belgian', value: digits };
    return /^\d{12}$/.test(text) ? { kind: 'text', value: text } : { kind: 'wrong' };
  }
  const iso = text.replace(/\s/g, '').toUpperCase();
  if (/^RF\d{2}[A-Z0-9]{1,21}$/.test(iso)) {
    const digits = `${iso.slice(4)}${iso.slice(0, 4)}`.replace(/[A-Z]/g, (letter) =>
      parseInt(letter, 36).toString(),
    );
    return BigInt(digits) % 97n === 1n ? { kind: 'iso', value: iso } : { kind: 'wrong' };
  }
  return { kind: 'text', value: bankText(text, 140) };
}

export type TransferProblem = 'iban' | 'amount' | 'message' | 'name';
/** What still has to be typed or corrected before a transfer can go into the file. */
export function transferProblems(transfer: Transfer, openCents: number): TransferProblem[] {
  const reference = readReference(transfer.message);
  const checks: readonly [TransferProblem, boolean][] = [
    ['name', bankText(transfer.name, 70) !== ''],
    ['iban', readIban(transfer.iban) !== null],
    ['amount', transfer.amountCents > 0 && transfer.amountCents <= openCents],
    ['message', reference.kind !== 'wrong' && reference.value !== ''],
  ];
  return checks.filter(([, right]) => !right).map(([problem]) => problem);
}

const escape = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const group = (name: string, ...inner: string[]): string => `<${name}>${inner.join('')}</${name}>`;
const basic = (name: string, text: string): string => group(name, escape(text));
const euros = (cents: number): string =>
  `${String(Math.trunc(cents / 100))}.${String(cents % 100).padStart(2, '0')}`;

function remittance(message: string): string {
  const reference = readReference(message);
  if (reference.kind === 'wrong') throw new Error('a reference with wrong check digits');
  return reference.kind === 'text'
    ? basic('Ustrd', reference.value)
    : group(
        'Strd',
        group(
          'CdtrRefInf',
          group(
            'Tp',
            group('CdOrPrtry', basic('Cd', 'SCOR')),
            basic('Issr', reference.kind === 'iso' ? 'ISO' : 'BBA'),
          ),
          basic('Ref', reference.value),
        ),
      );
}

const account = (name: string, iban: string): string => {
  const read = readIban(iban);
  if (read === null) throw new Error('an account number with wrong check digits');
  return group(name, group('Id', basic('IBAN', read)));
};

/** The file's text. Call it only when `transferProblems` finds nothing; it throws otherwise. */
export function paymentFileXml(
  file: PaymentFile,
  transfers: readonly Transfer[],
  madeAt: string,
): string {
  const reference = `FLIE-${file.id.replaceAll('-', '').slice(0, 30)}`;
  const count = basic('NbOfTxs', String(transfers.length));
  const sum = basic(
    'CtrlSum',
    euros(transfers.reduce((total, transfer) => total + transfer.amountCents, 0)),
  );
  const payer = basic('Nm', bankText(file.payerName, 70));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>\n',
    '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.09">',
    group(
      'CstmrCdtTrfInitn',
      group(
        'GrpHdr',
        basic('MsgId', reference),
        basic('CreDtTm', `${madeAt.slice(0, 19)}Z`),
        count,
        sum,
        group('InitgPty', payer),
      ),
      group(
        'PmtInf',
        basic('PmtInfId', reference),
        basic('PmtMtd', 'TRF'),
        count,
        sum,
        group('PmtTpInf', group('SvcLvl', basic('Cd', 'SEPA'))),
        group('ReqdExctnDt', basic('Dt', file.payOn)),
        group('Dbtr', payer),
        account('DbtrAcct', file.payerIban),
        // The bank knows its own code from the account number.
        group('DbtrAgt', group('FinInstnId', group('Othr', basic('Id', 'NOTPROVIDED')))),
        basic('ChrgBr', 'SLEV'),
        ...transfers.map((transfer) =>
          group(
            'CdtTrfTxInf',
            group('PmtId', basic('EndToEndId', endToEnd(transfer.invoiceNumber))),
            group('Amt', `<InstdAmt Ccy="EUR">${euros(transfer.amountCents)}</InstdAmt>`),
            group('Cdtr', basic('Nm', bankText(transfer.name, 70))),
            account('CdtrAcct', transfer.iban),
            group('RmtInf', remittance(transfer.message)),
          ),
        ),
      ),
    ),
    '</Document>\n',
  ].join('');
}

/** A reference may not begin or end with a slash or hold two; without them it always fits. */
const endToEnd = (number: string): string =>
  bankText(number.replaceAll('/', '-'), 35) || 'NOTPROVIDED';
