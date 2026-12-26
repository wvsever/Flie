import type {
  EInvoiceDocument,
  DocumentAnswer,
  EInvoiceProvider,
  InboxAnswer,
  SendAnswer,
  StatusAnswer,
} from '../../application/e-invoice-ports';

const SUPPLIER = '0876543270';
const element = (name: string, value: string, attributes = ''): string =>
  `<cbc:${name}${attributes}>${value}</cbc:${name}>`;
const euro = (name: string, amount: string): string => element(name, amount, ' currencyID="EUR"');

/** An invented document of a supplier, with only what the received-invoice page reads. */
function document(
  root: 'Invoice' | 'CreditNote',
  number: string,
  net: string,
  vat: string,
): string {
  const total = (Number(net) + Number(vat)).toFixed(2);
  const party = (role: string, name: string, vatNumber: string): string =>
    `<cac:${role}><cac:Party><cac:PostalAddress>${element('StreetName', '1 Example Street')}` +
    `${element('CityName', 'Exampletown')}${element('PostalZone', '9999')}</cac:PostalAddress>` +
    `<cac:PartyTaxScheme>${element('CompanyID', vatNumber)}<cac:TaxScheme>` +
    `${element('ID', 'VAT')}</cac:TaxScheme></cac:PartyTaxScheme><cac:PartyLegalEntity>` +
    `${element('RegistrationName', name)}</cac:PartyLegalEntity></cac:Party></cac:${role}>`;
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<${root} xmlns="urn:oasis:names:specification:ubl:schema:xsd:${root}-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">`,
    element('ID', number),
    element('IssueDate', '2026-12-01'),
    root === 'Invoice' ? element('DueDate', '2026-12-31') : '',
    element('DocumentCurrencyCode', 'EUR'),
    root === 'Invoice'
      ? ''
      : `<cac:BillingReference><cac:InvoiceDocumentReference>${element('ID', 'MOCK-2026-1')}</cac:InvoiceDocumentReference></cac:BillingReference>`,
    party('AccountingSupplierParty', 'Mock Supplier Example (synthetic)', `BE${SUPPLIER}`),
    party('AccountingCustomerParty', 'Builders Example (synthetic)', 'BE0999999922'),
    `<cac:TaxTotal>${euro('TaxAmount', vat)}</cac:TaxTotal>`,
    `<cac:LegalMonetaryTotal>${euro('TaxExclusiveAmount', net)}${euro('TaxInclusiveAmount', total)}${euro('PayableAmount', total)}</cac:LegalMonetaryTotal>`,
    `<cac:${root}Line><cac:Item>${element('Name', 'Example material')}</cac:Item></cac:${root}Line>`,
    `</${root}>`,
  ].join('\n');
}

/** The first two are the same invoice, delivered twice. */
const INBOX: Readonly<Record<string, string>> = {
  'mock-in-1': document('Invoice', 'MOCK-2026-1', '400.00', '84.00'),
  'mock-in-2': document('Invoice', 'MOCK-2026-1', '400.00', '84.00'),
  'mock-in-3': document('CreditNote', 'MOCK-2026-2', '100.00', '21.00'),
};

/** Sends that got no answer the first time; the second try succeeds, as after an outage. */
const interrupted = new Set<string>();

/**
 * A Peppol provider that sends nothing (BC38, ADR 0184), for local development and tests only. A
 * word in the buyer's reference picks the answer: MOCK-REJECT, MOCK-UNKNOWN (the customer is not
 * on the network), MOCK-OUTAGE (no answer the first time) or MOCK-RETURNED (taken, then refused).
 */
export const mockEInvoiceProvider: EInvoiceProvider = {
  name: 'mock',
  label: 'Mock',
  kind: 'mock',
  test: false,
  repeatSafe: true,
  asks: true,
  receives: true,
  done: () => Promise.resolve(),
  send({ idempotencyKey, xml }: EInvoiceDocument): Promise<SendAnswer> {
    const reference = /<cbc:BuyerReference>([^<]*)</.exec(xml)?.[1] ?? '';
    if (reference.includes('MOCK-REJECT'))
      return Promise.resolve({ ok: false, reason: 'rejected' });
    if (reference.includes('MOCK-UNKNOWN'))
      return Promise.resolve({ ok: false, reason: 'unknown-receiver' });
    if (reference.includes('MOCK-OUTAGE') && !interrupted.has(idempotencyKey)) {
      interrupted.add(idempotencyKey);
      return Promise.resolve({ ok: false, reason: 'unavailable' });
    }
    const outcome = reference.includes('MOCK-RETURNED') ? 'returned' : 'delivered';
    return Promise.resolve({ ok: true, reference: `mock-${outcome}-${idempotencyKey}` });
  },
  status(reference: string): Promise<StatusAnswer> {
    return Promise.resolve({
      ok: true,
      state: reference.startsWith('mock-returned-') ? 'refused' : 'delivered',
    });
  },
  inbox(): Promise<InboxAnswer> {
    return Promise.resolve({
      ok: true,
      documents: Object.keys(INBOX).map((reference) => ({
        reference,
        sender: SUPPLIER,
        receivedOn: '2026-12-02',
      })),
    });
  },
  document(reference: string): Promise<DocumentAnswer> {
    const xml = Object.hasOwn(INBOX, reference) ? INBOX[reference] : undefined;
    return Promise.resolve(
      xml === undefined ? { ok: false, reason: 'not-found' } : { ok: true, xml },
    );
  },
};
