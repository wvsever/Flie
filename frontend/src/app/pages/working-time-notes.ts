import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import type { MessageKey } from '../i18n/messages';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import type { CalendarEntry } from '../shared/calendar';
import { pc124FitOn, type Pc124Fit, type WorkerCategories } from '../shared/joint-committee';
import { replacedHolidayDates } from '../shared/replacement-days';
import { shiftDays } from '../shared/today';
import { arrangementsWithWorkRules } from '../shared/work-rules';
import {
  arrangementsFor,
  weekNotes,
  type Arrangement,
  type TimeEntry,
  type WorkingTimeNote,
} from '../shared/working-time';

/** Days read either side of the week for replacement days (11 November 2028 → 26 December 2028). */
const REPLACEMENT_REACH = 62;

interface Line {
  readonly kind: WorkingTimeNote['kind'];
  readonly text: string;
  readonly next: string;
}

/**
 * Working-time advice for one worker's week (BC22, ADR 0044), shown with the reviewer's
 * corrections. Worked out in the browser from the entries the reviewer may read; it advises and
 * never blocks: approval, corrections and exports stay as they are.
 */
@Component({
  selector: 'flie-working-time-notes',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Styled like the corrections beside it, but not of that class: tests and styles that count
  // the week's entries must not count these notes.
  styles: `
    .working-time-notes {
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px dashed var(--border);
    }
    h3 {
      margin: 0.5rem 0;
      font-size: 1rem;
    }
  `,
  template: `
    <section class="working-time-notes" [attr.aria-label]="i18n.t('workingTime.title')">
      <h3>{{ i18n.t('workingTime.title') }}</h3>
      <p class="muted small">
        {{ i18n.t('workingTime.intro') }}
        @if (session.isAdmin()) {
          <a routerLink="/settings/working-time">{{ i18n.t('workingTime.arrangementsLink') }}</a>
        }
      </p>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      } @else if (lines(); as lines) {
        <ul class="rows small">
          @for (line of lines; track $index) {
            <li class="row" [attr.data-note]="line.kind">
              <div class="row-main">
                <span class="row-title">{{ line.text }}</span>
                <span class="row-meta">{{ line.next }}</span>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('workingTime.none') }}</li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('workingTime.source') }}</p>
      }
    </section>
  `,
})
export class WorkingTimeNotes {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly session = inject(Session);
  readonly workerId = input.required<string>();
  readonly week = input.required<string>();
  /** Changes when the week's entries change, so the notes are worked out again. */
  readonly stamp = input('');
  protected readonly lines = signal<Line[] | null>(null);
  /** Whether the PC 124 notes fit this worker in this week. */
  private fit: Pc124Fit = 'if';
  protected readonly error = signal<string | null>(null);

  constructor() {
    effect(() => {
      this.workerId();
      this.week();
      this.stamp();
      void this.load();
    });
  }

  private entries(week: string): Promise<{ entries: TimeEntry[] }> {
    return this.api.get<{ entries: TimeEntry[] }>(
      `/timesheets/entries?workerId=${this.workerId()}&week=${week}`,
    );
  }

