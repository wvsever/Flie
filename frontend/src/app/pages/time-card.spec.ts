import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { MyDay, MyTime } from '../api/models';
import { settle } from '../testing/settle';
import { TimeCard } from './time-card';

const OFF: MyTime = {
  date: '2026-11-30',
  state: 'off',
  workedTodayMs: 0,
  sessions: [],
  events: [],
};
const HARBOUR = {
  id: 's1',
  label: 'Harbour Lane 12',
  address: '12 Harbour Lane',
  timezone: 'Europe/Brussels',
};
const YARD = { id: 's2', label: 'Harbour Lane yard', address: '', timezone: 'Europe/Brussels' };

function day(...sites: (typeof HARBOUR)[]): MyDay {
  return {
    date: '2026-11-30',
    worker: { id: 'w', displayName: 'Robin' },
    assignments: sites.map((worksite, index) => ({
      assignmentId: `a${index}`,
      siteRole: 'crew' as const,
      worksite,
    })),
  };
}

describe('TimeCard', () => {
  let fixture: ComponentFixture<TimeCard>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(myDay: MyDay, time: MyTime = OFF): Promise<void> {
    TestBed.configureTestingModule({
      imports: [TimeCard],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(TimeCard);
    fixture.componentRef.setInput('day', myDay);
    fixture.detectChanges();
    http.expectOne('/api/v1/me/time').flush(time);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function button(text: string): HTMLButtonElement {
    const found = [...root.querySelectorAll('button')].find(
      (candidate) => candidate.textContent.trim() === text,
    );
    if (found === undefined) throw new Error(`no button ${text}`);
    return found;
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('prefills the single planned site and starts work with one tap', async () => {
    await render(day(HARBOUR));
    expect(root.querySelector('.time-site')?.textContent).toContain('at Harbour Lane 12');
    button('Start work').click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/me/time-events' });
    const body = request.request.body as {
      id: string;
      type: string;
      occurredAt: string;
      worksiteId: string | null;
    };
    expect(body.type).toBe('start');
    expect(body.worksiteId).toBe('s1');
    expect(body.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(Math.abs(Date.parse(body.occurredAt) - Date.now())).toBeLessThan(5000);
  });

  it('starts with the site pending when several sites are planned, without blocking', async () => {
    await render(day(HARBOUR, YARD));
    expect(root.querySelector('.time-site')?.textContent).toContain('Site not chosen yet');
    button('Start work').click();
    const body = http.expectOne('/api/v1/me/time-events').request.body as {
      worksiteId: string | null;
    };
    expect(body.worksiteId).toBeNull();
  });

  it('starts with the site pending when nothing is planned', async () => {
    await render(day());
    button('Start work').click();
    expect(
      (http.expectOne('/api/v1/me/time-events').request.body as { worksiteId: unknown }).worksiteId,
    ).toBeNull();
  });

  it('retries an action that failed offline with the same id and time, so it cannot be recorded twice', async () => {
    await render(day(HARBOUR));
    button('Start work').click();
    const first = http.expectOne('/api/v1/me/time-events');
    const sent = first.request.body as Record<string, unknown>;
    first.flush('', { status: 504, statusText: 'Gateway Timeout' });
    await settle(fixture);
    http.match('/api/v1/me/time').forEach((request) => {
      request.flush(OFF);
    });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Nothing was recorded');

    button('Try again').click();
    const second = http.expectOne('/api/v1/me/time-events');
    expect(second.request.body).toEqual(sent);
  });

  it('offers break and stop while working, and shows the start time and site', async () => {
    await render(day(HARBOUR), {
      date: '2026-11-30',
      state: 'working',
      workedTodayMs: 3_600_000,
      sessions: [
        {
          startEventId: 'e1',
          startedAt: '2026-11-30T07:00:00.000Z',
          endedAt: null,
          worksiteId: 's1',
          worksiteLabel: 'Harbour Lane 12',
          siteLinked: false,
          workedMs: 3_600_000,
          breakMs: 0,
        },
      ],
      events: [{ id: 'e1', type: 'start', occurredAt: '2026-11-30T07:00:00.000Z' }],
    });
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Working since 08:00');
    expect(root.textContent).toContain('Worked today: 1 h 0 min');
    expect(() => button('Take a break')).not.toThrow();
    expect(() => button('Stop work')).not.toThrow();
    expect(() => button('Start work')).toThrow();
  });

  it('lets the worker set a pending site afterwards', async () => {
    await render(day(HARBOUR), {
      date: '2026-11-30',
      state: 'working',
      workedTodayMs: 0,
      sessions: [
        {
          startEventId: 'e1',
          startedAt: '2026-11-30T07:00:00.000Z',
          endedAt: null,
          worksiteId: null,
          worksiteLabel: null,
          siteLinked: false,
          workedMs: 0,
          breakMs: 0,
        },
      ],
      events: [{ id: 'e1', type: 'start', occurredAt: '2026-11-30T07:00:00.000Z' }],
    });
    button('Choose the site').click();
    http.expectOne('/api/v1/site-labels').flush({
      sites: [
        { id: 's1', label: 'Harbour Lane 12' },
        { id: 's2', label: 'Harbour Lane yard' },
      ],
    });
    await settle(fixture);
    const yard = [...root.querySelectorAll<HTMLInputElement>('input[type="radio"]')].find(
      (input) => input.value === 's2',
    );
    yard?.click();
    await settle(fixture);
    button('Use this site').click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/me/time-events/e1/site' });
    expect((request.request.body as { worksiteId: string }).worksiteId).toBe('s2');
  });

  it('explains instead of offering Start work when the member has no worker record', async () => {
    TestBed.configureTestingModule({
      imports: [TimeCard],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(TimeCard);
    fixture.componentRef.setInput('day', { date: '2026-11-30', worker: null, assignments: [] });
    fixture.detectChanges();
    http
      .expectOne('/api/v1/me/time')
      .flush({ status: 409, reason: 'no-worker' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('not linked to a worker record');
    expect(() => button('Start work')).toThrow();
  });

  it('always says this is not an official attendance registration', async () => {
    await render(day());
    expect(root.textContent).toContain('not an official attendance registration');
  });
});
