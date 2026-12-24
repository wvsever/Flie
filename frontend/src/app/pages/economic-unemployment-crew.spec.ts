import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { WorkerCategories } from '../shared/joint-committee';
import { settle } from '../testing/settle';
import { EconomicUnemploymentCrew } from './economic-unemployment-crew';

// BC42, ADR 0064 amendment of 23 December 2026: a site's crew in one action; synthetic data.
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DATES = ['2027-03-01', '2027-03-02', '2027-03-03'];

const assignment = (
  workerId: string,
  siteRole: 'crew' | 'supervisor',
  startsOn = '2026-01-05',
  endsOn: string | null = null,
) => ({
  id: `a-${workerId}`,
  workerId,
  worksiteId: SITE,
  siteRole,
  startsOn,
  endsOn,
  version: 1,
  workerName: workerId,
});

describe('EconomicUnemploymentCrew', () => {
  let fixture: ComponentFixture<EconomicUnemploymentCrew>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let changes: number;

  async function start(
    planned: readonly { workerId: string; date: string }[] = [],
    categories: WorkerCategories | null = null,
    dates: readonly string[] = DATES,
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EconomicUnemploymentCrew);
    fixture.componentRef.setInput('dates', dates);
    fixture.componentRef.setInput('planned', planned);
    fixture.componentRef.setInput('categories', categories);
    changes = 0;
    fixture.componentInstance.changed.subscribe(() => changes++);
    fixture.detectChanges();
    http.expectOne('/api/v1/worksites').flush({
      worksites: [
        { id: SITE, label: 'Harbour', state: 'active' },
        { id: 'old', label: 'Old depot', state: 'archived' },
      ],
    });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  async function choose(assignments: readonly ReturnType<typeof assignment>[]): Promise<void> {
    const select = root.querySelector('select');
    if (select === null) throw new Error('no site select');
    select.value = SITE;
    select.dispatchEvent(new Event('change'));
    http.expectOne(`/api/v1/worksites/${SITE}/assignments`).flush({ assignments });
    await settle(fixture);
  }

  const rows = () =>
    [...root.querySelectorAll('label.choice')].map((label) => ({
      text: label.textContent.trim(),
      ticked: label.querySelector('input')?.checked,
    }));
  const button = () => {
    const found = root.querySelector<HTMLButtonElement>('button.btn-primary');
    if (found === null) throw new Error('no button');
    return found;
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('ticks the crew with the days each is on the site, not other staff or supervisors', async () => {
    await start(
      [
        { workerId: 'Ann', date: '2027-03-01' },
        ...DATES.map((date) => ({ workerId: 'Done', date })),
      ],
      {
        engagements: [
          { workerId: 'Clerk', startsOn: '2020-01-01', endsOn: null, workerCategory: 'other' },
        ],
        manualCommittee: [{ committee: '124', startsOn: '2000-01-01' }],
      },
    );
    expect([...root.querySelectorAll('option')].map((o) => o.textContent.trim())).not.toContain(
      'Old depot',
    );
    await choose([
      assignment('Ann', 'crew'),
      assignment('Bob', 'crew', '2026-01-05', '2027-03-01'),
      assignment('Clerk', 'crew'),
      assignment('Done', 'crew'),
      assignment('Gone', 'crew', '2026-01-05', '2027-02-28'),
      assignment('Sup', 'supervisor'),
    ]);
    expect(rows()).toEqual([
      { text: 'Ann (2 days to plan)', ticked: true },
      { text: 'Bob (1 days to plan)', ticked: true },
      {
        text: 'Clerk (3 days to plan) Not recorded as a PC 124 manual worker.',
        ticked: false,
      },
      { text: 'Done (0 days to plan)', ticked: false },
      { text: 'Sup (3 days to plan)', ticked: false },
    ]);
  });

  it('sends one request for the ticked workers and names who is left out', async () => {
    await start();
    await choose([
      assignment('Ann', 'crew'),
      assignment('Bob', 'crew'),
      assignment('Cas', 'crew'),
      assignment('Dee', 'crew'),
    ]);
    root.querySelectorAll<HTMLInputElement>('label.choice input')[3]?.click();
    await settle(fixture);
    expect(button().textContent).toContain('Plan 3 workers');
    button().click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/economic-unemployment/crew-days');
    expect(request.request.body).toEqual({
      worksiteId: SITE,
      workerIds: ['Ann', 'Bob', 'Cas'],
      dates: DATES,
    });
    expect(button().disabled).toBe(true);
    request.flush({
      planned: [{ workerId: 'Ann', days: 3 }],
      alreadyPlanned: ['Cas'],
      leftOut: [{ workerId: 'Bob', reason: 'overlapping-shift', dates: ['2027-03-02'] }],
    });
    await settle(fixture);
    const result = root.querySelector('[data-testid="econ-crew-result"]')?.textContent ?? '';
    expect(result).toContain('3 days planned for 1 workers.');
    expect(result).toContain('1 workers already had these days.');
    expect(result).toContain('Bob: has a shift that must move first (');
    expect(changes).toBe(1);
  });

  it('shows a failure and still asks for a new read', async () => {
    await start();
    await choose([assignment('Ann', 'crew')]);
    button().click();
    await settle(fixture);
    http
      .expectOne('/api/v1/economic-unemployment/crew-days')
      .flush({ status: 422 }, { status: 422, statusText: 'Unprocessable Content' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.querySelector('[data-testid="econ-crew-result"]')?.textContent.trim()).toBe('');
    expect(changes).toBe(1);
  });

  it('does not send more worker-days than the server takes', async () => {
    const dates = Array.from({ length: 70 }, (_, i) =>
      new Date(Date.UTC(2027, 0, 4 + i)).toISOString().slice(0, 10),
    );
    await start([], null, dates);
    await choose(Array.from({ length: 29 }, (_, i) => assignment(`W${i}`, 'crew')));
    expect(button().disabled).toBe(true);
    expect(root.textContent).toContain('At most 2000 days');
    root.querySelector<HTMLInputElement>('label.choice input')?.click();
    await settle(fixture);
    expect(button().disabled).toBe(false);
  });
});
