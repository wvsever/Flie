import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { belgianPublicHolidays, type PublicHoliday } from '../shared/belgian-holidays';
import type { CalendarEntry } from '../shared/calendar';
import { constructionScope, type JointCommittee } from '../shared/joint-committee';
import {
  OTHER_WEEKDAYS,
  defaultReplacement,
  holidayReplacements,
  isOffDay,
  noticeDeadline,
  storeUsualDaysOff,
  storedUsualDaysOff,
  type HolidayReplacement,
  type Weekday,
} from '../shared/replacement-days';
import { localToday } from '../shared/today';

/** A replacement day the administrator chose, ready to send as a calendar entry. */
export interface ReplacementToAdd {
  readonly entry: CalendarEntry;
  readonly holidayName: string;
}

/**
 * Public holidays that need a replacement day, and the notice of the year's replacement days
 * (BC12 extension, ADR 0033 update of 5 December 2026). For the year shown, the holidays on a
 * Sunday or on a usual day off are listed with the default replacement the Act of 4 January 1974
 * gives (art. 9), the first usual working day after; the administrator adds one, or another day,
 * in one tap. A company that recorded joint committee 124 for its manual workers (ADR 0050) gets the
 * PC 124 day of the royal decree of 7 September 2026 filled in first instead, still changeable
 * (owner decision of 8 December 2026, D-470ba215-7ab8-42d4-859a-212bd28412c4). **Print the notice** shows only the notice while the browser's print dialog is open,
 * for the company to sign, date and post before 15 December (art. 13). Nothing is added on its own.
 */
