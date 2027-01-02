import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { MyDay, MyTime } from '../api/models';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { TimeCard, handInDue } from './time-card';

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

  async function render(
    myDay: MyDay,
    time: MyTime | 'no-worker' = OFF,
    scannedSiteId: string | null = null,
    whileWaiting?: (card: HTMLElement) => void,
  ): Promise<void> {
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
    fixture.componentRef.setInput('scannedSiteId', scannedSiteId);
    fixture.detectChanges();
    await settle(fixture);
    const request = http.expectOne('/api/v1/me/time');
    whileWaiting?.(fixture.nativeElement as HTMLElement);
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
    Reflect.deleteProperty(navigator, 'geolocation');
  });

  type Outcome = { coords: { latitude: number; longitude: number } } | { code: 1 | 2 | 3 };
  /** A one-shot geolocation stub; records each request so tests can see it was asked once. */
  function stubLocation(outcome: Outcome): { calls: PositionOptions[] } {
    const calls: PositionOptions[] = [];
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition(
          success: (position: { coords: { latitude: number; longitude: number } }) => void,
          failure: (error: { code: number; PERMISSION_DENIED: 1 }) => void,
          options: PositionOptions,
        ) {
          calls.push(options);
          if ('coords' in outcome) success(outcome);
          else failure({ code: outcome.code, PERMISSION_DENIED: 1 });
        },
      },
    });
    return { calls };
  }

  const LABELS = {
    sites: [
      { id: 'far', label: 'Canal depot', latitude: 51.3, longitude: 4.4 },
      { id: 'none', label: 'No pin yet', latitude: null, longitude: null },
      { id: 'near-b', label: 'Bridge works', latitude: 50.851, longitude: 4.351 },
      { id: 'near-a', label: 'Abbey road', latitude: 50.851, longitude: 4.351 },
    ],
  };

  async function openChooserWithLabels(): Promise<void> {
    button('Change site').click();
    await settle(fixture);
    http.expectOne('/api/v1/site-labels').flush(LABELS);
    await settle(fixture);
  }

  function otherSiteOrder(): string[] {
    return [...root.querySelectorAll<HTMLInputElement>('input[type="radio"]')]
      .map((input) => input.value)
      .filter((value) => value !== '');
  }

  it('ranks sites by distance after one location request, keeping ties in list order and unpinned sites last', async () => {
    const { calls } = stubLocation({ coords: { latitude: 50.85, longitude: 4.35 } });
    await render(day());
    await openChooserWithLabels();
    expect(otherSiteOrder()).toEqual(['far', 'none', 'near-b', 'near-a']);
    button('Use my location').click();
    await settle(fixture);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.timeout).toBeGreaterThan(0);
    expect(otherSiteOrder()).toEqual(['near-b', 'near-a', 'far', 'none']);
    expect(root.textContent).toContain('Nearest site: Bridge works');
    expect(root.textContent).toMatch(/\d+ m/);
    const checked = root.querySelector<HTMLInputElement>('input[type="radio"]:checked');
    expect(checked?.value).toBe('near-b');
    // Nothing is sent: the position stays on the device and no event is recorded.
    http.expectNone(() => true);
  });

  it.each([
    [1, 'Location is off for Flie'],
    [3, 'could not be found'],
    [2, 'could not be found'],
  ] as const)('explains error code %s and keeps the list usable', async (code, text) => {
    stubLocation({ code });
    await render(day());
    await openChooserWithLabels();
    button('Use my location').click();
    await settle(fixture);
    expect(root.textContent).toContain(text);
    expect(otherSiteOrder()).toEqual(['far', 'none', 'near-b', 'near-a']);
    expect(button('Use my location').disabled).toBe(false);
  });

  it('suggests a far site from inaccurate coordinates without choosing for the worker beyond a preselection', async () => {
    stubLocation({ coords: { latitude: 0, longitude: 0 } });
    await render(day());
    await openChooserWithLabels();
    button('Use my location').click();
    await settle(fixture);
    expect(root.textContent).toMatch(/\d+(\.\d)? km/);
    // The preselection is only a default; nothing starts until the worker confirms and taps Start work.
    http.expectNone('/api/v1/me/time-events');
  });

  it('hides the location button when the browser has no geolocation', async () => {
    await render(day());
    await openChooserWithLabels();
    expect(() => button('Use my location')).toThrow();
  });

  it('preselects a scanned site but records nothing until Start work', async () => {
    await render(day(), OFF, 'near-a');
    http.expectOne('/api/v1/site-labels').flush(LABELS);
    await settle(fixture);
    expect(root.querySelector('.time-site')?.textContent).toContain('at Abbey road');
    expect(root.textContent).toContain('Tap Start work to confirm');
    http.expectNone('/api/v1/me/time-events');
    button('Start work').click();
    await settle(fixture);
    const body = http.expectOne('/api/v1/me/time-events').request.body as { worksiteId: string };
    expect(body.worksiteId).toBe('near-a');
  });

  it('reports an unknown code and leaves Start work available with the site pending', async () => {
    await render(day(), OFF, '00000000-0000-4000-8000-000000000000');
    http.expectOne('/api/v1/site-labels').flush(LABELS);
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent ?? root.textContent).toContain(
      'does not match an open site',
    );
    expect(root.querySelector('.time-site')?.textContent).toContain('Site not chosen yet');
    button('Start work').click();
    await settle(fixture);
    const body = http.expectOne('/api/v1/me/time-events').request.body as { worksiteId: unknown };
    expect(body.worksiteId).toBeNull();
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

  it('shows the planned site with its address, and keeps it visible while working without a site', async () => {
    await render(day(HARBOUR));
    expect(root.querySelector('.time-address')?.textContent).toContain('12 Harbour Lane');
    fixture.destroy();
    TestBed.resetTestingModule();
    await render(day(HARBOUR), WORKING);
    // Started with the site pending: the card still says where the worker is planned today.
    expect(root.textContent).toContain('Planned today: Harbour Lane 12, 12 Harbour Lane');
  });

  it('offline, names the queued start’s site once, without "Planned today" for the same site', async () => {
    await render(day(HARBOUR));
    button('Start work').click();
    await settle(fixture);
    http.expectOne('/api/v1/me/time-events').flush('', { status: 504, statusText: 'Offline' });
    await answerRefresh(OFF);
    expect(root.querySelector('.time-site')?.textContent).toContain('at Harbour Lane 12');
    expect(root.textContent).not.toContain('Planned today');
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

  it('leaves a work-order action to its order, until sending it failed', async () => {
    await render(day(HARBOUR));
    const outbox = TestBed.inject(Outbox);
    const path = '/work-orders/11111111-1111-4111-8111-111111111111/actions';
    await outbox.add(path, { mutationId: crypto.randomUUID(), action: 'start', version: 1 });
    await settle(fixture);
    expect(root.textContent).not.toContain('recorded on this device');
    const sent = outbox.sync();
    await settle(fixture);
    http.expectOne(`/api/v1${path}`).flush('', { status: 504, statusText: 'Gateway Timeout' });
    await sent;
    await settle(fixture);
    expect(root.textContent).toContain('1 action(s) recorded on this device');
    expect(button('Send now')).toBeTruthy();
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

  it('explains instead of offering Start work when the server says there is no worker record', async () => {
    // A day this device saw earlier still lists a worker; the server knows the link is gone.
    await render(day(), 'no-worker');
    expect(root.textContent).toContain('not linked to a worker record');
    expect(() => button('Start work')).toThrow();
  });

  it("explains at once, without asking for the time, when today's plan has no worker record", async () => {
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
    fixture.componentRef.setInput('day', { date: '2026-11-30', worker: null, assignments: [] });
    fixture.detectChanges();
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
    http.expectNone('/api/v1/me/time');
    expect(root.textContent).toContain('not linked to a worker record');
    expect(root.querySelector<HTMLElement>('.time-status')?.hidden).toBe(true);
    expect(() => button('Start work')).toThrow();
  });

  it('shows no Start work while the day is still loading', async () => {
    let waiting = '';
    await render(day(), 'no-worker', null, (card) => {
      waiting = card.textContent;
      expect(card.querySelector('.btn-primary')).toBeNull();
    });
    expect(waiting).toContain('Loading');
    expect(waiting).not.toContain('You are not working');
    expect(() => button('Start work')).toThrow();
  });

  /** 40 synthetic sites: 38 plain ones, one with accents and one more "Chaussée" without. */
  const FORTY = {
    sites: [
      ...Array.from({ length: 38 }, (_, index) => ({
        id: `site-${String(index + 1)}`,
        label: `Demo site ${String(index + 1).padStart(2, '0')}`,
        latitude: null,
        longitude: null,
      })),
      { id: 'mons', label: 'Chaussée de Mons 12', latitude: null, longitude: null },
      { id: 'mons-depot', label: 'CHAUSSEE depot', latitude: null, longitude: null },
    ],
  };

  async function openLongChooser(myDay: MyDay = day(HARBOUR, YARD)): Promise<HTMLInputElement> {
    await render(myDay);
    button('Change site').click();
    await settle(fixture);
    http.expectOne('/api/v1/site-labels').flush(FORTY);
    await settle(fixture);
    const field = root.querySelector<HTMLInputElement>('input[type="search"]');
    if (field === null) throw new Error('no search field');
    return field;
  }

  async function type(field: HTMLInputElement, text: string): Promise<void> {
    field.value = text;
    field.dispatchEvent(new Event('input'));
    await settle(fixture);
  }

  function radioValues(): string[] {
    return [...root.querySelectorAll<HTMLInputElement>('input[type="radio"]')].map(
      (input) => input.value,
    );
  }

  function liveText(): string {
    return (
      root.querySelector('.chooser [role="status"][aria-live="polite"]')?.textContent.trim() ?? ''
    );
  }

  it('offers no search field for eight sites or fewer', async () => {
    await render(day());
    await openChooserWithLabels();
    expect(root.querySelector('input[type="search"]')).toBeNull();
    expect(otherSiteOrder()).toHaveLength(4);
  });

  it('labels the search field and filters 40 sites by name, ignoring case and accents', async () => {
    const field = await openLongChooser();
    const label = root.querySelector(`label[for="${field.id}"]`);
    expect(label?.textContent.trim()).toBe('Search sites');
    expect(field.getAttribute('aria-describedby')).toBeTruthy();
    expect(radioValues()).toHaveLength(2 + 40 + 1);
    expect(liveText()).toBe('');

    await type(field, 'chaussee');
    expect(radioValues()).toEqual(['s1', 's2', 'mons', 'mons-depot', '']);
    expect(liveText()).toBe('Other sites matching: 2 of 40');

    await type(field, 'CHAUSSÉE mons');
    expect(radioValues()).toEqual(['s1', 's2', 'mons', '']);
    expect(liveText()).toBe('Other sites matching: 1 of 40');

    await type(field, '  ');
    expect(radioValues()).toHaveLength(43);
    expect(liveText()).toBe('');
  });

  it('keeps planned sites, the selected site and "choose later" when nothing matches', async () => {
    const field = await openLongChooser();
    const site = [...root.querySelectorAll<HTMLInputElement>('input[type="radio"]')].find(
      (input) => input.value === 'site-7',
    );
    site?.click();
    await settle(fixture);
    await type(field, 'no such place');
    expect(radioValues()).toEqual(['s1', 's2', 'site-7', '']);
    expect(liveText()).toBe('No other site matches "no such place".');
    expect(root.textContent).toContain('Not known yet, choose later');
    button('Use this site').click();
    await settle(fixture);
    expect(root.querySelector('.time-site')?.textContent).toContain('at Demo site 07');
  });

  it('starts fresh the next time the chooser opens', async () => {
    const field = await openLongChooser();
    await type(field, 'mons');
    button('Cancel').click();
    await settle(fixture);
    button('Change site').click();
    await settle(fixture);
    const again = root.querySelector<HTMLInputElement>('input[type="search"]');
    expect(again?.value).toBe('');
    expect(radioValues()).toHaveLength(43);
  });

  it('searches the cached list when the site list cannot be fetched', async () => {
    await render(day());
    await device.set('cache:robin:site-labels', FORTY.sites);
    button('Change site').click();
    await settle(fixture);
    http.expectOne('/api/v1/site-labels').flush('', { status: 504, statusText: 'Gateway Timeout' });
    await settle(fixture);
    const field = root.querySelector<HTMLInputElement>('input[type="search"]');
    expect(field).not.toBeNull();
    if (field === null) return;
    await type(field, 'mons 12');
    expect(radioValues()).toEqual(['mons', '']);
  });

  it('keeps a tap when an answer from before it arrives late, so a site can be linked at once', async () => {
    await render(day(HARBOUR, YARD));
    // A refresh is on its way (here from reconnecting) when the worker taps Start work.
    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    const before = http.expectOne('/api/v1/me/time');
    button('Start work').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/me/time-events')
      .flush({ replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    const after = http.expectOne('/api/v1/me/time');
    // The older answer, from before the start, arrives last but one: it must not undo the start.
    before.flush(OFF);
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Working since');
    after.flush(WORKING);
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Working since');
  });

  it('keeps a confirmed tap applied when the answer was requested before the tap was confirmed', async () => {
    await render(day(HARBOUR));
    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    const before = http.expectOne('/api/v1/me/time');
    button('Start work').click();
    await settle(fixture);
    const send = http.expectOne('/api/v1/me/time-events');
    // The stale answer lands while the start is still being sent.
    before.flush(OFF);
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Working since');
    send.flush({ replayed: false }, { status: 201, statusText: 'Created' });
    await answerRefresh(WORKING);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Working since');
    expect(() => button('Stop work')).not.toThrow();
  });

  it('always says this is not an official attendance registration', async () => {
    await render(day());
    expect(root.textContent).toContain('not an official attendance registration');
  });

  describe('official attendance link', () => {
    const LINK = 'https://checkinout.socialsecurity.be/?example=synthetic';
    const LINKED = { ...HARBOUR, officialAttendanceUrl: LINK };

    function official(): HTMLAnchorElement | null {
      return (
        [...root.querySelectorAll('a')].find((a) =>
          a.textContent.includes('Register official attendance'),
        ) ?? null
      );
    }

    it('opens the government service for the planned site, next to Start work, and says Flie sends nothing', async () => {
      await render(day(LINKED));
      const link = official();
      expect(link?.getAttribute('href')).toBe(LINK);
      expect(link?.getAttribute('target')).toBe('_blank');
      expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
      expect(root.textContent).toContain('Flie sends nothing there and does not register you.');
      expect(() => button('Start work')).not.toThrow();
      // Opening it records nothing.
      link?.dispatchEvent(new MouseEvent('click', { cancelable: true }));
      http.expectNone({ method: 'POST' });
    });

    it('puts the action straight under the status, before the site, Change site and the link', async () => {
      // Owner decision of 6 December 2026: nothing whose height varies sits above Start or Stop.
      const follows = (first: Element | null, second: Element | null): boolean =>
        first !== null &&
        second !== null &&
        (first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
      await render(day(LINKED));
      expect(follows(root.querySelector('.time-status'), button('Start work'))).toBe(true);
      expect(follows(button('Start work'), root.querySelector('.time-site'))).toBe(true);
      expect(follows(button('Start work'), button('Change site'))).toBe(true);
      expect(follows(root.querySelector('.time-address'), official())).toBe(true);
      fixture.destroy();
      TestBed.resetTestingModule();
      await render(day(LINKED), WORKING);
      expect(follows(root.querySelector('.time-status'), button('Take a break'))).toBe(true);
      expect(follows(button('Stop work'), root.querySelector('.time-site'))).toBe(true);
    });

    it('shows nothing for a site without a link, or before a site is chosen', async () => {
      await render(day(HARBOUR));
      expect(official()).toBeNull();
      fixture.destroy();
      TestBed.resetTestingModule();
      await render(day(LINKED, YARD));
      expect(official()).toBeNull();
    });

    it('stays offered while working at the site, for registering departure', async () => {
      const working: MyTime = {
        ...WORKING,
        sessions: WORKING.sessions.map((session) => ({ ...session, worksiteId: HARBOUR.id })),
      };
      await render(day(LINKED), working);
      expect(official()?.getAttribute('href')).toBe(LINK);
    });

    it('says the official service needs a connection when offline', async () => {
      await render(day(LINKED));
      window.dispatchEvent(new Event('offline'));
      await settle(fixture);
      expect(root.textContent).toContain('Registering official attendance needs a connection.');
      window.dispatchEvent(new Event('online'));
    });
  });

  describe('hand in this week (decision of 6 December 2026)', () => {
    // 2026-11-30 is a Monday; Friday is 2026-12-04.
    const week = (
      date: string,
      lastPlannedDay: string | null,
      state: 'draft' | 'submitted' | 'approved' = 'draft',
    ) => ({ date, handIn: { weekStart: '2026-11-30', lastPlannedDay, state } });

    it('waits for the last planned day of the week', () => {
      expect(handInDue(week('2026-12-02', '2026-12-03'))).toBe(false);
      expect(handInDue(week('2026-12-03', '2026-12-03'))).toBe(true);
      expect(handInDue(week('2026-12-05', '2026-12-03'))).toBe(true);
    });

    it('waits for Friday without a plan', () => {
      expect(handInDue(week('2026-12-03', null))).toBe(false);
      expect(handInDue(week('2026-12-04', null))).toBe(true);
    });

    it('goes once the week is handed in or approved', () => {
      expect(handInDue(week('2026-12-04', null, 'submitted'))).toBe(false);
      expect(handInDue(week('2026-12-04', null, 'approved'))).toBe(false);
    });

    it('keeps the button for a copy saved before the server sent the week', () => {
      expect(handInDue({ date: '2026-12-01' })).toBe(true);
    });

    it('shows the button after the day’s hours only when due', async () => {
      const ended = {
        ...WORKING,
        state: 'off' as const,
        sessions: WORKING.sessions.map((session) => ({
          ...session,
          endedAt: '2026-11-30T15:00:00.000Z',
        })),
      };
      await render(day(HARBOUR), { ...ended, ...week('2026-11-30', '2026-12-04') });
      expect(root.textContent).not.toContain('Hand in this week');
      fixture.destroy();
      TestBed.resetTestingModule();
      await render(day(HARBOUR), { ...ended, ...week('2026-11-30', '2026-11-30') });
      expect(root.textContent).toContain('Hand in this week');
    });
  });
});
