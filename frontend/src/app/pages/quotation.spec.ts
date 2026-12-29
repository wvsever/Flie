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
const noPlan = { requested: false, reference: null, parts: null, approach: null };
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
  safetyPlan: noPlan,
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
    // The asbestos question for a Flemish site (BC48), off unless the company chose it.
    http.expectOne('/api/v1/company-choices').flush({ asbestosCheck: false });
    await settle(fixture);
  };

  afterEach(() => {
    // The renovation loan (BC83) is read again whenever the shown version changes; off here.
    for (const request of http.match(`/api/v1/quotations/${QUOTATION}/renovation-loan`))
      request.flush({ enabled: false, recorded: false });
    // Extra work for the customer to approve (ADR 0163): not marked here.
    for (const request of http.match(`/api/v1/quotations/${QUOTATION}/extra`))
      request.flush({ extra: null, customers: [], answers: [], measure: null, ordered: [] });
    // The last day the price holds, on the copy of a sent version (ADR 0172).
    for (const request of http.match((one) => one.url.endsWith('/follow-up')))
      request.flush({ validUntil: null, askAgainOn: null, lostReason: null, version: 0 });
    // The signed copies of a sent version (BC69): none here, and never asked for a draft.
    for (const request of http.match((one) => one.url.endsWith('/files')))
      request.flush({ files: [], ready: true });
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
      safetyPlan: noPlan,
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
          prevention: false,
          premium: null,
        },
      ],
    });
    request.flush(revision({ version: 2 }));
    await settle(fixture);
    // The version just stored is not known yet, so nothing can be sent over the one before.
    const save = root().querySelector<HTMLButtonElement>('form button[type=submit]');
    expect(save?.disabled).toBe(true);
    http.expectOne(`/api/v1/quotations/${QUOTATION}`).flush({
      quotation: { id: QUOTATION, projectId: PROJECT },
      budgetRevisionId: null,
      revisions: [revision({ version: 2 })],
    });
    http.expectOne('/api/v1/tax-codes').flush({ taxCodes: [code] });
    http.expectOne('/api/v1/projects').flush({ projects: [] });
    await settle(fixture);
    expect(save?.disabled).toBe(false);
  });

  it('keeps product facts for a renovation premium on a line, and refuses a half-typed number', async () => {
    const line = {
      id: '99999999-9999-4999-8999-999999999999',
      revisionId: DRAFT,
      position: 1,
      sourceLineId: null,
      kind: 'material',
      description: 'Roof insulation',
      quantityThousandths: 80_000,
      unit: 'square-metre',
      unitPriceCents: 6000,
      unitCostCents: null,
      taxCodeId: CODE,
      prevention: false,
      premium: { kind: 'roof-insulation', values: { brand: 'Example', rd: '4.5' } },
    };
    await open([revision({ lines: [line] })]);
    const save = async () => {
      root().querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
      await settle(fixture);
    };
    // Costs and dates belong to the invoice, not to a quotation.
    expect(root().querySelector('#line-premium-0-materialCost')).toBeNull();
    type('line-premium-0-rd', '5,');
    await save();
    http.expectNone(`/api/v1/quotation-revisions/${DRAFT}`);
    expect(root().querySelector('[data-quoted-premium] [role=alert]')?.textContent).toContain(
      'Type a number',
    );
    // No advice beside a number that cannot be read.
    const gaps = () =>
      Array.from(root().querySelectorAll('[data-premium-gap]'), (gap) => gap.textContent);
    expect(gaps()).toEqual([]);
    type('line-premium-0-rd', '4,4');
    await settle(fixture);
    expect(gaps()).toHaveLength(2);
    expect(gaps()[0]).toContain('Still open for the premium sheet: ');
    // The quantity in square metres is the area, and costs are not a quotation's.
    expect(gaps()[0]).not.toMatch(/area|cost/i);
    expect(gaps()[1]).toContain('is below 4.5, the lowest value');
    type('line-premium-0-rd', '5,25');
    await save();
    const request = http.expectOne(`/api/v1/quotation-revisions/${DRAFT}`);
    expect(request.request.body).toMatchObject({
      lines: [{ premium: { kind: 'roof-insulation', values: { brand: 'Example', rd: '5.25' } } }],
    });
    request.flush(revision({ version: 2 }));
    await settle(fixture);
    http.expectOne(`/api/v1/quotations/${QUOTATION}`).flush({
      quotation: { id: QUOTATION, projectId: PROJECT },
      budgetRevisionId: null,
      revisions: [revision({ version: 2, lines: [line] })],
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
      premium: null,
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

  const planLine = (position: number, netCents: number, prevention: boolean) => ({
    id: `99999999-9999-4999-8999-99999999990${String(position)}`,
    revisionId: DRAFT,
    position,
    sourceLineId: null,
    kind: 'other',
    description: `Line ${String(position)} (synthetic)`,
    quantityThousandths: 1000,
    unit: 'day',
    unitPriceCents: netCents,
    unitCostCents: 7777,
    taxCodeId: CODE,
    taxLabel: 'Company rate',
    taxRateBasisPoints: 2100,
    netCents,
    prevention,
    premium: null,
  });
  const plan = { requested: true, reference: 'VGP-3', parts: null, approach: null };
  const gaps = (): string => root().querySelector('[data-plan-gaps]')?.textContent ?? '';
  const sites = async (coordinatorCompany: string | null): Promise<void> => {
    http.expectOne('/api/v1/worksites').flush({
      worksites: [
        { id: 'site-1', projectId: PROJECT, label: 'Roof', state: 'active' },
        { id: 'site-2', projectId: 'other', label: 'Other', state: 'active' },
      ],
    });
    await settle(fixture);
    http.expectOne('/api/v1/worksites/site-1/coordination').flush({ coordinatorCompany });
    await settle(fixture);
  };

  it('asks for the plan only once it is ticked, and saves the marked lines (BC59)', async () => {
    await open([revision({ lines: [planLine(1, 10001, false), planLine(2, 20002, false)] })]);
    expect(root().querySelector('#plan-reference')).toBeNull();
    expect(root().querySelector('#line-prevention-0')).toBeNull();
    root().querySelector<HTMLInputElement>('#plan-requested')?.click();
    await settle(fixture);
    expect(gaps()).toContain('No line is marked');
    expect(gaps()).toContain('Approach not written');
    root().querySelector<HTMLInputElement>('#line-prevention-1')?.click();
    type('plan-reference', 'VGP-3');
    await settle(fixture);
    expect(gaps()).not.toContain('No line is marked');
    expect(gaps()).toContain('You can send the quotation anyway');
    expect(total('prevention')).toContain('200.02');
    // Headings are added below what is typed.
    type('plan-approach', 'Edge protection first.');
    await settle(fixture);
    [...root().querySelectorAll<HTMLButtonElement>('button')]
      .find((button) => button.textContent.trim() === 'Add headings')
      ?.click();
    await settle(fixture);
    const text = root().querySelector<HTMLTextAreaElement>('#plan-approach')?.value ?? '';
    expect(text).toMatch(/^Edge protection first\.\n\nOrder of the work:/);
    expect(gaps()).toBe('');

    root().querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const request = http.expectOne(`/api/v1/quotation-revisions/${DRAFT}`);
    expect(request.request.body).toMatchObject({
      safetyPlan: { requested: true, reference: 'VGP-3', approach: text },
      lines: [{ prevention: false }, { prevention: true }],
    });
    request.flush({}, { status: 500, statusText: 'x' });
    await settle(fixture);
    http.expectOne(`/api/v1/quotations/${QUOTATION}`).flush({
      quotation: { id: QUOTATION, projectId: PROJECT },
      budgetRevisionId: null,
      revisions: [revision()],
    });
    http.expectOne('/api/v1/tax-codes').flush({ taxCodes: [code] });
    http.expectOne('/api/v1/projects').flush({ projects: [] });
    await settle(fixture);
    // What was typed stays after a refused save.
    expect(root().querySelector<HTMLInputElement>('#plan-reference')?.value).toBe('VGP-3');
  });

  it('copies an earlier text from another quotation (BC59)', async () => {
    await open([revision({ safetyPlan: { ...plan, approach: 'Ours.' } })]);
    const click = (name: string): void => {
      [...root().querySelectorAll<HTMLButtonElement>('button')]
        .find((button) => button.textContent.trim() === name)
        ?.click();
    };
    click('Show earlier texts');
    await settle(fixture);
    http.expectOne('/api/v1/quotations').flush({
      quotations: [
        { id: QUOTATION, revisions: [{ title: 'This one', safetyPlanWritten: true }] },
        { id: 'q2', revisions: [{ title: 'Earlier roof', safetyPlanWritten: true }] },
        { id: 'q3', revisions: [{ title: 'No text', safetyPlanWritten: false }] },
      ],
    });
    await settle(fixture);
    const select = root().querySelector<HTMLSelectElement>('#plan-earlier');
    expect([...(select?.options ?? [])].map((each) => each.text.trim())).toEqual([
      'Choose a quotation',
      'Earlier roof',
    ]);
    if (select === null) throw new Error('select');
    select.value = 'q2';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    click('Add this text');
    await settle(fixture);
    http
      .expectOne('/api/v1/quotations/q2')
      .flush({ revisions: [revision({ safetyPlan: { ...plan, approach: 'Theirs.' } })] });
    await settle(fixture);
    expect(root().querySelector<HTMLTextAreaElement>('#plan-approach')?.value).toBe(
      'Ours.\n\nTheirs.',
    );
  });

  it('prints the separate price and the approach of a sent version, without costs (BC59)', async () => {
    await open([
      revision({
        state: 'in-review',
        version: 3,
        safetyPlan: { ...plan, approach: 'Edge protection first.' },
        lines: Array.from({ length: 12 }, (_, at) => planLine(at + 1, 10001 + at, at % 4 === 0)),
      }),
    ]);
    await sites('Coordination Example (synthetic)');
    const papers = root().querySelector('.plan-papers')?.textContent ?? '';
    // Lines 1, 5 and 9: 100.01 + 100.05 + 100.09.
    expect(root().querySelector('[data-plan-total]')?.textContent).toContain('300.15');
    expect(papers).toContain('Line 5 (synthetic)');
    expect(papers).not.toContain('Line 2 (synthetic)');
    expect(papers).toContain('VGP-3');
    expect(papers).toContain('Coordination Example (synthetic)');
    expect(papers).toContain('Edge protection first.');
    expect(papers).not.toContain('77.77');
    expect(gaps()).toBe('');
  });

  it('starts extra work for a marked measure of an accepted version (BC59)', async () => {
    const accepted = revision({
      state: 'accepted',
      version: 4,
      safetyPlan: plan,
      lines: [planLine(1, 10001, false), planLine(2, 20002, true)],
    });
    await open([accepted]);
    await sites(null);
    const page = { extra: null, customers: [], answers: [], measure: null };
    const ordered = {
      lineId: planLine(2, 0, true).id,
      quotationId: 'extra-1',
      title: 'Extra: Line 2 (synthetic)',
      state: 'accepted',
      netCents: 40004,
    };
    for (const request of http.match(`/api/v1/quotations/${QUOTATION}/extra`))
      request.flush({ ...page, ordered: [ordered] });
    await settle(fixture);
    const card = root().querySelector('[data-measures]');
    expect(card?.textContent).not.toContain('Line 1 (synthetic)');
    expect(card?.querySelector('[data-measure-extra]')?.textContent).toContain('€400.04');
    expect(card?.querySelector('[data-measure-extra] a')?.getAttribute('href')).toBe(
      '/quotations/extra-1',
    );

    const submit = async (): Promise<void> => {
      card?.querySelector('form')?.dispatchEvent(new Event('submit'));
      await settle(fixture);
    };
    await submit();
    expect(card?.textContent).toContain('Type how much was ordered.');
    type('field-measure-0', '2,5');
    await settle(fixture);
    await submit();
    const created = http.expectOne({ method: 'POST', url: '/api/v1/quotations' });
    const { id, revisionId } = created.request.body as { id: string; revisionId: string };
    expect(created.request.body).toMatchObject({
      projectId: PROJECT,
      title: 'Extra: Line 2 (synthetic)',
    });
    created.flush({});
    await settle(fixture);
    http.expectOne(`/api/v1/quotations/${id}/extra`).flush({ ...page, ordered: [] });
    await settle(fixture);
    const marked = http.expectOne({ method: 'PUT', url: `/api/v1/quotations/${id}/extra` });
    expect(marked.request.body).toEqual({
      customerId: null,
      measureLineId: planLine(2, 0, true).id,
      version: 0,
    });
    marked.flush({ extra: {} });
    await settle(fixture);
    http.expectOne(`/api/v1/quotations/${id}`).flush({ revisions: [revision({ id: revisionId })] });
    await settle(fixture);
    const lines = http.expectOne(`/api/v1/quotation-revisions/${revisionId}`);
    expect(lines.request.body).toMatchObject({
      version: 1,
      lines: [{ quantityThousandths: 2500, unitPriceCents: 20002, taxCodeId: CODE }],
    });
    // A failure keeps the same draft for the next try.
    lines.flush({}, { status: 500, statusText: 'x' });
    await settle(fixture);
    await submit();
    const again = http.expectOne({ method: 'POST', url: '/api/v1/quotations' });
    expect(again.request.body).toMatchObject({ id, revisionId });
    again.flush({}, { status: 500, statusText: 'x' });
    await settle(fixture);
  });

  it('loads the other quotation when a link opens it on the same page', async () => {
    await open([revision()]);
    fixture.componentRef.setInput('id', 'other');
    await settle(fixture);
    http.expectOne('/api/v1/quotations/other').flush({}, { status: 404, statusText: 'x' });
    http.expectOne('/api/v1/tax-codes').flush({ taxCodes: [code] });
    http.expectOne('/api/v1/projects').flush({ projects: [] });
    await settle(fixture);
    expect(root().textContent).not.toContain('Bathroom (synthetic)');
  });

  it('says which paper is missing on a sent version, and shows nothing without the mark (BC59)', async () => {
    await open([
      revision({ state: 'in-review', version: 3, safetyPlan: plan, lines: [planLine(1, 1, true)] }),
      revision({
        id: '66666666-6666-4666-8666-666666666667',
        number: 2,
        state: 'rejected',
        version: 3,
        safetyPlan: { ...plan, requested: false },
        lines: [planLine(1, 1, true)],
      }),
    ]);
    await sites(null);
    expect(gaps()).toContain('Approach not written');
    expect(root().textContent).toContain('Customer accepted');
    [...root().querySelectorAll<HTMLButtonElement>('.quote-versions button')].at(-1)?.click();
    await settle(fixture);
    expect(root().querySelector('.plan-papers')).toBeNull();
    expect(root().querySelector('[data-quote-lines] .badge')).toBeNull();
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
