import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { PageRun } from '../shared/page-run';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import type { AcceptancePage } from './acceptance-rules';
import type { MaintenanceContract } from './contract-rules';
import { HandoverReminder } from './handover-reminder';
import { HeldAmounts } from './held-amounts';
import type { HeldAmount } from './held-rules';
import { MaintenanceContractInvoices } from './maintenance-contract-invoices';
import { MaintenanceContractVisits } from './maintenance-contract-visits';
import { MaintenanceContracts } from './maintenance-contracts';
import { ProjectAcceptance } from './project-acceptance';

const TODAY = localToday('Europe/Brussels');
const HELD: HeldAmount = {
  id: 'h1',
  version: 2,
  projectId: 'p1',
  projectLabel: 'Quay (demo)',
  side: 'ours',
  party: 'Buyer (demo)',
  form: 'deposit',
  amountCents: 100_000,
  rule: 'breyne',
  condition: null,
  reference: null,
  heldOn: null,
  endsOn: null,
  invoiceId: null,
  supplierInvoiceId: null,
  invoiceNumber: null,
  provisionalOn: shiftDays(TODAY, -3),
  finalOn: null,
  releases: [],
};
const CONTRACT: MaintenanceContract = {
  id: 'c1',
  version: 1,
  worksiteId: 's1',
  label: 'Boiler service (demo)',
  reference: null,
  customer: null,
  customerKind: 'consumer',
  startsOn: '2024-01-01',
  endsOn: shiftDays(TODAY, -1),
  renewalMonths: 12,
  objectBy: shiftDays(TODAY, -40),
  noticeMonths: 3,
  remindedOn: null,
  endedOn: null,
  billingMonths: null,
  priceCents: null,
  visitMonths: null,
  invoices: [],
  visits: [],
  siteLabel: 'Harbour',
  siteAddress: null,
};

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
});
function type(root: HTMLElement, id: string, value: string, event = 'input'): void {
  const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(id);
  if (field === null) throw new Error(id);
  field.value = value;
  field.dispatchEvent(new Event(event));
}
const button = (root: Element, text: string): HTMLButtonElement => {
  const found = [...root.querySelectorAll('button')].find((one) => one.textContent.includes(text));
  if (found === undefined) throw new Error(text);
  return found;
};

describe('ProjectAcceptance (BC65)', () => {
  async function open(over: Partial<AcceptancePage>) {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ProjectAcceptance);
    fixture.componentRef.setInput('id', 'p1');
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/acceptance').flush({
      projectLabel: 'Quay (demo)',
      acceptance: null,
      publicContract: null,
      breyne: null,
      warranties: [],
      ...over,
    });
    http.expectOne('/api/v1/projects/p1/snags').flush({ snags: [] });
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('stores one acceptance as the final day, and unknown facts as null', async () => {
    const { http, fixture, root } = await open({});
    type(root, '#field-provisional', '2026-05-01');
    type(root, '#field-acceptances', 'yes', 'change');
    await settle(fixture);
    expect(root.querySelector('#field-provisional')).toBeNull();
    type(root, '#field-final', '2026-06-01');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const put = http.expectOne({ method: 'PUT', url: '/api/v1/projects/p1/acceptance' });
    expect(put.request.body).toEqual({
      version: 0,
      contractOn: null,
      singleAcceptance: true,
      provisionalOn: null,
      finalOn: '2026-06-01',
      reserved: null,
      reservations: null,
      guaranteeEndsOn: null,
    });
  });

  it('says when the final acceptance can be asked for, not before a year', async () => {
    const acceptance = {
      projectId: 'p1',
      version: 1,
      contractOn: null,
      singleAcceptance: false,
      reserved: null,
      reservations: null,
      finalOn: null,
      guaranteeEndsOn: null,
    };
    const asked = 'Ask the customer for the final acceptance';
    const early = await open({
      acceptance: { ...acceptance, provisionalOn: shiftDays(TODAY, -364) },
    });
    expect(early.root.textContent).not.toContain(asked);
    early.fixture.destroy();
    const due = await open({
      acceptance: { ...acceptance, provisionalOn: shiftDays(TODAY, -366) },
    });
    expect(due.root.textContent).toContain(asked);
  });

  it('shows the days of a public contract and does not ask for them', async () => {
    const { root } = await open({
      publicContract: { provisionalOn: '2026-05-01', finalOn: null },
    });
    expect(root.querySelector('#field-final')).toBeNull();
    const follows = root.querySelector('[aria-labelledby="acceptance-follows"]');
    expect(follows?.textContent).toContain('art. 84, § 2');
  });
});

