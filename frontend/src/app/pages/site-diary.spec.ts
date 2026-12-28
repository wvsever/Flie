import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import type { PurchaseOrder } from '../api/models';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import type { SiteDiaryDay } from '../shared/site-diary';
import { must } from '../testing/must';
import { purchaseDelivery, purchaseOrder } from '../testing/purchases';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import { SiteDiary } from './site-diary';

const DAY: SiteDiaryDay = {
  worksiteId: 's1',
  siteLabel: 'Harbour Lane 12',
  date: '2026-06-01',
  entry: null,
  sessions: [
    {
      workerId: 'w1',
      workerName: 'Robin Worker',
      employerName: 'Flie Demo',
      startedAt: '2026-06-01T06:00:00.000Z',
      endedAt: '2026-06-01T14:30:00.000Z',
      workedMs: 8 * 3_600_000,
      breakMs: 1_800_000,
    },
  ],
  canWrite: true,
};

describe('SiteDiary (BC7)', () => {
  let fixture: ComponentFixture<SiteDiary>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(day: SiteDiaryDay | 404, orders: PurchaseOrder[] | null = []) {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [SiteDiary],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'sam', displayName: 'Sam', role: 'supervisor' });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteDiary);
    fixture.componentRef.setInput('id', 's1');
    fixture.componentRef.setInput('date', '2026-06-01');
    fixture.detectChanges();
    await settle(fixture);
    const diary = http.expectOne('/api/v1/worksites/s1/diary?date=2026-06-01');
    if (day === 404) diary.flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    else diary.flush(day);
    http.expectOne('/api/v1/worksites/s1/assignments').flush({
      assignments: [
        {
          id: 'a1',
          workerId: 'w2',
          worksiteId: 's1',
          siteRole: 'crew',
          startsOn: '2026-01-05',
          endsOn: null,
          version: 1,
          workerName: 'Kim Roofer',
        },
      ],
    });
    http.expectOne('/api/v1/worksites/s1/work-orders').flush({ workOrders: [] });
    // A supervisor no longer on the site today cannot read its snags: said, not counted as 0.
    http
      .expectOne('/api/v1/worksites/s1/snags')
      .flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    const purchases = http.expectOne(
      '/api/v1/purchases?from=2026-06-01&to=2026-06-01&worksiteId=s1',
    );
    if (orders === null) purchases.flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    else
      purchases.flush({
        from: DAY.date,
        to: DAY.date,
        complete: true,
        requests: [],
        orders,
        invoices: [],
      });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  /** The outbox sends once the text is on the device; the page then reads the day again. */
  async function sent(entry: SiteDiaryDay['entry']) {
    await settle(fixture);
    const put = http.expectOne('/api/v1/worksites/s1/diary');
    put.flush({ entry, replayed: false });
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/diary?date=2026-06-01').flush({ ...DAY, entry });
    await settle(fixture);
    return put.request;
  }

  afterEach(() => {
    fixture.destroy();
    http.verify();
  });

  it('assembles the day and labels what was not recorded', async () => {
    await render(DAY);
    const text = root.textContent;
    expect(text).toContain('People: 1 · hours worked: 8:00');
    expect(text).toContain('Robin Worker');
    expect(text).toContain('Assigned to the site, no time recorded here: Kim Roofer.');
    expect(text).toContain('No work order planned for this day.');
    expect(text).toContain('Snags could not be read.');
    expect(text).toContain('No deliveries recorded.');
    expect(text).toContain('not an official site journal');
  });

  it('shows what was delivered that day, and says so when it cannot be read', async () => {
    const order = purchaseOrder({
      deliveries: [
        purchaseDelivery({ deliveredOn: DAY.date }),
        purchaseDelivery({ id: 'd2', deliveredOn: '2026-05-31' }),
        purchaseDelivery({ id: 'd3', deliveredOn: DAY.date, state: 'withdrawn' }),
      ],
    });
    await render(DAY, [order]);
    // Once on the page; the paper repeats it.
    const work = must(root.querySelector('[aria-labelledby="diary-work-heading"]')).textContent;
    expect(work.match(/Delivery from/g)).toHaveLength(1);
    expect(root.textContent).toContain('Delivery from Building Supplies (demo): 8');
  });

  it('shows the material booked per work order, and says so when it is not known', async () => {
    const line = { workOrderId: 'o1', workOrderTitle: 'Tiles', unit: 'bag' as const };
    await render({
      ...DAY,
      materials: [
        { ...line, item: 'Glue', quantityThousandths: 2500 },
        { ...line, item: 'Grout', quantityThousandths: 1000 },
      ],
    });
    expect(root.textContent).toContain('Material booked on Tiles: 2.5 bags · Glue, 1 bags · Grout');
    fixture.destroy();
    TestBed.resetTestingModule();
    await render(DAY);
    expect(root.textContent).toContain('Material could not be read.');
  });

  it('names who was planned without time once, and lists the crew messages', async () => {
    const shift = { startsAt: '07:00', endsAt: '15:30' };
    await render({
      ...DAY,
      planned: [
        { ...shift, workerId: 'w1', workerName: 'Robin Worker' },
        { ...shift, workerId: 'w2', workerName: 'Kim Roofer' },
        { startsAt: '16:00', endsAt: '17:00', workerId: 'w2', workerName: 'Kim Roofer' },
      ],
      messages: [
        {
          kind: 'safety',
          text: 'Scaffold closed',
          sentAt: '2026-06-01T06:00:00.000Z',
          requiresConfirmation: true,
          recipients: 2,
          confirmed: 1,
        },
      ],
    });
    const text = root.textContent;
    expect(text).toContain('Planned here in the published plan: 2.');
    expect(text).toContain('Planned here, no time recorded here: Kim Roofer.');
    expect(text).not.toContain('Assigned to the site, no time recorded');
    expect(text).toContain('Scaffold closed');
    expect(text).toContain('1 of 2 confirmed');
    const paper = must(root.querySelector('.print-area')).textContent;
    expect(paper).not.toContain('Kim Roofer');
    expect(paper).not.toContain('Scaffold closed');
  });

  it('says nothing about a plan it does not know, and says when nobody was planned', async () => {
    await render({ ...DAY, planned: null, messages: [] });
    expect(root.textContent).not.toContain('published plan');
    expect(root.textContent).toContain('No message for the crew of this day.');
    fixture.destroy();
    TestBed.resetTestingModule();
    await render({ ...DAY, planned: [] });
    expect(root.textContent).toContain('Nobody was planned here in the published plan.');
  });

  it('prints the saved day per company, without names', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    await render({
      ...DAY,
      materials: [],
      entry: {
        weather: 'rain',
        note: 'Formwork done',
        version: 1,
        updatedByName: 'Sam',
        updatedAt: '2026-06-01T15:00:00.000Z',
      },
    });
    const paper = must(root.querySelector('.print-area')).textContent;
    expect(paper).toContain('Harbour Lane 12');
    expect(paper).toContain('Weather: Rain');
    expect(paper).toContain('Formwork done');
    expect(paper).toContain('Flie Demo: people: 1, hours: 8:00');
    expect(paper).toContain('No material booked on this day.');
    for (const name of ['Robin', 'Kim', 'Sam']) expect(paper).not.toContain(name);

    const button = must(root.querySelector<HTMLButtonElement>('flie-site-diary-print button'));
    button.click();
    await vi.waitFor(() => {
      expect(print).toHaveBeenCalledOnce();
    });
    window.dispatchEvent(new Event('afterprint'));

    // Typed and not saved: the paper would miss it.
    const note = must(root.querySelector<HTMLTextAreaElement>('#diary-note'));
    note.value = 'Formwork done, and cleaned';
    note.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(button.disabled).toBe(true);
    print.mockRestore();
  });

  it('does not call an unreadable delivery list empty', async () => {
    await render(DAY, null);
    expect(root.textContent).toContain('Deliveries could not be read.');
    expect(root.textContent).not.toContain('No deliveries recorded.');
  });

  it('saves the weather and note against the version it showed', async () => {
    await render(DAY);
    const weather = must(root.querySelector<HTMLSelectElement>('#diary-weather'));
    weather.value = 'rain';
    weather.dispatchEvent(new Event('change'));
    const note = must(root.querySelector<HTMLTextAreaElement>('#diary-note'));
    note.value = 'Formwork east wall.';
    note.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    must(root.querySelector<HTMLFormElement>('form')).dispatchEvent(new Event('submit'));
    const put = await sent({
      weather: 'rain',
      note: 'Formwork east wall.',
      version: 1,
      updatedByName: 'Sam Supervisor',
      updatedAt: '2026-06-01T15:00:00.000Z',
    });
    expect(put.method).toBe('PUT');
    expect(put.body).toEqual({
      date: '2026-06-01',
      version: 0,
      weather: 'rain',
      note: 'Formwork east wall.',
    });
    expect(root.textContent).toContain('Saved.');
    expect(root.textContent).toContain('Last changed by Sam Supervisor');
  });

  it('offers the tick list only where the company switched it on, and saves what is ticked', async () => {
    await render(DAY);
    expect(root.querySelector('#diary-mark')).toBeNull();
    TestBed.resetTestingModule();
    await render({ ...DAY, temperatureList: true });
    expect(root.querySelector('[name="heating"]')).toBeNull();
    const mark = must(root.querySelector<HTMLSelectElement>('#diary-mark'));
    mark.value = 'cold';
    mark.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    must(root.querySelector<HTMLInputElement>('[name="heating"]')).click();
    expect(root.textContent).toContain('art. V.1-6');
    expect(root.textContent).not.toMatch(/°|WBGT/);
    must(root.querySelector<HTMLFormElement>('form')).dispatchEvent(new Event('submit'));
    await settle(fixture);
    const put = http.expectOne('/api/v1/worksites/s1/diary');
    expect(put.request.body).toMatchObject({ dayMark: 'cold', measures: ['heating'] });
    put.flush({});
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/diary?date=2026-06-01').flush({
      ...DAY,
      temperatureList: true,
      entry: {
        weather: null,
        note: '',
        dayMark: 'cold',
        measures: ['heating'],
        version: 1,
        updatedByName: 'Sam Supervisor',
        updatedAt: '2026-06-01T15:00:00.000Z',
      },
    });
    await settle(fixture);
    expect(must(root.querySelector<HTMLInputElement>('[name="heating"]')).checked).toBe(true);
  });

  it('shows the ticks of a day that can no longer be written', async () => {
    await render({
      ...DAY,
      canWrite: false,
      entry: {
        weather: 'heat',
        note: '',
        dayMark: 'hot',
        measures: ['cool-drinks'],
        version: 1,
        updatedByName: 'Sam Supervisor',
        updatedAt: '2026-06-01T15:00:00.000Z',
      },
    });
    expect(root.textContent).toContain('Hot day: Cool drinks');
  });

  it('shows a read-only day when the server says it can no longer be written', async () => {
    await render({ ...DAY, canWrite: false, sessions: [] });
    expect(root.querySelector('form')).toBeNull();
    const text = root.textContent;
    expect(text).toContain('Weather: Not recorded');
    expect(text).toContain('No note written.');
    expect(text).toContain('No time recorded at this site on this day.');
  });

  describe('without a signal (ADR 0175)', () => {
    const today = localToday('Europe/Brussels');
    const url = `/api/v1/worksites/s1/diary?date=${today}`;
    const offline = (request: string | { method: string; url: string }): void => {
      http.expectOne(request).error(new ProgressEvent('error'), { status: 0 });
    };
    const rest = (): void => {
      for (const request of http.match(({ url }) => !url.includes('/diary')))
        request.error(new ProgressEvent('error'), { status: 0 });
    };
    const write = async (text: string): Promise<void> => {
      const note = must(root.querySelector<HTMLTextAreaElement>('#diary-note'));
      note.value = text;
      note.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      must(root.querySelector<HTMLFormElement>('form')).dispatchEvent(new Event('submit'));
      await settle(fixture);
    };
    const press = async (label: string): Promise<void> => {
      must(
        [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === label),
      ).click();
      await settle(fixture);
    };
    const PUT = { method: 'PUT', url: '/api/v1/worksites/s1/diary' };
    const theirs = {
      weather: 'dry' as const,
      note: 'Theirs (demo)',
      version: 1,
      updatedByName: 'Alex',
      updatedAt: '2026-06-01T15:00:00.000Z',
    };

    async function open(): Promise<void> {
      TestBed.configureTestingModule({
        imports: [SiteDiary],
        providers: [
          provideHttpClient(),
          provideHttpClientTesting(),
          provideRouter([]),
          { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
        ],
      });
      TestBed.inject(Session).user.set({ id: 'sam', displayName: 'Sam', role: 'supervisor' });
      await TestBed.inject(I18n).loadPages();
      http = TestBed.inject(HttpTestingController);
      await mount();
    }
    async function mount(): Promise<void> {
      fixture = TestBed.createComponent(SiteDiary);
      fixture.componentRef.setInput('id', 's1');
      fixture.detectChanges();
      await settle(fixture);
      root = fixture.nativeElement as HTMLElement;
    }

    it('keeps one text per day, also after a restart, and sends the last one', async () => {
      await open();
      offline(url);
      rest();
      await settle(fixture);
      expect(root.querySelector('[data-offline]')?.textContent).toContain('has not read this day');
      await write('First (demo)');
      offline(PUT);
      await settle(fixture);
      expect(root.querySelector('[data-waiting]')).not.toBeNull();
      await write('Second (demo)');
      offline(PUT);
      await settle(fixture);
      expect(TestBed.inject(Outbox).pending()).toHaveLength(1);

      fixture.destroy();
      await mount();
      offline(PUT);
      await settle(fixture);
      offline(url);
      rest();
      await settle(fixture);
      expect(root.querySelector<HTMLTextAreaElement>('#diary-note')?.value).toBe('Second (demo)');

      window.dispatchEvent(new Event('online'));
      await settle(fixture);
      const put = http.expectOne(PUT);
      expect(put.request.body).toMatchObject({ date: today, version: 0, note: 'Second (demo)' });
      put.flush({});
      await settle(fixture);
      http
        .expectOne(url)
        .flush({ ...DAY, date: today, entry: { ...theirs, note: 'Second (demo)' } });
      rest();
      await settle(fixture);
      expect(root.querySelector('[data-waiting]')).toBeNull();
      expect(TestBed.inject(Outbox).actions()).toEqual([]);
    });

    it('lets the person choose when somebody else wrote meanwhile, and loses no text', async () => {
      await open();
      http.expectOne(url).flush({ ...DAY, date: today });
      rest();
      await settle(fixture);
      await write('Mine (demo)');
      http.expectOne(PUT).flush({ reason: 'stale-version' }, { status: 409, statusText: 'x' });
      await settle(fixture);
      http.expectOne(url).flush({ ...DAY, date: today, entry: theirs });
      await settle(fixture);
      const note = must(root.querySelector<HTMLTextAreaElement>('#diary-note'));
      expect(note.value).toBe('Theirs (demo)');
      expect(root.querySelector('[data-refused]')?.textContent).toContain('Mine (demo)');
      await press('Put my text in the form');
      expect(note.value).toBe('Mine (demo)');
      must(root.querySelector<HTMLFormElement>('form')).dispatchEvent(new Event('submit'));
      await settle(fixture);
      const put = http.expectOne(PUT);
      expect(put.request.body).toMatchObject({ version: 1, note: 'Mine (demo)' });
      put.flush({});
      await settle(fixture);
      http.expectOne(url).flush({ ...DAY, date: today, entry: { ...theirs, note: 'Mine (demo)' } });
      await settle(fixture);
      expect(root.querySelector('[data-refused]')).toBeNull();
      expect(root.textContent).toContain('Saved.');
    });

    it('opens a day longer ago without a form, and never keeps hours', async () => {
      await open();
      http.expectOne(url).flush({ ...DAY, date: today, entry: theirs });
      rest();
      await settle(fixture);
      const device = await TestBed.inject(DEVICE_STORE);
      expect(JSON.stringify(await device.get('cache:sam:diary:s1'))).not.toContain('Robin');
      const old = shiftDays(today, -7);
      const field = must(root.querySelector<HTMLInputElement>('#diary-date'));
      field.value = old;
      field.dispatchEvent(new Event('change'));
      await settle(fixture);
      offline(`/api/v1/worksites/s1/diary?date=${old}`);
      rest();
      await settle(fixture);
      expect(root.querySelector('form')).toBeNull();
      expect(root.textContent).toContain('Harbour Lane 12');
    });
  });
});