  private async load(): Promise<void> {
    const week = this.week();
    const sunday = shiftDays(week, 6);
    try {
      const [current, before, calendar, arranged, categories] = await Promise.all([
        this.entries(week),
        // The week before only gives the rest before Monday; a week the reviewer cannot read
        // counts as no time.
        this.entries(shiftDays(week, -7)).catch(() => ({ entries: [] })),
        // Administrators read the company calendar, with its replacement days; others get the
        // statutory holidays only. Read about two months either side, so a replacement day
        // outside the week still shows that a holiday in it is replaced.
        this.session.isAdmin()
          ? this.api
              .get<{
                entries: CalendarEntry[];
              }>(
                `/calendar?from=${shiftDays(week, -REPLACEMENT_REACH)}&to=${shiftDays(sunday, REPLACEMENT_REACH)}`,
              )
              .catch(() => ({ entries: [] as CalendarEntry[] }))
          : Promise.resolve({ entries: [] as CalendarEntry[] }),
        // The company's arrangements word the notes; supervisors get the company's choices only,
        // and without them the notes keep their general next step.
        // The work rules' normal weekly hours count as the company's normal week (BC41).
        arrangementsWithWorkRules(this.api)
          .then((arrangements) => ({ arrangements }))
          .catch(() => ({ arrangements: [] as Arrangement[] })),
        // Manual or not and the company's committee word the PC 124 note (BC29, ADR 0050
        // amendment); without them it keeps "if this worker is under PC 124".
        this.api.get<WorkerCategories>('/worker-categories').catch(() => null),
      ]);
      this.fit = pc124FitOn(categories, this.workerId(), week);
      const holidays = new Map<string, string>();
      for (const year of new Set([week.slice(0, 4), sunday.slice(0, 4)]))
        for (const { holiday, date } of belgianPublicHolidays(Number(year)))
          holidays.set(date, this.i18n.t(`calendar.holiday.${holiday}`));
      for (const entry of calendar.entries) {
        if (entry.kind !== 'public-holiday') continue;
        for (let day = entry.startsOn; day <= entry.endsOn; day = shiftDays(day, 1))
          holidays.set(day, entry.name);
      }
      const years = new Set([Number(week.slice(0, 4)), Number(sunday.slice(0, 4))]);
      const notes = weekNotes({
        monday: week,
        entries: current.entries,
        before: before.entries,
        timeZone: this.company.timeZone(),
        holidays,
        replacedHolidays: replacedHolidayDates(years, calendar.entries),
        arrangements: arrangementsFor(arranged.arrangements, this.workerId()),
      });
      if (week === this.week()) {
        this.error.set(null);
        this.lines.set(notes.map((note) => this.line(note)));
      }
    } catch (error: unknown) {
      this.lines.set(null);
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  private hours(ms: number): string {
    const minutes = Math.round(ms / 60_000);
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  private day(date: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
  }

  private line(note: WorkingTimeNote): Line {
    const t = (key: MessageKey, params?: Record<string, string | number>): string =>
      this.i18n.t(key, params);
    const derogation = t('workingTime.next.derogation');
    switch (note.kind) {
      case 'day-ceiling':
        return {
          kind: note.kind,
          text: t('workingTime.dayCeiling', {
            day: this.day(note.date),
            hours: this.hours(note.ms),
          }),
          next: t('workingTime.next.ceiling'),
        };
      case 'week-ceiling':
        return {
          kind: note.kind,
          text: t('workingTime.weekCeiling', { hours: this.hours(note.ms) }),
          next: t('workingTime.next.ceiling'),
        };
      case 'day-normal':
        return {
          kind: note.kind,
          text: t(note.limitMs === undefined ? 'workingTime.dayNormal' : 'workingTime.dayNine', {
            count: note.dates.length,
            days: note.dates.map((d) => this.day(d)).join(', '),
          }),
          next:
            note.overtimeFrom === undefined
              ? derogation
              : t('workingTime.next.overtime', {
                  date: this.i18n.formatLocalDate(note.overtimeFrom),
                }),
        };
      case 'week-normal':
        return {
          kind: note.kind,
          text: t('workingTime.weekNormal', { hours: this.hours(note.ms) }),
          next:
            note.overtimeFrom === undefined
              ? derogation
              : t('workingTime.next.overtime', {
                  date: this.i18n.formatLocalDate(note.overtimeFrom),
                }),
        };
      case 'company-week':
        return {
          kind: note.kind,
          text: t('workingTime.companyWeek', {
            hours: this.hours(note.ms),
            normal: this.hours(note.normalMs),
          }),
          next: t('workingTime.next.companyWeek'),
        };
      case 'saturday':
        return {
          kind: note.kind,
          text: t('workingTime.saturday', {
            day: this.day(note.date),
            hours: this.hours(note.ms),
          }),
          // Royal decree no. 213 is for PC 124 manual workers: other staff get the general next
          // step, and an unknown keeps "if this worker is under PC 124" (ADR 0050 amendment).
          next:
            this.fit === 'no'
              ? derogation
              : (note.agreementFrom === undefined
                  ? t('workingTime.next.saturday')
                  : t('workingTime.next.saturdayAgreement', {
                      date: this.i18n.formatLocalDate(note.agreementFrom),
                    })) + (this.fit === 'if' ? ` ${t('pc124.ifUnder')}` : ''),
        };
      case 'short-rest':
        return {
          kind: note.kind,
          text: t('workingTime.shortRest', {
            day: this.day(note.date),
            hours: this.hours(note.restMs),
          }),
          next: derogation,
        };
      case 'no-break':
        return {
          kind: note.kind,
          text: t('workingTime.noBreak', { day: this.day(note.date), hours: this.hours(note.ms) }),
          next: t('workingTime.next.break'),
        };
      case 'sunday':
        return {
          kind: note.kind,
          text: t('workingTime.sunday', { day: this.day(note.date), hours: this.hours(note.ms) }),
          next: t(note.fullDay ? 'workingTime.next.sundayFull' : 'workingTime.next.sundayHalf', {
            date: this.day(note.restBy),
          }),
        };
      case 'public-holiday':
        return {
          kind: note.kind,
          text: t('workingTime.holiday', {
            day: this.day(note.date),
            hours: this.hours(note.ms),
            name: note.name,
          }),
          next:
            note.replaced === true
              ? t('workingTime.next.holidayReplaced')
              : t('workingTime.next.holiday', { date: this.i18n.formatLocalDate(note.restBy) }),
        };
      case 'night':
        return {
          kind: note.kind,
          text: t('workingTime.night', { days: note.dates.map((d) => this.day(d)).join(', ') }),
          next: t('workingTime.next.night'),
        };
      case 'open-session':
        return {
          kind: note.kind,
          text: t('workingTime.open', { day: this.day(note.date) }),
          next: t('workingTime.next.open'),
        };
    }
  }
}
