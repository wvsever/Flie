import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { ClaimStatementPage } from './claim-statement';
import type { ClaimLine, StoredStatement } from './claim-statement-rules';
import type { PublicClaim, PublicContract } from './public-contract-rules';

// BC25, ADR 0094: the detailed statement behind a public claim; synthetic data.
const CONTRACT: PublicContract = {
  projectId: 'p1',
  authority: 'Town (synthetic)',
  reference: 'SYNTH-1',
  guaranteeBasisPoints: 500,
  warrantyMonths: 12,
  processingDays: 30,
  estimatedValueCents: null,
  orderedOn: null,
  completedOn: null,
  provisionalOn: null,
  finalOn: null,
  category: null,
  concludedOn: null,
  guaranteePostedOn: null,
  verificationDays: null,
  ownShareBasisPoints: null,
  buyer: 'authority',
  version: 1,
};
const FIRST: PublicClaim = {
  id: 'c1',
  projectId: 'p1',
  label: '1',
  amountCents: 425_000,
  receivedOn: '2026-03-02',
  recordOn: null,
  invoiceOn: null,
  suspendedDays: 0,
  slowNoticeOn: null,
  paidOn: null,
  version: 2,
};
const SECOND: PublicClaim = {
  ...FIRST,
  id: 'c2',
  label: '2',
  amountCents: 100_000,
  receivedOn: '2026-04-01',
  version: 1,
};
const GUTTER: ClaimLine = {
  kind: 'item',
  itemKey: 'gutter',
  description: 'Zinc gutter',
  unit: 'metre',
  unitPriceCents: 4_250,
  listedThousandths: 120_000,
  quantityThousandths: 100_000,
};
const QUOTED = {
  id: 'l1',
  quotationId: 'q1',
  quotationTitle: 'Roof',
  quotationRevision: 1,
  key: 'gutter',
  description: 'Zinc gutter',
  quantityThousandths: 120_000,
  unit: 'metre',
  unitPriceCents: 4_250,
  taxCodeId: 't1',
  billedThousandths: 0,
  billedInOtherUnit: false,
};
const PUT = { method: 'PUT', url: '/api/v1/public-claims/c2/statement' };

