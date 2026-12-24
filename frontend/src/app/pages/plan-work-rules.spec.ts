import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { PlanWorkRules } from './plan-work-rules';

// BC41, ADR 0063: notes on the plan from the hours the work rules state. The ticket's synthetic
// company records "Mon–Fri, 06:00–19:00, 4–9 h a day, 40/45 h a week".
const stated = {
  id: '66666666-6666-4666-8666-666666666666',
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
  reference: null,
};
const shift = (date: string, startsAt: string, endsAt: string) => ({
  id: crypto.randomUUID(),
  workerId: 'w1',
  workerName: 'Ada Synthetic',
  date,
  startsAt,
  endsAt,
});

describe('PlanWorkRules (BC41)', () => {
  let fixture: ComponentFixture<PlanWorkRules>;
  let http: HttpTestingController;

  const open = async (workRules: unknown[], shifts: unknown[]): Promise<HTMLElement> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PlanWorkRules);
    fixture.componentRef.setInput('shifts', shifts);
    fixture.componentRef.setInput('week', '2026-12-07');
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/working-time/work-rules').flush({ workRules });
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('notes an early start, a 10-hour day, a Saturday and the week, and blocks nothing', async () => {
    const root = await open(
      [stated],
      [
        shift('2026-12-07', '07:00', '16:00'),
        shift('2026-12-08', '05:30', '14:00'),
        shift('2026-12-09', '06:00', '16:00'),
        shift('2026-12-10', '07:00', '16:00'),
        shift('2026-12-11', '07:00', '16:00'),
        shift('2026-12-12', '07:00', '15:00'),
      ],
    );
    const text = root.textContent;
    expect(
      [...root.querySelectorAll('[data-note]')].map((li) => li.getAttribute('data-note')),
    ).toEqual(['early', 'daily-max', 'day', 'weekly-max']);
    expect(text).toContain('05:30–14:00: starts before 06:00');
    expect(text).toContain('10 h planned, above 9 h');
    expect(text).toContain('Saturday is outside your work rules');
    expect(text).toContain('this week: 53:30 h planned, above 45 h');
    expect(text).toContain('needs a work-rules change (Work Rules Act arts. 11 and 12)');
    expect(text).toContain('Act of 6 April 1960 (art. 5, third paragraph)');
    // The art. 14 route for a temporary change under a derogation, as an unreviewed reading.
    expect(text).toContain('A reading not yet reviewed (Work Rules Act art. 14)');
    expect(text).toContain('at least 24 hours ahead by a dated and signed notice');
    // Beside the Saturday note, BC22's Saturday note with the 1960 Act (owner decision, item 188).
    const saturday = root.querySelector('[data-saturday-note]');
    expect(saturday?.textContent).toContain('royal decree of 30 May 1960, art. 2');
    expect(saturday?.textContent).toContain(
      'An employer without work rules available at the place of the works cannot rely on these derogations',
    );
    expect(root.querySelector('button')).toBeNull();
  });

  it('shows the Saturday note only beside a Saturday outside the work rules', async () => {
    const root = await open([stated], [shift('2026-12-08', '05:30', '14:00')]);
    expect(root.querySelector('[data-note="early"]')).not.toBeNull();
    expect(root.querySelector('[data-saturday-note]')).toBeNull();
  });

  it('says the week fits, and shows nothing when no hours are entered or they are cleared', async () => {
    let root = await open([stated], [shift('2026-12-07', '07:00', '15:00')]);
    expect(root.textContent).toContain('within the hours in your work rules');
    fixture.destroy();
    TestBed.resetTestingModule();
    root = await open([], [shift('2026-12-12', '05:00', '20:00')]);
    expect(root.querySelector('[data-work-rules]')).toBeNull();
    fixture.destroy();
    TestBed.resetTestingModule();
    root = await open(
      [stated, { id: crypto.randomUUID(), startsOn: '2026-12-01', hours: null, reference: null }],
      [shift('2026-12-12', '05:00', '20:00')],
    );
    expect(root.querySelector('[data-work-rules]')).toBeNull();
  });

  it('notes a day below the stated minimum, two shifts on one day counted together', async () => {
    const root = await open(
      [stated],
      [
        shift('2026-12-07', '07:00', '10:00'),
        shift('2026-12-08', '07:00', '10:00'),
        shift('2026-12-08', '12:00', '14:00'),
      ],
    );
    const notes = [...root.querySelectorAll('[data-note]')];
    expect(notes.map((li) => li.getAttribute('data-note'))).toEqual(['daily-min']);
    expect(notes[0]?.textContent).toContain('3 h planned, below 4 h');
  });
});
