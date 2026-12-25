import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { settle } from '../testing/settle';
import { PriceRevisionPage } from './price-revision';

async function render(invoice?: string) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: {
          snapshot: { queryParamMap: convertToParamMap(invoice === undefined ? {} : { invoice }) },
        },
      },
    ],
  });
  const fixture = TestBed.createComponent(PriceRevisionPage);
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  return {
    root,
    fixture,
    status: () => root.querySelector('[data-price-revision]')?.textContent ?? '',
    fill: async (values: Record<string, string>) => {
      for (const [name, value] of Object.entries(values)) {
        const input = root.querySelector<HTMLInputElement>(`input[name="${name}"]`);
        if (input === null) throw new Error(name);
        input.value = value;
        input.dispatchEvent(new Event('input'));
      }
      await settle(fixture);
    },
  };
}

const EXAMPLE = {
  amount: '10000',
  wageWeight: '0.4',
  wageStart: '31',
  wageNow: '33',
  materialWeight: '0.4',
  materialStart: '100',
  materialNow: '110',
};

describe('PriceRevisionPage', () => {
  it('shows the revised price with the calculation written out', async () => {
    const { root, status, fill } = await render();
    expect(status()).toContain('Fill in the price');
    await fill(EXAMPLE);
    expect(status()).toContain('10,658.06');
    expect(status()).toContain('658.06 more');
    expect(status()).toContain('0.4 × 33 / 31 + 0.4 × 110 / 100 + 0.2');
    expect(root.textContent).toContain('Not validated by a specialist');
    expect(root.textContent).toContain('art. 38/7');
  });

  it('marks the field it cannot read, and explains weights above the whole price', async () => {
    const { root, status, fill } = await render();
    await fill({ ...EXAMPLE, wageStart: 'x' });
    const input = root.querySelector('input[name="wageStart"]');
    expect(input?.getAttribute('aria-invalid')).toBe('true');
    expect(root.querySelector('#revision-wageStart-error')).not.toBeNull();
    await fill({ wageStart: '31', wageWeight: '0.7' });
    expect(input?.getAttribute('aria-invalid')).toBeNull();
    expect(status()).toContain('more than 1');
    // Not opened from an invoice: nothing is read and no line is offered.
    expect(root.querySelector('flie-price-revision-line')).toBeNull();
  });

  const DRAFT = {
    invoice: { id: 'i1', kind: 'invoice', state: 'draft', version: 4, billToName: 'Client (demo)' },
    lines: [{ taxCodeId: 'c2' }],
    project: { id: 'p1', label: 'P-1 Harbour' },
  };
  const open = async (draft: object) => {
    const page = await render('i1');
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/v1/invoices/i1').flush(draft);
    http.expectOne('/api/v1/tax-codes').flush({
      taxCodes: [
        { id: 'c1', label: 'VAT 6%', active: true },
        { id: 'c2', label: 'VAT 21%', active: true },
        { id: 'c3', label: 'Old', active: false },
      ],
    });
    await settle(page.fixture);
    return { ...page, http };
  };

  it('adds the difference to the draft it was opened from, with the same id after a lost answer', async () => {
    const { root, fixture, fill, http } = await open(DRAFT);
    const line = () => root.querySelector('flie-price-revision-line');
    expect(line()?.textContent).toContain('P-1 Harbour');
    expect(line()?.querySelector('form')).toBeNull();
    // Prices that fell: the line takes the difference off.
    await fill({ ...EXAMPLE, wageNow: '31', materialNow: '90' });
    const go = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const press = async () => {
      line()?.querySelector('form')?.dispatchEvent(new Event('submit'));
      await settle(fixture);
      return http.expectOne('/api/v1/invoices/i1/lines');
    };
    const first = await press();
    expect(first.request.body).toMatchObject({
      version: 4,
      kind: 'other',
      quantityThousandths: 1000,
      unit: 'lump-sum',
      unitPriceCents: -40_000,
      taxCodeId: 'c2',
      description:
        'Price revision: €10,000.00 × (0.4 × 31 / 31 + 0.4 × 90 / 100 + 0.2) = €9,600.00',
    });
    first.error(new ProgressEvent('error'));
    await settle(fixture);
    expect(line()?.querySelector('[role="alert"]')).not.toBeNull();
    const second = await press();
    expect((second.request.body as { id: string }).id).toBe(
      (first.request.body as { id: string }).id,
    );
    second.flush({});
    await settle(fixture);
    expect(go).toHaveBeenCalledWith(['/invoices', 'i1']);
  });

  it('offers no line on an invoice that was issued meanwhile', async () => {
    const { root, fill } = await open({ ...DRAFT, invoice: { ...DRAFT.invoice, state: 'issued' } });
    await fill(EXAMPLE);
    expect(root.textContent).toContain('not a draft invoice any more');
    expect(root.querySelector('flie-price-revision-line form')).toBeNull();
  });
});