describe('ClaimStatementPage (BC25)', () => {
  let fixture: ComponentFixture<ClaimStatementPage>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (selector: string): string =>
    root().querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
  const type = (label: string, value: string): void => {
    const found = [...root().querySelectorAll('label')].find((each) =>
      each.textContent.trim().startsWith(label),
    );
    const control = root().querySelector<HTMLInputElement>(`[id="${found?.htmlFor ?? ''}"]`);
    if (control === null) throw new Error(`no ${label}`);
    control.value = value;
    control.dispatchEvent(new Event(control.tagName === 'SELECT' ? 'change' : 'input'));
  };
  const click = async (label: string): Promise<void> => {
    const found = [...root().querySelectorAll('button')].find(
      (each) => each.textContent.trim() === label,
    );
    if (found === undefined) throw new Error(`no button ${label}`);
    found.click();
    await settle(fixture);
  };
  const submit = async (): Promise<void> => {
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
  };
  async function load(
    claims: PublicClaim[],
    statements: StoredStatement[],
    quotationLines: unknown[] = [QUOTED],
    materials: unknown[] = [],
  ): Promise<void> {
    const get = (path: string) => http.expectOne(`/api/v1/projects/p1/${path}`);
    get('public-contract').flush({ contract: CONTRACT, claims });
    get('claim-statements').flush({ statements });
    get('billable').flush({
      project: { label: 'Town hall (synthetic)' },
      quotationLines,
      materials,
    });
    await settle(fixture);
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ClaimStatementPage);
    fixture.componentRef.setInput('id', 'p1');
    fixture.componentRef.setInput('claimId', 'c2');
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('proposes what crews recorded less the earlier claims, and leaves the choice to the office', async () => {
    const booking = (item: string, metres: number, over: object = {}) => ({
      item,
      unit: 'metre',
      quantityThousandths: metres * 1000,
      reversed: false,
      bookedAt: '2026-03-20T09:00:00Z',
      ...over,
    });
    await load(
      [SECOND, FIRST],
      [{ claimId: 'c1', lines: [GUTTER] }],
      [QUOTED],
      [
        booking('zinc  gutter', 90),
        booking('Zinc gutter', 22.5),
        booking('Zinc gutter', 5, { reversed: true }),
        booking('Zinc gutter', 5, { unit: 'piece' }),
        // Recorded after the authority received this claim.
        booking('Zinc gutter', 5, { bookedAt: '2026-04-02T09:00:00Z' }),
        booking('Downpipe', 40),
      ],
    );
    expect(text('[data-recorded]')).toBe(
      'Recorded to date: 112.5 m. Not in earlier claims: 12.5 m.',
    );
    expect(text('[data-total]')).toContain('€0.00');
    await click('Use 12.5 m: Zinc gutter');
    expect(text('[data-item]')).toContain('To date: 112.5 m · this claim: €531.25');
    type('Recorded in Flie', 'Downpipe');
    await settle(fixture);
    // Less than the earlier claims already hold: nothing to propose.
    expect(text('[data-recorded]')).toContain('Not in earlier claims: 0 m.');
    expect(root().querySelector('flie-claim-recorded button')).toBeNull();
  });

  it('proposes approved hours only for an item in hours, and never by itself', async () => {
    const hourly = { ...QUOTED, key: 'regie', description: 'Work by the hour', unit: 'hour' };
    const claimed = { ...GUTTER, itemKey: 'regie', unit: 'hour', quantityThousandths: 10_000 };
    await load([SECOND, FIRST], [{ claimId: 'c1', lines: [claimed] }], [QUOTED, hourly]);
    http
      .expectOne('/api/v1/projects/p1/stop-hours?until=2026-04-01')
      .flush({ minutes: 2_430, from: '2026-01-05', complete: true });
    await settle(fixture);
    expect(text('[data-hours]')).toContain('all workers and all kinds of work together');
    expect(root().querySelectorAll('flie-claim-recorded select')).toHaveLength(1);
    expect(root().querySelector('[data-recorded]')).toBeNull();
    type('Recorded in Flie', 'Approved hours at this project’s sites');
    await settle(fixture);
    expect(text('[data-recorded]')).toBe(
      'Recorded to date: 40.5 h. Not in earlier claims: 30.5 h.',
    );
    await click('Use 30.5 h: Work by the hour');
    expect(text('[data-total]')).toContain('€1,296.25');
  });

  it('proposes no hours when the job is longer than they were counted for', async () => {
    await load([SECOND], [], [{ ...QUOTED, unit: 'hour' }]);
    http
      .expectOne('/api/v1/projects/p1/stop-hours?until=2026-04-01')
      .flush({ minutes: 600, from: '2025-04-01', complete: false });
    await settle(fixture);
    expect(text('[data-hours]')).toContain('Type the hours yourself');
    expect(root().querySelector('flie-claim-recorded select')).toBeNull();
  });

  it('adds the earlier claim, shows what passes the list and saves the lines with their total', async () => {
    await load([SECOND, FIRST], [{ claimId: 'c1', lines: [GUTTER] }]);
    expect(text('[data-item]')).toContain('Earlier claims: 100 m');
    expect(root().querySelector('flie-claim-statement-print')).toBeNull();
    type('Quantity in this claim (m)', '25,5');
    await click('Add a line');
    type('Description', 'Order 1: downpipe');
    type('Unit price', '180');
    type('Quantity in this claim', '1');
    // The first match is the item, typed again; the extra line's own field comes after it.
    type('Quantity in this claim (m)', '25,5');
    const extra = root().querySelector<HTMLInputElement>('[data-other] [id$="quantity"]');
    if (extra === null) throw new Error('no extra quantity');
    extra.value = '1';
    extra.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(text('[data-item]')).toContain('To date: 125.5 m · this claim: €1,083.75');
    expect(text('[data-item]')).toContain('Above the listed quantity: 5.5 m');
    expect(text('[data-total]')).toContain('€1,263.75');
    await submit();
    const put = http.expectOne(PUT);
    const lines = [
      { ...GUTTER, quantityThousandths: 25_500 },
      {
        kind: 'order',
        itemKey: null,
        description: 'Order 1: downpipe',
        unit: 'hour',
        unitPriceCents: 18_000,
        listedThousandths: null,
        quantityThousandths: 1_000,
      },
    ];
    expect(put.request.body).toEqual({ version: 1, amountCents: 126_375, lines });
    put.flush({ claim: { ...SECOND, amountCents: 126_375, version: 2 }, lines });
    await settle(fixture);
    expect(text('[role="status"]')).toContain('the claim is now €1,263.75');
    const paper = text('.claim-doc');
    expect(paper).toContain('To: Town (synthetic)');
    expect(paper).toContain('Contract reference: SYNTH-1');
    expect(paper).toContain('Above the listed quantity: 5.5 m');
    expect(paper).toContain('Extra work on a written order');

    // A change hides the document until it is saved.
    type('Quantity in this claim (m)', '26');
    await settle(fixture);
    expect(root().querySelector('.claim-doc')).toBeNull();
    expect(root().textContent).toContain('Save your changes to print the statement.');
  });

  it('adds the price revision as a line of its own and shows it again', async () => {
    await load([SECOND], []);
    type('Quantity in this claim (m)', '100');
    type('Revision coefficient', '0,98765');
    await settle(fixture);
    // 4,250.00 × (0.98765 − 1), rounded once.
    expect(text('[data-revision]')).toBe(
      'Price revision of €4,250.00 at coefficient 0.98765: -€52.49',
    );
    type('Amount it applies to', '1000');
    type('Revision coefficient', '1.0345');
    await settle(fixture);
    expect(text('[data-total]')).toContain('€4,284.50');
    await submit();
    const put = http.expectOne(PUT);
    const { lines } = put.request.body as { lines: ClaimLine[] };
    expect(lines[1]).toEqual({
      kind: 'revision',
      itemKey: null,
      description: 'Price revision of €1,000.00 at coefficient 1.0345',
      unit: 'lump-sum',
      unitPriceCents: 3_450,
      listedThousandths: null,
      quantityThousandths: 1_000,
      revisionFactor: 103_450,
      revisionBaseCents: 100_000,
    });
    put.flush({ claim: { ...SECOND, amountCents: 428_450, version: 2 }, lines });
    await settle(fixture);
    expect(root().querySelector('[data-other]')).toBeNull();
    expect(root().querySelector<HTMLInputElement>('#claim-factor')?.value).toBe('1.03450');
    expect(root().querySelector<HTMLInputElement>('#claim-base')?.value).toBe('1000.00');
    expect(text('.claim-doc')).toContain('coefficient 1.0345 €34.50');
    // An amount without a coefficient, or a percentage typed as one, is not sent.
    type('Revision coefficient', '103,45');
    await submit();
    expect(text('[role="alert"]')).toContain('Check line “Price revision”');
    http.expectNone(PUT);
  });

  it('names a line it cannot read and sends nothing', async () => {
    await load([SECOND], []);
    await submit();
    expect(text('[role="alert"]')).toContain('Type at least one quantity.');
    type('Quantity in this claim (m)', 'ten');
    await submit();
    expect(text('[role="alert"]')).toContain('Check line “Zinc gutter”');
    type('Quantity in this claim (m)', '-3');
    await submit();
    expect(text('[role="alert"]')).toContain('more than zero');
    type('Quantity in this claim (m)', '3');
    await click('Add a line');
    await submit();
    expect(text('[role="alert"]')).toContain('Check line “Line 1”');
    http.expectNone(PUT);
  });

  it('says when the claim’s amount differs, removes a statement and tells about a conflict', async () => {
    await load([SECOND], [{ claimId: 'c2', lines: [GUTTER] }]);
    expect(root().textContent).toContain('recorded at €1,000.00');
    await click('Remove the statement');
    const put = http.expectOne(PUT);
    expect(put.request.body).toEqual({ version: 1, amountCents: 100_000, lines: [] });
    put.flush({ reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(text('[role="alert"]')).toContain('Somebody changed this claim meanwhile');
    expect(root().querySelector('.claim-doc')).not.toBeNull();
  });

  it('starts from items typed by hand without a quotation', async () => {
    await load([SECOND], [], []);
    expect(root().textContent).toContain('no accepted quotation');
    await click('Add a line');
    expect(root().textContent).toContain('Quantity in the priced list');
  });

  it('says when the claim no longer exists', async () => {
    await load([FIRST], []);
    expect(text('[role="alert"]')).toContain('This claim no longer exists.');
    expect(root().querySelector('form')).toBeNull();
  });

  it('notes what the authority accepted, and keeps it only for a line claimed the same', async () => {
    const order: ClaimLine = {
      ...GUTTER,
      kind: 'order',
      itemKey: null,
      description: 'Order 3',
      unit: 'lump-sum',
      unitPriceCents: 10_000,
      listedThousandths: null,
      quantityThousandths: 1_000,
    };
    const lines = [{ ...GUTTER, quantityThousandths: 20_000 }, order];
    await load([{ ...SECOND, amountCents: 95_000 }], [{ claimId: 'c2', lines }]);
    const summary = (): string => text('[data-accepted]');
    expect(summary()).toBe('No correction noted.');
    type('Zinc gutter: claimed', 'a lot');
    await settle(fixture);
    expect(text('flie-claim-accepted')).toContain('Type an amount');
    type('Zinc gutter: claimed', '800');
    type('Order 3: claimed', '100');
    await settle(fixture);
    expect(summary()).toContain('€900.00 is accepted: €50.00 less than claimed');

    await click('Save the corrections');
    // An amount equal to the claimed one is no correction, and the claim keeps its amount.
    const corrected = [
      { ...lines[0], acceptedCents: 80_000 },
      { ...order, acceptedCents: null },
    ];
    const sent = http.expectOne(PUT);
    expect(sent.request.body).toEqual({ version: 1, amountCents: 95_000, lines: corrected });
    sent.flush({ claim: { ...SECOND, amountCents: 95_000, version: 2 }, lines: corrected });
    await settle(fixture);
    expect(text('.notice')).toContain('the claim itself stays €950.00');

    // Another order in the statement leaves the gutter's correction; another quantity drops it.
    type('Unit price without VAT', '200');
    await settle(fixture);
    expect(root().querySelector('flie-claim-accepted')).toBeNull();
    await submit();
    const second = http.expectOne(PUT);
    expect(second.request.body).toMatchObject({
      amountCents: 105_000,
      lines: [{ acceptedCents: 80_000 }, { unitPriceCents: 20_000 }],
    });
    second.flush({
      claim: { ...SECOND, amountCents: 105_000, version: 3 },
      lines: (second.request.body as { lines: ClaimLine[] }).lines,
    });
    await settle(fixture);
    type('Quantity in this claim (', '21');
    await submit();
    const third = http.expectOne(PUT).request.body as { lines: ClaimLine[] };
    expect(third.lines[0]?.acceptedCents ?? null).toBeNull();
  });
});
