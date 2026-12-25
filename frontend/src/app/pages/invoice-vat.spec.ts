import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { InvoiceDetail, InvoiceLine, TaxCode } from '../api/models';
import { must } from '../testing/must';
import { premiumInvoice } from '../testing/premium-invoice';
import { settle } from '../testing/settle';
import { InvoiceVat, type VatConfirmed } from './invoice-vat';

const code = (id: string, label: string, rateBasisPoints: number): TaxCode => ({
  id,
  label,
  rateBasisPoints,
  invoiceNote: null,
  active: true,
  version: 1,
});
const CODES = [code('t21', '21%', 2100), code('t6', '6%', 600), code('t0', 'Btw verlegd', 0)];
const RENOVATION: InvoiceLine['vat'] = {
  treatment: 'renovation',
  rulesVersion: 1,
  confirmedAt: new Date().toISOString(),
};

function invoice(
  over: Partial<InvoiceDetail['invoice']> = {},
  vat: InvoiceLine['vat'] = null,
): InvoiceDetail {
  const detail = premiumInvoice(400_000, 100_000);
  return {
    ...detail,
    invoice: { ...detail.invoice, state: 'draft', number: null, ...over },
    lines: detail.lines.map((line) => ({ ...line, taxCodeId: 't6', vat })),
  };
}

