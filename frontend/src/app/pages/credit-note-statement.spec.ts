import { vatPaybackStatement } from './credit-note-statement';

// BC10, royal decree no. 4, art. 4, § 1, 3°. Synthetic amounts.
type Detail = Parameters<typeof vatPaybackStatement>[0];
const detail = (
  kind: 'invoice' | 'credit-note',
  ...lines: { taxRateBasisPoints: number; netCents: number }[]
): Detail => ({ invoice: { kind }, lines }) as unknown as Detail;
const AT_21 = { taxRateBasisPoints: 2100, netCents: -10_000 };
const AT_0 = { taxRateBasisPoints: 0, netCents: -10_000 };

describe('vatPaybackStatement', () => {
  it('stands on a credit note that gives VAT back, in the decree’s words', () => {
    expect(vatPaybackStatement(detail('credit-note', AT_0, AT_21), 'nl')).toBe(
      'Btw terug te storten aan de Staat in de mate waarin ze oorspronkelijk in aftrek werd gebracht',
    );
    expect(vatPaybackStatement(detail('credit-note', AT_21), 'fr')).toBe(
      "T.V.A. à reverser à l'Etat dans la mesure où elle a été initialement déduite",
    );
  });

  it('gives both languages to an office that works in English', () => {
    const both = vatPaybackStatement(detail('credit-note', AT_21), 'en');
    expect(both).toContain('Btw terug te storten');
    expect(both).toContain('T.V.A. à reverser');
  });

  it('stays off an invoice and off a credit note without VAT', () => {
    expect(vatPaybackStatement(detail('invoice', AT_21), 'nl')).toBeNull();
    expect(vatPaybackStatement(detail('credit-note', AT_0), 'nl')).toBeNull();
    expect(vatPaybackStatement(detail('credit-note'), 'nl')).toBeNull();
  });
});
