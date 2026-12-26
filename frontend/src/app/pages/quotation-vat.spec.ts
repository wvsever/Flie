import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { TaxCode } from '../api/models';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { QuotationVat } from './quotation-vat';

// BC10, ADR 0174: the VAT suggestion on a draft quotation. Synthetic lines and codes.
const code = (id: string, rateBasisPoints: number): TaxCode => ({
  id,
  label: `${String(rateBasisPoints / 100)}%`,
  rateBasisPoints,
  invoiceNote: null,
  active: true,
  version: 1,
});
const LINES = [
  { id: 'l1', description: 'Classroom roof', taxCodeId: 't21' },
  { id: 'l2', description: 'Old gymnasium', taxCodeId: 't21' },
];

const render = async (codes: TaxCode[]) => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(QuotationVat);
  fixture.componentRef.setInput('lines', LINES);
  fixture.componentRef.setInput('codes', codes);
  const chosen: Readonly<Record<string, string>>[] = [];
  fixture.componentInstance.codesChosen.subscribe((each) => chosen.push(each));
  await settle(fixture);
  const element = fixture.nativeElement as HTMLElement;
  const enter = async (id: string, value: string): Promise<void> => {
    const select = must(element.querySelector<HTMLSelectElement>(`#${id}`));
    select.value = value;
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
  };
  const button = () => must(element.querySelector<HTMLButtonElement>('button[type="submit"]'));
  return { fixture, element, enter, button, chosen };
};

const school = async (page: Awaited<ReturnType<typeof render>>): Promise<void> => {
  await page.enter('vat-customer', 'other');
  await page.enter('vat-job', 'special');
  await page.enter('vat-special', 'school');
  await page.enter('vat-work', 'works');
};

describe('QuotationVat', () => {
  it('puts the suggested codes on the lines and leaves an unclear line alone', async () => {
    const page = await render([code('t21', 2100), code('t6', 600)]);
    expect(page.button().disabled).toBe(true);
    await school(page);
    await page.enter('quote-vat-work-1', 'demolition');
    expect(page.element.querySelector('[data-vat-line="2"] strong')).toBeNull();
    page.button().click();
    expect(page.chosen).toEqual([{ l1: 't6' }]);
    expect(page.element.querySelector('[role="status"]')?.textContent.trim()).toBe('');
    page.fixture.componentRef.setInput('lines', [{ ...LINES[0], taxCodeId: 't6' }, LINES[1]]);
    await settle(page.fixture);
    expect(page.element.querySelector('[role="status"]')?.textContent.trim()).not.toBe('');
  });

  it('keeps a code the office picks until an answer changes', async () => {
    const page = await render([code('t21', 2100), code('t6', 600), code('t6b', 600)]);
    await school(page);
    await page.enter('quote-vat-code-0', 't6b');
    await page.enter('quote-vat-code-1', '');
    page.button().click();
    expect(page.chosen).toEqual([{ l1: 't6b' }]);
    await page.enter('vat-customer', 'end-user');
    page.button().click();
    expect(page.chosen[1]).toEqual({ l1: 't6', l2: 't6' });
  });

  it('says when the company has no code at the rate', async () => {
    const page = await render([code('t21', 2100)]);
    await school(page);
    expect(page.element.querySelectorAll('[data-vat-no-code]')).toHaveLength(2);
    expect(page.button().disabled).toBe(true);
  });
});
