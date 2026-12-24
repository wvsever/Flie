import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { NOTHING_RECORDED } from '../testing/contract-checks';
import { QuotationPage } from './quotation';

// B1, ADR 0067: one quotation; synthetic values.
const QUOTATION = '55555555-5555-4555-8555-555555555555';
const DRAFT = '66666666-6666-4666-8666-666666666666';
const CODE = '77777777-7777-4777-8777-777777777777';
const PROJECT = '88888888-8888-4888-8888-888888888888';

const code = {
  id: CODE,
  label: 'Company rate',
  rateBasisPoints: 2100,
  invoiceNote: null,
  active: true,
  version: 1,
};
const empty = {
  netCents: 0,
  taxCents: 0,
  grossCents: 0,
  costCents: 0,
  marginCents: 0,
  byRate: [],
};
const revision = (patch: Record<string, unknown> = {}) => ({
  id: DRAFT,
  quotationId: QUOTATION,
  number: 1,
  basedOnId: null,
  title: 'Bathroom (synthetic)',
  state: 'draft',
  version: 1,
  createdAt: '2026-12-01T08:00:00Z',
  sentAt: null,
  decidedAt: null,
  totals: null,
  lines: [],
  computed: empty,
  ...patch,
});

const noContract = {
  checks: NOTHING_RECORDED,
  insurance: null,
  seller: null,
};

