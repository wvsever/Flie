import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import type { AcceptancePage } from './acceptance-rules';
import type { MaintenanceContract } from './contract-rules';
import { HandoverReminder } from './handover-reminder';
import { HeldAmounts } from './held-amounts';
import type { HeldAmount } from './held-rules';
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
  const found = [...root.querySelectorAll('button')].find((one) =>
    (one.textContent ?? '').includes(text),
  );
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

  it('shows the days of a public contract and does not ask for them', async () => {
    const { root } = await open({
      publicContract: { provisionalOn: '2026-05-01', finalOn: null },
    });
    expect(root.querySelector('#field-final')).toBeNull();
    const follows = root.querySelector('[aria-labelledby="acceptance-follows"]');
    expect(follows?.textContent).toContain('ask your adviser');
  });
});

describe('HeldAmounts (BC68)', () => {
  it('offers the half that can be asked and records the request', async () => {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(HeldAmounts);
    fixture.detectChanges();
    http.expectOne('/api/v1/projects').flush({ projects: [{ id: 'p1', label: 'Quay (demo)' }] });
    await settle(fixture);
    http.expectOne('/api/v1/held-amounts').flush({ amounts: [HELD] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    button(root, 'Quay (demo): Buyer (demo)').click();
    await settle(fixture);
    expect(root.querySelector('.paper-doc')?.textContent).toContain('provisional acceptance');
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
      afterSales: [{ id: 'f1', state: 'new', reportedOn: TODAY, nextBy: shiftDays(TODAY, -1) }],
      held: [HELD, { ...HELD, id: 'h2', provisionalOn: null }],
      contracts: [CONTRACT],
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const lines = [...root.querySelectorAll('li')].map((line) => line.textContent);
    expect(lines).toHaveLength(4);
    expect(lines[0]).toContain('1, of which late: 1');
    expect(lines[2]).toContain('attention: 1');

    const empty = TestBed.createComponent(HandoverReminder);
    empty.detectChanges();
    http.expectOne('/api/v1/handover-reminders').flush(null, { status: 500, statusText: 'x' });
    await settle(empty);
    expect((empty.nativeElement as HTMLElement).textContent.trim()).toBe('');
  });
});
