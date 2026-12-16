import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { WorkingTimeNotes } from './working-time-notes';

// BC22, ADR 0044: notes on one worker's week, worked out in the browser; synthetic entries.
const entry = (type: string, occurredAt: string) => ({
  id: crypto.randomUUID(),
  type,
  occurredAt,
  worksiteId: null,
  origin: 'recorded',
});

describe('WorkingTimeNotes (BC22)', () => {
  let fixture: ComponentFixture<WorkingTimeNotes>;
  let http: HttpTestingController;

  async function render(
    current: object[],
    before: object[] | 'not-found',
    arrangements: object[] = [],
    workRules: object[] = [],
    categories: object | null = null,
  ): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WorkingTimeNotes);
    fixture.componentRef.setInput('workerId', 'w-robin');
    fixture.componentRef.setInput('week', '2027-01-04');
    fixture.detectChanges();
    await settle(fixture);
    http
      .expectOne('/api/v1/timesheets/entries?workerId=w-robin&week=2027-01-04')
      .flush({ entries: current, voided: [] });
    const previous = http.expectOne('/api/v1/timesheets/entries?workerId=w-robin&week=2026-12-28');
    if (before === 'not-found')
      previous.flush({ error: 'not-found' }, { status: 404, statusText: 'Not Found' });
    else previous.flush({ entries: before, voided: [] });
    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements });
    http.expectOne('/api/v1/working-time/work-rules').flush({ workRules });
    const read = http.expectOne('/api/v1/worker-categories');
    if (categories === null)
      read.flush({ error: 'forbidden' }, { status: 403, statusText: 'Forbidden' });
    else read.flush(categories);
    await settle(fixture);
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('names short rest, Sunday work and its catch-up rest, and blocks nothing', async () => {
    const root = await render(
      [
        // Tuesday 13:00–22:00 with a break, Wednesday 07:00–12:00 (Brussels, UTC+1).
        entry('start', '2027-01-05T12:00:00Z'),
        entry('break', '2027-01-05T16:00:00Z'),
        entry('resume', '2027-01-05T16:30:00Z'),
        entry('stop', '2027-01-05T21:00:00Z'),
        entry('start', '2027-01-06T06:00:00Z'),
        entry('stop', '2027-01-06T11:00:00Z'),
        // Sunday 08:00–13:00.
        entry('start', '2027-01-10T07:00:00Z'),
        entry('stop', '2027-01-10T12:00:00Z'),
      ],
      'not-found',
    );
    const kinds = [...root.querySelectorAll('[data-note]')].map((li) =>
      li.getAttribute('data-note'),
    );
    expect(kinds).toEqual(['day-normal', 'short-rest', 'sunday', 'night']);
    expect(root.textContent).toContain('9:00 of rest before the first start');
    expect(root.textContent).toContain('a full day of catch-up rest is due by Saturday 16 January');
    expect(root.querySelector('button')).toBeNull();
  });

  it('words the notes with the company arrangements and the worker agreements only', async () => {
    const arrangement = (kind: string, workerId: string | null) => ({
      id: crypto.randomUUID(),
      kind,
      workerId,
      startsOn: '2027-01-01',
      endsOn: null,
      weeklyMinutes: null,
      reference: null,
    });
    const root = await render(
      [
        // Monday 07:00–17:00 with a break: 9:30, above the 9-hour day.
        entry('start', '2027-01-04T06:00:00Z'),
        entry('break', '2027-01-04T11:00:00Z'),
        entry('resume', '2027-01-04T11:30:00Z'),
        entry('stop', '2027-01-04T16:00:00Z'),
        // Saturday 07:00–11:00.
        entry('start', '2027-01-09T06:00:00Z'),
        entry('stop', '2027-01-09T10:00:00Z'),
      ],
      [],
      [
        arrangement('nine-hour-day', null),
        arrangement('overtime-agreement', 'w-robin'),
        // Another worker's Saturday agreement does not cover this one.
        arrangement('saturday-agreement', 'w-other'),
      ],
    );
    expect(root.textContent).toContain('Above 9 hours on 1 days');
    expect(root.textContent).toContain('voluntary overtime agreement from');
    expect(root.textContent).toContain(
      "the worker's voluntary written agreement, signed by worker",
    );
    // Act of 6 April 1960, art. 5 (owner decision, 8 December 2026,
    // D-470ba215-7ab8-42d4-859a-212bd28412c4): the notice and the work rules on site.
    expect(root.textContent).toContain('de Minister tot wiens bevoegdheid de arbeid behoort');
    expect(root.textContent).toContain('the social inspector of the district');
    expect(root.textContent).toContain(
      'An employer without work rules available at the place of the works cannot rely on these derogations',
    );
  });

  it('takes the normal weekly hours of the work rules as the company week (BC41)', async () => {
    // Monday to Thursday 07:00–16:30 with a 30-minute break: 36 hours, above a 34-hour week.
    const days = ['04', '05', '06', '07'].flatMap((day) => [
      entry('start', `2027-01-${day}T06:00:00Z`),
      entry('break', `2027-01-${day}T11:00:00Z`),
      entry('resume', `2027-01-${day}T11:30:00Z`),
      entry('stop', `2027-01-${day}T15:30:00Z`),
    ]);
    const root = await render(
      days,
      [],
      [],
      [
        {
          id: crypto.randomUUID(),
          startsOn: '2026-06-01',
          hours: {
            days: [1, 2, 3, 4, 5],
            windowStart: '06:00',
            windowEnd: '19:00',
            minDailyMinutes: null,
            maxDailyMinutes: null,
            normalWeeklyMinutes: 34 * 60,
            maxWeeklyMinutes: null,
          },
          reference: null,
        },
      ],
    );
    const kinds = [...root.querySelectorAll('[data-note]')].map((li) =>
      li.getAttribute('data-note'),
    );
    expect(kinds).toContain('company-week');
  });

  it('says there is nothing to note for an ordinary week', async () => {
    const root = await render(
      [entry('start', '2027-01-05T07:00:00Z'), entry('stop', '2027-01-05T11:00:00Z')],
      [],
    );
    expect(root.textContent).toContain('No notes for this week.');
  });

  // BC29, ADR 0050 amendment (item 178): the Saturday note of royal decree no. 213 is for PC 124
  // manual workers.
  describe('the PC 124 Saturday note per worker', () => {
    const saturday = [
      entry('start', '2027-01-09T06:00:00Z'),
      entry('stop', '2027-01-09T10:00:00Z'),
    ];
    const categories = (workerCategory: string, committee: string | null) => ({
      engagements: [{ workerId: 'w-robin', startsOn: '2026-01-05', endsOn: null, workerCategory }],
      manualCommittee: [{ committee, startsOn: '2026-01-01' }],
    });

    it('shows it plainly for a manual worker of a company on 124', async () => {
      const root = await render(saturday, [], [], [], categories('manual', '124'));
      expect(root.textContent).toContain('royal decree no. 213, art. 7 § 2');
      expect(root.textContent).not.toContain('If this worker is under PC 124');
    });

    it('adds "if this worker is under PC 124" while either value is unknown', async () => {
      const root = await render(saturday, [], [], [], categories('unknown', '124'));
      expect(root.textContent).toContain('royal decree no. 213, art. 7 § 2');
      expect(root.textContent).toContain('If this worker is under PC 124');
    });

    it('gives other staff the general next step instead', async () => {
      const root = await render(saturday, [], [], [], categories('other', '124'));
      expect(root.querySelector('[data-note="saturday"]')).not.toBeNull();
      expect(root.textContent).not.toContain('royal decree no. 213, art. 7 § 2');
      expect(root.textContent).toContain('Check whether a derogation applies');
    });
  });
});
