/**
 * Reading a bank's CSV export on the administrator's device (BC66, ADR 0178). Banks agree on no
 * layout, so Flie proposes a column for each fact from its name and the office confirms them; it
 * claims to know no bank's file. A value that can be read in two ways is refused, never guessed.
 * Pure functions.
 */
import { readCsvRows } from '../shared/csv-rows';
import { isRealDay, nameTwins, tidy, type BankPayment } from './bank-file-rules';

export interface BankTable {
  readonly header: readonly string[];
  readonly rows: readonly (readonly string[])[];
}
export const CSV_FIELDS = [
  'day',
  'amount',
  'payer',
  'text',
  'moreText',
  'currency',
  'status',
] as const;
export type CsvField = (typeof CSV_FIELDS)[number];
/** The place of each fact's column; null when the file has none. */
export type CsvColumns = Readonly<Record<CsvField, number | null>>;

export type CsvProblem = 'damaged' | 'not-euro' | 'columns' | 'csv-day' | 'csv-amount';
export type CsvPayments =
  | {
      readonly payments: readonly BankPayment[];
      readonly skipped: number;
      /** No amount is negative: the column may hold money that went out as well. */
      readonly unsigned: boolean;
    }
  | { readonly problem: CsvProblem; readonly value?: string };

const plain = (name: string): string =>
  name
    .normalize('NFD')
    .replace(/\p{Mark}/gu, '')
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ')
    .trim()
    .toLowerCase();

/** Names a column may have in Dutch, French or English, likeliest first. */
const NAMES: Readonly<Record<CsvField, readonly RegExp[]>> = {
  day: [
    /^(boekingsdatum|boekdatum|date (de )?comptabilisation|date comptable|booking date)$/,
    /^(datum|date)$/,
    /^(uitvoeringsdatum|date d ?execution|date d ?operation|transaction date)$/,
    /\b(datum|date)\b|datum$/,
  ],
  amount: [
    /^(bedrag|montant|amount)$/,
    /^(bedrag|montant|amount) (in |en )?(eur|euro)$/,
    /^(credit|bij|creditbedrag|montant credit|credit amount)$/,
    /\b(bedrag|montant|amount)\b/,
  ],
  payer: [
    /^(naam|nom|name)\b.*(tegenpartij|contrepartie|counterparty)/,
    /(tegenpartij|contrepartie|counterparty).*\b(naam|nom|name)$/,
    /^(tegenpartij|contrepartie|counterparty|opdrachtgever|donneur d ?ordre|payer)$/,
  ],
  text: [
    /^(vrije |free )?(mededeling|mededelingen|communication|communications|message)( libre)?$/,
    /mededeling|communication|message/,
    /^(omschrijving|libelle|description|details)$/,
  ],
  moreText: [
    /^(gestructureerde|structured) |structuree/,
    /mededeling|communication|message/,
    /^(omschrijving|libelle|description|details)$/,
  ],
  currency: [/^(munt|munteenheid|devise|monnaie|currency|valuta)( \w+)?$/],
  status: [/^(status|statut)$/],
};
const ACCOUNT = /rekening|compte|account|iban|bic/;

/** The columns by their names; what no name tells stays null for the office to choose. */
export function proposeColumns({ header, rows }: BankTable): CsvColumns {
  const names = header.map(plain);
  const taken = new Set<number>();
  const find = (field: CsvField): number | null => {
    for (const pattern of NAMES[field]) {
      const found = names.findIndex(
        (name, column) =>
          !taken.has(column) &&
          pattern.test(name) &&
          !(field === 'payer' && ACCOUNT.test(name)) &&
          // "Valuta" can also be the head of a day.
          !(field === 'currency' && !rows.every((row) => /^([A-Z]{3})?$/.test(cell(row, column)))),
      );
      if (found >= 0) {
        taken.add(found);
        return found;
      }
    }
    return null;
  };
  return {
    day: find('day'),
    amount: find('amount'),
    payer: find('payer'),
    text: find('text'),
    moreText: find('moreText'),
    currency: find('currency'),
    status: find('status'),
  };
}

const cell = (row: readonly string[], column: number | null): string =>
  column === null ? '' : tidy(row[column] ?? '');
const filled = (row: readonly string[]): boolean => row.some((value) => value.trim() !== '');

/** Account numbers are not shown, whichever column they stand in. */
export const withoutAccounts = (text: string): string =>
  text.replace(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b/g, '…');

/**
 * The table in a file, below what a bank may write above it. Null when there is none, or when no
 * column is named as a day or an amount.
 */
