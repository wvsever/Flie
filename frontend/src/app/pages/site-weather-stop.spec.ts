import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import type { SiteStops, WeatherStop } from '../shared/weather-stops';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { SiteWeatherStop } from './site-weather-stop';

const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const STOP = 'd0e1f2a3-0000-4000-8000-00000000d001';
const URL = `/api/v1/worksites/${SITE}/weather-stops`;
const DAY = '2026-06-01';

const ROBIN = {
  workerId: 'w1',
  workerName: 'Robin Worker',
  employerName: 'Flie Demo',
  planned: [{ startsAt: '07:30', endsAt: '16:00' }],
  recorded: [{ startedAt: `${DAY}T05:30:00.000Z`, endedAt: `${DAY}T09:00:00.000Z`, here: true }],
};
const KIM = { ...ROBIN, workerId: 'w2', workerName: 'Kim Roofer', planned: [], recorded: [] };
const RECORDED: WeatherStop = {
  id: STOP,
  worksiteId: SITE,
  siteLabel: 'Harbour Lane 12',
  date: DAY,
  weather: 'rain',
  stoppedAt: `${DAY}T08:00:00.000Z`,
  resumedAt: null,
  keptAvailable: true,
  withdrawn: false,
  version: 1,
  recordedByName: 'Sam Supervisor',
  recordedAt: `${DAY}T08:01:00.000Z`,
  workers: [{ ...ROBIN, otherStaff: false }],
};
const data = (stops: readonly WeatherStop[]): SiteStops => ({
  worksiteId: SITE,
  siteLabel: 'Harbour Lane 12',
  date: DAY,
  crew: [KIM, ROBIN],
  stops,
  canWrite: true,
});

