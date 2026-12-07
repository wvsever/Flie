import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { SiteCoordinationCard } from './site-coordination';
import type { SiteCoordination } from './site-coordination-rules';

const UNKNOWN: SiteCoordination = {
  worksiteId: 's1',
  startsOn: null,
  surface: null,
  annexV: null,
  riskActivities: null,
  workingDays: null,
  peakWorkers: null,
  manDays: null,
  contractors: null,
  noticeSentOn: null,
  noticeReference: null,
  coordinatorAppointedOn: null,
  coordinatorCompany: null,
  coordinatorWorkerId: null,
  coordinatorMemberId: null,
  coordinatorName: null,
  version: 0,
};

/** The ticket's example: 180 m², roof work over a 6 m fall for 8 days, one subcontractor. */
const ROOF: SiteCoordination = {
  ...UNKNOWN,
  startsOn: '2027-01-20',
  surface: 'under-500',
  annexV: false,
  riskActivities: ['burial-sinking-falling'],
  workingDays: 8,
  peakWorkers: 4,
  contractors: 2,
  version: 1,
};

async function render(facts: SiteCoordination, canManage: boolean) {
  TestBed.configureTestingModule({
    imports: [SiteCoordinationCard],
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteCoordinationCard);
  fixture.componentRef.setInput('siteId', 's1');
  fixture.componentRef.setInput('canManage', canManage);
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne('/api/v1/worksites/s1/coordination').flush(facts);
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}

const advice = (root: HTMLElement, kind: string): string =>
  root.querySelector(`[data-advice="${kind}"]`)?.textContent.trim() ?? '';

describe('SiteCoordinationCard', () => {
  it('advises the notice days and a coordinator before the start, with their articles', async () => {
    const { root } = await render(ROOF, false);
    expect(advice(root, 'notice')).toContain('art. 45, 1°');
    expect(advice(root, 'notice')).toMatch(/Send it by .*5.*2027 and post a copy on site by .*10/);
    expect(advice(root, 'coordinator')).toContain('two or more contractors');
    expect(advice(root, 'coordinator')).toMatch(/before .*20.*2027/);
    expect(advice(root, 'coordinator')).toContain('art. 4decies');
    expect(root.querySelector('[data-advice="missing"]')).toBeNull();
    // A supervisor reads the facts and gets no form.
    expect(root.querySelector('form')).toBeNull();
    expect(root.textContent).toContain('Expected working days');
  });

  it('shows unknown and names the facts that are not recorded', async () => {
    const { root } = await render({ ...ROOF, riskActivities: null }, false);
    expect(advice(root, 'notice')).toContain('Unknown whether a prior notice is needed');
    expect(advice(root, 'missing')).toContain('risk activities');
  });

  it('clears both once the notice and the coordinator are recorded', async () => {
    const { root } = await render(
      {
        ...ROOF,
        noticeSentOn: '2027-01-04',
        noticeReference: 'SYNTH-NOTICE-0001',
        coordinatorAppointedOn: '2027-01-12',
        coordinatorCompany: 'Example Safety (demo)',
      },
      false,
    );
    expect(advice(root, 'notice')).toContain('reference SYNTH-NOTICE-0001');
    expect(advice(root, 'coordinator')).toContain('Example Safety (demo)');
    expect(root.textContent).not.toContain('appears to be needed');
  });

  it('sends the facts with the version read, and shows the saved advice', async () => {
    const { root, http, fixture } = await render(UNKNOWN, true);
    const contractors = root.querySelector<HTMLInputElement>('#coord-contractors');
    if (contractors === null) throw new Error('missing contractors');
    contractors.value = '2';
    contractors.dispatchEvent(new Event('input'));
    const risk = root.querySelector<HTMLSelectElement>('#coord-risk');
    if (risk === null) throw new Error('missing risk');
    risk.value = 'yes';
    risk.dispatchEvent(new Event('change'));
    await settle(fixture);
    root.querySelector<HTMLInputElement>('input[name="risk-diving"]')?.click();
    await settle(fixture);
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/worksites/s1/coordination' });
    expect(request.request.body).toMatchObject({
      version: 0,
      contractors: 2,
      riskActivities: ['diving'],
      surface: null,
      workingDays: null,
    });
    request.flush({ ...UNKNOWN, contractors: 2, riskActivities: ['diving'], version: 1 });
    await settle(fixture);
    expect(root.textContent).toContain('Saved.');
    expect(advice(root, 'coordinator')).toContain('two or more contractors');
  });

  // ADR 0046 amendment of 6 December 2026: the coordinator as a person already in Flie.
  it('shows a supervisor whom to contact, by name only', async () => {
    const { root } = await render(
      {
        ...ROOF,
        coordinatorAppointedOn: '2027-01-12',
        coordinatorCompany: 'Example Safety (demo)',
        coordinatorName: 'Kim Roofer (demo)',
      },
      false,
    );
    expect(advice(root, 'contact')).toBe('Coordinator to contact on site: Kim Roofer (demo).');
    expect(root.querySelector('#coord-person')).toBeNull();
  });

  it('lets an administrator link a worker or member, each once, and sends the record id', async () => {
    const { root, http, fixture } = await render(ROOF, true);
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: 'w1', displayName: 'Kim Roofer (demo)', userId: null, active: true, erased: false },
        { id: 'w2', displayName: 'Robin Worker (demo)', userId: 'u2', active: true, erased: false },
        { id: 'w3', displayName: 'Former worker 1', userId: null, active: false, erased: true },
      ],
    });
    http.expectOne('/api/v1/members').flush({
      members: [
        { id: 'u1', displayName: 'Alex Admin (demo)', role: 'admin', status: 'active' },
        { id: 'u2', displayName: 'Robin Worker (demo)', role: 'employee', status: 'active' },
        { id: 'u3', displayName: 'Former member 1', role: 'employee', status: 'deactivated' },
      ],
    });
    await settle(fixture);
    const select = root.querySelector<HTMLSelectElement>('#coord-person');
    if (select === null) throw new Error('missing person');
    expect([...select.options].map((option) => option.value)).toEqual([
      '',
      'worker:w1',
      'worker:w2',
      'member:u1',
    ]);
    select.value = 'worker:w1';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/worksites/s1/coordination' });
    expect(request.request.body).toMatchObject({
      version: 1,
      coordinatorWorkerId: 'w1',
      coordinatorMemberId: null,
    });
    expect(JSON.stringify(request.request.body)).not.toContain('Kim');
  });
});

