import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import { EconomicUnemploymentDays } from './economic-unemployment-days';
import { serviceYearOf } from './economic-unemployment-plan-rules';

// BC42 Part B, ADR 0064 amendment of 16 December 2026; synthetic data.
const W1 = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const W2 = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

const year = serviceYearOf(localToday('Europe/Brussels'));
// The first Monday from 11 January of the service year: no public holiday in the next five weeks.
let monday = `${Number(year.from.slice(0, 4)) + 1}-01-11`;
while (new Date(`${monday}T00:00:00Z`).getUTCDay() !== 1) monday = shiftDays(monday, 1);
/** Five weeks in a row, Monday to Friday: a fifth week above the four-week limit. */
const FIVE_WEEKS = Array.from({ length: 35 }, (_, i) => shiftDays(monday, i)).filter((d) => {
  const day = new Date(`${d}T00:00:00Z`).getUTCDay();
  return day >= 1 && day <= 5;
});

function view(workerIds: readonly string[]) {
  return {
    from: year.from,
    to: year.to,
    workers: workerIds.map((id, i) => ({ id, displayName: `Worker ${i + 1} (demo)` })),
    engagements: workerIds.map((workerId) => ({
      workerId,
      employerId: 'e1',
      employerName: 'Demo Builders',
      startsOn: '2020-01-01',
      endsOn: null,
    })),
    assignments: workerIds.map((workerId) => ({
      workerId,
      worksiteId: SITE,
      startsOn: '2020-01-01',
      endsOn: null,
    })),
    worksites: [{ id: SITE, label: 'Harbour', address: 'Quay 1, 1000 Brussels' }],
    days: workerIds.flatMap((workerId) =>
      FIVE_WEEKS.map((date, i) => ({ id: `${workerId}-${i}`, workerId, date })),
    ),
    notices: [
      {
        id: 'n1',
        kind: 'full',
        firstDay: monday,
        lastDay: FIVE_WEEKS.at(-1),
        form: 'letter',
        worksiteId: null,
        workerIds: [W1],
        noticeDate: shiftDays(monday, -7),
        rvaNumber: 'RVA-DEMO-0001',
        rvaDate: shiftDays(monday, -7),
        version: 1,
      },
    ],
  };
}

