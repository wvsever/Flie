/**
 * Reading a supplier's structured invoice on the administrator's device (BC38, ADR 0080): the UBL
 * 2.1 Invoice and CreditNote that Peppol BIS Billing 3.0 uses. The file is parsed in the browser
 * and never sent; only the facts the office confirms are. Reading one is not validating it: Flie
 * does not check the file against the format's rules.
 */
import { readIban } from './e-invoice-rules';
import { readCompanyNumber } from './withholding-check-rules';

export interface SupplierInvoiceFile {
  readonly kind: 'invoice' | 'credit-note';
  readonly number: string;
  readonly issuedOn: string;
  readonly dueOn: string;
  readonly supplierName: string;
  /** Ten digits, or null when the file holds no Belgian company number for the supplier. */
  readonly companyNumber: string | null;
  /** Null when the file's amount is missing or can't be recorded, such as a negative one. */
  readonly netCents: number | null;
  readonly vatCents: number | null;
  /** Whom it is addressed to, for the office to compare; not recorded. */
  readonly customerName: string;
  readonly customerNumber: string;
  /** What art. 5, § 1, of royal decree no. 1 asks and this file does not show. */
  readonly missing: readonly MissingParticular[];
  /** Net plus VAT is not the total the file states. */
  readonly totalsDiffer: boolean;
  /** The amount asked is not the total, for example after an advance; in euro cents. */
  readonly payableCents: number | null;
  /** The account to pay to, for a payment file (ADR 0179); shown and never recorded. */
  readonly iban: string | null;
  /** The reference the supplier asks to pay with; empty when the file has none. */
  readonly paymentReference: string;
  readonly lines: readonly InvoiceFileLine[];
}

/** One line as the file states it, to compare with an order (BC13); never recorded. */
export interface InvoiceFileLine {
  readonly name: string;
  /** Below zero for a correction; null when missing or finer than an order can hold. */
  readonly quantityThousandths: number | null;
  /** UN/ECE Recommendation 20 or 21; empty when the file has none. */
  readonly unitCode: string;
}

export type MissingParticular =
  | 'number'
  | 'date'
  | 'supplier'
  | 'supplier-vat-number'
  | 'customer'
  | 'customer-vat-number'
  | 'description'
  | 'amounts'
  | 'earlier-invoice';

export type FileProblem = 'not-xml' | 'not-an-invoice' | 'not-euro' | 'too-large';

/** Attached PDFs travel inside the file, so it can be large. */
export const INVOICE_FILE_MAX_BYTES = 25 * 1024 * 1024;

const CBC = 'urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2';
const CAC = 'urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2';
const ROOTS: Readonly<Record<string, SupplierInvoiceFile['kind']>> = {
  'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2 Invoice': 'invoice',
  'urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2 CreditNote': 'credit-note',
};

/** Direct children only: a file repeats names such as ID and Name at many levels. */
const children = (parent: Element | null, namespace: string, name: string): Element[] =>
  [...(parent?.children ?? [])].filter(
    (child) => child.namespaceURI === namespace && child.localName === name,
  );

/** The element at a path of aggregate names, or null. */
const at = (parent: Element | null, ...path: string[]): Element | null =>
  path.reduce<Element | null>((from, name) => children(from, CAC, name)[0] ?? null, parent);

const text = (parent: Element | null, name: string): string =>
  (children(parent, CBC, name)[0]?.textContent ?? '').trim().replace(/\s+/g, ' ');

/** "1234.5" → 123450; null for anything the record can't hold. Longer decimals must be zeros. */
function cents(value: string): number | null {
  const match = /^(\d{1,9})(?:\.(\d{1,2})0*)?$/.exec(value);
  if (match === null) return null;
  return Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
}

/** "2.5" → 2500, "-1" → -1000; null for more than three decimals or too large a number. */
function thousandths(value: string): number | null {
  const match = /^(-?)(\d{1,7})(?:\.(\d{1,3})0*)?$/.exec(value);
  if (match === null) return null;
  const amount = Number(match[2]) * 1000 + Number((match[3] ?? '').padEnd(3, '0'));
  return match[1] === '-' && amount !== 0 ? -amount : amount;
}

const day = (value: string): string => (/^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '');

interface Party {
  readonly name: string;
  readonly address: string;
  /** As the file shows it: the VAT number, or else the legal registration. */
  readonly vatNumber: string;
  readonly companyNumber: string | null;
}

function readParty(party: Element | null): Party {
  const vatNumber =
    children(party, CAC, 'PartyTaxScheme')
      .filter((scheme) => ['', 'VAT'].includes(text(at(scheme, 'TaxScheme'), 'ID')))
      .map((scheme) => text(scheme, 'CompanyID'))
      .find((number) => number !== '') ?? '';
  const legal = at(party, 'PartyLegalEntity');
  const candidates = [vatNumber, text(legal, 'CompanyID'), text(party, 'EndpointID')];
  const address = at(party, 'PostalAddress');
  return {
    name: text(legal, 'RegistrationName') || text(at(party, 'PartyName'), 'Name'),
    address: [text(address, 'StreetName'), text(address, 'PostalZone'), text(address, 'CityName')]
      .filter((part) => part !== '')
      .join(', '),
    vatNumber,
    companyNumber: candidates.map(readCompanyNumber).find((number) => number !== null) ?? null,
  };
}

