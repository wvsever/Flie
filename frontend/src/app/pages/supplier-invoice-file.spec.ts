import { syntheticUbl } from '../testing/synthetic-ubl';
import { readInvoiceFile, type SupplierInvoiceFile } from './supplier-invoice-file';

const read = (options: Parameters<typeof syntheticUbl>[0] = {}): SupplierInvoiceFile => {
  const result = readInvoiceFile(syntheticUbl(options));
  if ('problem' in result) throw new Error(result.problem);
  return result.file;
};

describe('reading a supplier’s UBL file (BC38, ADR 0080)', () => {
  it('takes the invoice out of the envelope it travelled in', () => {
    const [head = '', ...rest] = syntheticUbl({}).split('?>');
    const wrapped = `${head}?><sh:StandardBusinessDocument xmlns:sh="http://www.unece.org/cefact/namespaces/StandardBusinessDocumentHeader"><sh:StandardBusinessDocumentHeader/>${rest.join('?>')}</sh:StandardBusinessDocument>`;
    expect(readInvoiceFile(wrapped)).toEqual({ file: read() });
    expect(readInvoiceFile('<StandardBusinessDocument/>')).toEqual({ problem: 'not-an-invoice' });
  });

  it('takes the main facts and finds nothing missing in a complete one', () => {
    expect(read()).toEqual({
      kind: 'invoice',
      number: 'SYNTH-UBL-1',
      issuedOn: '2026-12-01',
      dueOn: '2026-12-31',
      supplierName: 'Roofing Example (synthetic)',
      companyNumber: '0876543270',
      netCents: 100_000,
      vatCents: 21_000,
      customerName: 'Builders Example (synthetic)',
      customerNumber: 'BE0123456749',
      missing: [],
      totalsDiffer: false,
      payableCents: null,
      iban: null,
      paymentReference: '',
      lines: [{ name: 'Synthetic roof work', quantityThousandths: null, unitCode: '' }],
    });
  });

  it('reads the quantity of each line, also of a credit note', () => {
    const line = (kind: 'Invoice' | 'CreditNote', quantity: string) =>
      read({
        kind,
        replace: [
          [
            '<cbc:ID>1</cbc:ID><cac:Item>',
            `<cbc:ID>1</cbc:ID><cbc:${kind === 'Invoice' ? 'Invoiced' : 'Credited'}Quantity unitCode="MTR">${quantity}</cbc:${kind === 'Invoice' ? 'Invoiced' : 'Credited'}Quantity><cac:Item>`,
          ],
        ],
      }).lines[0];
    expect(line('Invoice', '2.5000')).toEqual({
      name: 'Synthetic roof work',
      quantityThousandths: 2500,
      unitCode: 'MTR',
    });
    expect(line('Invoice', '-1')?.quantityThousandths).toBe(-1000);
    expect(line('Invoice', '0.0001')?.quantityThousandths).toBeNull();
    expect(line('CreditNote', '3')?.quantityThousandths).toBe(3000);
  });

  it('names what the file leaves out', () => {
    const missing = (...replace: [string, string][]): readonly string[] =>
      read({ replace }).missing;
    expect(missing(['<cbc:CompanyID>BE0123456749</cbc:CompanyID>', ''])).toEqual([
      'customer-vat-number',
    ]);
    expect(missing(['<cbc:Name>Synthetic roof work</cbc:Name>', ''])).toEqual(['description']);
    expect(missing(['>1000<', '>-1000<'])).toEqual(['amounts']);
    expect(read({ kind: 'CreditNote' })).toMatchObject({
      kind: 'credit-note',
      missing: ['earlier-invoice'],
    });
  });

  it('says when the totals do not add up or another amount is asked', () => {
    expect(read({ replace: [['>1000<', '>900<']] }).totalsDiffer).toBe(true);
    expect(
      read({
        replace: [
          ['PayableAmount currencyID="EUR">1210.00', 'PayableAmount currencyID="EUR">710.00'],
        ],
      }).payableCents,
    ).toBe(71_000);
  });

  it('reads the VAT in euro when the file also states another currency', () => {
    const other =
      '<cac:TaxTotal><cbc:TaxAmount currencyID="USD">9.99</cbc:TaxAmount></cac:TaxTotal>';
    expect(read({ replace: [['<cac:TaxTotal>', `${other}<cac:TaxTotal>`]] }).vatCents).toBe(21_000);
  });

  it.each([
    ['not-xml', 'plain text'],
    ['not-xml', syntheticUbl().replace('?>', '?><!DOCTYPE Invoice [<!ENTITY a "b">]>')],
    ['not-an-invoice', '<Invoice/>'],
    ['not-euro', syntheticUbl().replace('>EUR<', '>USD<')],
  ])('refuses a file it cannot use: %s', (problem, xml) => {
    expect(readInvoiceFile(xml)).toEqual({ problem });
  });
});
