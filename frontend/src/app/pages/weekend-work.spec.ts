import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { PlanWorkingTime } from './plan-working-time';
import { WeekendWorkPage } from './weekend-work';

// BC22, ADR 0044 amendment of 23 December 2026: the letter for weekend work. Synthetic data.
const today = localToday('Europe/Brussels');
/** A Saturday at least two days ahead, so its letter is still due. */
const saturday = shiftDays(mondayOf(shiftDays(today, 7)), 5);
const shift = (workerId: string, date = saturday) => ({
  id: `${workerId}-${date}`,
  workerId,
  workerName: workerId,
  worksiteId: 'gent',
  worksiteLabel: 'Quay (demo)',
  date,
  startsAt: '07:00',
  endsAt: '15:30',
});
const site = { id: 'gent', label: 'Quay (demo)', address: 'Example quay 1, Gent', region: null };
const earlier = {
  id: 'earlier',
  worksiteId: 'other',
  siteLabel: 'Other',
  notifiedOn: shiftDays(saturday, -21),
  notifiedTo: 'Synthetic inspection office',
  ground: 'Earlier ground',
  days: [
    { date: shiftDays(saturday, -20), kind: 'sunday', startsAt: '07:00', endsAt: '12:00', crew: 1 },
  ],
  recordedByName: 'Alex',
  recordedAt: '2026-01-01T00:00:00.000Z',
};

const setup = (): HttpTestingController => {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  return TestBed.inject(HttpTestingController);
};

describe('WeekendWorkPage (BC22)', () => {
  let fixture: ComponentFixture<WeekendWorkPage>;
  let http: HttpTestingController;
  const print = vi.fn();

  const answer = async (notices: unknown[], arrangements: unknown[] = []): Promise<void> => {
    await settle(fixture);
    http
      .expectOne((r) => r.url.startsWith('/api/v1/plan?'))
      .flush({ shifts: [shift('a'), shift('b'), shift('c')], calendar: [] });
    http.expectOne('/api/v1/worksites').flush({ worksites: [site] });
    http
      .expectOne((r) => r.url.startsWith('/api/v1/working-time/weekend-notices?'))
      .flush({ notices });
    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements });
    http.expectOne('/api/v1/working-time/work-rules').flush({ workRules: [] });
    await settle(fixture);
  };
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const button = (name: string): HTMLButtonElement => {
    const found = [...root().querySelectorAll('button')].find((b) => b.textContent.trim() === name);
    if (found === undefined) throw new Error(`no button ${name}`);
    return found;
  };
  const line = (): HTMLElement | null => root().querySelector('li[data-notice]');

  beforeEach(async () => {
    print.mockReset();
    vi.stubGlobal('print', print);
    http = setup();
    fixture = TestBed.createComponent(WeekendWorkPage);
    fixture.detectChanges();
    await answer([earlier]);
  });
  afterEach(() => {
    window.dispatchEvent(new Event('afterprint'));
    vi.unstubAllGlobals();
    http.verify();
    fixture.destroy();
  });

  it('fills in the letter from the plan, records it, then prints only the letter', async () => {
    expect(line()?.dataset['notice']).toBe('due');
    expect(line()?.textContent).toContain('Workers: 3 · 07:00 to 15:30');
    button('Write the letter').click();
    await settle(fixture);
    const to = root().querySelector<HTMLTextAreaElement>('#weekend-to');
    expect(to?.value).toBe('Synthetic inspection office');
    // No Saturday letter before, so the ground is still open and nothing can be recorded.
    const record = 'Print the letter and record the notice';
    expect(button(record).disabled).toBe(true);
    [...root().querySelectorAll('button')]
      .find((b) => b.textContent.includes('Royal decree no. 213'))
      ?.click();
    await settle(fixture);
    const letter = root().querySelector('article');
    expect(letter?.textContent).toContain('Quay (demo), Example quay 1, Gent');
    expect(letter?.textContent).toContain('number of workers: 3');
    button(record).click();
    await settle(fixture);
    expect(print).not.toHaveBeenCalled();
    const request = http.expectOne('/api/v1/working-time/weekend-notices');
    const body = request.request.body as Record<string, unknown>;
    expect(body).toMatchObject({
      worksiteId: 'gent',
      notifiedOn: today,
      days: [{ date: saturday, kind: 'saturday', startsAt: '07:00', endsAt: '15:30', crew: 3 }],
    });
    const stored = { ...body, siteLabel: 'Quay (demo)', recordedByName: 'Alex', recordedAt: '' };
    request.flush(stored);
    await answer([stored, earlier]);
    // Printed once the recorded letter has been painted, two frames later.
    await vi.waitFor(() => {
      expect(print).toHaveBeenCalledOnce();
    });
    expect(document.body.classList.contains('printing-notice')).toBe(true);
    expect(line()?.dataset['notice']).toBe('notified');
  });

  it('prints nothing when the record is refused and keeps the letter', async () => {
    button('Write the letter').click();
    await settle(fixture);
    const ground = root().querySelector<HTMLTextAreaElement>('#weekend-ground');
    if (ground === null) throw new Error('no ground');
    ground.value = 'Own ground';
    ground.dispatchEvent(new Event('input'));
    await settle(fixture);
    button('Print the letter and record the notice').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/working-time/weekend-notices')
      .flush({ reason: 'x' }, { status: 500, statusText: 'Error' });
    await settle(fixture);
    expect(print).not.toHaveBeenCalled();
    expect(root().querySelector('[role=alert]')).not.toBeNull();
    expect(root().querySelector('article')?.textContent).toContain('Own ground');
  });

  it('records that the work rules cover Saturdays, which ends the line', async () => {
    button('Covered by the work rules').click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/working-time/arrangements');
    const body = request.request.body as Record<string, unknown>;
    expect(body).toMatchObject({ kind: 'saturday-in-rules', workerId: null, startsOn: saturday });
    request.flush({ arrangement: body, replayed: false });
    await answer([earlier], [body]);
    expect(line()?.dataset['notice']).toBe('covered');
    expect(line()?.querySelector('button')).toBeNull();
  });
});

describe('PlanWorkingTime (BC22)', () => {
  let fixture: ComponentFixture<PlanWorkingTime>;
  let http: HttpTestingController;

  const open = async (shifts: unknown[]): Promise<HTMLElement> => {
    http = setup();
    fixture = TestBed.createComponent(PlanWorkingTime);
    fixture.componentRef.setInput('plan', { shifts, calendar: [] });
    fixture.componentRef.setInput('week', mondayOf(saturday));
    fixture.detectChanges();
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  };
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('stays hidden and reads nothing in an ordinary week', async () => {
    const root = await open([shift('a', mondayOf(saturday))]);
    expect(root.querySelector('section')).toBeNull();
  });

  it('shows the letter due for a Saturday and the notes of a long day', async () => {
    const root = await open([
      shift('a'),
      { ...shift('b', mondayOf(saturday)), startsAt: '06:00', endsAt: '18:00' },
    ]);
    http
      .expectOne((r) => r.url.startsWith('/api/v1/working-time/weekend-notices?'))
      .flush({ notices: [] });
    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements: [] });
    http.expectOne('/api/v1/working-time/work-rules').flush({ workRules: [] });
    await settle(fixture);
    expect(root.querySelector('[data-notice=due]')?.textContent).toContain('due by');
    expect(root.querySelector('summary')?.textContent).toContain('1');
    expect(root.querySelector('details')?.textContent).toContain('12:00, above the 11-hour');
  });
});
