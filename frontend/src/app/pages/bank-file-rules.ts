/**
 * Reading a bank's statement file on the administrator's device (BC66, ADR 0178): the Belgian CODA
 * file, version 2, and the ISO 20022 statement camt.053; `bank-csv.ts` reads a CSV export. A page asks
 * for the money that came in or for the money that went out (BC70), with the other party's name and
 * the message to match it by; the account numbers in the file are not read out. The file is never
 * sent. Pure functions, apart from the digest that names a payment.
 *
 * Read on 24 December 2026: Febelfin, "Coded statement of account (CODA)", version 2.7.
 */
import { shiftDays } from '../shared/today';

/** Seen from the company's account: paid by a customer, or paid to a supplier. */
export type Direction = 'in' | 'out';

/** Money that came in on the company's account, or went out. */
export interface BankPayment {
  /** The same for the same payment in every reading of the file; without an account number. */
  readonly key: string;
  /** The day the bank booked it. */
  readonly day: string;
  readonly cents: number;
  /** Who paid; for money that went out, who got it. */
  readonly payer: string;
  /** What the payer wrote, or the structured reference. */
  readonly text: string;
}
export type BankFileProblem = 'not-a-statement' | 'damaged' | 'not-euro' | 'too-large';
export type BankFile =
  | {
      readonly payments: readonly BankPayment[];
      /** Money left out: not booked yet, or a payment the bank turned back. */
      readonly skipped: number;
    }
  | { readonly problem: BankFileProblem };

export const BANK_FILE_MAX_BYTES = 10 * 1024 * 1024;

/** Banks write UTF-8 or an older one-byte alphabet. */
export function decodeBankFile(bytes: ArrayBuffer): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('windows-1252').decode(bytes);
  }
}

export function readBankFile(content: string, direction: Direction = 'in'): BankFile {
  const text = content.replace(/^\uFEFF/, '');
  const file = /^\s*</.test(text) ? readCamt(text, direction) : readCoda(text, direction);
  return 'problem' in file ? file : { ...file, payments: nameTwins(file.payments) };
}

/** A bank may use one reference twice; the second still needs its own name. */
export function nameTwins(payments: readonly BankPayment[]): BankPayment[] {
  const seen = new Map<string, number>();
  return payments.map((payment) => {
    const times = (seen.get(payment.key) ?? 0) + 1;
    seen.set(payment.key, times);
    return times === 1 ? payment : { ...payment, key: `${payment.key}#${String(times)}` };
  });
}

export const tidy = (text: string): string => text.replace(/\s+/g, ' ').trim();
/** Twelve digits as a Belgian payer knows them; anything else as it is. */
const structured = (reference: string): string =>
  /^\d{12}$/.test(reference)
    ? `+++${reference.slice(0, 3)}/${reference.slice(3, 7)}/${reference.slice(7)}+++`
    : reference;

/* CODA: lines of 128 characters; positions below count from 1, as the standard does. */

const LINE = 128;
const at = (line: string, from: number, to: number): string => line.slice(from - 1, to);

/** Twelve digits and three decimals, in cents; null when it is no amount in whole cents. */
function codaCents(value: string): number | null {
  if (!/^\d{14}0$/.test(value)) return null;
  const cents = Number(value.slice(0, 14));
  return Number.isSafeInteger(cents) ? cents : null;
}
/** DDMMYY. */
function codaDay(value: string): string | null {
  const match = /^(\d\d)(\d\d)(\d\d)$/.exec(value);
  if (match === null) return null;
  const day = `20${match[3] ?? ''}-${match[2] ?? ''}-${match[1] ?? ''}`;
  return isRealDay(day) ? day : null;
}
export const isRealDay = (day: string): boolean =>
  /^\d{4}-\d{2}-\d{2}$/.test(day) &&
  !Number.isNaN(Date.parse(`${day}T00:00:00Z`)) &&
  shiftDays(day, 0) === day;

interface CodaMovement {
  readonly sequence: string;
  readonly detail: string;
  readonly bankReference: string;
  readonly credit: boolean;
  readonly cents: number;
  /** First digit of the transaction code: what the amount is, a total or a detail of one. */
  readonly type: string;
  readonly isStructured: boolean;
  readonly day: string;
  text: string;
  payer: string;
}

