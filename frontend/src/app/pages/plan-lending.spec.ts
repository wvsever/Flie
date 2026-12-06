import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ChainParty, Employer, Worker, Worksite } from '../api/models';
import { settle } from '../testing/settle';
import type { LendingShift } from './lending-rules';
import { PlanLending } from './plan-lending';

// BC26 acceptance, ADR 0047: planning an own employee on a project without the own company in
// its chain shows the lending question; nothing here blocks the plan or publishing.

const SHIFTS: LendingShift[] = ['2026-12-08', '2026-12-09'].map((date) => ({
  workerId: 'robin',
  workerName: 'Robin (demo)',
  worksiteId: 'mill',
  worksiteLabel: 'Mill Road 3 (demo)',
  date,
}));
const engagement = (workerId: string, employerId: string) => ({
  id: `e-${workerId}`,
  workerId,
  employerId,
  startsOn: '2025-01-01',
  endsOn: null,
  postingStatus: 'domestic' as const,
  postingNote: null,
  version: 1,
});
const WORKERS: Worker[] = [
  {
    id: 'robin',
    displayName: 'Robin (demo)',
    userId: null,
    active: true,
    erased: false,
    version: 1,
    engagements: [engagement('robin', 'own')],
  },
];
const SITES: Worksite[] = [
  {
    id: 'mill',
    projectId: 'p-mill',
    label: 'Mill Road 3 (demo)',
    address: 'Mill Road 3, Exampletown',
    timezone: 'Europe/Brussels',
    latitude: null,
    longitude: null,
    officialAttendanceUrl: null,
    region: null,
    country: 'BE',
    state: 'active',
    version: 1,
  },
];
const EMPLOYERS: Employer[] = [
  {
    id: 'own',
    displayName: 'Own company (demo)',
    ownCompany: true,
    temporaryAgency: false,
    state: 'active',
    version: 1,
  },
];
const party = (id: string, ownCompany: boolean): ChainParty => ({
  id,
  projectId: 'p-mill',
  parentId: id === 'client' ? null : 'client',
  role: id === 'client' ? 'client' : 'main-contractor',
  name: `${id} (demo)`,
  companyNumber: null,
  ownCompany,
  contractValueExclVatCents: null,
  startsOn: null,
  endsOn: null,
  declarationStatus: id === 'client' ? null : 'not-declared',
  declarationReference: null,
  declaredOn: null,
  declarationNote: null,
  version: 1,
});

describe('PlanLending', () => {
  let fixture: ComponentFixture<PlanLending>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(parties: ChainParty[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PlanLending);
    fixture.componentRef.setInput('shifts', SHIFTS);
    fixture.componentRef.setInput('workers', WORKERS);
    fixture.componentRef.setInput('sites', SITES);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/employers').flush({ employers: EMPLOYERS });
    await settle(fixture);
    http.expectOne('/api/v1/projects/p-mill/chain').flush({ parties });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('asks once whether an own employee is lent when the chain lacks the own company', async () => {
    await render([party('client', false), party('builder', false)]);
    const items = root.querySelectorAll('li');
    expect(items.length).toBe(1);
    expect(root.textContent).toContain('Is Robin (demo) lent to another company?');
    expect(root.textContent).toContain('2 days');
    expect(root.textContent).toContain('art. 32');
    // Advice only: no button that records, files or blocks anything.
    expect(root.querySelector('button')).toBeNull();
  });

  it('shows nothing once the own company is in the chain', async () => {
    await render([party('client', false), party('builder', true)]);
    expect(root.querySelector('section')).toBeNull();
  });

  it('shows nothing while no chain is recorded for the project', async () => {
    await render([]);
    expect(root.querySelector('section')).toBeNull();
  });
});
