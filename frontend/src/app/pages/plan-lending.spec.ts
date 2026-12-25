import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ChainParty, Employer, LendingNote, Worker, Worksite } from '../api/models';
import { settle } from '../testing/settle';
import type { LendingShift } from './lending-rules';
import { PlanLending } from './plan-lending';

// BC26 acceptance, ADR 0047: planning an own employee on a project without the own company in
// its chain shows the lending question; nothing here blocks the plan or publishing. A lending
// note covering the planned days answers it (ADR 0047 amendment of 6 December 2026).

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
  {
    id: 'partner',
    displayName: 'Partner Builders (demo)',
    ownCompany: false,
    temporaryAgency: false,
    state: 'active',
    version: 1,
  },
];
const note = (startsOn: string, endsOn: string): LendingNote => ({
  id: `n-${startsOn}`,
  workerId: 'robin',
  borrowerEmployerId: 'partner',
  borrowerCompanyNumber: null,
  startsOn,
  endsOn,
  referenceKind: 'permission',
  reference: 'SYNTH-TOE-1',
  version: 1,
});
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
  instructionsClause: false,
  instructionsClauseOn: null,
  instructionsClauseReference: null,
  version: 1,
});

describe('PlanLending', () => {
  let fixture: ComponentFixture<PlanLending>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(
    parties: ChainParty[],
    notes: LendingNote[] = [],
    workers = WORKERS,
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PlanLending);
    fixture.componentRef.setInput('shifts', SHIFTS);
    fixture.componentRef.setInput('workers', workers);
    fixture.componentRef.setInput('sites', SITES);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/employers').flush({ employers: EMPLOYERS });
    http.expectOne('/api/v1/lending-notes').flush({ notes });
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
    // Advice only: the one button records a lending note; nothing files or blocks anything.
    const buttons = [...root.querySelectorAll('button')].map((b) => b.textContent.trim());
    expect(buttons).toEqual(['Record a lending note']);
  });

  // ADR 0047 amendment of 23 December 2026: art. 31, for another company's workers.
  it('names another company’s workers on the plan until the chain records the clause', async () => {
    const others = WORKERS.map((worker) => ({
      ...worker,
      engagements: [engagement('robin', 'partner')],
    }));
    const chain = (instructionsClause: boolean) => [
      party('client', false),
      { ...party('builder', true), instructionsClause },
    ];
    await render(chain(false), [], others);
    expect(root.textContent).toContain('Another company’s workers on this plan');
    expect(root.textContent).toContain(
      'Mill Road 3 (demo): Partner Builders (demo), workers planned: 1, from',
    );
    expect(root.textContent).toContain('such as safety instructions, are excepted');
    expect(root.textContent).toContain('You can still publish the plan');
    expect(root.textContent).not.toContain('lent to another company?');
    expect(root.querySelector('button')).toBeNull();
    fixture.destroy();
    TestBed.resetTestingModule();
    await render(chain(true), [], others);
    expect(root.querySelector('section')).toBeNull();
  });

  it('records a lending note for the planned days with the borrower chosen', async () => {
    await render([party('client', false), party('builder', false)]);
    (root.querySelector('button') as HTMLButtonElement).click();
    await settle(fixture);
    expect((root.querySelector('input[type=date]') as HTMLInputElement).value).toBe('2026-12-08');
    const kind = root.querySelector('select[id^=lending-kind]') as HTMLSelectElement;
    kind.value = 'notice';
    kind.dispatchEvent(new Event('change'));
    await settle(fixture);
    const reference = root.querySelector('input[id^=lending-reference]') as HTMLInputElement;
    reference.value = 'SYNTH-NOTICE-7';
    reference.dispatchEvent(new Event('input'));
    (root.querySelector('form') as HTMLFormElement).dispatchEvent(new Event('submit'));
    await settle(fixture);
    const request = http.expectOne('/api/v1/lending-notes');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toMatchObject({
      workerId: 'robin',
      borrowerEmployerId: 'partner',
      borrowerCompanyNumber: null,
      startsOn: '2026-12-08',
      endsOn: '2026-12-09',
      referenceKind: 'notice',
      reference: 'SYNTH-NOTICE-7',
    });
    // Only the link and the facts: no name or free text about the person is sent.
    expect(JSON.stringify(request.request.body)).not.toContain('Robin (demo)');
    request.flush(
      { note: note('2026-12-08', '2026-12-09') },
      { status: 201, statusText: 'Created' },
    );
    await settle(fixture);
    http.expectOne('/api/v1/lending-notes').flush({ notes: [note('2026-12-08', '2026-12-09')] });
    await settle(fixture);
    expect(root.textContent).toContain('Answered: a lending note covers every planned day.');
  });

  it('shows the question answered by a note covering every planned day', async () => {
    await render(
      [party('client', false), party('builder', false)],
      [note('2026-12-07', '2026-12-11')],
    );
    expect(root.textContent).toContain('Answered');
    expect(root.textContent).toContain('Lent to Partner Builders (demo)');
    expect(root.textContent).toContain('Prior permission: SYNTH-TOE-1.');
    expect(root.textContent).toContain('for three months at most');
    expect(root.querySelector('[data-lending-long]')).toBeNull();
    const buttons = [...root.querySelectorAll('button')].map((b) => b.textContent.trim());
    expect(buttons).toEqual(['Correct', 'Remove']);
  });

  it('says that a note is longer than construction allows, and still answers the question', async () => {
    await render(
      [party('client', false), party('builder', false)],
      [note('2026-12-07', '2027-06-07')],
    );
    expect(root.querySelector('[data-lending-long]')?.textContent).toContain('three months');
    expect(root.textContent).toContain('Answered');
  });

  it('keeps the question open for the days a note does not cover', async () => {
    await render(
      [party('client', false), party('builder', false)],
      [note('2026-12-08', '2026-12-08')],
    );
    expect(root.textContent).toContain('1 of 2 planned days are not covered');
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