async function render(detail: InvoiceDetail, codes: readonly TaxCode[] = CODES) {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(InvoiceVat);
  fixture.componentRef.setInput('detail', detail);
  fixture.componentRef.setInput('codes', codes);
  const sent: VatConfirmed[] = [];
  fixture.componentInstance.confirmedLines.subscribe((confirmed) => sent.push(confirmed));
  await settle(fixture);
  const element = fixture.nativeElement as HTMLElement;
  const control = (id: string) =>
    must(element.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`), id);
  return {
    element,
    sent,
    control,
    enter: async (id: string, value: string) => {
      const target = control(id);
      target.value = value;
      target.dispatchEvent(new Event(target.tagName === 'SELECT' ? 'change' : 'input'));
      await settle(fixture);
    },
    reason: (line: string) =>
      must(element.querySelector(`[data-vat-line="${line}"] [data-vat-reason]`)).textContent,
    confirm: () => must(element.querySelector<HTMLButtonElement>('button[type=submit]')),
  };
}

describe('InvoiceVat (BC10, ADR 0165)', () => {
  it('suggests per line from the answers and confirms only what is chosen, not the answers', async () => {
    const page = await render(invoice());
    expect(page.confirm().disabled).toBe(true);
    await page.enter('vat-customer', 'end-user');
    await page.enter('vat-job', 'existing-home');
    await page.enter('vat-year', '1990');
    await page.enter('vat-use', 'private');
    await page.enter('vat-work', 'works');
    await page.enter('vat-work-l2', 'outside');
    expect(page.reason('l1')).toContain('Suggested: 6%, home of at least ten years.');
    expect(page.reason('l2')).toContain('Suggested: 21%, the normal rate.');
    page.confirm().click();
    expect(page.sent).toEqual([
      {
        rulesVersion: 2,
        lines: [
          { lineId: 'l1', treatment: 'renovation', taxCodeId: 't6' },
          { lineId: 'l2', treatment: 'normal', taxCodeId: 't21' },
        ],
      },
    ]);
  });

  it('asks a customer who files returns nothing about the building', async () => {
    const page = await render(invoice());
    await page.enter('vat-customer', 'returns');
    await page.enter('vat-work', 'works');
    expect(page.element.querySelector('#vat-job')).toBeNull();
    expect(page.control('vat-treatment-l1').value).toBe('reverse-charge');
    expect(page.control('vat-code-l1').value).toBe('t0');
  });

  it('lets the office choose otherwise, and says when a tax code is missing', async () => {
    const page = await render(invoice(), CODES.slice(0, 1));
    await page.enter('vat-customer', 'other');
    await page.enter('vat-job', 'special');
    await page.enter('vat-work', 'works');
    // Which building it is comes first.
    expect(page.reason('l1')).not.toContain('Suggested');
    expect(page.control('vat-treatment-l1').value).toBe('');
    await page.enter('vat-treatment-l1', 'normal');
    await page.enter('vat-treatment-l2', 'rebuild');
    expect(page.control('vat-code-l1').value).toBe('t21');
    expect(page.element.querySelector('[data-vat-no-code]')?.textContent).toContain('of 6%');
    expect(page.confirm().disabled).toBe(true);
  });

  it('suggests 12% for a new home let for social housing, and names what the office owes', async () => {
    const page = await render(invoice(), [...CODES, code('t12', '12%', 1200)]);
    await page.enter('vat-customer', 'end-user');
    await page.enter('vat-job', 'special');
    await page.enter('vat-work', 'works');
    expect(page.element.querySelector('#vat-use')).toBeNull();
    await page.enter('vat-special', 'letting');
    expect(page.element.querySelector('#vat-special-help')?.textContent).toContain('fifteenth');
    await page.enter('vat-use', 'private');
    expect(page.control('vat-treatment-l1').value).toBe('');
    expect(page.element.querySelector('#vat-year')).not.toBeNull();
    page.control('vat-not-occupied').click();
    await page.enter('vat-work', 'works');
    expect(page.element.querySelector('#vat-year')).toBeNull();
    expect(page.control('vat-treatment-l1').value).toBe('social-letting');
    expect(page.control('vat-code-l1').value).toBe('t12');
    expect(page.element.querySelector('[data-vat-letting]')?.textContent).toContain('110/1');
  });

  it('starts from what was confirmed before', async () => {
    const page = await render(invoice({}, RENOVATION));
    expect(page.control('vat-customer').value).toBe('end-user');
    // An old care building is confirmed as the same treatment, so this is asked again.
    expect(page.control('vat-job').value).toBe('');
    expect(page.control('vat-treatment-l1').value).toBe('renovation');
    expect(page.element.querySelector('[data-vat-confirmed]')?.textContent).toContain(
      '6%, home of at least ten years, confirmed on',
    );
  });

  it('starts from the last invoice to this customer until a line here is confirmed', async () => {
    const vatBefore: InvoiceDetail['vatBefore'] = {
      number: '2026-0003',
      issuedOn: '2026-11-30',
      treatments: ['normal', 'renovation'],
    };
    const page = await render({ ...invoice(), vatBefore });
    expect(page.control('vat-customer').value).toBe('end-user');
    // The building and the work can differ, so nothing is suggested or confirmed yet.
    expect(page.control('vat-job').value).toBe('');
    expect(page.control('vat-treatment-l1').value).toBe('');
    expect(page.confirm().disabled).toBe(true);
    expect(page.element.querySelector('[data-vat-before]')?.textContent).toContain('2026-0003');
    TestBed.resetTestingModule();
    const confirmed = await render({ ...invoice({}, RENOVATION), vatBefore });
    expect(confirmed.element.querySelector('[data-vat-before]')).toBeNull();
    TestBed.resetTestingModule();
    // The normal rate alone says nothing about the customer.
    const plain = await render({
      ...invoice(),
      vatBefore: { ...vatBefore, treatments: ['normal'] },
    });
    expect(plain.element.querySelector('[data-vat-before]')).toBeNull();
  });

  it('asks again for a treatment confirmed in an earlier year', async () => {
    const page = await render(
      invoice(
        {},
        { treatment: 'renovation', rulesVersion: 1, confirmedAt: '2020-12-01T09:00:00Z' },
      ),
    );
    expect(page.element.querySelector('[data-vat-earlier]')).not.toBeNull();
    expect(page.control('vat-treatment-l1').value).toBe('');
    expect(page.confirm().disabled).toBe(true);
  });

  it('drops a choice made by hand when an answer changes, and asks the use for a heat pump', async () => {
    const page = await render(invoice());
    await page.enter('vat-customer', 'end-user');
    await page.enter('vat-job', 'new-home');
    await page.enter('vat-work', 'works');
    expect(page.element.querySelector('#vat-use')).toBeNull();
    await page.enter('vat-treatment-l1', 'renovation');
    await page.enter('vat-work', 'heat-pump');
    expect(page.control('vat-treatment-l1').value).toBe('');
    await page.enter('vat-use', 'private');
    expect(page.control('vat-treatment-l1').value).toBe('heat-pump');
  });

  it('only shows the treatment of an issued invoice, and nothing when none was confirmed', async () => {
    const issued = await render(invoice({ state: 'issued' }, RENOVATION), []);
    expect(issued.element.querySelector('form')).toBeNull();
    expect(issued.element.textContent).toContain('1. Work 1: 6%, home of at least ten years');
    TestBed.resetTestingModule();
    const older = await render(invoice({ state: 'issued' }), []);
    expect(older.element.querySelector('[data-invoice-vat]')).toBeNull();
  });
});
