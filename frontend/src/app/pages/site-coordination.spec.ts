import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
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

async function render(
  facts: SiteCoordination,
  canManage: boolean,
  projectId: string | null = null,
) {
  TestBed.configureTestingModule({
    imports: [SiteCoordinationCard],
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteCoordinationCard);
  fixture.componentRef.setInput('siteId', 's1');
  fixture.componentRef.setInput('canManage', canManage);
  fixture.componentRef.setInput('projectId', projectId);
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

  // ADR 0046 amendment of 23 December 2026: planned days per risk activity.
  it('records the days of a ticked activity and says where the readings of art. 45 differ', async () => {
    const { root, http, fixture } = await render(ROOF, true);
    const days = root.querySelector<HTMLInputElement>('#coord-days-burial-sinking-falling');
    if (days === null) throw new Error('missing days');
    expect(root.querySelector('#coord-days-diving')).toBeNull();
    days.value = '4';
    days.dispatchEvent(new Event('input'));
    await settle(fixture);
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/worksites/s1/coordination' });
    expect(request.request.body).toMatchObject({
      riskActivityDays: { 'burial-sinking-falling': 4 },
    });
    request.flush({ ...ROOF, riskActivityDays: { 'burial-sinking-falling': 4 }, version: 2 });
    await settle(fixture);
    expect(advice(root, 'notice')).toContain('appears to be needed');
    expect(advice(root, 'readings')).toContain('take 4 working days together');
  });

  it('shows a supervisor the days beside the activity, and names them when they decide', async () => {
    const { root } = await render(
      { ...ROOF, workingDays: null, riskActivityDays: { 'burial-sinking-falling': 7 } },
      false,
    );
    expect(root.querySelector('.facts')?.textContent).toContain('(7 working days)');
    expect(advice(root, 'notice')).toContain('take 7 working days together');
    expect(advice(root, 'readings')).toBe('');
  });

  // Arts. 4nonies and 14: another contractor called in on a site recorded with one.
  it('points an administrator to a second contractor in the chain, until the number is corrected', async () => {
    const { root, http, fixture } = await render({ ...ROOF, contractors: 1 }, true, 'p1');
    const party = (id: string, role: string, name: string) => ({
      id,
      role,
      name,
      companyNumber: null,
    });
    http.expectOne('/api/v1/projects/p1/chain').flush({
      parties: [
        party('1', 'client', 'Client (demo)'),
        party('2', 'main-contractor', 'Own company (demo)'),
        party('3', 'subcontractor', 'Plasterer (demo)'),
      ],
    });
    await settle(fixture);
    expect(advice(root, 'chain')).toContain('names 2 contractors, but only one is recorded');
    expect(advice(root, 'chain')).toContain('arts. 4nonies and 14');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    http
      .expectOne({ method: 'PUT', url: '/api/v1/worksites/s1/coordination' })
      .flush({ ...ROOF, contractors: 2, version: 2 });
    await settle(fixture);
    expect(advice(root, 'chain')).toBe('');
    expect(advice(root, 'coordinator')).toContain('two or more contractors');
  });

  it('reads no chain for a supervisor or once a coordinator is appointed', async () => {
    const one = { ...ROOF, contractors: 1 };
    const supervisor = await render(one, false, 'p1');
    supervisor.http.expectNone('/api/v1/projects/p1/chain');
    TestBed.resetTestingModule();
    const appointed = await render({ ...one, coordinatorAppointedOn: '2027-01-12' }, true, 'p1');
    appointed.http.expectNone('/api/v1/projects/p1/chain');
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

  // ADR 0046 amendment on annex II: the twelve items, for the office to copy.
  it('shows and copies the prior notice’s items, marking what Flie does not know', async () => {
    const { http, fixture, root } = await render(ROOF, true);
    fixture.componentRef.setInput('address', 'Example Street 1');
    fixture.componentRef.setInput('projectId', 'p1');
    await settle(fixture);
    const press = (label: string): void => {
      [...root.querySelectorAll('button')]
        .find((button) => button.textContent.trim() === label)
        ?.click();
    };
    press('Show the data for the prior notice');
    http.expectOne('/api/v1/projects/p1/chain').flush({
      parties: [{ role: 'client', name: 'Owner (synthetic)', companyNumber: null }],
    });
    await settle(fixture);
    const items = [...root.querySelectorAll('[data-annex] li')].map((item) =>
      item.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(items).toHaveLength(12);
    expect(items[1]).toBe('Full address of the site: Example Street 1');
    expect(items[2]).toContain('Owner (synthetic) Add the rest of these details');
    expect(items[3]).toBe('Nature of the construction: Not known in Flie; fill it in.');
    expect(items[8]).toContain('8 working days');
    expect(root.textContent).toContain('Flie sends no notice');

    let written = '';
    vi.stubGlobal('navigator', {
      clipboard: {
        writeText: (text: string) => {
          written = text;
          return Promise.resolve();
        },
      },
    });
    press('Copy as text');
    await settle(fixture);
    vi.unstubAllGlobals();
    expect(written.split('\n')).toHaveLength(12);
    expect(written).toContain('2. Full address of the site: Example Street 1\n');
    expect(written).toContain('4. Nature of the construction: Not known in Flie; fill it in.');
    expect(root.textContent).toContain('Copied.');
  });

  it('counts from the plan and the chain into the form, without saving (BC37)', async () => {
    const { root, http, fixture } = await render(UNKNOWN, true);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentInstance['set']('startsOn', '2027-01-18');
    fixture.componentInstance['set']('manDays', '40');
    await settle(fixture);
    // The note on a second contractor reads the chain on its own.
    http.expectOne('/api/v1/projects/p1/chain').flush({ parties: [] });
    const press = async (text: string): Promise<void> => {
      const button = [...root.querySelectorAll('button')].find((b) => b.textContent.includes(text));
      if (button === undefined) throw new Error(`no button ${text}`);
      button.click();
      await settle(fixture);
    };
    await press('Count from the plan');
    const plans = http.match((request) => request.url.startsWith('/api/v1/plan?'));
    expect(plans).toHaveLength(4);
    const shift = { worksiteId: 's1', date: '2027-01-20', startsAt: '07:00', endsAt: '15:00' };
    plans.forEach((plan, index) => {
      plan.flush({
        shifts:
          index === 0
            ? [
                { ...shift, workerId: 'w1' },
                { ...shift, workerId: 'w2' },
              ]
            : [],
      });
    });
    http.expectOne('/api/v1/projects/p1/chain').flush({
      parties: [
        { role: 'client', name: 'Client (demo)', companyNumber: null },
        { role: 'main-contractor', name: 'Flie Demo', companyNumber: null },
        { role: 'subcontractor', name: 'Roofer (demo)', companyNumber: null },
      ],
    });
    await settle(fixture);
    expect(root.querySelector('[data-count="plan"]')?.textContent).toContain(
      '1 working days, at most 2 people at the same time, 2 man-days',
    );
    await press('Fill in these figures');
    const value = (id: string): string | undefined =>
      root.querySelector<HTMLInputElement>(`#${id}`)?.value;
    expect(value('coord-start')).toBe('2027-01-18');
    expect(value('coord-contractors')).toBe('2');
    expect(value('coord-peakWorkers')).toBe('2');
    expect(value('coord-manDays')).toBe('2');
    // Nothing is saved, so the advice has not changed.
    http.expectNone({ method: 'PUT', url: '/api/v1/worksites/s1/coordination' });
    expect(advice(root, 'notice')).toContain('Unknown whether a prior notice is needed');
  });
});