function readCoda(content: string, direction: Direction): BankFile {
  const lines = content
    .split(/\r\n|\r|\n/)
    .filter((line) => line.trim() !== '')
    .map((line) => line.padEnd(LINE));
  const [first] = lines;
  if (first === undefined || !/^0{5}\d{6}.{3}05/.test(first) || at(first, 128, 128) !== '2')
    return { problem: 'not-a-statement' };
  if (lines.some((line) => line.length !== LINE)) return { problem: 'damaged' };

  const payments: BankPayment[] = [];
  let statement = '';
  let movements: CodaMovement[] = [];
  let ended = true;
  for (const line of lines) {
    const record = line[0];
    if (record !== '0' && ended) return { problem: 'damaged' };
    switch (record) {
      case '0':
        // The one before it has no trailer: the file is cut off.
        if (!ended) return { problem: 'damaged' };
        ended = false;
        movements = [];
        statement = '';
        break;
      case '1': {
        const currency = at(line, 2, 2) === '0' ? at(line, 19, 21) : at(line, 40, 42);
        if (currency !== 'EUR') return { problem: 'not-euro' };
        statement = `${at(line, 59, 64)}/${at(line, 126, 128)}`;
        break;
      }
      case '2': {
        const article = line[1];
        if (article === '1') {
          const cents = codaCents(at(line, 33, 47));
          const day = codaDay(at(line, 116, 121));
          if (cents === null || day === null) return { problem: 'damaged' };
          movements.push({
            sequence: at(line, 3, 6),
            detail: at(line, 7, 10),
            bankReference: at(line, 11, 31).trim(),
            credit: at(line, 32, 32) === '0',
            cents,
            type: at(line, 54, 54),
            isStructured: at(line, 62, 62) === '1',
            day,
            text: at(line, 63, 115),
            payer: '',
          });
          break;
        }
        const last = movements.at(-1);
        if (last === undefined || at(line, 3, 10) !== last.sequence + last.detail)
          return { problem: 'damaged' };
        if (article === '2') last.text += at(line, 11, 63);
        if (article === '3') {
          last.payer = tidy(at(line, 48, 82));
          last.text += at(line, 83, 125);
        }
        break;
      }
      case '9': {
        // The totals of the file, without the details: a file that was cut off or changed differs.
        const sum = (credit: boolean): number =>
          movements
            .filter((move) => move.detail === '0000' && move.credit === credit)
            .reduce((total, move) => total + move.cents, 0);
        if (sum(false) !== codaCents(at(line, 23, 37)) || sum(true) !== codaCents(at(line, 38, 52)))
          return { problem: 'damaged' };
        payments.push(...codaPayments(movements, statement, direction));
        ended = true;
        break;
      }
      default:
        // Balances (8), information (3) and messages (4) say nothing about who paid.
        if (record !== '3' && record !== '4' && record !== '8') return { problem: 'damaged' };
    }
  }
  return ended ? { payments, skipped: 0 } : { problem: 'damaged' };
}

/** A total made of separate payments (types 5 to 7) gives those; any other movement gives itself. */
function codaPayments(
  movements: readonly CodaMovement[],
  statement: string,
  direction: Direction,
): BankPayment[] {
  const credit = direction === 'in';
  return movements
    .filter((move) => move.detail === '0000' && move.credit === credit && move.cents > 0)
    .flatMap((total) => {
      const parts = movements.filter(
        (move) =>
          move.sequence === total.sequence &&
          move.detail !== '0000' &&
          ['5', '6', '7'].includes(move.type),
      );
      const whole =
        parts.length > 0 &&
        parts.every((part) => part.credit === credit && part.cents > 0) &&
        parts.reduce((sum, part) => sum + part.cents, 0) === total.cents;
      return (whole ? parts : [total]).map((move) => ({
        key: `${credit ? 'coda' : 'coda-out'}|${move.bankReference || `${statement}/${move.sequence}`}|${move.detail}|${move.day}|${String(move.cents)}`,
        day: move.day,
        cents: move.cents,
        payer: move.payer,
        text: codaText(move),
      }));
    });
}