describe('HeldAmounts (BC68)', () => {
  it('offers the half that can be asked and records the request', async () => {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(HeldAmounts);
    fixture.detectChanges();
    http.expectOne('/api/v1/projects').flush({ projects: [{ id: 'p1', label: 'Quay (demo)' }] });
    http.expectOne('/api/v1/invoices').flush({
      invoices: [
        { id: 'i1', projectId: 'p1', kind: 'invoice', state: 'issued', number: 'SYNTH-7' },
        { id: 'i2', projectId: 'p1', kind: 'invoice', state: 'draft', number: null },
        { id: 'i3', projectId: 'p2', kind: 'invoice', state: 'issued', number: 'SYNTH-8' },
      ].map((one) => ({ ...one, billToName: 'Buyer (demo)', issuedOn: '2026-05-01' })),
    });
    http.expectOne('/api/v1/supplier-invoices').flush({
      invoices: [
        {
          id: 'r1',
          kind: 'invoice',
          projectId: null,
          number: 'SUB-1',
          supplierName: 'Roofer (demo)',
          issuedOn: '2026-05-02',
        },
      ],
    });
    http.expectOne('/api/v1/interest-rates').flush({ rates: [] });
    await settle(fixture);
    http.expectOne('/api/v1/held-amounts').flush({ amounts: [HELD] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    button(root, 'Quay (demo): Buyer (demo)').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/bankruptcy-files/parties')
      .flush({ parties: [{ companyNumber: null, partyName: 'Buyer (demo)', judgmentOn: TODAY }] });
    await settle(fixture);
    expect(root.querySelector('[data-bankruptcy-warning]')?.textContent).toContain(
      'Write to the trustee',
    );
    expect(root.querySelector('.paper-doc')?.textContent).toContain('provisional acceptance');
    // Only money is held back from an invoice, and only the project's issued ones are offered.
    expect(root.querySelector('#field-documenth1')).toBeNull();
    type(root, '#field-formh1', 'money', 'change');
    await settle(fixture);
    const offered = (): string[] =>
      [...root.querySelectorAll('#field-documenth1 option')].map((one) => one.textContent.trim());
    expect(offered()).toEqual(['No invoice', 'SYNTH-7 · Buyer (demo) · 1 May 2026']);
    type(root, '#field-sideh1', 'theirs', 'change');
    await settle(fixture);
    expect(offered()[1]).toContain('SUB-1 · Roofer (demo)');
    button(root, 'Record the request').closest('form')?.dispatchEvent(new Event('submit'));
    const post = http.expectOne({ method: 'POST', url: '/api/v1/held-amounts/h1/releases' });
    expect(post.request.body).toMatchObject({
      part: 'provisional',
      amountCents: 50_000,
      askedOn: TODAY,
      releasedOn: null,
    });
  });
});

describe('MaintenanceContractInvoices (BC76, ADR 0173)', () => {
  it('shows which period has an invoice, and makes a draft for another', async () => {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(MaintenanceContractInvoices);
    const run = new PageRun(TestBed.inject(I18n), () => Promise.resolve());
    const contract: MaintenanceContract = {
      ...CONTRACT,
      customer: 'Customer Example',
      siteAddress: '1 Example Street',
      startsOn: '2026-01-01',
      billingMonths: 6,
      priceCents: 24_000,
      invoices: [{ invoiceId: 'i1', number: 'SYNTH-1', from: '2026-01-01', to: '2026-06-30' }],
    };
    fixture.componentRef.setInput('contract', contract);
    fixture.componentRef.setInput('sites', [{ id: 's1', projectId: 'p1' }]);
    fixture.componentRef.setInput('today', '2026-12-24');
    fixture.componentRef.setInput('run', run);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('a[href="/invoices/i1"]')?.textContent).toContain('SYNTH-1');
    button(root, 'Make an invoice').click();
    http
      .expectOne('/api/v1/invoices')
      .flush({ invoices: [], taxCodes: [{ id: 't1', label: '6%', active: true }] });
    await settle(fixture);
    // Two periods have none: the running one and the next.
    expect(root.querySelectorAll('[data-periods] button')).toHaveLength(2);
    expect(button(root, 'Make a draft').disabled).toBe(true);
    type(root, '#field-taxc1', 't1', 'change');
    await settle(fixture);
    button(root, 'Make a draft').click();
    const post = http.expectOne({ method: 'POST', url: '/api/v1/invoices' });
    expect(post.request.body).toMatchObject({
      projectId: 'p1',
      billToName: 'Customer Example',
      billToAddress: '1 Example Street',
      origin: { kind: 'contract-period', contractId: 'c1', from: '2026-07-01', to: '2026-12-31' },
    });
    post.flush({ reason: 'already-billed' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(run.message()?.text).toContain('already on another invoice');
    http.verify();
  });
});

describe('MaintenanceContractVisits (BC76, ADR 0181)', () => {
  it('says when the next visit falls and plans one, once', async () => {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(MaintenanceContractVisits);
    const run = new PageRun(TestBed.inject(I18n), () => Promise.resolve());
    fixture.componentRef.setInput('contract', {
      ...CONTRACT,
      startsOn: '2026-07-10',
      visitMonths: 6,
    });
    fixture.componentRef.setInput('today', '2026-12-24');
    fixture.componentRef.setInput('run', run);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[data-next-visit]')?.textContent).toContain(
      'falls on 10 Jan 2027 and is not planned yet',
    );
    button(root, 'Plan a visit').click();
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: 'w1', displayName: 'Noa (demo)', active: true, erased: false },
        { id: 'w2', displayName: 'Ben (demo)', active: false, erased: false },
      ],
    });
    await settle(fixture);
    expect(root.querySelectorAll('#field-visit-workerc1 option')).toHaveLength(2);
    expect(root.querySelector<HTMLInputElement>('#field-visit-datec1')?.value).toBe('2027-01-10');
    type(root, '#field-visit-workerc1', 'w1', 'change');
    await settle(fixture);
    const submit = (): void =>
      void root.querySelector('[data-visit-form]')?.dispatchEvent(new Event('submit'));
    submit();
    const lost = http.expectOne({
      method: 'POST',
      url: '/api/v1/maintenance-contracts/c1/visits',
    });
    expect(lost.request.body).toMatchObject({
      workerId: 'w1',
      date: '2027-01-10',
      startsAt: '08:00',
      endsAt: '10:00',
    });
    lost.flush(null, { status: 503, statusText: 'x' });
    await settle(fixture);
    // Sent again with the same id, so the visit cannot be planned twice.
    submit();
    const post = http.expectOne('/api/v1/maintenance-contracts/c1/visits');
    expect(post.request.body).toEqual(lost.request.body);
    post.flush({});
    await settle(fixture);
    expect(run.message()?.text).toBe('The visit is in the draft plan.');
    expect(root.querySelector('[data-visit-form]')).toBeNull();
    http.verify();
  });
});

