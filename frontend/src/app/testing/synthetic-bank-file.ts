/** Made-up bank statements for tests (BC66): no bank, account or person exists. */

const field = (text: string, width: number): string => text.padEnd(width).slice(0, width);
const digits = (number: number, width: number): string => String(number).padStart(width, '0');
const amount = (cents: number): string => `${digits(cents, 14)}0`;

interface Movement {
  readonly lines: readonly string[];
  readonly cents: number;
  readonly credit: boolean;
  readonly detail: number;
}
/** Records 21 and 23 of one movement. */
export function codaMovement({
  sequence = 1,
  detail = 0,
  cents,
  credit = true,
  type = '0',
  payer = '',
  text = '',
  structured = '',
  reference = 'SYNTHREF',
}: {
  sequence?: number;
  detail?: number;
  cents: number;
  credit?: boolean;
  type?: string;
  payer?: string;
  text?: string;
  structured?: string;
  reference?: string;
}): Movement {
  const name = `${digits(sequence, 4)}${digits(detail, 4)}`;
  const first = [
    `21${name}${field(reference, 21)}${credit ? '0' : '1'}${amount(cents)}011226`,
    `${type}0150000`,
    structured === '' ? `0${field(text, 53)}` : `1${field(structured, 53)}`,
    `01122600101 0`,
  ].join('');
  const third = `23${name}${field('', 37)}${field(payer, 35)}${field('', 43)}0 0`;
  return { lines: [first, third], cents, credit, detail };
}

export function codaFile(movements: readonly Movement[]): string {
  const sum = (credit: boolean): number =>
    movements
      .filter((move) => move.credit === credit && move.detail === 0)
      .reduce((total, { cents }) => total + cents, 0);
  return [
    `${field('0000001122600005', 127)}2`,
    `12001${field('', 34)}EUR0${amount(0)}011226${field('Company Example', 61)}001`,
    ...movements.flatMap(({ lines }) => lines),
    `8001${field('', 37)}0${amount(sum(true))}011226${field('', 64)}0`,
    `9${field('', 15)}${digits(movements.length * 2 + 2, 6)}${amount(sum(false))}${amount(sum(true))}${field('', 75)}2`,
  ].join('\n');
}

interface CamtDetail {
  readonly cents: number;
  readonly payer?: string;
  readonly text?: string;
  readonly reference?: string;
}
interface CamtEntry extends CamtDetail {
  readonly indicator?: 'CRDT' | 'DBIT';
  readonly status?: 'BOOK' | 'PDNG';
  readonly reversal?: boolean;
  readonly parts?: readonly CamtDetail[];
}
const euros = (cents: number): string => `<Amt Ccy="EUR">${(cents / 100).toFixed(2)}</Amt>`;

/** A camt.053 statement; versions before 08 write the status and the payer more simply. */
export function camtFile(version: string, entries: readonly CamtEntry[]): string {
  const old = version < '08';
  const detail = (
    { cents, payer, text, reference }: CamtDetail,
    own: boolean,
    party: string,
  ): string => {
    const name = `<Nm>${payer ?? ''}</Nm>`;
    return [
      '<TxDtls>',
      own ? euros(cents) : '',
      payer === undefined
        ? ''
        : `<RltdPties><${party}>${old ? name : `<Pty>${name}</Pty>`}</${party}></RltdPties>`,
      '<RmtInf>',
      text === undefined ? '' : `<Ustrd>${text}</Ustrd>`,
      reference === undefined
        ? ''
        : `<Strd><CdtrRefInf><Ref>${reference}</Ref></CdtrRefInf></Strd>`,
      '</RmtInf></TxDtls>',
    ].join('');
  };
  const entry = (one: CamtEntry): string => {
    const status = one.status ?? 'BOOK';
    return [
      `<Ntry>${euros(one.cents)}<CdtDbtInd>${one.indicator ?? 'CRDT'}</CdtDbtInd>`,
      one.reversal === true ? '<RvslInd>true</RvslInd>' : '',
      `<Sts>${old ? status : `<Cd>${status}</Cd>`}</Sts><BookgDt><Dt>2026-12-01</Dt></BookgDt>`,
      '<NtryDtls>',
      ...(one.parts ?? [one]).map((part) =>
        detail(part, one.parts !== undefined, one.indicator === 'DBIT' ? 'Cdtr' : 'Dbtr'),
      ),
      '</NtryDtls></Ntry>',
    ].join('');
  };
  return [
    `<?xml version="1.0"?><Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.${version}">`,
    '<BkToCstmrStmt><Stmt><Id>SYNTH-1</Id>',
    ...entries.map(entry),
    '</Stmt></BkToCstmrStmt></Document>',
  ].join('');
}

/** A CSV export of no bank in particular: a title above the column names, semicolons, quotes. */
export function csvFile(
  rows: readonly (readonly string[])[],
  header: readonly string[] = [
    'Boekingsdatum',
    'Bedrag',
    'Naam tegenpartij',
    'Rekening tegenpartij',
    'Mededeling',
  ],
): string {
  const line = (cells: readonly string[]): string =>
    cells.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(';');
  return ['Verrichtingen (synthetic);;', '', line(header), ...rows.map(line)].join('\r\n');
}