export function readTable(text: string): BankTable | null {
  let best: { table: BankTable; known: number } | null = null;
  for (const separator of [';', ',', '\t']) {
    const rows = readCsvRows(text, separator);
    // Column names hold no days and no amounts; what stands above them is shorter.
    const heads = rows
      .slice(0, 30)
      .map((row, index) => ({ row, index }))
      .filter(
        ({ row }) =>
          row.filter((value) => value.trim() !== '').length >= 3 &&
          !row.some((value) => /^\s*[+-]?\d[\d\s.,/:-]*$/.test(value)),
      )
      .map(({ row, index }) => {
        const table = { header: row.map(tidy), rows: rows.slice(index + 1).filter(filled) };
        const { day, amount } = proposeColumns(table);
        return { table, known: Number(day !== null) + Number(amount !== null) };
      });
    for (const head of heads)
      if (head.table.rows.length > 0 && head.known > (best?.known ?? 0)) best = head;
  }
  return best?.table ?? null;
}

/** Day first, as Belgian banks write it, or the year first. */
function csvDay(value: string): string | null {
  const text = value.replace(/[ T]\d{1,2}:\d{2}.*$/, '');
  const first = /^(\d{1,2})([/.-])(\d{1,2})\2(\d{4})$/.exec(text);
  const day =
    first === null
      ? text.replace(/^(\d{4})\/(\d{2})\/(\d{2})$/, '$1-$2-$3')
      : `${first[4] ?? ''}-${(first[3] ?? '').padStart(2, '0')}-${(first[1] ?? '').padStart(2, '0')}`;
  return isRealDay(day) ? day : null;
}

const bare = (value: string): string => value.replace(/\s|€|EUR/g, '').replace(/^(.*)-$/, '-$1');

/**
 * Which mark comes before the cents, over the whole column; null when the values disagree or none
 * tells. "1.250" alone may be a thousand or one and a quarter.
 */
function decimalMark(values: readonly string[]): '.' | ',' | null {
  const told = new Set<string>();
  let unclear = false;
  for (const value of values) {
    const marks: readonly string[] = value.match(/[.,]/g) ?? [];
    const last = marks.at(-1);
    if (last === undefined) continue;
    const other = last === ',' ? '.' : ',';
    if (marks.includes(other)) told.add(last);
    else if (marks.length > 1) told.add(other);
    else if (/[.,]\d{3}$/.test(value)) unclear = true;
    else told.add(last);
  }
  if (told.size > 1 || (told.size === 0 && unclear)) return null;
  return told.has('.') ? '.' : ',';
}

function csvCents(value: string, mark: '.' | ','): number | null {
  const [cents, group] = mark === ',' ? [',', '\\.'] : ['\\.', ','];
  const match = new RegExp(
    `^([+-]?)(\\d{1,3}(?:${group}\\d{3})+|\\d{1,12})(?:${cents}(\\d{1,2})0*)?$`,
  ).exec(value);
  if (match === null) return null;
  const whole = Number((match[2] ?? '').replace(/[.,]/g, ''));
  const total = whole * 100 + Number((match[3] ?? '').padEnd(2, '0'));
  if (!Number.isSafeInteger(total)) return null;
  return match[1] === '-' ? -total : total;
}

/** A transfer that the bank refused, called back or has not made yet. */
const NOT_BOOKED = /geweiger|refus|rejet|reject|wacht|attente|pending|annul|cancel/;

/** The money that came in, by the columns the office confirmed. */
export function readCsvPayments(table: BankTable, columns: CsvColumns): CsvPayments {
  if (columns.day === null || columns.amount === null) return { problem: 'columns' };
  const width = table.header.length;
  // A separator inside a text without quotes moves every column after it.
  if (table.rows.some((row) => filled(row.slice(width)))) return { problem: 'damaged' };
  const rows = table.rows.filter(
    (row) => cell(row, columns.day) !== '' && cell(row, columns.amount) !== '',
  );
  const amounts = rows.map((row) => bare(cell(row, columns.amount)));
  const mark = decimalMark(amounts);
  if (mark === null)
    return { problem: 'csv-amount', value: amounts.find((one) => /[.,]/.test(one)) };
  const payments: BankPayment[] = [];
  let skipped = 0;
  let unsigned = true;
  for (const [index, row] of rows.entries()) {
    const cents = csvCents(amounts[index] ?? '', mark);
    if (cents === null)
      return { problem: 'csv-amount', value: withoutAccounts(cell(row, columns.amount)) };
    if (cents < 0) unsigned = false;
    if (cents <= 0) continue;
    if (columns.currency !== null && !/^(EUR|€)?$/i.test(cell(row, columns.currency)))
      return { problem: 'not-euro' };
    if (NOT_BOOKED.test(plain(cell(row, columns.status)))) {
      skipped += 1;
      continue;
    }
    const day = csvDay(cell(row, columns.day));
    if (day === null) return { problem: 'csv-day', value: withoutAccounts(cell(row, columns.day)) };
    const payer = withoutAccounts(cell(row, columns.payer));
    const text = [
      ...new Set([columns.text, columns.moreText].map((one) => withoutAccounts(cell(row, one)))),
    ]
      .filter((one) => one !== '')
      .join(' · ');
    // A CSV file has no reference of the bank that holds for every bank, so the facts name it.
    payments.push({
      key: ['csv', day, String(cents), payer, text].join('|'),
      day,
      cents,
      payer,
      text,
    });
  }
  return { payments: nameTwins(payments), skipped, unsigned };
}
