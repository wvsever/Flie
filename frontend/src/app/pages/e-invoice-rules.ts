/**
 * The structured file of an invoice or credit note (BC38, ADR 0092): UBL 2.1 as Peppol BIS Billing
 * 3.0 describes it (`legal-sources/peppol-bis-billing-3.html`), written on the administrator's
 * device. Flie sends it to nobody. What the file needs and the invoice does not hold is listed;
 * nothing is filled in by guessing. Only between two parties with a Belgian company number.
 *
 * It follows the format's rules as read, and is not a validation: the format's own checker, which
 * the company's access point runs, decides.
 */
import type { InvoiceDetail, InvoiceLine } from '../api/models';
import type { Language } from '../i18n/messages';
import { vatPaybackStatement } from './credit-note-statement';
import { lineNet, plainAmount, plainQuantity, taxOn } from './invoice-rules';
import { readCompanyNumber } from './withholding-check-rules';

/** UN/ECE Recommendation 20 codes, and 21 with an X in front, for the units Flie offers. */
const UNIT_CODES: Readonly<Record<string, string>> = {
  piece: 'H87',
  metre: 'MTR',
  'square-metre': 'MTK',
  'cubic-metre': 'MTQ',
  kilogram: 'KGM',
  tonne: 'TNE',
  litre: 'LTR',
  bag: 'XBG',
  roll: 'XRO',
  box: 'XBX',
  pack: 'XPK',
  hour: 'HUR',
  day: 'DAY',
  'lump-sum': 'LS',
};
/** What an administrator can say a unit typed by hand means. */
export const KNOWN_UNITS: readonly string[] = Object.keys(UNIT_CODES);

/** Why a line has no VAT: the customer owes it, or the supply is exempt. */
export type ZeroReason = 'reverse-charge' | 'exempt';
export const ZERO_REASONS: readonly ZeroReason[] = ['reverse-charge', 'exempt'];

export interface EInvoiceChoices {
  /** Used only when the invoice holds no reference of the customer. */
  readonly buyerReference: string;
  /** The public contract's reference (BT-12); empty leaves it out. */
  readonly contractReference: string;
  /** Per unit typed by hand, one of `KNOWN_UNITS`. */
  readonly units: Readonly<Record<string, string>>;
  /** Per `zeroKey` of a 0% line. */
  readonly zeroReasons: Readonly<Record<string, ZeroReason>>;
}

export type EInvoiceProblem =
  | 'seller'
  | 'seller-number'
  | 'customer'
  | 'customer-number'
  | 'due-date'
  | 'lines'
  | 'buyer-reference'
  | 'unit'
  | 'zero-reason'
  | 'exempt-statement'
  | 'totals';

/** The seller as an issued invoice holds it, or as the settings would put on a draft. */
export interface EInvoiceSeller {
  readonly sellerName: string | null;
  readonly sellerAddress: string | null;
  readonly sellerVatNumber: string | null;
  readonly sellerBankAccount: string | null;
}

const filled = (value: string | null | undefined): value is string => (value ?? '').trim() !== '';

/** 0% lines that share a tax label and a printed statement share one reason. */
export const zeroKey = (line: Pick<InvoiceLine, 'taxLabel' | 'taxNote'>): string =>
  JSON.stringify([line.taxLabel, line.taxNote ?? '']);

export const isZeroRated = (line: Pick<InvoiceLine, 'taxRateBasisPoints'>): boolean =>
  line.taxRateBasisPoints === 0;

/** A 0% line whose reason the office did not confirm as its VAT treatment (ADR 0165). */
export const needsZeroReason = (line: Pick<InvoiceLine, 'taxRateBasisPoints' | 'vat'>): boolean =>
  isZeroRated(line) && line.vat?.treatment !== 'reverse-charge';

/** The units on the invoice that were typed by hand, once each. */
export const typedUnits = (lines: readonly Pick<InvoiceLine, 'unit'>[]): string[] => [
  ...new Set(lines.map((line) => line.unit).filter((unit) => !Object.hasOwn(UNIT_CODES, unit))),
];

/** Other codes suppliers use for a plain piece: one, each, article and piece. */
const PIECES = ['C62', 'EA', 'NAR', 'PCE'];

/** The unit of an order that a code on a received invoice stands for; null when Flie has none. */
export function unitOfCode(code: string): string | null {
  if (PIECES.includes(code)) return 'piece';
  return Object.entries(UNIT_CODES).find(([, known]) => known === code)?.[0] ?? null;
}