describe('SiteWeatherStop (BC6)', () => {
  let fixture: ComponentFixture<SiteWeatherStop>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(day: SiteStops | 'offline', role: 'admin' | 'supervisor' = 'supervisor') {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [SiteWeatherStop],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'sam', displayName: 'Sam', role });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteWeatherStop);
    fixture.componentRef.setInput('id', SITE);
    fixture.componentRef.setInput('date', DAY);
    fixture.detectChanges();
    await settle(fixture);
    answer(day);
    for (const url of [`/api/v1/worksites/${SITE}/work-orders`, '/api/v1/company-choices']) {
      const request = http.expectOne(url);
      if (day === 'offline') request.error(new ProgressEvent('error'));
      else request.flush(url.endsWith('orders') ? { workOrders: [] } : {});
    }
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function answer(day: SiteStops | 'offline'): void {
    const request = http.expectOne(`${URL}?date=${DAY}`);
    if (day === 'offline') request.error(new ProgressEvent('error'));
    else request.flush(day);
  }

  const button = (text: string): HTMLButtonElement =>
    must(
      [...root.querySelectorAll('button')].find((item) => item.textContent.trim() === text),
      text,
    );

  afterEach(() => {
    http.verify();
  });

  it('ticks the planned crew and sends the stop with the time typed', async () => {
    await render(data([]));
    const boxes = [...root.querySelectorAll<HTMLInputElement>('fieldset input')];
    expect(boxes.map((box) => box.checked)).toEqual([false, true]);
    const time = must(root.querySelector<HTMLInputElement>('#stop-time'), 'time');
    time.value = '10:00';
    time.dispatchEvent(new Event('input'));
    button('Record weather stop').click();
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: URL });
    expect(request.request.body).toMatchObject({
      date: DAY,
      weather: 'rain',
      stoppedAt: `${DAY}T08:00:00.000Z`,
      keptAvailable: false,
      workerIds: ['w1'],
    });
    request.flush(RECORDED);
    await settle(fixture);
    answer(data([RECORDED]));
    await settle(fixture);
    expect(root.textContent).toContain('Rain, stopped since 10:00');
    // Planned to 16:00, with an hour recorded after the stop.
    expect(root.textContent).toContain('5:00 planned hours lost · 1:00 recorded during the stop');
  });

  it('offers a whole day not worked only while the company records it', async () => {
    await render(data([]));
    expect(root.querySelector('#stop-kind')).toBeNull();
  });

  it('records who could not start as a whole day, without a time or hours', async () => {
    await render({ ...data([]), absences: true });
    const kind = must(root.querySelector<HTMLSelectElement>('#stop-kind'), 'kind');
    kind.value = 'could-not-start';
    kind.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector('#stop-time')).toBeNull();
    button('Record the day').click();
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: URL });
    expect(request.request.body).toMatchObject({
      date: DAY,
      kind: 'could-not-start',
      keptAvailable: false,
      workerIds: ['w1'],
    });
    const absence: WeatherStop = {
      ...RECORDED,
      kind: 'could-not-start',
      keptAvailable: false,
      stoppedAt: '2026-05-31T22:00:00.000Z',
    };
    request.flush(absence);
    await settle(fixture);
    answer({ ...data([absence]), absences: true });
    await settle(fixture);
    const card = must(root.querySelector('[aria-labelledby="stop-0"]'), 'card');
    expect(card.textContent).toContain('arrived, could not start');
    expect(card.textContent).toContain('time was recorded that day, check');
    expect(card.textContent).not.toContain('lost');
    expect(card.querySelector('#resume-0')).toBeNull();
    button('Recorded by mistake').click();
    await settle(fixture);
    const change = http.expectOne({ method: 'POST' });
    expect(change.request.body).toMatchObject({ action: 'withdraw', version: 1 });
    change.flush({ ...absence, withdrawn: true, version: 2 });
    await settle(fixture);
    answer({ ...data([{ ...absence, withdrawn: true, version: 2 }]), absences: true });
    await settle(fixture);
  });

  it('keeps a stop on the phone without a signal, also with no crew list', async () => {
    await render('offline');
    expect(root.textContent).toContain('No connection.');
    button('Record weather stop').click();
    await settle(fixture);
    http.expectOne({ method: 'POST', url: URL }).error(new ProgressEvent('error'));
    await settle(fixture);
    answer('offline');
    await settle(fixture);
    const [action] = TestBed.inject(Outbox).pending();
    expect(action?.path).toBe(`/worksites/${SITE}/weather-stops`);
    expect(action?.body['workerIds']).toBeUndefined();
    expect(root.textContent).toContain('waiting to be sent');
  });

  it('resumes from the version shown and refuses a time before the stop', async () => {
    await render(data([RECORDED]));
    const resume = must(root.querySelector<HTMLInputElement>('#resume-0'), 'resume');
    resume.value = '09:00';
    button('Resume work').click();
    await settle(fixture);
    expect(root.textContent).toContain('Work resumes after it stopped.');
    resume.value = '13:00';
    button('Resume work').click();
    await settle(fixture);
    const request = http.expectOne({
      method: 'POST',
      url: `/api/v1/weather-stops/${STOP}/actions`,
    });
    expect(request.request.body).toMatchObject({
      action: 'resume',
      version: 1,
      resumedAt: `${DAY}T11:00:00.000Z`,
    });
    const resumed = { ...RECORDED, version: 2, resumedAt: `${DAY}T11:00:00.000Z` };
    request.flush(resumed);
    await settle(fixture);
    answer(data([resumed]));
    await settle(fixture);
    expect(root.textContent).toContain('stopped from 10:00 to 13:00');
    // Robin left at 11:00 while told to stay available: said to the office only.
    expect(root.textContent).not.toContain('Art. 4');
  });

  it('tells the office, not the supervisor, who left before the resumption', async () => {
    await render(data([{ ...RECORDED, resumedAt: `${DAY}T11:00:00.000Z` }]), 'admin');
    expect(root.textContent).toContain('Art. 4');
  });
});
