import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { PlanPage } from './plan';

describe('PlanPage', () => {
  it('publishes based on the revision it showed and reloads', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PlanPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/workers').flush({ workers: [] });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
    http
      .expectOne((r) => r.url.startsWith('/api/v1/plan?from='))
      .flush({
        shifts: [],
        absences: [],
        latestRevision: { number: 3, publishedAt: '2026-06-10T08:00:00.000Z' },
        unpublished: true,
        calendar: [],
      });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Unpublished changes');
    [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Publish')?.click();
    await settle(fixture);
    const publish = http.expectOne('/api/v1/plan/publish');
    expect(publish.request.body).toMatchObject({ basedOn: 3 });
    publish.flush({ revision: { number: 4 }, replayed: false });
    await settle(fixture);
    http
      .expectOne((r) => r.url.startsWith('/api/v1/plan?from='))
      .flush({
        shifts: [],
        absences: [],
        latestRevision: { number: 4, publishedAt: '2026-06-10T09:00:00.000Z' },
        unpublished: false,
        calendar: [],
      });
    await settle(fixture);
    expect(root.textContent).toContain('Plan published.');
    expect(root.textContent).toContain('Revision 4 published');
  });

  it('shows the week as people by days, with planned hours, and fills the form from a cell', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PlanPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: 'w1', displayName: 'Robin Worker', active: true },
        { id: 'w2', displayName: 'Kim Roofer', active: true },
      ],
    });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
    const request = http.expectOne((r) => r.url.startsWith('/api/v1/plan?from='));
    const monday = new URL(request.request.url, 'http://x').searchParams.get('from') ?? '';
    const shift = (id: string, startsAt: string, endsAt: string) => ({
      id,
      workerId: 'w1',
      workerName: 'Robin Worker',
      worksiteLabel: 'Harbour Lane 12',
      date: monday,
      startsAt,
      endsAt,
      note: '',
      dayOffReason: null,
    });
    request.flush({
      shifts: [shift('s1', '07:00', '12:00'), shift('s2', '12:30', '16:00')],
      absences: [],
      latestRevision: null,
      unpublished: true,
      calendar: [],
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const rows = [...root.querySelectorAll('.week-grid tbody tr')];
    expect(rows.map((row) => row.querySelector('th')?.textContent.trim())).toEqual([
      'Kim Roofer',
      'Robin Worker',
    ]);
    expect(rows[1]?.querySelectorAll('.entry')).toHaveLength(2);
    expect(rows[1]?.querySelector('.col-total')?.textContent.trim()).toBe('8:30');
    expect(rows[0]?.querySelector('.col-total')?.textContent.trim()).toBe('–');
    // Robin's Monday is planned, so it offers no shortcut; Kim's Monday does.
    expect(rows[1]?.querySelectorAll('td')[0]?.querySelector('.cell-add')).toBeNull();
    rows[0]?.querySelector<HTMLButtonElement>('td .cell-add')?.click();
    await settle(fixture);
    expect(root.querySelector<HTMLSelectElement>('#plan-worker')?.value).toBe('w2');
    expect(root.querySelector<HTMLInputElement>('#plan-date')?.value).toBe(monday);
  });

  // BC12, ADR 0033: the company's days off in the plan. Invented names and dates.
  const REST_DAY = (date: string) => ({
    id: 'c1',
    kind: 'rest-day',
    name: 'Rest day',
    startsOn: date,
    endsOn: date,
    origin: 'Synthetic calendar',
  });

  async function open(
    worksites: object[] = [{ id: 'site1', label: 'Harbour Lane 12', state: 'active' }],
  ) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PlanPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/workers').flush({
      workers: [{ id: 'w1', displayName: 'Robin Worker', active: true }],
    });
    http.expectOne('/api/v1/worksites').flush({ worksites });
    const request = http.expectOne((r) => r.url.startsWith('/api/v1/plan?from='));
    const monday = new URL(request.request.url, 'http://x').searchParams.get('from') ?? '';
    return { http, fixture, request, monday, root: fixture.nativeElement as HTMLElement };
  }

  it('marks a day off in the week and warns about a shift on it without a reason', async () => {
    const { http, fixture, request, monday, root } = await open();
    const shift = (id: string, dayOffReason: string | null) => ({
      id,
      workerId: 'w1',
      workerName: 'Robin Worker',
      worksiteLabel: 'Harbour Lane 12',
      date: monday,
      startsAt: id === 's1' ? '07:00' : '13:00',
      endsAt: id === 's1' ? '12:00' : '16:00',
      note: '',
      dayOffReason,
    });
    request.flush({
      shifts: [shift('s1', null), shift('s2', 'Urgent repair')],
      absences: [],
      latestRevision: null,
      unpublished: true,
      calendar: [REST_DAY(monday)],
    });
    for (const r of http.match((r) => r.url.startsWith('/api/v1/calendar?')))
      r.flush({ entries: [] });
    await settle(fixture);
    expect(root.querySelector('.week-grid thead th:nth-child(2)')?.textContent).toContain(
      'Rest day',
    );
    expect(root.querySelector('.week-grid tbody td')?.classList).toContain('day-off');
    expect(root.querySelectorAll('.week-grid tbody td.day-off')).toHaveLength(1);
    expect(root.textContent).toContain('Shifts this week on a company day off: 1.');
    // Advice, not an error (D-935cac80).
    expect(root.querySelector('.notice-error')).toBeNull();
    const entries = [...root.querySelectorAll('.week-grid .entry')];
    expect(entries[0]?.classList).toContain('entry-warning');
    expect(entries[0]?.textContent).toContain('On a day off (Rest day)');
    expect(entries[1]?.classList).not.toContain('entry-warning');
    expect(entries[1]?.textContent).toContain('Day off: Urgent repair');
  });

  // ADR 0033 amendment of 23 December 2026: a day off of one site or region.
  it('warns only for a shift at a site the day off reaches, and leaves the day itself unmarked', async () => {
    const { http, fixture, request, monday, root } = await open([
      { id: 'site1', label: 'Harbour Lane 12', state: 'active', region: 'flanders' },
      { id: 'site2', label: 'Mill Road 3', state: 'active', region: null },
    ]);
    const shift = (id: string, worksiteId: string, startsAt: string, endsAt: string) => ({
      id,
      workerId: 'w1',
      workerName: 'Robin Worker',
      worksiteId,
      worksiteLabel: worksiteId,
      date: monday,
      startsAt,
      endsAt,
      note: '',
      dayOffReason: null,
    });
    const region = { ...REST_DAY(monday), region: 'flanders' };
    request.flush({
      shifts: [shift('s1', 'site1', '07:00', '12:00'), shift('s2', 'site2', '13:00', '16:00')],
      absences: [],
      latestRevision: null,
      unpublished: true,
      calendar: [],
      siteCalendar: [region],
    });
    http
      .expectOne((r) => r.url.startsWith('/api/v1/calendar?'))
      .flush({ entries: [], siteEntries: [region] });
    await settle(fixture);
    expect(root.querySelector('.week-grid tbody td.day-off')).toBeNull();
    const entries = [...root.querySelectorAll('.week-grid .entry')];
    expect(entries[0]?.textContent).toContain('On a day off (Rest day)');
    expect(entries[1]?.textContent).not.toContain('On a day off');
    // The form warns once a site the day off reaches is chosen.
    const choose = async (value: string) => {
      const select = root.querySelector<HTMLSelectElement>('#plan-site');
      if (select === null) throw new Error('site');
      select.value = value;
      select.dispatchEvent(new Event('change'));
      await settle(fixture);
    };
    await choose('site2');
    expect(root.querySelector('#plan-day-off-warning')).toBeNull();
    await choose('site1');
    expect(root.querySelector('#plan-day-off-warning')?.textContent).toContain('Rest day');
  });

  it('warns before planning a shift on a day off and sends an optional reason', async () => {
    const { http, fixture, request, root } = await open();
    request.flush({
      shifts: [],
      absences: [],
      latestRevision: null,
      unpublished: false,
      calendar: [],
    });
    const day = http.expectOne((r) => r.url.startsWith('/api/v1/calendar?'));
    const date = new URL(day.request.url, 'http://x').searchParams.get('from') ?? '';
    day.flush({ entries: [REST_DAY(date)] });
    await settle(fixture);

    const choose = (id: string, value: string) => {
      const select = root.querySelector<HTMLSelectElement>(id);
      if (select === null) throw new Error(id);
      select.value = value;
      select.dispatchEvent(new Event('change'));
    };
    choose('#plan-worker', 'w1');
    choose('#plan-site', 'site1');
    await settle(fixture);
    expect(root.textContent).toContain('is a company day off (Rest day)');
    expect(root.textContent).toContain('Is this a construction rest day (joint committee 124)?');
    const submit = root.querySelector<HTMLButtonElement>('.plan-form button[type="submit"]');
    // The reason is optional: the shift can be added without one.
    expect(submit?.disabled).toBe(false);
    const reason = root.querySelector<HTMLInputElement>('#plan-day-off-reason');
    expect(reason?.required).toBe(false);
    if (reason === null) throw new Error('no reason field');
    reason.value = 'Concrete pour cannot wait';
    reason.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(submit?.disabled).toBe(false);
    submit?.click();
    await settle(fixture);
    const add = http.expectOne('/api/v1/plan/shifts');
    expect(add.request.body).toMatchObject({
      workerId: 'w1',
      worksiteId: 'site1',
      date,
      dayOffReason: 'Concrete pour cannot wait',
    });
  });

  it('plans a shift on a day off without a reason and sends none', async () => {
    const { http, fixture, request, root } = await open();
    request.flush({
      shifts: [],
      absences: [],
      latestRevision: null,
      unpublished: false,
      calendar: [],
    });
    const day = http.expectOne((r) => r.url.startsWith('/api/v1/calendar?'));
    const date = new URL(day.request.url, 'http://x').searchParams.get('from') ?? '';
    day.flush({ entries: [REST_DAY(date)] });
    await settle(fixture);
    const select = (id: string, value: string) => {
      const element = root.querySelector<HTMLSelectElement>(id);
      if (element === null) throw new Error(id);
      element.value = value;
      element.dispatchEvent(new Event('change'));
    };
    select('#plan-worker', 'w1');
    select('#plan-site', 'site1');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('.plan-form button[type="submit"]')?.click();
    await settle(fixture);
    const add = http.expectOne('/api/v1/plan/shifts');
    expect(add.request.body).toMatchObject({ workerId: 'w1', worksiteId: 'site1', date });
    expect(add.request.body).not.toHaveProperty('dayOffReason');
  });
});