function unitCode(unit: string, choices: EInvoiceChoices): string | null {
  const meant = Object.hasOwn(UNIT_CODES, unit) ? unit : (choices.units[unit] ?? '');
  return Object.hasOwn(UNIT_CODES, meant) ? (UNIT_CODES[meant] ?? null) : null;
}

/** An IBAN without spaces when its check digits are right, or null. */
export function readIban(raw: string | null): string | null {
  const iban = (raw ?? '').replace(/\s/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return null;
  const digits = `${iban.slice(4)}${iban.slice(0, 4)}`.replace(/[A-Z]/g, (letter) =>
    parseInt(letter, 36).toString(),
  );
  return BigInt(digits) % 97n === 1n ? iban : null;
}

export interface FileAddress {
  readonly street: string;
  readonly postalCode: string;
  readonly city: string;
}

/**
 * An address typed as text. "Street 1, 1000 Brussels", on one line or more, is split; anything
 * else goes into the file as one street line, so nothing typed is lost.
 */
export function readAddress(raw: string): FileAddress {
  const parts = raw
    .split(/[\n,]/)
    .map((part) => part.trim().replace(/\s+/g, ' '))
    .filter((part) => part !== '');
  const last = /^(?:B(?:E)?-?\s?)?(\d{4}) (\D+)$/.exec(parts.at(-1) ?? '');
  if (parts.length < 2 || last === null)
    return { street: parts.join(', '), postalCode: '', city: '' };
  return {
    street: parts.slice(0, -1).join(', '),
    postalCode: last[1] ?? '',
    city: last[2] ?? '',
  };
}

interface VatGroup {
  readonly category: 'S' | 'AE' | 'E';
  readonly rate: number;
  readonly statements: readonly string[];
  readonly netCents: number;
  readonly taxCents: number;
}

const categoryOf = (line: InvoiceLine, choices: EInvoiceChoices): VatGroup['category'] | null => {
  if (!isZeroRated(line)) return 'S';
  if (line.vat?.treatment === 'reverse-charge') return 'AE';
  const reason = choices.zeroReasons[zeroKey(line)];
  return reason === undefined ? null : reason === 'exempt' ? 'E' : 'AE';
};

/** One group per category and rate, on amounts that already have the document's sign. */
function vatGroups(
  lines: readonly InvoiceLine[],
  sign: 1 | -1,
  choices: EInvoiceChoices,
): VatGroup[] {
  const groups = new Map<
    string,
    { category: VatGroup['category']; rate: number; statements: string[]; net: number }
  >();
  for (const line of lines) {
    const category = categoryOf(line, choices);
    if (category === null) continue;
    const key = `${category} ${String(line.taxRateBasisPoints)}`;
    const group = groups.get(key) ?? {
      category,
      rate: line.taxRateBasisPoints,
      statements: [],
      net: 0,
    };
    group.net += sign * line.netCents;
    if (filled(line.taxNote) && !group.statements.includes(line.taxNote.trim()))
      group.statements.push(line.taxNote.trim());
    groups.set(key, group);
  }
  return [...groups.values()].map((group) => ({
    category: group.category,
    rate: group.rate,
    statements: group.statements,
    netCents: group.net,
    taxCents: taxOn(group.net, group.rate),
  }));
}

/** The issued invoice's own copy of the seller, or the settings a draft would be issued with. */
export const sellerOf = (
  detail: InvoiceDetail,
  settings: EInvoiceSeller | null,
): EInvoiceSeller | null => (detail.invoice.state === 'issued' ? detail.invoice : settings);

/** What the file still needs, in the order a person fills it in. */
export function eInvoiceProblems(
  detail: InvoiceDetail,
  settings: EInvoiceSeller | null,
  choices: EInvoiceChoices,
): EInvoiceProblem[] {
  const { invoice, lines } = detail;
  const seller = sellerOf(detail, settings);
  const sign = invoice.kind === 'credit-note' ? -1 : 1;
  const zeroRated = lines.filter(isZeroRated);
  const groups = vatGroups(lines, sign, choices);
  const net = lines.reduce((sum, line) => sum + line.netCents, 0);
  const tax = groups.reduce((sum, group) => sum + group.taxCents, 0);
  const checks: readonly [EInvoiceProblem, boolean][] = [
    ['seller', filled(seller?.sellerName) && filled(seller.sellerAddress)],
    ['seller-number', readCompanyNumber(seller?.sellerVatNumber ?? '') !== null],
    ['customer', filled(invoice.billToName) && filled(invoice.billToAddress)],
    ['customer-number', readCompanyNumber(invoice.billToVatNumber ?? '') !== null],
    // Only an invoice that asks for money needs one (BR-CO-25).
    [
      'due-date',
      invoice.kind === 'credit-note' ||
        net + tax <= 0 ||
        (invoice.state === 'issued' ? invoice.dueOn : invoice.paymentTermDays) !== null,
    ],
    ['lines', lines.length > 0 && lines.every((line) => filled(line.description))],
    ['buyer-reference', filled(invoice.customerReference) || filled(choices.buyerReference)],
    ['unit', lines.every((line) => unitCode(line.unit, choices) !== null)],
    ['zero-reason', zeroRated.every((line) => categoryOf(line, choices) !== null)],
    [
      'exempt-statement',
      groups.every((group) => group.category !== 'E' || group.statements.length > 0),
    ],
    // The file states what was issued or nothing: its amounts are worked out again here.
    [
      'totals',
      lines.every(
        (line) => lineNet(line.quantityThousandths, line.unitPriceCents) === line.netCents,
      ) &&
        (invoice.state !== 'issued' ||
          zeroRated.some((line) => categoryOf(line, choices) === null) ||
          (invoice.netCents === net && invoice.taxCents === sign * tax)),
    ],
  ];
  return checks.filter(([, fine]) => !fine).map(([problem]) => problem);
}

/** Text for XML: characters XML 1.0 has no place for are dropped, the rest is escaped. */
const escape = (value: string): string =>
  Array.from(value)
    .filter((character) => {
      const code = character.codePointAt(0) ?? 0;
      return (
        code === 0x9 ||
        code === 0xa ||
        code === 0xd ||
        (code >= 0x20 && code <= 0xd7ff) ||
        (code >= 0xe000 && code <= 0xfffd) ||
        code >= 0x10000
      );
    })
    .join('')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** A basic element; an empty one is left out, as the format allows none (R008). */
const basic = (name: string, value: string, attributes = ''): string =>
  value.trim() === '' ? '' : `<cbc:${name}${attributes}>${escape(value.trim())}</cbc:${name}>`;
const group = (name: string, ...content: readonly string[]): string =>
  `<cac:${name}>${content.join('')}</cac:${name}>`;
const amount = (name: string, cents: number): string =>
  basic(name, plainAmount(cents), ' currencyID="EUR"');
const VAT = group('TaxScheme', basic('ID', 'VAT'));

function party(name: string, address: string, companyNumber: string): string {
  const { street, postalCode, city } = readAddress(address);
  return group(
    'Party',
    basic('EndpointID', companyNumber, ' schemeID="0208"'),
    group('PartyName', basic('Name', name)),
    group(
      'PostalAddress',
      basic('StreetName', street),
      basic('CityName', city),
      basic('PostalZone', postalCode),
      group('Country', basic('IdentificationCode', 'BE')),
    ),
    group('PartyTaxScheme', basic('CompanyID', `BE${companyNumber}`), VAT),
    group(
      'PartyLegalEntity',
      basic('RegistrationName', name),
      basic('CompanyID', companyNumber, ' schemeID="0208"'),
    ),
  );
}

const reference = (number: string, issuedOn: string | null): string =>
  group(
    'BillingReference',
    group('InvoiceDocumentReference', basic('ID', number), basic('IssueDate', issuedOn ?? '')),
  );

/**
 * The file of an issued invoice or credit note, or null while anything is missing. Credit notes
 * carry positive amounts in this format, while Flie keeps their lines negated.
 */
export function eInvoiceXml(
  detail: InvoiceDetail,
  choices: EInvoiceChoices,
  language: Language,
): string | null {
  const { invoice, lines } = detail;
  const seller = readCompanyNumber(invoice.sellerVatNumber ?? '');
  const customer = readCompanyNumber(invoice.billToVatNumber ?? '');
  if (
    invoice.number === null ||
    invoice.issuedOn === null ||
    seller === null ||
    customer === null ||
    eInvoiceProblems(detail, null, choices).length > 0
  )
    return null;
  const isCredit = invoice.kind === 'credit-note';
  const root = isCredit ? 'CreditNote' : 'Invoice';
  const sign = isCredit ? -1 : 1;
  const groups = vatGroups(lines, sign, choices);
  const netCents = groups.reduce((sum, each) => sum + each.netCents, 0);
  const taxCents = groups.reduce((sum, each) => sum + each.taxCents, 0);
  // The format takes one note, and no statement on a rate above 0% anywhere else (R002, BR-S-10).
  const note = [
    invoice.note ?? '',
    vatPaybackStatement(detail, language) ?? '',
    ...groups.filter((each) => each.category === 'S').flatMap((each) => each.statements),
  ]
    .map((text) => text.trim())
    .filter((text) => text !== '')
    .join('\n');
  const iban = readIban(invoice.sellerBankAccount);
  const references =
    detail.credited !== null && detail.credited.invoice.number !== null
      ? [reference(detail.credited.invoice.number, detail.credited.invoice.issuedOn)]
      : detail.earlierDocuments.map((each) => reference(each.number, each.issuedOn));

  const body = [
    basic(
      'CustomizationID',
      'urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0',
    ),
    basic('ProfileID', 'urn:fdc:peppol.eu:2017:poacc:billing:01:1.0'),
    basic('ID', invoice.number),
    basic('IssueDate', invoice.issuedOn),
    isCredit ? '' : basic('DueDate', invoice.dueOn ?? ''),
    basic(isCredit ? 'CreditNoteTypeCode' : 'InvoiceTypeCode', isCredit ? '381' : '380'),
    basic('Note', note),
    basic('DocumentCurrencyCode', 'EUR'),
    basic(
      'BuyerReference',
      filled(invoice.customerReference) ? invoice.customerReference : choices.buyerReference,
    ),
    ...references,
    filled(choices.contractReference)
      ? group('ContractDocumentReference', basic('ID', choices.contractReference.trim()))
      : '',
    group(
      'AccountingSupplierParty',
      party(invoice.sellerName ?? '', invoice.sellerAddress ?? '', seller),
    ),
    group('AccountingCustomerParty', party(invoice.billToName, invoice.billToAddress, customer)),
    // 30 is a credit transfer; a credit note asks for no payment.
    isCredit || iban === null
      ? ''
      : group(
          'PaymentMeans',
          basic('PaymentMeansCode', '30'),
          basic('PaymentID', invoice.number),
          group('PayeeFinancialAccount', basic('ID', iban)),
        ),
    group(
      'TaxTotal',
      amount('TaxAmount', taxCents),
      ...groups.map((each) =>
        group(
          'TaxSubtotal',
          amount('TaxableAmount', each.netCents),
          amount('TaxAmount', each.taxCents),
          group(
            'TaxCategory',
            basic('ID', each.category),
            basic('Percent', plainAmount(each.rate)),
            each.category === 'AE' ? basic('TaxExemptionReasonCode', 'VATEX-EU-AE') : '',
            each.category === 'S' ? '' : basic('TaxExemptionReason', each.statements.join('\n')),
            VAT,
          ),
        ),
      ),
    ),
    group(
      'LegalMonetaryTotal',
      amount('LineExtensionAmount', netCents),
      amount('TaxExclusiveAmount', netCents),
      amount('TaxInclusiveAmount', netCents + taxCents),
      amount('PayableAmount', netCents + taxCents),
    ),
    ...lines.map((line, index) => {
      // A price is never negative in this format (BR-27): a discount is a negative quantity.
      const quantity = sign * line.quantityThousandths * (line.unitPriceCents < 0 ? -1 : 1);
      return group(
        isCredit ? 'CreditNoteLine' : 'InvoiceLine',
        basic('ID', String(index + 1)),
        basic(
          isCredit ? 'CreditedQuantity' : 'InvoicedQuantity',
          plainQuantity(quantity),
          ` unitCode="${unitCode(line.unit, choices) ?? ''}"`,
        ),
        amount('LineExtensionAmount', sign * line.netCents),
        group(
          'Item',
          basic('Name', line.description),
          group(
            'ClassifiedTaxCategory',
            basic('ID', categoryOf(line, choices) ?? ''),
            basic('Percent', plainAmount(line.taxRateBasisPoints)),
            VAT,
          ),
        ),
        group('Price', amount('PriceAmount', Math.abs(line.unitPriceCents))),
      );
    }),
  ];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<${root} xmlns="urn:oasis:names:specification:ubl:schema:xsd:${root}-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">`,
    ...body.filter((part) => part !== ''),
    `</${root}>`,
    '',
  ].join('\n');
}
