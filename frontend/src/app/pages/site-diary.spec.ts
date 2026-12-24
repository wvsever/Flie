import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import type { PurchaseOrder } from '../api/models';
import type { SiteDiaryDay } from '../shared/site-diary';
import { must } from '../testing/must';
import { purchaseDelivery, purchaseOrder } from '../testing/purchases';
import { settle } from '../testing/settle';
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
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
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

  afterEach(() => {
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
    expect(root.textContent.match(/Delivery from/g)).toHaveLength(1);
    expect(root.textContent).toContain('Delivery from Building Supplies (demo): 8');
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
    const put = http.expectOne('/api/v1/worksites/s1/diary');
    expect(put.request.method).toBe('PUT');
    expect(put.request.body).toEqual({
      date: '2026-06-01',
      version: 0,
      weather: 'rain',
      note: 'Formwork east wall.',
    });
    put.flush({
      entry: {
        weather: 'rain',
        note: 'Formwork east wall.',
        version: 1,
        updatedByName: 'Sam Supervisor',
        updatedAt: '2026-06-01T15:00:00.000Z',
      },
      replayed: false,
    });
    await settle(fixture);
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
    const put = http.expectOne('/api/v1/worksites/s1/diary');
    expect(put.request.body).toMatchObject({ dayMark: 'cold', measures: ['heating'] });
    put.flush({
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
});
