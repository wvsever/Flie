import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { MyDay, MyTime } from '../api/models';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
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
const WORKING: MyTime = {
  date: '2026-11-30',
  state: 'working',
  workedTodayMs: 3_600_000,
  sessions: [
    {
      startEventId: 'e1',
      startedAt: '2026-11-30T07:00:00.000Z',
      endedAt: null,
      worksiteId: null,
      worksiteLabel: null,
      siteLinked: false,
      workedMs: 3_600_000,
      breakMs: 0,
    },
  ],
  events: [{ id: 'e1', type: 'start', occurredAt: '2026-11-30T07:00:00.000Z' }],
};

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
  let device: MemoryDeviceStore;

  async function render(myDay: MyDay, time: MyTime | 'no-worker' = OFF): Promise<void> {
    device = new MemoryDeviceStore(true);
    TestBed.configureTestingModule({
      imports: [TimeCard],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(device) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(TimeCard);
    fixture.componentRef.setInput('day', myDay);
    fixture.detectChanges();
    await settle(fixture);
    const request = http.expectOne('/api/v1/me/time');
    if (time === 'no-worker')
      request.flush({ status: 409, reason: 'no-worker' }, { status: 409, statusText: 'Conflict' });
    else request.flush(time);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  /** Answers the time refresh that follows each send. */
  async function answerRefresh(time: MyTime): Promise<void> {
    await settle(fixture);
    http.match('/api/v1/me/time').forEach((request) => {
      request.flush(time);
    });
    await settle(fixture);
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
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: '/api/v1/me/time-events' });
    const body = request.request.body as {
      id: string;
      type: string;
      occurredAt: string;
      worksiteId: string | null;
    };
    expect(body).toMatchObject({ type: 'start', worksiteId: 's1' });
    expect(body.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(Math.abs(Date.parse(body.occurredAt) - Date.now())).toBeLessThan(5000);
  });

  it('starts with the site pending when several or no sites are planned', async () => {
    await render(day(HARBOUR, YARD));
    expect(root.querySelector('.time-site')?.textContent).toContain('Site not chosen yet');
    button('Start work').click();
    await settle(fixture);
    expect(
      (http.expectOne('/api/v1/me/time-events').request.body as { worksiteId: unknown }).worksiteId,
    ).toBeNull();
  });

  it('shows the tap at once offline, keeps it on the device and sends the identical request later', async () => {
    await render(day(HARBOUR));
    button('Start work').click();
    await settle(fixture);
    const first = http.expectOne('/api/v1/me/time-events');
    const sent = first.request.body as Record<string, unknown>;
    first.flush('', { status: 504, statusText: 'Gateway Timeout' });
    await answerRefresh(OFF);

    expect(root.querySelector('[role="status"]')?.textContent).toContain('Working since');
    expect(root.textContent).toContain('1 action(s) recorded on this device');
    expect(await device.keys('outbox:')).toHaveLength(1);

    button('Send now').click();
    await settle(fixture);
    const second = http.expectOne('/api/v1/me/time-events');
    expect(second.request.body).toEqual(sent);
    second.flush({ replayed: false }, { status: 201, statusText: 'Created' });
    await answerRefresh(WORKING);
    expect(root.textContent).not.toContain('recorded on this device');
    expect(await device.keys('outbox:')).toEqual([]);
  });

  it('shows a refused action with the reason and lets the worker discard it', async () => {
    await render(day(HARBOUR));
    button('Start work').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/me/time-events')
      .flush(
        { status: 409, reason: 'invalid-transition' },
        { status: 409, statusText: 'Conflict' },
      );
    await answerRefresh(WORKING);
    const alert = [...root.querySelectorAll('[role="alert"]')].find((element) =>
      element.textContent.includes('Not accepted'),
    );
    expect(alert?.textContent).toContain('Start work');
    expect(alert?.textContent).toContain('status changed');
    button('Discard').click();
    await settle(fixture);
    expect(root.textContent).not.toContain('Not accepted');
  });

  it('offers break and stop while working, and lets the worker set a pending site afterwards', async () => {
    await render(day(HARBOUR), WORKING);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Working since 08:00');
    expect(root.textContent).toContain('Worked today: 1 h 0 min');
    expect(() => button('Take a break')).not.toThrow();
    button('Choose the site').click();
    await settle(fixture);
    http.expectOne('/api/v1/site-labels').flush({
      sites: [
        { id: 's1', label: 'Harbour Lane 12' },
        { id: 's2', label: 'Harbour Lane yard' },
      ],
    });
    await settle(fixture);
    [...root.querySelectorAll<HTMLInputElement>('input[type="radio"]')]
      .find((input) => input.value === 's2')
      ?.click();
    await settle(fixture);
    button('Use this site').click();
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: '/api/v1/me/time-events/e1/site' });
    expect((request.request.body as { worksiteId: string }).worksiteId).toBe('s2');
  });

  it('explains instead of offering Start work when the member has no worker record', async () => {
    await render({ date: '2026-11-30', worker: null, assignments: [] }, 'no-worker');
    expect(root.textContent).toContain('not linked to a worker record');
    expect(() => button('Start work')).toThrow();
  });

  it('always says this is not an official attendance registration', async () => {
    await render(day());
    expect(root.textContent).toContain('not an official attendance registration');
  });
});
