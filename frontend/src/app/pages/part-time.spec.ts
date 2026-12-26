import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { PartTimeOverview } from '../shared/part-time';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { PartTimePage } from './part-time';
import { PlanPartTime } from './plan-part-time';

// BC55, ADR 0124; synthetic data.
const LENA = '11111111-1111-4111-8111-111111111111';
const ENGAGEMENT = '22222222-2222-4222-8222-222222222222';
const ZONE = 'Europe/Brussels';
const today = localToday(ZONE);
const monday = mondayOf(today);
const overview = (overrides: Partial<PartTimeOverview> = {}): PartTimeOverview => ({
  enabled: true,
  noticeDays: 7,
  agreement: null,
  appNotice: null,
  timeZone: ZONE,
  engagements: [
    {
      engagementId: ENGAGEMENT,
      workerId: LENA,
      workerName: 'Lena Example (demo)',
      employerName: 'Flie Demo',
      startsOn: '2026-01-05',
      endsOn: null,
      terms: { schedule: 'variable', weeklyMinutes: 1440, referenceMonths: 3 },
      version: 4,
    },
  ],
  planned: [],
  historyComplete: true,
  daysOff: [],
  ...overrides,
});

describe('PartTimePage', () => {
  let fixture: ComponentFixture<PartTimePage>;
  let http: HttpTestingController;
  let root: HTMLElement;
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  async function flushOverview(data: PartTimeOverview): Promise<void> {
    http.expectOne((r) => r.url.startsWith('/api/v1/part-time?from=')).flush(data);
    await settle(fixture);
  }
  async function render(
    data: PartTimeOverview,
    years: number | null = null,
    planYears: number | null = null,
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PartTimePage);
    fixture.detectChanges();
    http.expectOne('/api/v1/retention-policy').flush({ timeRecordYears: years, planYears });
    await flushOverview(data);
    root = fixture.nativeElement as HTMLElement;
  }
  function set(id: string, value: string, event = 'input'): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`);
    if (field === null) throw new Error(`no ${id}`);
    field.value = value;
    field.dispatchEvent(new Event(event));
    fixture.detectChanges();
  }
  const text = (selector: string): string => root.querySelector(selector)?.textContent.trim() ?? '';

  it('points to Company choices while the choice is off', async () => {
    await render(overview({ enabled: false, engagements: [] }));
    expect(root.querySelector('[data-off] a')?.getAttribute('href')).toBe('/settings/choices');
    expect(root.querySelector('form')).toBeNull();
  });

  it('saves typed hours against the version read, and refuses what it cannot read', async () => {
    await render(overview());
    expect(text('[data-terms]')).toContain('Variable schedule, 24:00 hours per week.');
    set('part-time-worker', ENGAGEMENT, 'change');
    expect(root.querySelector<HTMLInputElement>('#part-time-hours')?.value).toBe('24:00');
    const submit = async (): Promise<void> => {
      root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
      await settle(fixture);
    };
    set('part-time-hours', '45');
    await submit();
    expect(text('#part-time-notice')).toContain('at most 40');
    set('part-time-hours', '19:20');
    await submit();
    const put = http.expectOne(`/api/v1/engagements/${ENGAGEMENT}/part-time`);
    expect(put.request.body).toEqual({
      schedule: 'variable',
      weeklyMinutes: 1160,
      referenceMonths: 3,
      version: 4,
    });
    put.flush({});
    await settle(fixture);
    await flushOverview(overview());
    expect(text('#part-time-notice')).toBe('Saved for Lena Example (demo).');
  });

  it('shows late notice, deviations and entries that were added afterwards', async () => {
    // Yesterday is always in the period shown.
    const day = shiftDays(today, -1);
    await render(
      overview({
        planned: [
          {
            workerId: LENA,
            date: day,
            versions: [
              {
                publishedAt: `${shiftDays(day, -2)}T10:00:00.000Z`,
                shifts: [{ startsAt: '08:00', endsAt: '14:00' }],
              },
            ],
          },
        ],
      }),
      5,
      2,
    );
    expect(text('[data-retention]')).toContain('after 5 years');
    // The deviations are read from the plans, which have a period of their own.
    expect(text('[data-plan-retention]')).toContain('after 2 years');
    set('part-time-show', LENA, 'change');
    await settle(fixture);
    // 08:00 to 15:30 in Belgium, whatever the season.
    const at = (clock: string): string => {
      const hour = new Intl.DateTimeFormat('en-GB', {
        timeZone: ZONE,
        hour: '2-digit',
        hourCycle: 'h23',
      }).format(new Date(`${day}T12:00:00Z`));
      const offset = Number(hour) - 12;
      return new Date(Date.parse(`${day}T${clock}:00.000Z`) - offset * 3_600_000).toISOString();
    };
    http
      .expectOne((r) => r.url.startsWith(`/api/v1/part-time/records?workerId=${LENA}`))
      .flush({
        workerId: LENA,
        voided: 1,
        sessions: [
          {
            date: day,
            startedAt: at('08:00'),
            endedAt: at('15:30'),
            workedMs: 27_000_000,
            breakMs: 0,
            events: [
              { type: 'start', occurredAt: at('08:00'), receivedAt: at('08:00'), origin: 'live' },
              {
                type: 'stop',
                occurredAt: at('15:30'),
                receivedAt: at('20:00'),
                origin: 'correction',
              },
            ],
          },
        ],
      });
    await settle(fixture);
    expect(text(`[data-notice="${day}"] [data-late="planned"]`)).toContain(
      'After the last day for notice.',
    );
    expect(root.querySelector('[data-late-note]')).not.toBeNull();
    const row = text(`[data-day="${day}"]`);
    expect(row).toContain('Planned: 08:00–14:00. Recorded: 08:00–15:30.');
    expect(row).toContain('Stopped 90 minutes later.');
    expect(row).toContain('added in a review');
    expect(text('[data-voided]')).toContain('1');
  });

  it('asks for a period of at most 31 days', async () => {
    await render(overview());
    set('part-time-to', shiftDays(monday, 60), 'change');
    expect(text('#part-time-notice')).toContain('at most 31 days');
  });
});

describe('PlanPartTime', () => {
  const week = shiftDays(monday, 21);
  async function lines(data: PartTimeOverview, shifts: unknown[], shown = week) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PlanPartTime);
    fixture.componentRef.setInput('week', shown);
    fixture.componentRef.setInput('shifts', shifts);
    fixture.detectChanges();
    http.expectOne(`/api/v1/part-time?from=${shown}&to=${shiftDays(shown, 6)}`).flush(data);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    return [...root.querySelectorAll('li')].map((li) => [
      li.getAttribute('data-late'),
      li.textContent.trim(),
    ]);
  }
  const shift = (date: string) => ({
    workerId: LENA,
    date,
    startsAt: '08:00',
    endsAt: '14:00',
  });

  it('names the last day for hours that are not published yet', async () => {
    const [line] = await lines(overview(), [shift(shiftDays(week, 3))]);
    expect(line?.[0]).toBe('false');
    expect(line?.[1]).toContain('publish by');
  });

  it('says when that day has passed', async () => {
    // Tomorrow leaves no seven working days; its own week is the one shown.
    const tomorrow = shiftDays(today, 1);
    const [line] = await lines(overview(), [shift(tomorrow)], mondayOf(tomorrow));
    expect(line?.[0]).toBe('true');
  });

  it('shows nothing for published hours, a fixed schedule or a choice that is off', async () => {
    const date = shiftDays(week, 3);
    const published = [
      {
        workerId: LENA,
        date,
        versions: [
          {
            publishedAt: '2026-01-05T08:00:00.000Z',
            shifts: [{ startsAt: '08:00', endsAt: '14:00' }],
          },
        ],
      },
    ];
    expect(await lines(overview({ planned: published }), [shift(date)])).toEqual([]);
    TestBed.resetTestingModule();
    const [engagement] = overview().engagements;
    const fixed = {
      ...engagement,
      terms: { schedule: 'fixed', weeklyMinutes: 1440, referenceMonths: null },
    } as PartTimeOverview['engagements'][number];
    expect(await lines(overview({ engagements: [fixed] }), [shift(date)])).toEqual([]);
    TestBed.resetTestingModule();
    expect(await lines(overview({ enabled: false }), [shift(date)])).toEqual([]);
  });
});