@Component({
  selector: 'flie-calendar-replacements',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .replacement-days fieldset {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 1rem;
      margin: 0.5rem 0;
      padding: 0;
      border: 0;
    }
    .replacement-days legend {
      padding: 0;
      margin-bottom: 0.25rem;
    }
    .replacement-days .pick {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: end;
      margin-top: 0.25rem;
    }
    .replacement-days .pick .field {
      flex: 1 1 10rem;
      min-width: 0;
    }
    .replacement-days .row-main {
      min-width: 0;
    }
    .replacement-notice {
      display: grid;
      gap: 0.5rem;
      margin-top: 0.75rem;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .replacement-notice h3,
    .replacement-notice p {
      margin: 0;
    }
    .replacement-notice {
      overflow-wrap: anywhere;
    }
    .replacement-notice table {
      width: 100%;
      table-layout: fixed;
      border-collapse: collapse;
    }
    .replacement-notice th,
    .replacement-notice td {
      padding: 0.25rem 0.5rem 0.25rem 0;
      text-align: left;
      vertical-align: top;
      border-bottom: 1px solid var(--border);
    }
    .replacement-notice .sign {
      display: flex;
      flex-wrap: wrap;
      gap: 2rem;
      margin-top: 1.5rem;
    }
    @media print {
      body.printing-notice * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-notice:has(.replacement-notice)
        :not(:has(.replacement-notice), .replacement-notice, .replacement-notice *) {
        display: none;
      }
      body.printing-notice .replacement-notice,
      body.printing-notice .replacement-notice * {
        visibility: visible;
      }
      body.printing-notice .replacement-notice {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <section class="card replacement-days" aria-labelledby="replacement-title">
      <h2 id="replacement-title">{{ i18n.t('replacement.title', { year: year() }) }}</h2>
      <p class="muted small">{{ i18n.t('replacement.intro') }}</p>
      <p class="muted small">{{ i18n.t('replacement.jointCommittee') }}</p>
      <fieldset>
        <legend class="field-label">{{ i18n.t('replacement.usualDaysOff') }}</legend>
        @for (day of weekdays; track day) {
          <label class="choice">
            <input
              type="checkbox"
              [checked]="usualDaysOff().includes(day)"
              (change)="toggle(day, $any($event.target).checked)"
            />
            <span>{{ weekdayName(day) }}</span>
          </label>
        }
      </fieldset>
      <ul class="rows">
        @for (row of rows(); track row.date) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">{{ holidayName(row.holiday) }}</span>
              <span class="row-meta">{{
                i18n.t(
                  row.falls === 'sunday' ? 'replacement.onSunday' : 'replacement.onUsualDayOff',
                  { date: longDate(row.date) }
                )
              }}</span>
              @if (row.replacedBy; as entry) {
                <span class="row-meta">{{
                  i18n.t('replacement.replacedBy', { date: longDate(entry.startsOn) })
                }}</span>
              } @else {
                <div class="pick">
                  <div class="field">
                    <label class="field-label" [attr.for]="'replacement-' + row.date">{{
                      i18n.t('replacement.day', { name: holidayName(row.holiday) })
                    }}</label>
                    <input
                      type="date"
                      [id]="'replacement-' + row.date"
                      [attr.aria-describedby]="'replacement-hint-' + row.date"
                      [value]="chosen(row)"
                      (input)="choose(row.date, $any($event.target).value)"
                    />
                  </div>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('replacement.add') + ': ' + holidayName(row.holiday)"
                    [disabled]="busy() || chosen(row) === ''"
                    (click)="add(row)"
                  >
                    {{ i18n.t('replacement.add') }}
                  </button>
                </div>
                <span class="row-meta" [id]="'replacement-hint-' + row.date">{{ hint(row) }}</span>
              }
              @if (row.pc124; as day) {
                <span class="row-meta pc124">{{
                  i18n.t(
                    scope(row.date) === 'yes' ? 'replacement.pc124Recorded' : 'replacement.pc124',
                    { date: longDate(day) }
                  )
                }}</span>
                @if (row.replacedBy === null && chosen(row) !== day) {
                  <button
                    type="button"
                    class="btn btn-secondary btn-small"
                    [attr.aria-label]="
                      i18n.t('replacement.usePc124') + ': ' + holidayName(row.holiday)
                    "
                    (click)="choose(row.date, day)"
                  >
                    {{ i18n.t('replacement.usePc124') }}
                  </button>
                }
                @if (
                  row.replacedBy === null &&
                  row.suggested !== null &&
                  chosen(row) !== row.suggested &&
                  scope(row.date) === 'yes'
                ) {
                  <button
                    type="button"
                    class="btn btn-secondary btn-small"
                    [attr.aria-label]="
                      i18n.t('replacement.useFirstWorkingDay') + ': ' + holidayName(row.holiday)
                    "
                    (click)="choose(row.date, row.suggested)"
                  >
                    {{ i18n.t('replacement.useFirstWorkingDay') }}
                  </button>
                }
              }
            </div>
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('replacement.none', { year: year() }) }}</li>
        }
      </ul>

      <h3>{{ i18n.t('replacement.noticeTitle') }}</h3>
      <p class="small" [class.notice]="late()">
        {{
          i18n.t(late() ? 'replacement.deadlinePassed' : 'replacement.deadline', {
            date: deadline(),
          })
        }}
      </p>
      @if (open() > 0) {
        <p class="small muted">{{ i18n.t('replacement.noticeOpen', { n: open() }) }}</p>
      }
      <button type="button" class="btn btn-primary" (click)="print()">
        {{ i18n.t('replacement.print') }}
      </button>
      <article class="replacement-notice" [attr.aria-label]="i18n.t('replacement.noticeTitle')">
        <h3>{{ i18n.t('replacement.noticeHeading', { year: year() }) }}</h3>
        <p>{{ company.name() }}</p>
        <p class="small">{{ i18n.t('replacement.noticeLaw') }}</p>
        <table>
          <thead>
            <tr>
              <th scope="col">{{ i18n.t('replacement.noticeHoliday') }}</th>
              <th scope="col">{{ i18n.t('replacement.noticeDate') }}</th>
              <th scope="col">{{ i18n.t('replacement.noticeReplacement') }}</th>
            </tr>
          </thead>
          <tbody>
            @for (holiday of holidays(); track holiday.date) {
              <tr>
                <td>{{ holidayName(holiday.holiday) }}</td>
                <td>{{ longDate(holiday.date) }}</td>
                <td>{{ replacementShown(holiday.date) }}</td>
              </tr>
            }
          </tbody>
        </table>
        <p class="small">{{ i18n.t('replacement.noticeCatchUp') }}</p>
        <div class="sign">
          <span>{{ i18n.t('replacement.noticeSignedOn') }}</span>
          <span>{{ i18n.t('replacement.noticeSignature') }}</span>
        </div>
        <p class="small">{{ i18n.t('replacement.noticePost', { date: deadline() }) }}</p>
      </article>
    </section>
  `,
})
export class CalendarReplacements {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly year = input.required<number>();
  readonly entries = input.required<readonly CalendarEntry[]>();
  readonly busy = input(false);
  readonly added = output<ReplacementToAdd>();

  protected readonly weekdays = OTHER_WEEKDAYS;
  protected readonly usualDaysOff = signal<Weekday[]>(storedUsualDaysOff());
  /** Days the administrator typed instead of the suggestion, by the holiday's date. */
  private readonly picked = signal<Readonly<Record<string, string>>>({});
  /** The joint committees the company recorded (ADR 0050); empty until read or if unreadable. */
  private readonly committees = signal<readonly JointCommittee[]>([]);

  constructor() {
    // The page is for administrators, who may read the recorded committees. A failed read leaves
    // the careful default: the art. 9 day first and the PC 124 day beside it.
    this.api
      .get<{ committees: JointCommittee[] }>('/joint-committees')
      .then(({ committees }) => {
        this.committees.set(committees);
      })
      .catch(() => undefined);
  }

  /** Whether the company recorded joint committee 124 for its manual workers on a date. */
  protected scope(date: string): 'yes' | 'no' | 'unknown' {
    return constructionScope(this.committees(), date);
  }

  protected readonly rows = computed(() =>
    holidayReplacements(this.year(), this.usualDaysOff(), this.entries()),
  );
  protected readonly holidays = computed(() => belgianPublicHolidays(this.year()));
  protected readonly open = computed(
    () => this.rows().filter((row) => row.replacedBy === null).length,
  );
  protected readonly deadline = computed(() => this.longDate(noticeDeadline(this.year())));
  protected readonly late = computed(
    () => localToday(this.company.timeZone()) > noticeDeadline(this.year()),
  );

  protected toggle(day: Weekday, on: boolean): void {
    const days = OTHER_WEEKDAYS.filter((d) => (d === day ? on : this.usualDaysOff().includes(d)));
    this.usualDaysOff.set(days);
    storeUsualDaysOff(days);
  }

  protected weekdayName(day: Weekday): string {
    // 4 January 1970 was a Sunday.
    return new Intl.DateTimeFormat(this.i18n.locale(), { weekday: 'long', timeZone: 'UTC' }).format(
      new Date(Date.UTC(1970, 0, 4 + day)),
    );
  }

  protected holidayName(holiday: PublicHoliday): string {
    return this.i18n.t(`calendar.holiday.${holiday}`);
  }

  protected longDate(date: string): string {
    return this.i18n.formatDate(`${date}T12:00:00Z`, 'UTC');
  }

  protected chosen(row: HolidayReplacement): string {
    return this.picked()[row.date] ?? defaultReplacement(row, this.scope(row.date)) ?? '';
  }

  protected choose(holidayDate: string, day: string): void {
    this.picked.update((current) => ({ ...current, [holidayDate]: day }));
  }

  /** Says whether the day shown is the default or another day, and warns, never blocks. */
  protected hint(row: HolidayReplacement): string {
    const day = this.chosen(row);
    if (day === '') return this.i18n.t('replacement.noSuggestion');
    // The royal decree of 7 September 2026 sets some PC 124 days before the holiday (13 August
    // 2027 for 15 August, `pc124-public-holidays-replacement-2027-2028-gazette`, annex art. 2), so
    // the binding day is named before the "not after the holiday" warning.
    if (day === row.pc124)
      return this.i18n.t(
        this.scope(row.date) === 'yes'
          ? 'replacement.pc124ChosenRecorded'
          : 'replacement.pc124Chosen',
      );
    if (day <= row.date) return this.i18n.t('replacement.beforeHoliday');
    if (isOffDay(day, this.usualDaysOff(), this.entries()))
      return this.i18n.t('replacement.notWorkingDay');
    return day === row.suggested
      ? this.i18n.t('replacement.suggested')
      : this.i18n.t('replacement.otherDay');
  }

  protected replacementShown(holidayDate: string): string {
    const row = this.rows().find((r) => r.date === holidayDate);
    if (row === undefined) return '';
    return row.replacedBy === null
      ? this.i18n.t('replacement.noticeNotChosen')
      : this.longDate(row.replacedBy.startsOn);
  }

  protected add(row: HolidayReplacement): void {
    const day = this.chosen(row);
    if (day === '') return;
    const holidayName = this.holidayName(row.holiday);
    this.added.emit({
      holidayName,
      entry: {
        id: crypto.randomUUID(),
        kind: 'public-holiday',
        name: this.i18n.t('replacement.name', { name: holidayName }),
        startsOn: day,
        endsOn: day,
        origin: this.i18n.t('replacement.origin', { date: row.date }),
      },
    });
    this.picked.update((current) =>
      Object.fromEntries(Object.entries(current).filter(([holiday]) => holiday !== row.date)),
    );
  }

  /** Shows only the notice while the browser's print dialog is open. */
  protected print(): void {
    document.body.classList.add('printing-notice');
    const done = (): void => {
      document.body.classList.remove('printing-notice');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
