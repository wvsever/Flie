import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { WorkRulesHoursPage } from './work-rules-hours';

// BC41, ADR 0054: the hours the work rules state, from a date; synthetic values.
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
});
