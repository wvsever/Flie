import { TestBed } from '@angular/core/testing';
import type { InvoiceDetail, InvoiceLine, VatTreatment } from '../api/models';
import { InvoicePrint } from './invoice-print';
import { inPlaceOfTax, statementsFor } from './invoice-statements';

// BC10, BC38: royal decree no. 1, arts. 5 and 20; royal decree no. 20, table A, heading XXXI.
const line = (
  taxLabel: string,
  taxRateBasisPoints: number,
  taxNote: string | null = null,
  netCents = 100_000,
  treatment: VatTreatment | null = null,
): InvoiceLine =>
  ({
    id: taxLabel,
    kind: 'fixed',
    description: 'Roof (synthetic)',
    quantityThousandths: 1000,
    unit: 'lump-sum',
    unitPriceCents: netCents,
    netCents,
    taxLabel,
    taxRateBasisPoints,
    taxNote,
    vat:
      treatment === null
        ? null
        : { treatment, rulesVersion: 1, confirmedAt: '2026-12-24T09:00:00Z' },
  }) as unknown as InvoiceLine;

describe('inPlaceOfTax', () => {
  it('reads reverse charge from the label or the statement, and gives the decree’s words', () => {
    expect(inPlaceOfTax(line('Verlegd', 0), 'nl')).toBe('Btw verlegd');
    expect(inPlaceOfTax(line('0%', 0, 'Autoliquidation'), 'fr')).toBe('Autoliquidation');
    expect(inPlaceOfTax(line('Reverse charge', 0), 'en')).toBe('Btw verlegd / Autoliquidation');
    expect(inPlaceOfTax(line('0%', 0, 'Te voldoen door de medecontractant'), 'nl')).toBe(
      'Btw verlegd',
    );
    expect(inPlaceOfTax(line('0 %', 0, 'Régime particulier de la franchise de taxe'), 'fr')).toBe(
      'Régime particulier de la franchise de taxe',
    );
  });

  it('leaves an exemption and every rate above 0% alone', () => {
    expect(inPlaceOfTax(line('Vrijgesteld', 0, 'Vrijgesteld, art. 44'), 'nl')).toBeNull();
    expect(inPlaceOfTax(line('Btw verlegd', 2100), 'nl')).toBeNull();
  });
});

describe('statementsFor', () => {
  const ids = (lines: InvoiceLine[], note: string | null = null): string[] =>
    statementsFor(lines, note, 'nl').map(({ id }) => id);

  it('offers the words for reverse charge and for 6%, until the note holds them', () => {
    const lines = [line('Btw verlegd', 0), line('6%', 600)];
    const [reverse, renovation] = statementsFor(lines, null, 'nl');
    expect(reverse?.words[0]).toMatch(/^Verlegging van heffing\. Bij gebrek aan/);
    expect(renovation?.words[0]).toMatch(/^Btw-tarief: Bij gebrek aan/);
    expect(ids(lines, `Bedankt.\n${reverse?.words[0] ?? ''}`)).toEqual(['renovation']);
    expect(ids([line('21%', 2100), line('Vrijgesteld', 0)])).toEqual([]);
  });

  it('follows the treatment the office confirmed (ADR 0165)', () => {
    const at = (treatment: VatTreatment, rate: number) => line('Code', rate, null, 100, treatment);
    expect(inPlaceOfTax(at('reverse-charge', 0), 'nl')).toBe('Btw verlegd');
    expect(ids([at('reverse-charge', 0)])).toEqual(['reverse-charge']);
    expect(ids([at('renovation', 600)])).toEqual(['renovation']);
    for (const none of ['rebuild', 'education', 'social-housing'] as const)
      expect(ids([at(none, 600)])).toEqual([]);
    for (const none of ['public-housing', 'social-letting'] as const)
      expect(ids([at(none, 1200)])).toEqual([]);
    const [adapted] = statementsFor([at('adapted-home', 600)], null, 'nl');
    expect(adapted?.id).toBe('adapted-home');
    expect(adapted?.words[0]).toContain('rubriek XXXII, § 1, 1°');
    const [complex] = statementsFor([at('disability-housing', 600)], null, 'fr');
    expect(complex?.id).toBe('disability-housing');
    expect(complex?.words[0]).toContain("complexes d'habitation");
    expect(ids([at('adapted-home', 600)], adapted?.words[0])).toEqual([]);
    const [pump] = statementsFor([at('heat-pump', 600)], null, 'nl');
    expect(pump?.id).toBe('heat-pump');
    expect(pump?.words[0]).toContain('minder dan tien jaar voorafgaat');
    expect(pump?.words[0]).toContain('de onder (2) en (3) bedoelde voorwaarden');
  });

  it('gives words that fit in the note of an invoice', () => {
    const all = statementsFor([line('Btw verlegd', 0), line('6%', 600)], null, 'en');
    expect(all.map(({ words }) => words.length)).toEqual([2, 2]);
    for (const { words } of all) for (const text of words) expect(text.length).toBeLessThan(1000);
  });
});

describe('InvoicePrint', () => {
  function print(...lines: InvoiceLine[]): string {
    const fixture = TestBed.createComponent(InvoicePrint);
    const detail = {
      invoice: { kind: 'invoice', state: 'draft', billToName: 'Client', billToAddress: '' },
      lines,
      project: { label: 'Yard', contractValueCents: null, previousProgressCents: 0 },
      credited: null,
      earlierDocuments: [],
      vatBefore: null,
    } as unknown as InvoiceDetail;
    fixture.componentRef.setInput('detail', {
      ...detail,
      invoice: {
        ...detail.invoice,
        number: null,
        issuedOn: null,
        dueOn: null,
        paymentTermDays: null,
        netCents: null,
        taxCents: null,
        grossCents: null,
        note: null,
        customerReference: null,
        billToVatNumber: null,
      },
    });
    fixture.detectChanges();
    return (fixture.nativeElement as HTMLElement).textContent.replace(/\s+/g, ' ');
  }

  it('prints no rate and no VAT amount on a reverse-charge invoice (art. 20, § 3)', () => {
    const text = print(line('0% btw verlegd', 0, 'Btw verlegd'));
    expect(text).toContain('Btw verlegd / Autoliquidation: €1,000.00');
    expect(text).toContain('Total excluding tax');
    expect(text).not.toContain('0%');
    expect(text).not.toContain('€0.00');
    expect(text).not.toContain('Total including tax');
  });

  it('keeps the rate and the VAT of the other lines on a mixed invoice', () => {
    const text = print(line('Btw verlegd', 0), line('Normal', 2100, null, 50_000));
    expect(text).toContain('Normal (21%) on €500.00');
    expect(text).toContain('€105.00');
    expect(text).toContain('€1,605.00');
    expect(text).not.toContain('(0%)');
  });

  it('prints another 0% line with its rate, as before', () => {
    expect(print(line('Exempt', 0, 'Exempt, art. 44'))).toContain('Exempt (0%) on €1,000.00');
  });
});
