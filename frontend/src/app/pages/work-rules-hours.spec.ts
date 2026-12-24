import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { WorkRulesHoursPage } from './work-rules-hours';

// BC41, ADR 0063: the hours the work rules state, from a date; synthetic values.
const PATH = '/api/v1/working-time/work-rules';
const stated = {
  id: '55555555-5555-4555-8555-555555555555',
  startsOn: '2026-06-01',
  hours: {
    days: [1, 2, 3, 4, 5],
    windowStart: '06:00',
    windowEnd: '19:00',
    minDailyMinutes: 240,
    maxDailyMinutes: 540,
    normalWeeklyMinutes: 2400,
    maxWeeklyMinutes: 2700,
  },
  reference: 'Office binder (synthetic)',
};

describe('WorkRulesHoursPage (BC41)', () => {
  let fixture: ComponentFixture<WorkRulesHoursPage>;
  let http: HttpTestingController;

  const open = async (workRules: unknown[]): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WorkRulesHoursPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(PATH).flush({ workRules });
    await settle(fixture);
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const type = (id: string, value: string): void => {
    const element = root().querySelector<HTMLInputElement>(`#${id}`);
    if (element === null) throw new Error(id);
    element.value = value;
    element.dispatchEvent(new Event('input'));
  };

  it('says when nothing is entered, and shows the hours in force', async () => {
    await open([]);
    expect(root().querySelector('[data-today]')?.textContent).toContain('No hours entered.');
    fixture.destroy();
    TestBed.resetTestingModule();
    await open([stated]);
    const today = root().querySelector('[data-today]')?.textContent ?? '';
    expect(today).toContain('Monday, Tuesday, Wednesday, Thursday, Friday · 06:00–19:00');
    expect(today).toContain('at least 4 h a day · at most 9 h a day');
    expect(today).toContain('normally 40 h a week · at most 45 h a week');
    expect(root().textContent).toContain('Office binder (synthetic)');
  });

  it('records the framework in minutes, and "no hours stated" from a date', async () => {
    await open([]);
    type('work-rules-from', '2026-06-01');
    type('work-rules-start', '06:00');
    type('work-rules-end', '19:00');
    type('work-rules-end-5', '13:00');
    type('work-rules-max-day', '9');
    type('work-rules-max-week', '45.5');
    root().querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const request = http.expectOne(PATH);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      id: expect.any(String) as string,
      startsOn: '2026-06-01',
      hours: {
        days: [1, 2, 3, 4, 5],
        windowStart: '06:00',
        windowEnd: '19:00',
        dayWindows: [{ day: 5, windowStart: '06:00', windowEnd: '13:00' }],
        minDailyMinutes: null,
        maxDailyMinutes: 540,
        normalWeeklyMinutes: null,
        maxWeeklyMinutes: 2730,
      },
      reference: null,
    });
    request.flush({ workRules: stated }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(PATH).flush({ workRules: [stated] });
    await settle(fixture);

    type('work-rules-from', '2027-01-01');
    const clear = [...root().querySelectorAll('button')].find((b) =>
      b.textContent.includes('No hours stated from this date'),
    );
    clear?.click();
    await settle(fixture);
    const cleared = http.expectOne(PATH);
    expect(cleared.request.body).toMatchObject({ startsOn: '2027-01-01', hours: null });
    cleared.flush({ reason: 'date-taken', status: 409 }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne(PATH).flush({ workRules: [stated] });
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')?.textContent).toContain(
      'Hours already start on that date.',
    );
  });

  it('asks for a day before sending anything', async () => {
    await open([]);
    for (const box of root().querySelectorAll<HTMLInputElement>('input[type="checkbox"]'))
      if (box.checked) box.click();
    root().querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')?.textContent).toContain('Tick at least one day.');
  });

  it('fills the form from the plan of the last 26 weeks, without names and without saving', async () => {
    await open([]);
    type('work-rules-normal-week', '40');
    const press = async (text: string): Promise<void> => {
      [...root().querySelectorAll('button')].find((b) => b.textContent.includes(text))?.click();
      await settle(fixture);
    };
    await press('Look at the last 26 weeks');
    const plans = http.match((request) => request.url.startsWith('/api/v1/plan?'));
    expect(plans).toHaveLength(3);
    const shift = { workerId: 'w1', workerName: 'Ada Synthetic', date: '2026-12-07' };
    plans.forEach((plan, index) => {
      plan.flush({
        shifts: index === 0 ? [{ ...shift, startsAt: '07:00', endsAt: '15:30' }] : [],
      });
    });
    await settle(fixture);
    expect(root().textContent).toContain('Shifts planned: 1. Per day: Monday 1.');
    expect(root().textContent).not.toContain('Ada Synthetic');
    await press('Fill in the form');
    const value = (id: string): string | undefined =>
      root().querySelector<HTMLInputElement>(`#${id}`)?.value;
    expect(value('work-rules-start')).toBe('07:00');
    expect(value('work-rules-end')).toBe('15:30');
    expect(value('work-rules-max-day')).toBe('8.5');
    expect(value('work-rules-normal-week')).toBe('40');
    // afterEach verifies that nothing was sent.
  });
});