function codaText({ isStructured, text }: CodaMovement): string {
  if (!isStructured) return tidy(text);
  const kind = text.slice(0, 3);
  const rest = text.slice(3);
  if (kind === '101' || kind === '102') return structured(rest.slice(0, 12));
  return tidy(rest);
}

/* camt.053: elements by their local name, as each version has its own namespace. */

const kids = (parent: Element | null, name: string): Element[] =>
  [...(parent?.children ?? [])].filter((child) => child.localName === name);
const down = (parent: Element | null, ...path: string[]): Element | null =>
  path.reduce<Element | null>((from, name) => kids(from, name)[0] ?? null, parent);
const value = (element: Element | null): string => tidy(element?.textContent ?? '');

/** Euro cents of an `Amt`; null for another currency or a part of a cent. */
function camtCents(amount: Element | null): number | null {
  const match = /^(\d{1,12})(?:\.(\d{1,2})0*)?$/.exec(value(amount));
  if (match === null || amount?.getAttribute('Ccy') !== 'EUR') return null;
  return Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
}

function readCamt(xml: string, direction: Direction): BankFile {
  const [wanted, other, format] =
    direction === 'in' ? ['CRDT', 'DBIT', 'camt'] : ['DBIT', 'CRDT', 'camt-out'];
  // The format uses no document type; one could make a small file expand without end.
  if (/<!DOCTYPE/i.test(xml)) return { problem: 'not-a-statement' };
  const parsed = new DOMParser().parseFromString(xml, 'application/xml');
  if (parsed.getElementsByTagName('parsererror').length > 0) return { problem: 'damaged' };
  const root = parsed.documentElement;
  if (!/^urn:iso:std:iso:20022:tech:xsd:camt\.053\.001\.\d\d$/.test(root.namespaceURI ?? ''))
    return { problem: 'not-a-statement' };

  const payments: BankPayment[] = [];
  let skipped = 0;
  for (const statement of kids(down(root, 'BkToCstmrStmt'), 'Stmt')) {
    for (const [index, entry] of kids(statement, 'Ntry').entries()) {
      if (value(down(entry, 'CdtDbtInd')) !== wanted) continue;
      const status = down(entry, 'Sts');
      const booked = value(down(status, 'Cd') ?? status) === 'BOOK';
      if (!booked || value(down(entry, 'RvslInd')) === 'true') {
        skipped += 1;
        continue;
      }
      const amount = down(entry, 'Amt');
      if (amount !== null && amount.getAttribute('Ccy') !== 'EUR') return { problem: 'not-euro' };
      const cents = camtCents(amount);
      const booking = down(entry, 'BookgDt');
      const day = value(down(booking, 'Dt') ?? down(booking, 'DtTm')).slice(0, 10);
      if (cents === null || !isRealDay(day)) return { problem: 'damaged' };
      if (cents === 0) continue;
      const details = kids(entry, 'NtryDtls').flatMap((group) => kids(group, 'TxDtls'));
      const parts = details.map((detail) => ({
        detail,
        cents:
          value(down(detail, 'CdtDbtInd')) === other
            ? null
            : camtCents(down(detail, 'Amt') ?? down(detail, 'AmtDtls', 'TxAmt', 'Amt')),
      }));
      const whole =
        parts.length > 1 &&
        parts.every((part) => part.cents !== null && part.cents > 0) &&
        parts.reduce((sum, part) => sum + (part.cents ?? 0), 0) === cents;
      const name =
        value(down(entry, 'AcctSvcrRef')) ||
        `${value(down(statement, 'Id'))}/${value(down(entry, 'NtryRef')) || String(index)}`;
      const key = (part: number, amountCents: number): string =>
        `${format}|${name}|${String(part)}|${day}|${String(amountCents)}`;
      if (whole)
        for (const [part, { detail, cents: own }] of parts.entries())
          payments.push({
            key: key(part + 1, own ?? 0),
            day,
            cents: own ?? 0,
            ...said([detail], direction),
          });
      else {
        const { payer, text } = said(details, direction);
        payments.push({
          key: key(0, cents),
          day,
          cents,
          payer,
          text: text || value(down(entry, 'AddtlNtryInf')),
        });
      }
    }
  }
  return { payments, skipped };
}