describe('QuotationPage (B1)', () => {
  let fixture: ComponentFixture<QuotationPage>;
  let http: HttpTestingController;

  const open = async (revisions: unknown[], contract: object = noContract): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(QuotationPage);
    fixture.componentRef.setInput('id', QUOTATION);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(`/api/v1/quotations/${QUOTATION}`).flush({
      quotation: { id: QUOTATION, projectId: PROJECT },
      budgetRevisionId: null,
      revisions,
    });
    http.expectOne('/api/v1/tax-codes').flush({ taxCodes: [code] });
    http.expectOne('/api/v1/projects').flush({
      projects: [{ id: PROJECT, label: 'Harbour Lane (synthetic)', state: 'active', version: 1 }],
    });
    await settle(fixture);
    http.expectOne(`/api/v1/quotations/${QUOTATION}/contract-checks`).flush(contract);
    await settle(fixture);
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const type = (id: string, value: string): void => {
    const element = root().querySelector<HTMLInputElement>(`#${id}`);
    if (element === null) throw new Error(id);
    element.value = value;
    element.dispatchEvent(new Event('input'));
  };
  const total = (name: string): string =>
    root().querySelector(`[data-total="${name}"]`)?.textContent.trim() ?? '';

  it('works out a draft line and the totals while typing, then saves the lines', async () => {
    await open([revision()]);
    [...root().querySelectorAll<HTMLButtonElement>('button')]
      .find((button) => button.textContent.trim() === 'Add line')
      ?.click();
    await settle(fixture);
    type('line-description-0', 'Tiler');
    type('line-quantity-0', '2,333');
    type('line-price-0', '45');
    type('line-cost-0', '30');
    await settle(fixture);
    expect(root().querySelector('[data-line-amount="1"]')?.textContent).toContain('104.99');
    expect(total('net')).toContain('104.99');
    expect(total('gross')).toContain('127.04');
    expect(total('margin')).toContain('35.00');

    root().querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const request = http.expectOne(`/api/v1/quotation-revisions/${DRAFT}`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      version: 1,
      title: 'Bathroom (synthetic)',
      lines: [
        {
          id: expect.any(String) as string,
          kind: 'labour',
          description: 'Tiler',
          quantityThousandths: 2333,
          unit: 'hour',
          unitPriceCents: 4500,
          unitCostCents: 3000,
          taxCodeId: CODE,
        },
      ],
    });
    request.flush(revision({ version: 2 }));
    await settle(fixture);
    http.expectOne(`/api/v1/quotations/${QUOTATION}`).flush({
      quotation: { id: QUOTATION, projectId: PROJECT },
      budgetRevisionId: null,
      revisions: [revision({ version: 2 })],
    });
    http.expectOne('/api/v1/tax-codes').flush({ taxCodes: [code] });
    http.expectOne('/api/v1/projects').flush({ projects: [] });
    await settle(fixture);
  });

  it('keeps the actions off after a save until the new version number is read', async () => {
    const line = {
      id: '99999999-9999-4999-8999-999999999999',
      revisionId: DRAFT,
      position: 1,
      sourceLineId: null,
      kind: 'machine',
      description: 'Crane',
      quantityThousandths: 1000,
      unit: 'day',
      unitPriceCents: 10000,
      unitCostCents: 7000,
      taxCodeId: CODE,
    };
    await open([revision({ lines: [line] })]);
    const review = (): HTMLButtonElement | undefined =>
      [...root().querySelectorAll<HTMLButtonElement>('button')].find(
        (button) => button.textContent.trim() === 'Send for review',
      );
    expect(review()?.disabled).toBe(false);

    root().querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    http.expectOne(`/api/v1/quotation-revisions/${DRAFT}`).flush(revision({ version: 2 }));
    await settle(fixture);
    expect(root().textContent).toContain('Draft saved.');
    expect(review()?.disabled).toBe(true);

    http.expectOne(`/api/v1/quotations/${QUOTATION}`).flush({
      quotation: { id: QUOTATION, projectId: PROJECT },
      budgetRevisionId: null,
      revisions: [revision({ version: 2, lines: [line] })],
    });
    http.expectOne('/api/v1/tax-codes').flush({ taxCodes: [code] });
    http.expectOne('/api/v1/projects').flush({ projects: [] });
    await settle(fixture);
    expect(review()?.disabled).toBe(false);
    review()?.click();
    await settle(fixture);
    const sent = http.expectOne(`/api/v1/quotation-revisions/${DRAFT}/state`);
    expect(sent.request.body).toEqual({ version: 2, state: 'in-review' });
    sent.flush(revision({ version: 3, state: 'in-review' }));
    await settle(fixture);
    http.expectOne(`/api/v1/quotations/${QUOTATION}`).flush({
      quotation: { id: QUOTATION, projectId: PROJECT },
      budgetRevisionId: null,
      revisions: [revision({ version: 3, state: 'in-review', lines: [line] })],
    });
    http.expectOne('/api/v1/tax-codes').flush({ taxCodes: [code] });
    http.expectOne('/api/v1/projects').flush({ projects: [] });
    await settle(fixture);
  });

  it('shows an accepted version read only, with a customer copy that has no costs', async () => {
    const line = {
      id: '99999999-9999-4999-8999-999999999999',
      revisionId: DRAFT,
      position: 1,
      sourceLineId: null,
      kind: 'machine',
      description: 'Mini excavator',
      quantityThousandths: 6000,
      unit: 'hour',
      unitPriceCents: 6500,
      unitCostCents: 4000,
      taxCodeId: CODE,
      taxLabel: 'Company rate',
      taxRateBasisPoints: 2100,
      netCents: 39000,
    };
    await open([
      revision({
        state: 'accepted',
        version: 4,
        lines: [line],
        totals: { netCents: 39000, taxCents: 8190, grossCents: 47190, costCents: 24000 },
        computed: {
          netCents: 39000,
          taxCents: 8190,
          grossCents: 47190,
          costCents: 24000,
          marginCents: 15000,
          byRate: [],
        },
      }),
    ]);
    expect(root().querySelector('#line-description-0')).toBeNull();
    expect(root().querySelector('[data-quote-lines]')?.textContent).toContain('40.00');
    const copy = root().querySelector('[data-customer-copy]')?.textContent ?? '';
    expect(copy).toContain('Mini excavator');
    expect(copy).not.toContain('40.00');
    expect(root().querySelector('.quote-copy')?.textContent).not.toContain('150.00');
    expect(root().textContent).toContain('Amend into a new version');
  });

  const facts = {
    ...NOTHING_RECORDED,
    architectRequired: 'yes',
    offPremises: 'yes',
    newOrConverted: 'no',
    version: 1,
  };
  const recorded = {
    checks: facts,
    insurance: {
      insurerName: 'Example Insurer (synthetic)',
      insurerNumber: '0123.456.749',
      policyNumber: 'TEN-0001',
      version: 1,
    },
    seller: { name: 'Example Builders (synthetic)', address: 'Example Street 1\n9999 Example' },
  };
  const copy = (): string => root().querySelector('.quote-copy')?.textContent ?? '';

  it('adds the insurance mention and the withdrawal text to the customer copy (BC24)', async () => {
    await open([revision({ state: 'in-review', version: 2 })], recorded);
    expect(copy()).toContain('Example Insurer (synthetic), enterprise number 0123.456.749');
    expect(copy()).toContain('policy number TEN-0001');
    expect(copy()).toContain('binnen een termijn van 14 dagen');
    expect(copy()).toContain('Aan Example Builders (synthetic), Example Street 1, 9999 Example');
    expect(copy()).not.toContain('{company}');
  });

  it('leaves the withdrawal text out for a substantial conversion (BC24)', async () => {
    await open([revision({ state: 'in-review', version: 2 })], {
      ...recorded,
      checks: { ...facts, newOrConverted: 'yes' },
    });
    expect(copy()).toContain('TEN-0001');
    expect(copy()).not.toContain('herroep');
    expect(root().querySelector('[data-note="withdrawal-none"]')).not.toBeNull();
  });

  it('prints neither text while the answers are not recorded (BC24)', async () => {
    await open([revision({ state: 'in-review', version: 2 })], {
      ...recorded,
      checks: NOTHING_RECORDED,
    });
    expect(root().querySelector('[data-copy]')).toBeNull();
  });
});
