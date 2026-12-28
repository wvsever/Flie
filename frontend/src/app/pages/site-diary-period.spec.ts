import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import SiteDiaryPeriod, { type DiaryPeriod } from './site-diary-period';

const HOUR = 3_600_000;
const NOTHING = { weather: null, note: '', dayMark: null, measures: [], companies: [] };
const PERIOD: DiaryPeriod = {
  siteLabel: 'Harbour Lane 12',
  from: '2026-06-01',
  to: '2026-06-03',
  days: [
    {
      ...NOTHING,
      date: '2026-06-01',
      weather: 'rain',
      note: 'Roof closed.\nCrane left.',
      companies: [
        { employerName: 'Flie Demo', people: 3, workedMs: 24 * HOUR, notStopped: 0 },
        { employerName: null, people: 1, workedMs: 2 * HOUR, notStopped: 1 },
      ],
    },
    { ...NOTHING, date: '2026-06-02' },
    {
      ...NOTHING,
      date: '2026-06-03',
      companies: [{ employerName: 'Flie Demo', people: 2, workedMs: 15.5 * HOUR, notStopped: 0 }],
    },
  ],
};
const ORDER = { title: 'Fit the gutters', state: 'completed', plannedOn: '2026-06-03' };

describe('SiteDiaryPeriod (BC7)', () => {
  let fixture: ComponentFixture<SiteDiaryPeriod>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(period: DiaryPeriod, orders: object[] | null = [ORDER]) {
    TestBed.configureTestingModule({
      imports: [SiteDiaryPeriod],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteDiaryPeriod);
    fixture.componentRef.setInput('id', 's1');
    fixture.componentRef.setInput('from', period.from);
    fixture.componentRef.setInput('to', period.to);
    root = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    http
      .expectOne(`/api/v1/worksites/s1/diary-period?from=${period.from}&to=${period.to}`)
      .flush(period);
    const list = http.expectOne('/api/v1/worksites/s1/work-orders');
    if (orders === null) list.flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    else list.flush({ workOrders: orders });
    await settle(fixture);
  }

  const paper = (): string => must(root.querySelector('.print-area')).textContent;
  const cards = (): string[] =>
    [...root.querySelectorAll('section[aria-labelledby^="day-"]')].map((one) => one.textContent);

  async function choose(from: string, to: string) {
    for (const [id, value] of [
      ['period-from', from],
      ['period-to', to],
    ] as const) {
      const field = must(root.querySelector<HTMLInputElement>(`#${id}`));
      field.value = value;
      field.dispatchEvent(new Event('change'));
    }
    must(root.querySelector('form')).dispatchEvent(new Event('submit'));
    await settle(fixture);
  }

  afterEach(() => {
    fixture.destroy();
    http.verify();
    vi.restoreAllMocks();
  });

  it('shows and prints each day with something recorded, and names the empty ones', async () => {
    await render(PERIOD);
    expect(cards()).toHaveLength(2);
    expect(cards()[0]).toContain('Weather: Rain');
    expect(cards()[0]).toContain('Flie Demo: people 3, hours 24:00');
    expect(cards()[0]).toContain(
      'No employer recorded: people 1, hours 2:00 (work not stopped: 1)',
    );
    expect(cards()[1]).toContain('No note written.');
    expect(cards()[1]).toContain('Fit the gutters: Completed');
    for (const text of [paper(), root.textContent]) {
      expect(text).toContain('Crane left.');
      expect(text).toMatch(/Nothing recorded on: 2 Jun[a-z]* 2026\./);
      expect(text).toContain('Flie Demo: 39:30');
      expect(text).toContain('not an official site journal');
      expect(text).not.toContain('You see only the days');
    }
    expect(root.querySelector('a[href="/sites/s1/diary?date=2026-06-03"]')).not.toBeNull();

    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    must(
      root.querySelector<HTMLButtonElement>('button[aria-describedby="period-print-hint"]'),
    ).click();
    await vi.waitFor(() => {
      expect(print).toHaveBeenCalledOnce();
    });
    window.dispatchEvent(new Event('afterprint'));
  });

  it('says on the page and the paper what is missing from it', async () => {
    await render({ ...PERIOD, days: PERIOD.days.slice(0, 1) }, null);
    for (const text of [paper(), root.textContent]) {
      expect(text).toContain('You see only the days on which you led this site (1).');
      expect(text).toContain('Work orders could not be read.');
    }
  });

  it('does not take a cut-off list of work orders for all of them', async () => {
    await render(
      PERIOD,
      Array.from({ length: 500 }, () => ORDER),
    );
    expect(paper()).toContain('Work orders could not be read.');
    expect(paper()).not.toContain('Fit the gutters');
  });

  it('prints nothing when nothing was recorded', async () => {
    await render({ ...PERIOD, days: PERIOD.days.map(({ date }) => ({ ...NOTHING, date })) }, []);
    expect(root.textContent).toContain('Nothing was recorded in this period.');
    expect(root.querySelector('button[aria-describedby="period-print-hint"]')).toBeNull();
  });

  it('refuses a period that is not one before asking the server', async () => {
    await render(PERIOD);
    await choose('2026-06-03', '2026-06-01');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('The last day must be');
    await choose('2026-05-01', '2026-06-01');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('at most 31 days');
    await choose('2099-01-01', '2099-01-02');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('after today');
    expect(cards()).toHaveLength(0);
    // Thirty-one days is allowed, and a refusal of the server is shown.
    await choose('2026-05-02', '2026-06-01');
    http
      .expectOne('/api/v1/worksites/s1/diary-period?from=2026-05-02&to=2026-06-01')
      .flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    http.expectOne('/api/v1/worksites/s1/work-orders').flush({ workOrders: [] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
  });
});