describe('EconomicUnemploymentDays (BC42 Part B)', () => {
  let fixture: ComponentFixture<EconomicUnemploymentDays>;
  let http: HttpTestingController;

  function start(role: 'admin' | 'supervisor'): void {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Reviewer', role });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EconomicUnemploymentDays);
    fixture.detectChanges();
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows a supervisor the counts and the checklist without ever asking for the INSZ', async () => {
    start('supervisor');
    http.expectOne('/api/v1/worker-categories').flush({
      engagements: [
        { workerId: W1, startsOn: '2020-01-01', endsOn: null, workerCategory: 'unknown' },
      ],
      manualCommittee: [],
    });
    http
      .expectOne(`/api/v1/economic-unemployment?from=${year.from}&to=${year.to}`)
      .flush(view([W1]));
    await settle(fixture);
    // No request for the official identifiers and none for the company calendar.
    http.expectNone('/api/v1/official-identifiers');
    http.expectNone((r) => r.url.startsWith('/api/v1/calendar'));

    const root = fixture.nativeElement as HTMLElement;
    const text = root.textContent;
    expect(root.querySelector('[data-testid="econ-label"]')?.textContent).toContain(
      'Days planned in Flie; Constructiv counts all employers and accepted frost periods.',
    );
    expect(root.querySelector('[data-testid="econ-if"]')?.textContent).toContain(
      'If this worker is a PC 124 manual worker',
    );
    expect(root.querySelector('[data-testid="econ-over"]')?.textContent).toContain(
      'Above the four-week limit',
    );
    expect(text).toContain('25 economic days planned in Flie');
    expect(text).toContain('Above 24 days');
    const insz = root.querySelector('[data-testid="econ-insz"]')?.textContent ?? '';
    expect(insz).toContain('only administrators');
    expect(insz).not.toMatch(/\d{4}/);
    expect(text).toContain('Quay 1, 1000 Brussels');
    expect(text).toContain('RVA-DEMO-0001');
    expect(root.querySelector('[data-testid="econ-rva-unknown"]')?.textContent).toContain(
      'unknown',
    );
    // Supervisors read the notices but have no form to record them.
    expect(root.querySelector('[data-testid="econ-notice-form"]')).toBeNull();
  });

  it('shows an administrator the INSZ as recorded with its last four digits and leaves out other staff', async () => {
    start('admin');
    http.expectOne('/api/v1/worker-categories').flush({
      engagements: [
        { workerId: W1, startsOn: '2020-01-01', endsOn: null, workerCategory: 'manual' },
        { workerId: W2, startsOn: '2020-01-01', endsOn: null, workerCategory: 'other' },
      ],
      manualCommittee: [{ committee: '124', startsOn: '2000-01-01' }],
    });
    http.expectOne('/api/v1/official-identifiers').flush({
      workers: [{ workerId: W1, last4: '0123', updatedAt: '2026-01-01T00:00:00Z' }],
      employers: [],
      sites: [],
    });
    http
      .expectOne(`/api/v1/economic-unemployment?from=${year.from}&to=${year.to}`)
      .flush(view([W1, W2]));
    await settle(fixture);
    http.expectOne(`/api/v1/calendar?from=${year.from}&to=${year.to}`).flush({ entries: [] });
    await settle(fixture);

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector(`[data-testid="econ-worker-${W1}"]`)).not.toBeNull();
    expect(root.querySelector(`[data-testid="econ-worker-${W2}"]`)).toBeNull();
    expect(root.querySelector('[data-testid="econ-left-out"]')?.textContent).toContain('1 workers');
    expect(root.querySelector('[data-testid="econ-if"]')).toBeNull();
    expect(root.querySelector('[data-testid="econ-insz"]')?.textContent).toContain(
      'ending in …0123',
    );
    expect(root.querySelector('[data-testid="econ-notice-form"]')).not.toBeNull();
  });

  it('plans each chosen day with its own id', async () => {
    start('supervisor');
    http.expectOne('/api/v1/worker-categories').flush({ engagements: [], manualCommittee: [] });
    http
      .expectOne(`/api/v1/economic-unemployment?from=${year.from}&to=${year.to}`)
      .flush({ ...view([W1]), days: [], notices: [] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const select = root.querySelector<HTMLSelectElement>('#econ-worker');
    if (select === null) throw new Error('no worker select');
    select.value = W1;
    select.dispatchEvent(new Event('change'));
    const from = root.querySelector<HTMLInputElement>('#econ-from');
    const to = root.querySelector<HTMLInputElement>('#econ-to');
    if (from === null || to === null) throw new Error('no dates');
    from.value = monday;
    from.dispatchEvent(new Event('change'));
    to.value = shiftDays(monday, 6);
    to.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector('[data-testid="econ-to-plan"]')?.textContent).toContain('5');
    root.querySelector<HTMLButtonElement>('.btn-primary')?.click();
    const ids = new Set<string>();
    for (let i = 0; i < 5; i++) {
      await settle(fixture);
      const request = http.expectOne('/api/v1/economic-unemployment/days');
      const body = request.request.body as { id: string; workerId: string; date: string };
      expect(body.workerId).toBe(W1);
      expect(body.date).toBe(shiftDays(monday, i));
      ids.add(body.id);
      request.flush({ day: body }, { status: 201, statusText: 'Created' });
    }
    expect(ids.size).toBe(5);
    await settle(fixture);
    http
      .expectOne(`/api/v1/economic-unemployment?from=${year.from}&to=${year.to}`)
      .flush({ ...view([W1]), notices: [] });
    await settle(fixture);
    expect(root.querySelector('[data-testid="econ-notice"]')?.textContent).toContain(
      '5 days planned.',
    );
  });
});