// ADR 0046 amendment of 7 December 2026: figures from the plan and the chain beside the typed ones.
describe('SiteCoordinationCard figures from the plan and the chain', () => {
  it('shows an administrator what the plan and the chain say, and which typed figures differ', async () => {
    TestBed.configureTestingModule({
      imports: [SiteCoordinationCard],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SiteCoordinationCard);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('canManage', true);
    fixture.detectChanges();
    await settle(fixture);
    // Started on 20 January: the plan is read from then on.
    http.expectOne('/api/v1/worksites/s1/coordination').flush({ ...ROOF, startsOn: '2026-01-20' });
    await settle(fixture);
    const plans = http.match((request) => request.url.startsWith('/api/v1/plan?'));
    // Three windows of 63 days from the typed start.
    expect(plans.map((request) => request.request.url)).toEqual([
      '/api/v1/plan?from=2026-01-20&to=2026-03-23',
      '/api/v1/plan?from=2026-03-24&to=2026-05-25',
      '/api/v1/plan?from=2026-05-26&to=2026-07-27',
    ]);
    const shift = (workerId: string, date: string, worksiteId = 's1') => ({
      workerId,
      worksiteId,
      date,
    });
    plans[0]?.flush({
      shifts: [
        shift('w1', '2026-01-20'),
        shift('w2', '2026-01-20'),
        shift('w1', '2026-01-21'),
        shift('w3', '2026-01-21', 's2'),
      ],
    });
    plans[1]?.flush({ shifts: [shift('w1', '2026-04-01')] });
    plans[2]?.flush({ shifts: [] });
    http.expectOne('/api/v1/projects/p1/chain').flush({
      parties: [
        { id: 'c', role: 'client', name: 'Client (demo)', companyNumber: null, ownCompany: false },
        { id: 'm', role: 'main-contractor', name: 'Us', companyNumber: null, ownCompany: true },
        { id: 's', role: 'subcontractor', name: 'Roofer', companyNumber: null, ownCompany: false },
      ],
    });
    http.expectOne('/api/v1/workers').flush({ workers: [] });
    http.expectOne('/api/v1/members').flush({ members: [] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const rows = [...root.querySelectorAll('[data-derived] dd')].map((dd) => dd.textContent.trim());
    // Three days, two workers at most, four man-days; two companies, as typed.
    expect(rows).toEqual([
      '3 from the plan · 8 typed',
      '2 from the plan · 4 typed',
      '4 from the plan · Unknown typed',
      '2 from the chain · 2 typed',
    ]);
    expect(advice(root, 'derived')).toBe(
      'Differs from the typed figures: expected working days and most workers at the same time. Check which is right and correct the form if needed.',
    );
    // The advice keeps reading the typed facts.
    expect(advice(root, 'notice')).toContain('art. 45, 1°');
  });

  it('reads the plan from today for a start typed later, and says when nothing is planned', async () => {
    TestBed.configureTestingModule({
      imports: [SiteCoordinationCard],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SiteCoordinationCard);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('canManage', true);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/coordination').flush({ ...ROOF, startsOn: '2999-01-01' });
    await settle(fixture);
    const today = localToday('Europe/Brussels');
    const plans = http.match((request) => request.url.startsWith('/api/v1/plan?'));
    expect(plans[0]?.request.url).toBe(`/api/v1/plan?from=${today}&to=${shiftDays(today, 62)}`);
    for (const plan of plans) plan.flush({ shifts: [] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect([...root.querySelectorAll('[data-derived] dd')][0]?.textContent.trim()).toBe(
      'Unknown from the plan · 8 typed',
    );
    // No project: the companies are unknown too.
    expect(advice(root, 'derived')).toContain('Nothing is planned on this site');
    expect(advice(root, 'derived')).not.toContain('Differs');
  });

  it('shows a supervisor no figures from the plan or the chain', async () => {
    const { root, http } = await render(ROOF, false);
    expect(http.match((request) => request.url.startsWith('/api/v1/plan'))).toEqual([]);
    expect(root.querySelector('[data-derived]')).toBeNull();
  });
});