/** The other party and the message, over the details of one payment. */
function said(
  details: readonly Element[],
  direction: Direction,
): { readonly payer: string; readonly text: string } {
  const joined = (texts: readonly string[]): string =>
    [...new Set(texts.filter((text) => text !== ''))].join(' · ');
  return {
    payer: joined(
      details.map((detail) => {
        const payer = down(detail, 'RltdPties', direction === 'in' ? 'Dbtr' : 'Cdtr');
        return value(down(payer, 'Nm') ?? down(payer, 'Pty', 'Nm'));
      }),
    ),
    text: joined(
      details.flatMap((detail) => {
        const about = down(detail, 'RmtInf');
        return [
          ...kids(about, 'Ustrd').map(value),
          ...kids(about, 'Strd').map((one) => structured(value(down(one, 'CdtrRefInf', 'Ref')))),
        ];
      }),
    ),
  };
}

/* Which invoice a payment is for. */

/** What matching needs to know of an invoice, a customer's or a supplier's. */
export interface BankInvoice {
  readonly id: string;
  readonly number: string;
  /** What to call it when it is not an invoice. */
  readonly label?: string;
  /** The company gave the number itself, so no other document has the same. */
  readonly ownNumber: boolean;
  /** The other party: who has to pay it, or who has to be paid. */
  readonly name: string;
  readonly issuedOn: string;
  readonly openCents: number;
  /** What is asked now; this is proposed. */
  readonly askedCents: number;
  /** Amounts that are more than chance when the bank shows exactly one of them. */
  readonly amounts: readonly number[];
  /** Payment files of Flie that this invoice went into, with the total of each. */
  readonly files: readonly {
    readonly totalCents: number;
    readonly cents: number;
    readonly payOn: string;
  }[];
  readonly entries: readonly {
    readonly id: string;
    readonly kind: string;
    readonly amountCents: number | null;
    readonly happenedOn: string;
  }[];
}

export type MatchReason = 'number' | 'file' | 'amount-and-name' | 'number-only' | 'amount' | 'name';
export interface Match {
  readonly invoice: BankInvoice;
  readonly reason: MatchReason;
  /** What to propose for this invoice. */
  readonly cents: number;
}
const REASONS: readonly MatchReason[] = [
  'number',
  'file',
  'amount-and-name',
  'number-only',
  'amount',
  'name',
];
/** The bank can book a payment file some days after the day it asked for. */
const FILE_DAYS = 10;

const letters = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[^\p{Letter}\p{Number}]/gu, '')
    .toLowerCase();

/** Whether the bank names this party, apart from accents, spaces and capitals. */
export function namesParty(payer: string, name: string): boolean {
  const read = letters(payer);
  return read.length > 3 && read === letters(name);
}

/** Whether the text names this number: "2026-12" is not in "2026-123" and "12" alone is too short. */
export function namesNumber(text: string, number: string): boolean {
  const parts = number.toLowerCase().match(/[a-z]+|\d+/g) ?? [];
  if (parts.join('').length < 4) return false;
  return new RegExp(`(?<![0-9])${parts.join('[^a-z0-9]*')}(?![0-9])`).test(text.toLowerCase());
}

/**
 * Open invoices that what is left of this payment may be for, likeliest first. A person decides.
 * Two suppliers can use the same number, so for their documents a number alone is not enough.
 */
