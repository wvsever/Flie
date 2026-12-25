import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import type { WeatherStop } from '../shared/weather-stops';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { WeatherMonth } from './weather-month';

const stop = (date: string, weather: WeatherStop['weather']): WeatherStop => ({
  id: date,
  worksiteId: 's1',
  siteLabel: 'Harbour Lane 12',
  date,
  weather,
  stoppedAt: `${date}T09:00:00.000Z`,
  resumedAt: null,
  keptAvailable: false,
  withdrawn: false,
  version: 1,
  recordedByName: 'Sam',
  recordedAt: `${date}T09:00:00.000Z`,
  workers: [
    {
      workerId: 'w1',
      workerName: 'Robin Worker',
      employerName: null,
      otherStaff: false,
      planned: [{ startsAt: '07:30', endsAt: '16:00' }],
      recorded: [
        { startedAt: `${date}T06:30:00.000Z`, endedAt: `${date}T09:00:00.000Z`, here: true },
      ],
    },
  ],
});

it('adds up a month per worker and kind of weather (BC6)', async () => {
  localStorage.clear();
  TestBed.configureTestingModule({
    imports: [WeatherMonth],
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  await TestBed.inject(I18n).loadPages();
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(WeatherMonth);
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne((request) => request.url.startsWith('/api/v1/weather-stops')).flush({ stops: [] });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  expect(root.textContent).toContain('No weather stops recorded in this month.');

  const month = must(root.querySelector<HTMLInputElement>('#weather-month'), 'month');
  month.value = '2027-01';
  month.dispatchEvent(new Event('change'));
  await settle(fixture);
  http
    .expectOne('/api/v1/weather-stops?from=2027-01-01&to=2027-01-31')
    .flush({ stops: [stop('2027-01-13', 'rain'), stop('2027-01-20', 'frost')] });
  await settle(fixture);
  expect(root.querySelector('section p')?.textContent.replace(/\s+/g, ' ').trim()).toBe(
    '12:00 hours lost · Rain 6:00 · Frost 6:00',
  );
  expect(root.querySelectorAll('section li')).toHaveLength(2);

  // A whole day not worked is listed without hours, also for someone with no other day.
  month.value = '2027-02';
  month.dispatchEvent(new Event('change'));
  await settle(fixture);
  const absence: WeatherStop = {
    ...stop('2027-02-03', 'frost'),
    kind: 'told-not-to-come',
    workers: stop('2027-02-03', 'frost').workers.map((worker) => ({ ...worker, recorded: [] })),
  };
  http.expectOne('/api/v1/weather-stops?from=2027-02-01&to=2027-02-28').flush({ stops: [absence] });
  await settle(fixture);
  expect(root.querySelector('[aria-labelledby="weather-w1"] p')).toBeNull();
  expect(root.querySelector('section li')?.textContent).toContain(
    'Frost, told not to come, planned 07:30–16:00',
  );
  // The facts for the RVA's monthly notice: the site's address is read, the rest could not be.
  http
    .expectOne('/api/v1/worksites')
    .flush({ worksites: [{ id: 's1', address: 'Harbour Lane 12, Exampletown' }] });
  const stored = { id: 'n1', version: 1, workerId: 'w1', month: '2027-02', number: 'DEMO-0001' };
  http
    .expectOne('/api/v1/weather-notice-numbers')
    .flush({ enabled: true, records: [{ ...stored, id: 'n0', month: '2027-01' }, stored] });
  for (const request of http.match(() => true))
    request.flush({ status: 503 }, { status: 503, statusText: 'Service Unavailable' });
  await settle(fixture);
  const facts = must(root.querySelector('[data-weather-notice="w1"]'), 'facts').textContent;
  expect(facts).toContain('Harbour Lane 12, Harbour Lane 12, Exampletown');
  expect(facts).toContain('by 4 Feb 2027 at the latest');
  expect(root.textContent).toContain('not everything could be checked');
  expect(facts).toContain('RVA receipt number typed by the office: DEMO-0001');

  // The service year is read only when asked: five months, from October to the month shown.
  const count = [...root.querySelectorAll('button')].find((button) =>
    button.textContent.includes('Count the days per worker'),
  );
  must(count, 'count').click();
  await settle(fixture);
  http.expectOne('/api/v1/worker-categories').flush({ engagements: [], manualCommittee: [] });
  const months = http.match((request) => request.url.startsWith('/api/v1/weather-stops'));
  expect(months).toHaveLength(5);
  months.forEach((request, index) => {
    request.flush({ stops: index === 4 ? [absence] : [] });
  });
  await settle(fixture);
  expect(root.querySelector('[data-weather-year="w1"]')?.textContent).toContain('Days recorded: 1');
  http.verify();
});
