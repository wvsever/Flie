import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import type { InvoiceDetail } from '../api/models';
import { must } from '../testing/must';
import { premiumInvoice, premiumRecord } from '../testing/premium-invoice';
import { settle } from '../testing/settle';
import type { PremiumContent, PremiumRecord } from './premium-rules';
import { PremiumSheetPage } from './premium-sheet';

const SHEET = '/api/v1/invoices/i1/premium-sheet';

async function render(record: PremiumRecord, detail: InvoiceDetail = premiumInvoice(400_000)) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ id: 'i1' }) } },
      },
    ],
  });
  const fixture = TestBed.createComponent(PremiumSheetPage);
  const http = TestBed.inject(HttpTestingController);
  fixture.detectChanges();
  http.expectOne('/api/v1/invoices/i1').flush(detail);
  http.expectOne(SHEET).flush(record);
  http.expectOne('/api/v1/invoices').flush({ invoices: [], taxCodes: [], settings: null });
  await settle(fixture);
  const element = fixture.nativeElement as HTMLElement;
  const control = (id: string) =>
    must(element.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`), id);
  return {
    fixture,
    http,
    element,
    control,
    advice: () => must(element.querySelector('[data-premium-notes]')).textContent,
    enter: async (id: string, value: string) => {
      const target = control(id);
      target.value = value;
      target.dispatchEvent(new Event(target.tagName === 'SELECT' ? 'change' : 'input'));
      await settle(fixture);
    },
    button: (name: string) =>
      must(
        [...element.querySelectorAll('button')].find((b) => b.textContent.trim() === name),
        name,
      ),
  };
}

describe('PremiumSheetPage (BC17, ADR 0088)', () => {
  it('starts with the project’s only site and offers what Flie holds', async () => {
    const page = await render(premiumRecord('flanders'));
    expect(page.control('premium-site').value).toBe('s1');
    expect(page.advice()).toContain('No invoice line is marked for a premium yet.');
    page.button('Use 20 Nov 2026, from the work order “Fit the windows”').click();
    await settle(page.fixture);
    expect(page.control('premium-done').value).toBe('2026-11-20');
  });

  it('follows the advice while typing, keeps a half-typed number and saves the facts', async () => {
    const page = await render(premiumRecord('flanders'));
    await page.enter('premium-kind-l1', 'wall-outside');
    expect(page.advice()).toContain('Rd or R value');
    await page.enter('premium-l1-rd', '3,');
    expect(page.control('premium-l1-rd').value).toBe('3,');
    page.button('Save sheet').click();
    await settle(page.fixture);
    page.http.expectNone(SHEET);
    expect(page.element.textContent).toContain('Type a number for “Rd or R value (m²K/W)”');

    await page.enter('premium-l1-rd', '2,5');
    expect(page.advice()).toContain('is below 3, the lowest value the region accepts');
    await page.enter('premium-l1-rd', '3,1');
    expect(page.advice()).not.toContain('Rd or R value');
    page.button('Save sheet').click();
    const saved = page.http.expectOne({ url: SHEET, method: 'PUT' });
    const body = saved.request.body as PremiumRecord['sheet'];
    expect(body).toMatchObject({
      version: 0,
      worksiteId: 's1',
      lines: { l1: { kind: 'wall-outside', values: { rd: '3.1' } } },
    });
    saved.flush({ ...body, version: 1 });
    await settle(page.fixture);
    expect(page.element.textContent).toContain('Sheet saved.');
  });

  it('puts the chosen photo and the form’s own declarations on the sheet', async () => {
    const page = await render(premiumRecord('flanders'));
    await page.enter('premium-kind-l1', 'glazing');
    await page.enter('premium-l1-photo', 'o1/f1');
    const sheet = must(page.element.querySelector('[data-premium-draft]'));
    expect(must(sheet.querySelector('img')).getAttribute('src')).toBe(
      '/api/v1/work-orders/o1/photos/f1',
    );
    expect(sheet.textContent).toContain('Attest van de aannemer over ramen of deuren');
    expect(sheet.textContent).toContain('dat de beglazing niet is geplaatst in een veranda');
  });

  it('offers recorded certificate numbers and prints the number without the name (ADR 0211)', async () => {
    const record = premiumRecord('flanders');
    const certificates = [
      { number: 'DEMO-1', label: 'Walls', workerName: 'Sam (synthetic)', validUntil: null },
      {
        number: 'DEMO-2',
        label: 'Pumps',
        workerName: 'Ines (synthetic)',
        validUntil: '2027-01-31',
      },
    ];
    const page = await render({ ...record, sources: { ...record.sources, certificates } });
    await page.enter('premium-kind-l1', 'wall-inside');
    expect(page.control('premium-l1-certificateNumber').getAttribute('list')).toBe(
      'premium-certificates',
    );
    const options = [...page.element.querySelectorAll('#premium-certificates option')];
    expect(options.map((option) => option.textContent.trim())).toEqual([
      'Sam (synthetic), Walls',
      'Ines (synthetic), Pumps, valid until 31 Jan 2027',
    ]);
    await page.enter('premium-l1-certificateNumber', 'DEMO-2');
    const sheet = must(page.element.querySelector('[data-premium-draft]')).textContent;
    expect(sheet).toContain('DEMO-2');
    expect(sheet).not.toContain('Ines');
  });

  it('suggests no certificate while the company does not use them', async () => {
    const page = await render(premiumRecord('flanders'));
    await page.enter('premium-kind-l1', 'wall-inside');
    expect(page.control('premium-l1-certificateNumber').getAttribute('list')).toBeNull();
    expect(page.element.textContent).not.toContain('recorded certificate');
  });

  it('keeps an issued sheet word for word and only offers it once saved', async () => {
    const record = premiumRecord('flanders');
    const old: PremiumContent = {
      title: 'Older sheet',
      sections: [
        { heading: 'Roof', rows: [{ label: 'Rd', value: '4' }], texts: ['As it was'], photo: null },
      ],
    };
    const page = await render({
      ...record,
      sheet: {
        ...record.sheet,
        version: 4,
        worksiteId: 's1',
        lines: { l1: { kind: 'electrical', values: {} } },
      },
      statements: [{ id: 'k1', rulesVersion: 1, content: old, issuedAt: '2026-12-01T09:00:00Z' }],
    });
    expect(must(page.element.querySelector('[data-statement="k1"]')).textContent).toContain(
      'As it was',
    );
    await page.enter('premium-l1-inspectedOn', '2026-11-25');
    expect(page.button('Keep as issued').disabled).toBe(true);
    page.button('Save sheet').click();
    const saved = page.http.expectOne({ url: SHEET, method: 'PUT' });
    saved.flush({ ...(saved.request.body as object), version: 5 });
    await settle(page.fixture);
    page.button('Keep as issued').click();
    const issued = page.http.expectOne('/api/v1/invoices/i1/premium-statements');
    const body = issued.request.body as { id: string; content: PremiumContent };
    expect(body).toMatchObject({ sheetVersion: 5, rulesVersion: 2 });
    expect(JSON.stringify(body.content)).toContain('25 Nov 2026');
    issued.flush({ ...body, issuedAt: '2026-12-02T09:00:00Z' });
    await settle(page.fixture);
    expect(page.element.querySelectorAll('[data-statement]')).toHaveLength(2);
  });

  it('shows no premium questions for Wallonia', async () => {
    const page = await render(premiumRecord('wallonia'));
    expect(page.advice()).toContain('apply by 30 September 2027');
    expect(page.element.querySelector('#premium-kind-l1')).toBeNull();
    expect(page.element.querySelector('[data-premium-draft]')).toBeNull();
  });

  it('starts from the facts on the quotation, with the area as billed, and saves only on request', async () => {
    const base = premiumRecord('flanders');
    const quoted = {
      l1: { kind: 'roof-insulation' as const, values: { rd: '4.5', area: '90', brand: 'Example' } },
      l2: { kind: 'brussels' as const, values: { annexCode: 'B1' } },
    };
    const invoice = premiumInvoice(400_000, 100_000);
    const detail = {
      ...invoice,
      lines: invoice.lines.map((line) => ({
        ...line,
        unit: 'square-metre',
        quantityThousandths: 80_500,
      })),
    };
    const page = await render({ ...base, sources: { ...base.sources, quoted } }, detail);
    expect(page.element.textContent).toContain('The product facts come from the quotation.');
    expect(page.control('premium-l1-area').value).toBe('80.5');
    expect(page.control('premium-l1-rd').value).toBe('4.5');
    // A code of the Brussels annex says nothing on a sheet for Flanders.
    expect(page.control('premium-kind-l2').value).toBe('');

    // Taken off by mistake: the quotation's facts can be put back.
    await page.enter('premium-l1-thickness', '18');
    await page.enter('premium-l1-rd', '4');
    page.button('Take over from the quotation').click();
    await settle(page.fixture);
    expect(page.control('premium-l1-rd').value).toBe('4.5');
    expect(page.control('premium-l1-thickness').value).toBe('18');

    page.button('Save sheet').click();
    const saved = page.http.expectOne({ url: SHEET, method: 'PUT' });
    const body = saved.request.body as PremiumRecord['sheet'];
    expect(body.lines).toEqual({
      l1: {
        kind: 'roof-insulation',
        values: { rd: '4.5', area: '80.5', brand: 'Example', thickness: '18' },
      },
    });
    saved.flush({ ...body, version: 1 });
    await settle(page.fixture);
  });

  it('leaves a saved sheet alone and only offers the quotation’s facts', async () => {
    const base = premiumRecord('flanders');
    const page = await render({
      ...base,
      sheet: { ...base.sheet, version: 2, worksiteId: 's1' },
      sources: {
        ...base.sources,
        quoted: { l1: { kind: 'solid-door', values: { u: '1.4' } } },
      },
    });
    expect(page.control('premium-kind-l1').value).toBe('');
    page.button('Take over from the quotation').click();
    await settle(page.fixture);
    expect(page.control('premium-l1-u').value).toBe('1.4');
  });
});
