import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
  type TestRequest,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { WorkerLeaving } from './worker-leaving';

// BC53, ADR 0095; synthetic people.
const engagement = (id: string, startsOn: string, endsOn: string | null, employerId = 'own') => ({
  id,
  workerId: 'w1',
  employerId,
  startsOn,
  endsOn,
  postingStatus: 'domestic',
  postingNote: null,
  version: 1,
});

async function render(engagements: unknown[], id = 'e1') {
  localStorage.clear();
  TestBed.configureTestingModule({
    imports: [WorkerLeaving],
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  await TestBed.inject(I18n).loadPages();
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(WorkerLeaving);
  fixture.componentRef.setInput('id', id);
  fixture.detectChanges();
  http.expectOne('/api/v1/workers').flush({
    workers: [
      {
        id: 'w1',
        displayName: 'Tom Roofer',
        userId: 'u1',
        active: true,
        erased: false,
        version: 1,
        engagements,
      },
    ],
  });
  http.expectOne('/api/v1/employers').flush({
    employers: [
      { id: 'own', displayName: 'Us', ownCompany: true, state: 'active' },
      { id: 'agency', displayName: 'Agency (synthetic)', ownCompany: false, state: 'active' },
    ],
  });
  await settle(fixture);
  const answer = async (reply: (request: TestRequest) => void): Promise<void> => {
    for (let round = 0; round < 3; round++) {
      http.match(() => true).forEach(reply);
      await settle(fixture);
    }
  };
  const root = fixture.nativeElement as HTMLElement;
  return { answer, root, text: () => root.textContent.replace(/\s+/g, ' ') };
}

const answers = (request: TestRequest): void => {
  const url = request.request.url;
  if (url === '/api/v1/plan?from=2027-01-30&to=2027-04-02')
    request.flush({
      shifts: [
        { workerId: 'w1', date: '2027-02-02' },
        { workerId: 'w1', date: '2027-02-02' },
        { workerId: 'w2', date: '2027-02-03' },
      ],
      absences: [{ workerId: 'w1', date: '2027-02-08' }],
    });
  else if (url.startsWith('/api/v1/plan')) request.flush({ shifts: [], absences: [] });
  else if (url === '/api/v1/timesheets?week=2027-01-25' || url.endsWith('week=2027-01-18'))
    request.flush({
      timesheets: [
        {
          workerId: 'w1',
          workerName: 'Tom Roofer',
          sessionCount: 3,
          state: url.endsWith('25') ? 'submitted' : 'approved',
          dailyMs: [0, 0, 0, 0, 0, 0, 0],
        },
      ],
    });
  else if (url.startsWith('/api/v1/timesheets')) request.flush({ timesheets: [] });
  else if (url.startsWith('/api/v1/calendar')) request.flush({ entries: [] });
  else if (url === '/api/v1/payroll/given?worker=w1&from=2020-03-02&to=2027-01-25')
    request.flush({
      since: '2027-01-11',
      weeks: [
        { workerId: 'w1', weekStart: '2027-01-04', approvedAt: 'x', givenAt: null },
        { workerId: 'w1', weekStart: '2027-01-11', approvedAt: 'x', givenAt: 'y' },
        { workerId: 'w1', weekStart: '2027-01-18', approvedAt: 'x', givenAt: null },
        { workerId: 'w1', weekStart: '2027-01-25', approvedAt: null, givenAt: null },
      ],
    });
  else if (url === '/api/v1/vehicles')
    request.flush({
      vehicles: [
        { label: 'Van 3', assignments: [{ workerId: 'w1', startsOn: '2026-01-01', endsOn: null }] },
        {
          label: 'Van 4',
          assignments: [{ workerId: 'w1', startsOn: '2026-01-01', endsOn: '2027-01-29' }],
        },
      ],
    });
  else if (url === '/api/v1/driver-cards')
    request.flush({
      enabled: true,
      records: [
        { workerId: 'w1', engagementId: 'e1', endsOn: null, downloadedOn: '2027-01-20' },
        { workerId: 'w2', engagementId: 'e9', endsOn: null, downloadedOn: null },
      ],
    });
  else if (url === '/api/v1/wage-claims')
    request.flush({
      enabled: true,
      records: [
        { workerId: 'w1', receivedOn: '2026-05-01', closedOn: null },
        { workerId: 'w2', receivedOn: '2026-05-02', closedOn: null },
      ],
    });
  else if (url === '/api/v1/worker-items')
    request.flush({
      enabled: true,
      records: [
        { workerId: 'w1', name: 'Harness', returnedOn: null },
        { workerId: 'w1', name: 'Helmet', returnedOn: '2027-01-29' },
        { workerId: 'w2', name: 'Shed key', returnedOn: null },
      ],
    });
  else if (url === '/api/v1/workers/w1/open-work')
    request.flush({
      assignments: [
        { worksiteId: 's1', siteLabel: 'Quay', siteRole: 'supervisor', endsOn: null },
        { worksiteId: 's2', siteLabel: 'Yard', siteRole: 'crew', endsOn: '2027-03-01' },
        { worksiteId: 's3', siteLabel: 'Depot', siteRole: 'crew', endsOn: '2027-01-29' },
      ],
      workOrders: [
        { worksiteId: 's1', siteLabel: 'Quay', title: 'Gutter', plannedOn: '2027-01-20' },
      ],
    });
  else if (url === '/api/v1/expense-receipts?from=2027-02-10&to=2027-02-10')
    request.flush({
      complete: true,
      receipts: [
        { workerId: 'w1', state: 'submitted', spentOn: '2027-01-12' },
        { workerId: 'w1', state: 'approved', spentOn: '2027-01-13' },
        { workerId: 'w2', state: 'submitted', spentOn: '2027-01-14' },
      ],
    });
  else if (url === '/api/v1/expense-receipts/repayment')
    request.flush({
      complete: true,
      receipts: [
        { workerId: 'w1', state: 'approved', spentOn: '2027-01-13', amountCents: 1_250 },
        { workerId: 'w1', state: 'approved', spentOn: '2027-01-15', amountCents: 800 },
        { workerId: 'w2', state: 'approved', spentOn: '2027-01-15', amountCents: 9_900 },
      ],
    });
  else if (url === '/api/v1/members') request.flush({ members: [{ id: 'u1', status: 'active' }] });
  else request.flush({ status: 503 }, { status: 503, statusText: 'Service Unavailable' });
};

describe('WorkerLeaving', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-02-10T09:00:00Z') });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the dates and what is still open, once per day', async () => {
    const { answer, text } = await render([engagement('e1', '2020-03-02', '2027-01-29')]);
    await answer(answers);
    expect(text()).toContain('Dimona exit: on 1 Feb 2027 at the latest');
    expect(text()).toContain('by 31 May 2027');
    expect(text()).toContain('A claim on this worker’s wage still runs.');
    expect(text()).toContain('Shifts planned after the last day: 2 Feb 2027.');
    expect(text()).toContain('Absences planned after the last day: 8 Feb 2027.');
    expect(text()).toContain('starting on: 25 Jan 2027.');
    expect(text()).toContain('not marked as given to payroll, starting on: 18 Jan 2027.');
    expect(text()).toContain('Vehicle still assigned: Van 3.');
    expect(text()).not.toContain('Van 4');
    expect(text()).toContain('sign-in is still active');
    expect(text()).toContain('Not returned yet: Harness.');
    expect(text()).toContain('card was not downloaded since the last day');
    expect(text()).toContain('Still supervisor of Quay:');
    expect(text()).toContain('Still in the crew of Yard:');
    expect(text()).not.toContain('Depot');
    expect(text()).toContain('Work order not finished: Gutter, Quay, planned on 20 Jan 2027.');
    expect(text()).toContain('waiting for a decision, of: 12 Jan 2027.');
    expect(text()).toContain('not paid back yet: €20.50.');
    expect(text()).not.toContain('Could not be read');
  });

  it('names a part it could not read and leaves out what a new contract covers', async () => {
    const { answer, text } = await render([
      engagement('e1', '2020-03-02', '2027-01-29'),
      engagement('e2', '2027-02-01', null),
    ]);
    await answer((request) => {
      if (request.request.url === '/api/v1/timesheets?week=2027-01-04')
        request.flush({ status: 503 }, { status: 503, statusText: 'Service Unavailable' });
      else answers(request);
    });
    expect(text()).toContain('Could not be read:');
    expect(text()).not.toContain('Shifts planned after the last day');
    expect(text()).not.toContain('Van 3');
    expect(text()).not.toContain('Quay');
    // Money for an expense before the last day is still owed.
    expect(text()).toContain('not paid back yet: €20.50.');
    expect(text()).not.toContain('sign-in is still active');
  });

  it('prints a certificate with the dates and the kind of work, and nothing else', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    const { answer, root } = await render([engagement('e1', '2020-03-02', '2027-01-29')]);
    await answer(answers);
    const button = (): HTMLButtonElement | undefined =>
      [...root.querySelectorAll('button')].find((one) =>
        one.textContent.includes('Print the certificate'),
      );
    expect(button()?.disabled).toBe(true);
    const work = root.querySelector<HTMLInputElement>('#leaving-work');
    if (work === null) throw new Error('no field');
    work.value = 'Roofing';
    work.dispatchEvent(new Event('input'));
    await answer(answers);
    button()?.click();
    expect(print).toHaveBeenCalledOnce();
    expect(document.body.classList.contains('printing-certificate')).toBe(true);
    window.dispatchEvent(new Event('afterprint'));
    expect(document.body.classList.contains('printing-certificate')).toBe(false);
    const sheet = root.querySelector('.leaving-certificate')?.textContent.replace(/\s+/g, ' ');
    expect(sheet).toContain('Tom Roofer was employed from 2 Mar 2020 to 29 Jan 2027');
    expect(sheet).toContain('Kind of work: Roofing');
    print.mockRestore();
  });

  it('refuses an engagement that is open or with another company', async () => {
    const open = await render([engagement('e1', '2020-03-02', null)]);
    expect(open.text()).toContain('not an ended engagement of your own company');
    TestBed.resetTestingModule();
    const other = await render([engagement('e1', '2020-03-02', '2027-01-29', 'agency')]);
    expect(other.text()).toContain('not an ended engagement of your own company');
  });
});