describe('MaintenanceContracts (BC76)', () => {
  it('warns, prints the shorter notice and records a renewal', async () => {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(MaintenanceContracts);
    fixture.detectChanges();
    http.expectOne('/api/v1/worksites').flush({
      worksites: [{ id: 's1', label: 'Harbour', state: 'active' }],
    });
    http.expectOne('/api/v1/maintained-appliances').flush({ enabled: true, appliances: [] });
    await settle(fixture);
    http.expectOne('/api/v1/maintenance-contracts').flush({ enabled: true, contracts: [CONTRACT] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Day passed');
    button(root, 'Harbour: Boiler service').click();
    await settle(fixture);
    expect(root.textContent).toContain('This contract asks more.');
    expect(root.querySelector('.paper-doc')?.textContent).toContain('2 months');
    // The same letter can go by e-mail (ADR 0190), when the company switched that on.
    http
      .expectOne('/api/v1/letter-mails?kind=contract-renewal&subjectId=c1')
      .flush({ enabled: true, from: 'office@example.invalid', suggested: null, mails: [] });
    await settle(fixture);
    button(root, 'Send by e-mail').click();
    await settle(fixture);
    const text = root.querySelector<HTMLTextAreaElement>('[id$="-text"]')?.value ?? '';
    expect(text).toContain('It is then renewed by itself for');
    expect(text).toContain('and never more than two.');
    button(root, 'It renewed').click();
    const put = http.expectOne({ method: 'PUT', url: '/api/v1/maintenance-contracts/c1' });
    const body = put.request.body as MaintenanceContract;
    expect((body.endsOn ?? '') > TODAY).toBe(true);
    expect(body).toMatchObject({ version: 1, remindedOn: null });
    expect(body).not.toHaveProperty('siteLabel');
  });
});

describe('HandoverReminder', () => {
  it('names what needs attention, and nothing when there is nothing', async () => {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(HandoverReminder);
    fixture.detectChanges();
    http.expectOne('/api/v1/handover-reminders').flush({
      today: TODAY,
      ending: {
        guarantees: [{ projectId: 'p1', projectLabel: 'Quay (demo)', endsOn: TODAY }],
        warranties: [],
      },
      finalAcceptances: [
        { projectId: 'p6', projectLabel: 'Mill (demo)', provisionalOn: '2025-05-01' },
      ],
      afterSales: [{ id: 'f1', state: 'new', reportedOn: TODAY, nextBy: shiftDays(TODAY, -1) }],
      held: [HELD, { ...HELD, id: 'h2', provisionalOn: null }],
      contracts: [
        CONTRACT,
        // Only its visits bring this one here: it does not renew.
        {
          ...CONTRACT,
          id: 'c2',
          endsOn: null,
          renewalMonths: null,
          objectBy: null,
          startsOn: shiftDays(TODAY, -20),
          visitMonths: 1,
        },
      ],
      energyDeclarations: [
        { projectId: 'p2', projectLabel: 'Homes (demo)', lastOn: shiftDays(TODAY, -1) },
        { projectId: 'p3', projectLabel: 'Flats (demo)', lastOn: TODAY },
      ],
      roofPremiums: [
        { projectId: 'p4', projectLabel: 'Barn (demo)', step: 'notify', lastOn: TODAY },
        { projectId: 'p5', projectLabel: 'Shed (demo)', step: 'ask', lastOn: shiftDays(TODAY, -1) },
      ],
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const lines = [...root.querySelectorAll('li')].map((line) => line.textContent);
    expect(lines).toHaveLength(10);
    expect(lines[2]).toContain('Mill (demo): ask for the final acceptance');
    expect(lines[5]).toContain('Barn (demo): report the new solar panels');
    expect(lines[6]).toContain('Shed (demo): the last day to ask for the payment');
    expect(root.querySelector('a[href="/projects/p4/roof-premium"]')).not.toBeNull();
    expect(lines[3]).toContain('Homes (demo): the energy declaration was due by');
    expect(lines[4]).toContain('Flats (demo): file the energy declaration by');
    expect(root.querySelector('a[href="/projects/p2/energy-declaration"]')).not.toBeNull();
    expect(lines.some((line) => line.includes('Visit to plan by'))).toBe(true);
    expect(lines[0]).toContain('1, of which late: 1');
    expect(lines[7]).toContain('attention: 1');

    const empty = TestBed.createComponent(HandoverReminder);
    empty.detectChanges();
    http.expectOne('/api/v1/handover-reminders').flush(null, { status: 500, statusText: 'x' });
    await settle(empty);
    expect((empty.nativeElement as HTMLElement).textContent.trim()).toBe('');
  });
});