export function matchesFor(
  payment: BankPayment,
  invoices: readonly BankInvoice[],
  known: Pick<RecordedParts, 'leftCents' | 'parts'> = { leftCents: payment.cents, parts: [] },
): Match[] {
  const left = known.leftCents;
  return invoices
    .flatMap((invoice): Match[] => {
      const open = invoice.openCents;
      if (open <= 0) return [];
      const amount = invoice.amounts.includes(left);
      const name = namesParty(payment.payer, invoice.name);
      const numbered = namesNumber(payment.text, invoice.number);
      // One debit for a whole payment file: each of its invoices once.
      const file = known.parts.some(({ invoiceId }) => invoiceId === invoice.id)
        ? undefined
        : invoice.files.find(
            ({ totalCents, cents, payOn }) =>
              totalCents === payment.cents &&
              cents < totalCents &&
              payment.day >= shiftDays(payOn, -FILE_DAYS) &&
              payment.day <= shiftDays(payOn, FILE_DAYS),
          );
      const reason: MatchReason | null =
        numbered && (invoice.ownNumber || amount || name)
          ? 'number'
          : file !== undefined
            ? 'file'
            : amount && name
              ? 'amount-and-name'
              : numbered
                ? 'number-only'
                : amount
                  ? 'amount'
                  : name
                    ? 'name'
                    : null;
      if (reason === null) return [];
      const most = reason === 'file' ? (file?.cents ?? 0) : amount ? open : invoice.askedCents;
      return [{ invoice, reason, cents: Math.min(left, open, most) }];
    })
    .sort(
      (a, b) =>
        REASONS.indexOf(a.reason) - REASONS.indexOf(b.reason) ||
        a.invoice.issuedOn.localeCompare(b.invoice.issuedOn),
    );
}

/** Only a match that hardly can be chance is filled in; for the rest the office picks. */
export function proposalOf([best, second]: readonly Match[]): string {
  if (best === undefined) return '';
  if (best.reason === 'number' || best.reason === 'file') return best.invoice.id;
  return best.reason === 'amount-and-name' && second?.reason !== best.reason ? best.invoice.id : '';
}

/** One payment is split over at most this many invoices; one debit can hold a payment file. */
export const PARTS_MAX: Readonly<Record<Direction, number>> = { in: 10, out: 40 };

/**
 * The ids under which parts of a payment are recorded. The same payment gives the same ids in every
 * reading, so nobody records it twice; they say nothing about an account or a person.
 */
export async function partIds(
  payment: BankPayment,
  direction: Direction = 'in',
): Promise<string[]> {
  return Promise.all(
    Array.from({ length: PARTS_MAX[direction] }, async (_, part) => {
      const digest = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(`flie-bank-payment|${payment.key}|${String(part)}`),
      );
      const hex = [...new Uint8Array(digest)]
        .slice(0, 16)
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('');
      // A UUID of version 8, which is meant for a value that a program makes its own way.
      return [
        hex.slice(0, 8),
        hex.slice(8, 12),
        `8${hex.slice(13, 16)}`,
        `a${hex.slice(17, 20)}`,
        hex.slice(20, 32),
      ].join('-');
    }),
  );
}

export interface RecordedParts {
  /** Parts already recorded from a bank file, with their invoice's number. */
  readonly parts: readonly {
    readonly invoiceId: string;
    readonly number: string;
    readonly cents: number;
  }[];
  /** What of the payment is recorded nowhere yet. */
  readonly leftCents: number;
  /** The id for the next part; null when there are too many. */
  readonly nextId: string | null;
  /** An invoice with a payment typed by hand that looks like this one: same amount, within a week. */
  readonly typedOn: string | null;
}
export function recordedParts(
  payment: BankPayment,
  ids: readonly string[],
  invoices: readonly Pick<BankInvoice, 'id' | 'number' | 'label' | 'entries'>[],
): RecordedParts {
  const ownIds = new Set(ids);
  const used = new Set<string>();
  const parts: { invoiceId: string; number: string; cents: number }[] = [];
  let typedOn: string | null = null;
  for (const { id: invoiceId, number: plain, label, entries } of invoices) {
    const number = label ?? plain;
    for (const { id, kind, amountCents, happenedOn } of entries)
      if (ownIds.has(id)) {
        used.add(id);
        parts.push({ invoiceId, number, cents: amountCents ?? 0 });
      } else if (
        kind === 'payment' &&
        amountCents === payment.cents &&
        happenedOn >= shiftDays(payment.day, -7) &&
        happenedOn <= shiftDays(payment.day, 7)
      )
        typedOn ??= number;
  }
  return {
    parts,
    leftCents: payment.cents - parts.reduce((sum, part) => sum + part.cents, 0),
    nextId: ids.find((id) => !used.has(id)) ?? null,
    typedOn: parts.length > 0 ? null : typedOn,
  };
}