/** Some providers pass on the envelope a document travelled in; the invoice is inside it. */
const unwrapped = (root: Element): Element =>
  root.localName === 'StandardBusinessDocument'
    ? ([...root.children].find(
        (child) => `${child.namespaceURI ?? ''} ${child.localName}` in ROOTS,
      ) ?? root)
    : root;

export function readInvoiceFile(
  xml: string,
): { readonly file: SupplierInvoiceFile } | { readonly problem: FileProblem } {
  // Neither format uses a document type; one could make a small file expand without end.
  if (/<!DOCTYPE/i.test(xml)) return { problem: 'not-xml' };
  const parsed = new DOMParser().parseFromString(xml, 'application/xml');
  if (parsed.getElementsByTagName('parsererror').length > 0) return { problem: 'not-xml' };
  const root = unwrapped(parsed.documentElement);
  const kind = ROOTS[`${root.namespaceURI ?? ''} ${root.localName}`];
  if (kind === undefined) return { problem: 'not-an-invoice' };
  const currency = text(root, 'DocumentCurrencyCode');
  if (currency !== 'EUR') return { problem: 'not-euro' };

  const supplier = readParty(at(root, 'AccountingSupplierParty', 'Party'));
  const customer = readParty(at(root, 'AccountingCustomerParty', 'Party'));
  const totals = at(root, 'LegalMonetaryTotal');
  const netCents = cents(text(totals, 'TaxExclusiveAmount'));
  const totalCents = cents(text(totals, 'TaxInclusiveAmount'));
  const payableCents = cents(text(totals, 'PayableAmount'));
  // A second total may state the VAT in another currency.
  const vatCents =
    children(root, CAC, 'TaxTotal')
      .flatMap((total) => children(total, CBC, 'TaxAmount'))
      .filter((amount) => (amount.getAttribute('currencyID') ?? 'EUR') === 'EUR')
      .map((amount) => cents(amount.textContent.trim()))
      .find((amount) => amount !== null) ?? null;
  const lines = children(root, CAC, kind === 'invoice' ? 'InvoiceLine' : 'CreditNoteLine');
  // The first way to pay that names an account; a file may list several.
  const means = children(root, CAC, 'PaymentMeans');
  const paid =
    means.find((one) => readIban(text(at(one, 'PayeeFinancialAccount'), 'ID')) !== null) ?? null;
  const number = text(root, 'ID');
  const issuedOn = day(text(root, 'IssueDate'));
  const described = lines.every((line) => {
    const item = at(line, 'Item');
    return text(item, 'Name') !== '' || text(item, 'Description') !== '';
  });
  const checks: readonly [MissingParticular, boolean][] = [
    ['number', number !== ''],
    ['date', issuedOn !== ''],
    ['supplier', supplier.name !== '' && supplier.address !== ''],
    ['supplier-vat-number', supplier.vatNumber !== ''],
    ['customer', customer.name !== '' && customer.address !== ''],
    ['customer-vat-number', customer.vatNumber !== ''],
    ['description', lines.length > 0 && described],
    ['amounts', netCents !== null && vatCents !== null],
    [
      'earlier-invoice',
      kind === 'invoice' ||
        text(at(root, 'BillingReference', 'InvoiceDocumentReference'), 'ID') !== '',
    ],
  ];
  return {
    file: {
      kind,
      number,
      issuedOn,
      dueOn: day(text(root, 'DueDate') || text(at(root, 'PaymentMeans'), 'PaymentDueDate')),
      supplierName: supplier.name,
      companyNumber: supplier.companyNumber,
      netCents,
      vatCents,
      customerName: customer.name,
      customerNumber: customer.vatNumber,
      missing: checks.filter(([, there]) => !there).map(([what]) => what),
      totalsDiffer:
        netCents !== null &&
        vatCents !== null &&
        totalCents !== null &&
        netCents + vatCents !== totalCents,
      payableCents: payableCents !== null && payableCents !== totalCents ? payableCents : null,
      iban: readIban(text(at(paid, 'PayeeFinancialAccount'), 'ID')),
      paymentReference: text(paid, 'PaymentID'),
      lines: lines.map((line) => {
        const quantity = kind === 'invoice' ? 'InvoicedQuantity' : 'CreditedQuantity';
        const item = at(line, 'Item');
        return {
          name: text(item, 'Name') || text(item, 'Description'),
          quantityThousandths: thousandths(text(line, quantity)),
          unitCode: children(line, CBC, quantity)[0]?.getAttribute('unitCode') ?? '',
        };
      }),
    },
  };
}
