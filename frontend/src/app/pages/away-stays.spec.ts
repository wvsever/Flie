import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { AwayStays } from './away-stays';

// BC35, ADR 0214: work away from home; synthetic data.
const ANN = '11111111-1111-4111-8111-111111111111';
const LINE = '22222222-2222-4222-8222-222222222222';
const month = localToday('Europe/Brussels').slice(0, 7);
const first = `${month}-01`;
const line = {
  id: LINE,
  version: 1,
  workerId: ANN,
  from: first,
  to: first,
  days: 1,
  lodging: 'provided',
  meals: 'paid',
};

describe('AwayStays', () => {
  let fixture: ComponentFixture<AwayStays>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function open(records: object[], enabled = true): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(AwayStays);
    root = fixture.nativeElement as HTMLElement;
    await settle(fixture);
    http.expectOne('/api/v1/workers').flush({
      workers: [{ id: ANN, displayName: 'Ann (demo)', userId: null, active: false, erased: false }],
    });
    await list(records, enabled);
  }
  async function list(records: object[], enabled = true): Promise<void> {
    await settle(fixture);
    http.expectOne({ method: 'GET', url: '/api/v1/away-stays' }).flush({ enabled, records });
    await settle(fixture);
  }
  async function worked(days: string[], of = month, employer = 'own'): Promise<void> {
    http.expectOne(`/api/v1/payroll/worked-days?month=${of}`).flush({
      month: of,
      days: days.map((date) => ({ workerId: ANN, date, minutes: 480, waiting: false })),
      people: [
        { workerId: ANN, workerName: 'Ann (demo)', employer, startsOn: '2020-01-01', endsOn: null },
      ],
    });
    await settle(fixture);
  }
  const fill = (id: string, value: string): void => {
    const field = must(root.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`));
    field.value = value;
    field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
    fixture.detectChanges();
  };
  const submit = (): void => {
    must(root.querySelector('form')).dispatchEvent(new Event('submit', { cancelable: true }));
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('points to Company choices while it is off, and reads nothing else', async () => {
    await open([], false);
    expect(root.querySelector('[data-off] a')?.getAttribute('href')).toBe('/settings/choices');
    expect(root.querySelector('form')).toBeNull();
  });

  it('saves only once both answers are given, also for somebody who left', async () => {
    await open([]);
    await worked([]);
    fill('stay-worker', ANN);
    fill('stay-from', first);
    fill('stay-to', first);
    fill('stay-days', '1');
    fill('stay-lodging', 'provided');
    submit();
    http.expectNone({ method: 'POST', url: '/api/v1/away-stays' });
    fill('stay-meals', 'paid');
    submit();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/away-stays' });
    const { id, version, ...fields } = line;
    expect([id, version]).toEqual([LINE, 1]);
    expect(request.request.body).toMatchObject(fields);
    request.flush(line);
    await list([line]);
    await worked([first]);
    const row = must(root.querySelector('[data-stay]'));
    expect(row.textContent).toContain('Lodging: provided by the company');
    expect(row.textContent).toContain('Meals: amount per working day');
    expect(row.querySelector('[data-worked]')?.classList).not.toContain('notice');
    expect(row.querySelector('[data-other]')).toBeNull();
  });

  it('marks a line whose days differ from the approved time, and somebody else’s worker', async () => {
    await open([line]);
    await worked([], month, 'agency');
    expect(root.querySelector('[data-worked]')?.classList).toContain('notice');
    expect(root.querySelector('[data-other]')).not.toBeNull();
  });

  it('keeps the lines when the recorded time cannot be read', async () => {
    await open([line]);
    http
      .expectOne(`/api/v1/payroll/worked-days?month=${month}`)
      .flush(null, { status: 500, statusText: 'x' });
    await settle(fixture);
    expect(root.querySelector('[data-stay]')).not.toBeNull();
    expect(root.querySelector('[data-worked]')).toBeNull();
  });

  it('shows another month, and says why a line was refused', async () => {
    await open([line]);
    await worked([first]);
    const field = must(root.querySelector<HTMLInputElement>('#stay-month'));
    field.value = '2026-02';
    field.dispatchEvent(new Event('change'));
    await settle(fixture);
    await worked([], '2026-02');
    expect(root.querySelector('[data-stay]')).toBeNull();
    expect(root.textContent).toContain('Nothing recorded for this month.');
    fill('stay-worker', ANN);
    fill('stay-from', '2026-02-02');
    fill('stay-to', '2026-02-03');
    fill('stay-days', '3');
    fill('stay-lodging', 'paid');
    fill('stay-meals', 'paid');
    submit();
    http
      .expectOne({ method: 'POST', url: '/api/v1/away-stays' })
      .flush({ status: 422, reason: 'days' }, { status: 422, statusText: 'Refused' });
    await list([line]);
    await worked([], '2026-02');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Type the working days');
  });
});
