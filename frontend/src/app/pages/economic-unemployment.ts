import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import type { CalendarEntry } from '../shared/calendar';
import { localToday, shiftDays } from '../shared/today';
import type { ChoiceAdvice, CompanyChoices, EconomicNoticeCount } from './company-choices';
import {
  NOTICE_COUNTS,
  WORK_WEEK,
  earliestStartFull,
  earliestStartPartial,
  fullLimit,
  lastNoticeDayFull,
  lastNoticeDayPartial,
  monthlyMessages,
  noticePassed,
  partialLimit,
  practicalNoticeDay,
  unemploymentDates,
  type NoticeCount,
  type PartialPattern,
  type Regime,
  type Weekday,
} from './economic-unemployment-rules';

/** The calendar endpoint answers at most 400 days at a time. */
const CALENDAR_SPAN = 399;
const MAX_NAME = 80;

interface Person {
  readonly key: string;
  readonly name: string;
  /** The days typed for this worker when they differ from the regime's days; empty otherwise. */
  readonly days: string;
}

const COUNT_LABEL: Readonly<Record<NoticeCount, MessageKey>> = {
  'rva-e21': 'economic.count.rva-e21',
  weekdays: 'economic.count.weekdays',
};
const ADVICE_LABEL: Readonly<Record<ChoiceAdvice, MessageKey>> = {
  'social-secretariat': 'choices.economic.advice.social-secretariat',
  accountant: 'choices.economic.advice.accountant',
  lawyer: 'choices.economic.advice.lawyer',
  other: 'choices.economic.advice.other',
};

/**
 * Economic unemployment in PC 124 (BC42 Part A, ADR 0064 and its amendment of 16 December 2026),
 * for administrators from the Plan page. The office types a planned full suspension or partial
 * work; the page works out the last notice day under both counts of "vier werkdagen", the prior
 * communication to the RVA, the limits and the monthly first-day message, and prints the notice
 * with each worker's name and days from the browser. Nothing typed here is sent or kept: the page
 * only reads the company calendar, the worker list and the company's own count (Company choices).
 * Advice only; nothing is refused.
 */
@Component({
  selector: 'flie-economic-unemployment',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the app, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .economic-days {
      display: flex;
      flex-wrap: wrap;
      gap: 0 1rem;
    }
    .economic-result {
      margin: 0.5rem 0;
    }
    .economic-result strong {
      display: block;
    }
    .economic-people li {
      display: grid;
      gap: 0.25rem;
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--line, #ddd);
    }
    .economic-print {
      display: none;
    }
    @media print {
      body.printing-economic * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-economic:has(.economic-print)
        :not(:has(.economic-print), .economic-print, .economic-print *) {
        display: none;
      }
      body.printing-economic .economic-print,
      body.printing-economic .economic-print * {
        visibility: visible;
      }
      body.printing-economic .economic-print {
        display: block;
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
        padding: 1cm;
      }
      .economic-print table {
        border-collapse: collapse;
        width: 100%;
      }
      .economic-print th,
      .economic-print td {
        border: 1px solid #999;
        padding: 0.25rem 0.375rem;
        text-align: left;
        vertical-align: top;
      }
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/plan">← {{ i18n.t('economic.back') }}</a>
        </p>
        <h1>{{ i18n.t('economic.title') }}</h1>
        <p class="muted">{{ i18n.t('economic.intro') }}</p>
        <p class="small muted" data-no-agency>{{ i18n.t('agency.limits.unemployment') }}</p>
        <p class="small">
          <a routerLink="/economic-unemployment">{{ i18n.t('plan.economicDaysLink') }}</a>
        </p>
      </header>

      <section class="card" aria-labelledby="economic-plan-heading">
        <h2 id="economic-plan-heading">{{ i18n.t('economic.planTitle') }}</h2>
        <fieldset class="chooser">
          <legend>{{ i18n.t('economic.regime') }}</legend>
          @for (option of regimes; track option) {
            <label class="choice">
              <input
                type="radio"
                name="economic-regime"
                [checked]="regime() === option"
                (change)="regime.set(option)"
              />
              <span>{{ i18n.t(option === 'full' ? 'economic.full' : 'economic.partial') }}</span>
            </label>
          }
        </fieldset>
        <div class="field">
          <label class="field-label" for="economic-start">{{ i18n.t('economic.start') }}</label>
          <input
            id="economic-start"
            type="date"
            [value]="start()"
            (change)="setStart($any($event.target).value)"
          />
        </div>
        <div class="field">
          <label class="field-label" for="economic-end">{{ i18n.t('economic.end') }}</label>
          <input
            id="economic-end"
            type="date"
            [value]="end()"
            (change)="setEnd($any($event.target).value)"
          />
        </div>
        @if (dateProblem()) {
          <p class="notice notice-error" role="alert">{{ i18n.t('economic.endBeforeStart') }}</p>
        }

        @if (regime() === 'partial') {
          <fieldset class="chooser">
            <legend>{{ i18n.t('economic.patternTitle') }}</legend>
            <label class="choice">
              <input
                type="radio"
                name="economic-pattern"
                [checked]="patternKind() === 'weekdays'"
                (change)="patternKind.set('weekdays')"
              />
              <span>{{ i18n.t('economic.patternWeekdays') }}</span>
            </label>
            <label class="choice">
              <input
                type="radio"
                name="economic-pattern"
                [checked]="patternKind() === 'dates'"
                (change)="patternKind.set('dates')"
              />
              <span>{{ i18n.t('economic.patternDates') }}</span>
            </label>
          </fieldset>
          @if (patternKind() === 'weekdays') {
            <fieldset class="chooser">
              <legend>{{ i18n.t('economic.weekdaysOut') }}</legend>
              <div class="economic-days">
                @for (day of workWeek; track day) {
                  <label class="choice">
                    <input
                      type="checkbox"
                      [checked]="weekdays().includes(day)"
                      (change)="toggleWeekday(day, $any($event.target).checked)"
                    />
                    <span>{{ weekdayName(day) }}</span>
                  </label>
                }
              </div>
            </fieldset>
          } @else {
            <div class="field">
              <label class="field-label" for="economic-pick">{{
                i18n.t('economic.pickDay')
              }}</label>
              <input
                id="economic-pick"
                type="date"
                [value]="pick()"
                (change)="pick.set($any($event.target).value)"
              />
            </div>
            <button type="button" class="btn btn-secondary" (click)="addPicked()">
              {{ i18n.t('economic.addDay') }}
            </button>
            <ul class="rows">
              @for (date of picked(); track date) {
                <li class="row">
                  <span class="row-title">{{ long(date) }}</span>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('economic.removeDay', { date: long(date) })"
                    (click)="removePicked(date)"
                  >
                    {{ i18n.t('economic.remove') }}
                  </button>
                </li>
              }
            </ul>
          }
        }

        <fieldset class="chooser">
          <legend>{{ i18n.t('economic.form') }}</legend>
          <label class="choice">
            <input
              type="radio"
              name="economic-form"
              [checked]="form() === 'posting'"
              (change)="form.set('posting')"
            />
            <span>{{ i18n.t('economic.formPosting') }}</span>
          </label>
          <label class="choice">
            <input
              type="radio"
              name="economic-form"
              [checked]="form() === 'letter'"
              (change)="form.set('letter')"
            />
            <span>{{ i18n.t('economic.formLetter') }}</span>
          </label>
        </fieldset>
        @if (form() === 'posting') {
          <div class="field">
            <label class="field-label" for="economic-place">{{ i18n.t('economic.place') }}</label>
            <input
              id="economic-place"
              [attr.maxlength]="200"
              [value]="place()"
              (input)="place.set($any($event.target).value)"
            />
          </div>
        }
      </section>

      @if (ready(); as r) {
        <section class="card" aria-labelledby="economic-notice-heading">
          <h2 id="economic-notice-heading">{{ i18n.t('economic.noticeTitle') }}</h2>
          @if (r.regime === 'full') {
            @for (row of r.counts; track row.count) {
              <div class="economic-result" [attr.data-count]="row.count">
                <strong>{{ i18n.t(countLabel(row.count)) }}: {{ long(row.date) }}</strong>
                <span class="small">{{ i18n.t(countSource(row.count)) }}</span>
                @if (row.count === companyCount()) {
                  <p class="notice small" data-company-count>{{ companyCountLine() }}</p>
                }
                @if (row.passed) {
                  <p class="notice small" role="status">
                    {{ i18n.t('economic.passed', { date: long(row.earliest) }) }}
                  </p>
                }
              </div>
            }
            @if (companyCount() === null) {
              <p class="small" data-unknown-count>
                {{ i18n.t('economic.countUnknown', { date: long(r.safeDay) }) }}
              </p>
            }
            @if (r.skipped !== '') {
              <p class="small" data-skipped>
                {{ i18n.t('economic.skipped', { days: r.skipped }) }}
              </p>
            }
            <p class="muted small">{{ i18n.t('economic.daysOffNote') }}</p>
            <p class="small">
              <a routerLink="/settings/choices">{{ i18n.t('economic.chooseCount') }}</a>
            </p>
          } @else {
            <div class="economic-result" data-partial-notice>
              <strong>{{ i18n.t('economic.partialNotice', { date: long(r.lastNotice) }) }}</strong>
              @if (r.practical; as practical) {
                <span class="small">{{
                  i18n.t('economic.practical', { date: long(practical) })
                }}</span>
              }
              <span class="small">{{ i18n.t('economic.partialSource') }}</span>
              @if (r.partialPassed) {
                <p class="notice small" role="status">
                  {{ i18n.t('economic.passed', { date: long(r.partialEarliest) }) }}
                </p>
              }
            </div>
          }
          <h3>{{ i18n.t('economic.rvaTitle') }}</h3>
          <p data-rva-prior>{{ i18n.t('economic.rvaPrior', { date: long(r.lastNotice) }) }}</p>
          <p class="small">{{ i18n.t('economic.council') }}</p>
        </section>

        <section class="card" aria-labelledby="economic-limits-heading">
          <h2 id="economic-limits-heading">{{ i18n.t('economic.limitsTitle') }}</h2>
          @if (r.full; as full) {
            <p>{{ i18n.t('economic.fullDays', { days: full.days }) }}</p>
            @if (full.overFrom; as over) {
              <p class="notice notice-error" role="note" data-over>
                {{ i18n.t('economic.fullOver', { date: long(over) }) }}
              </p>
            }
            @if (full.nextPeriodFrom; as next) {
              <p data-next-period>{{ i18n.t('economic.workingWeek', { date: long(next) }) }}</p>
            }
            <p class="muted small">{{ i18n.t('economic.fullSource') }}</p>
          }
          @if (r.partial; as partial) {
            <p data-partial-class>{{ i18n.t(partialKey(partial.kind)) }}</p>
            @if (partial.lastAllowed; as last) {
              <p>{{ i18n.t('economic.lastAllowed', { date: long(last) }) }}</p>
            }
            @if (partial.overFrom; as over) {
              <p class="notice notice-error" role="note" data-over>
                {{ i18n.t('economic.partialOver', { date: long(over) }) }}
              </p>
            }
            @if (partial.rvaOverFrom; as over) {
              <p class="notice small" role="note">
                {{ i18n.t('economic.rvaTwelve', { date: long(over) }) }}
              </p>
            }
            @if (partial.nextPeriodFrom; as next) {
              <p data-next-period>{{ i18n.t('economic.workingWeek', { date: long(next) }) }}</p>
            }
            <p class="muted small">{{ i18n.t('economic.partialLimitSource') }}</p>
          }
          <p class="small">{{ i18n.t('economic.unknownReturn') }}</p>
          <p class="small">{{ i18n.t('economic.unknownHolidays') }}</p>
        </section>

        <section class="card" aria-labelledby="economic-monthly-heading">
          <h2 id="economic-monthly-heading">{{ i18n.t('economic.monthlyTitle') }}</h2>
          <p class="small">{{ i18n.t('economic.monthlyIntro') }}</p>
          <ul class="rows">
            @for (message of r.messages; track message.month) {
              <li class="row" data-month>
                <div class="row-main">
                  <span class="row-title">{{ monthName(message.month) }}</span>
                  <span class="row-meta">{{
                    i18n.t('economic.monthlyLine', {
                      first: long(message.firstDay),
                      next: long(message.nextWorkingDay),
                      earliest: long(message.earliest),
                    })
                  }}</span>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('economic.noDays') }}</li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('economic.monthlySource') }}</p>
          <h3>{{ i18n.t('economic.itemsTitle') }}</h3>
          <ol class="small">
            <li>{{ i18n.t('economic.item1') }}</li>
            <li>{{ i18n.t('economic.item2') }}</li>
            <li>{{ i18n.t('economic.item3') }}</li>
            <li>{{ i18n.t('economic.item4') }}</li>
          </ol>
          <p class="muted small">{{ i18n.t('economic.itemsNote') }}</p>
        </section>

        <section class="card" aria-labelledby="economic-more-heading">
          <h2 id="economic-more-heading">{{ i18n.t('economic.moreTitle') }}</h2>
          <p class="small">{{ i18n.t('economic.controlCard') }}</p>
          <p class="small">{{ i18n.t('economic.normalWage') }}</p>
        </section>

        <section class="card" aria-labelledby="economic-people-heading">
          <h2 id="economic-people-heading">{{ i18n.t('economic.peopleTitle') }}</h2>
          <p class="small muted">{{ i18n.t('economic.peopleIntro') }}</p>
          @if (workers().length > 0) {
            <div class="field">
              <label class="field-label" for="economic-worker">{{
                i18n.t('economic.pickWorker')
              }}</label>
              <select id="economic-worker" (change)="addWorker($any($event.target))">
                <option value="">{{ i18n.t('economic.pickWorkerNone') }}</option>
                @for (worker of workers(); track worker.id) {
                  <option [value]="worker.id">{{ worker.displayName }}</option>
                }
              </select>
            </div>
          }
          <div class="field">
            <label class="field-label" for="economic-typed">{{
              i18n.t('economic.typeName')
            }}</label>
            <input
              id="economic-typed"
              [attr.maxlength]="maxName"
              [value]="typed()"
              (input)="typed.set($any($event.target).value)"
            />
          </div>
          <button type="button" class="btn btn-secondary" (click)="addTyped()">
            {{ i18n.t('economic.addPerson') }}
          </button>
          <ul class="economic-people">
            @for (person of people(); track person.key) {
              <li>
                <span class="row-title">{{ person.name }}</span>
                <label class="field-label small" [attr.for]="'economic-days-' + person.key">{{
                  i18n.t('economic.otherDays', { name: person.name })
                }}</label>
                <input
                  [id]="'economic-days-' + person.key"
                  [attr.maxlength]="400"
                  [placeholder]="r.dayList"
                  [value]="person.days"
                  (input)="setDays(person.key, $any($event.target).value)"
                />
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-label]="i18n.t('economic.removePerson', { name: person.name })"
                  (click)="removePerson(person.key)"
                >
                  {{ i18n.t('economic.remove') }}
                </button>
              </li>
            }
          </ul>
          <button type="button" class="btn btn-primary" (click)="print()">
            {{ i18n.t('economic.print') }}
          </button>
          <p class="muted small">{{ i18n.t('economic.printNote') }}</p>
        </section>

        <div class="economic-print" aria-hidden="true">
          <h1>{{ company.name() }}</h1>
          <h2>{{ i18n.t('economic.printTitle') }}</h2>
          <p>{{ i18n.t(r.regime === 'full' ? 'economic.full' : 'economic.partial') }}</p>
          <p>{{ i18n.t('economic.printPeriod', { from: long(r.start), to: long(r.end) }) }}</p>
          @if (form() === 'posting' && place().trim() !== '') {
            <p>{{ i18n.t('economic.printPlace', { place: place().trim() }) }}</p>
          }
          <table>
            <thead>
              <tr>
                <th>{{ i18n.t('economic.printName') }}</th>
                <th>{{ i18n.t('economic.printDays') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (person of people(); track person.key) {
                <tr>
                  <td>{{ person.name }}</td>
                  <td>
                    {{
                      person.days.trim() === ''
                        ? i18n.t('economic.printDayCount', {
                            count: r.dates.length,
                            days: r.dayList,
                          })
                        : person.days.trim()
                    }}
                  </td>
                </tr>
              }
            </tbody>
          </table>
          <p>{{ i18n.t('economic.printFooter') }}</p>
        </div>
      } @else if (!dateProblem()) {
        <p class="muted">{{ i18n.t('economic.enterDates') }}</p>
      }
    </div>
  `,
})
export class EconomicUnemploymentPage implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly regimes: readonly Regime[] = ['full', 'partial'];
  protected readonly workWeek = WORK_WEEK;
  protected readonly maxName = MAX_NAME;

  protected readonly regime = signal<Regime>('full');
  protected readonly start = signal('');
  protected readonly end = signal('');
  protected readonly patternKind = signal<PartialPattern['kind']>('weekdays');
  protected readonly weekdays = signal<readonly Weekday[]>([]);
  protected readonly picked = signal<readonly string[]>([]);
  protected readonly pick = signal('');
  protected readonly form = signal<'posting' | 'letter'>('posting');
  protected readonly place = signal('');
  protected readonly workers = signal<readonly Worker[]>([]);
  protected readonly typed = signal('');
  protected readonly people = signal<readonly Person[]>([]);
  private readonly entries = signal<readonly CalendarEntry[]>([]);
  private loaded: { from: string; to: string } | null = null;
  protected readonly choices = signal<CompanyChoices | null>(null);
  private readonly today = signal(localToday(this.company.timeZone()));
  private typedCount = 0;

  protected readonly companyCount = computed<EconomicNoticeCount | null>(
    () => this.choices()?.economicNoticeCount ?? null,
  );

  protected readonly dateProblem = computed(
    () => this.start() !== '' && this.end() !== '' && this.end() < this.start(),
  );

  /** Every day off: the company calendar and the statutory public holidays. */
  private readonly daysOff = computed<ReadonlyMap<string, string>>(() =>
    this.offDays(['public-holiday', 'rest-day', 'building-holiday']),
  );
  /** E21's days that are no working day for the monthly message: holidays and rest (bridge) days. */
  private readonly messageDaysOff = computed<ReadonlyMap<string, string>>(() =>
    this.offDays(['public-holiday', 'rest-day']),
  );

  private readonly pattern = computed<PartialPattern>(() =>
    this.patternKind() === 'weekdays'
      ? { kind: 'weekdays', days: this.weekdays() }
      : { kind: 'dates', dates: this.picked() },
  );

  protected readonly ready = computed(() => {
    const start = this.start();
    const end = this.end();
    if (start === '' || end === '' || end < start) return null;
    const regime = this.regime();
    const daysOff = this.daysOff();
    const today = this.today();
    const counts = NOTICE_COUNTS.map((count) => {
      const notice = lastNoticeDayFull(start, count, daysOff);
      return {
        count,
        date: notice.date,
        skipped: notice.skipped,
        passed: noticePassed(today, notice.date),
        earliest: earliestStartFull(today, count, daysOff),
      };
    });
    const chosen = this.companyCount();
    // The company's own count first, when it recorded one.
    counts.sort((a, b) => Number(b.count === chosen) - Number(a.count === chosen));
    const weekdaysDay = counts.find((row) => row.count === 'weekdays')?.date ?? start;
    const partialNotice = lastNoticeDayPartial(start);
    const dates = unemploymentDates(regime, start, end, this.pattern(), daysOff);
    const skipped = [
      ...new Map(counts.flatMap((row) => row.skipped).map((s) => [s.date, s])).values(),
    ]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((s) => `${this.long(s.date)} (${s.name})`)
      .join(', ');
    const lastNotice =
      regime === 'full'
        ? chosen === null
          ? weekdaysDay
          : (counts.find((row) => row.count === chosen)?.date ?? weekdaysDay)
        : partialNotice;
    return {
      regime,
      start,
      end,
      counts,
      // A notice by the Monday-to-Friday day satisfies both counts.
      safeDay: weekdaysDay,
      skipped,
      lastNotice,
      practical: regime === 'partial' ? practicalNoticeDay(partialNotice, daysOff) : null,
      partialPassed: noticePassed(today, partialNotice),
      partialEarliest: earliestStartPartial(today),
      full: regime === 'full' ? fullLimit(start, end) : null,
      partial: regime === 'partial' ? partialLimit(start, end, this.pattern()) : null,
      messages: monthlyMessages(dates, this.messageDaysOff()),
      dates,
      dayList: dates.map((date) => this.short(date)).join(', '),
    };
  });

  ngOnInit(): void {
    void this.api
      .get<{ workers: Worker[] }>('/workers')
      .then(({ workers }) => {
        this.workers.set(workers.filter((worker) => worker.active && !worker.erased));
      })
      .catch(() => undefined);
    void this.api
      .get<CompanyChoices>('/company-choices')
      .then((choices) => {
        this.choices.set(choices);
      })
      .catch(() => undefined);
    void this.loadCalendar(this.today());
  }

  ngOnDestroy(): void {
    document.body.classList.remove('printing-economic');
  }

  private offDays(kinds: readonly CalendarEntry['kind'][]): ReadonlyMap<string, string> {
    const off = new Map<string, string>();
    const years = new Set(
      [this.start(), this.end(), this.today()]
        .filter((date) => date !== '')
        .flatMap((date) => [Number(date.slice(0, 4)) - 1, Number(date.slice(0, 4))]),
    );
    for (const year of years)
      for (const { holiday, date } of belgianPublicHolidays(year))
        off.set(date, this.i18n.t(`calendar.holiday.${holiday}`));
    for (const entry of this.entries()) {
      if (!kinds.includes(entry.kind)) continue;
      for (let day = entry.startsOn; day <= entry.endsOn; day = shiftDays(day, 1))
        off.set(day, entry.name);
    }
    return off;
  }

  /** Reads the company calendar around `from` when the days loaded do not cover it. */
  private async loadCalendar(from: string, to = from): Promise<void> {
    const first = shiftDays(from, -40);
    const wanted = shiftDays(to, 14);
    const last =
      wanted < shiftDays(first, CALENDAR_SPAN) ? wanted : shiftDays(first, CALENDAR_SPAN);
    if (this.loaded !== null && this.loaded.from <= first && last <= this.loaded.to) return;
    try {
      const { entries } = await this.api.get<{ entries: CalendarEntry[] }>(
        `/calendar?from=${first}&to=${last}`,
      );
      this.loaded = { from: first, to: last };
      this.entries.set(entries);
    } catch {
      // Offline or refused: the statutory public holidays still count.
    }
  }

  protected setStart(value: string): void {
    this.start.set(value);
    if (value !== '') void this.loadCalendar(value, this.end() > value ? this.end() : value);
  }

  protected setEnd(value: string): void {
    this.end.set(value);
    if (value !== '' && this.start() !== '' && this.start() <= value)
      void this.loadCalendar(this.start(), value);
  }

  protected toggleWeekday(day: Weekday, on: boolean): void {
    this.weekdays.update((days) =>
      on ? [...days.filter((d) => d !== day), day].sort() : days.filter((d) => d !== day),
    );
  }

  protected addPicked(): void {
    const date = this.pick();
    if (date === '') return;
    this.picked.update((dates) => [...new Set([...dates, date])].sort());
  }

  protected removePicked(date: string): void {
    this.picked.update((dates) => dates.filter((d) => d !== date));
  }

  protected addWorker(select: HTMLSelectElement): void {
    const worker = this.workers().find((w) => w.id === select.value);
    select.value = '';
    if (worker === undefined || this.people().some((p) => p.key === worker.id)) return;
    this.people.update((people) => [
      ...people,
      { key: worker.id, name: worker.displayName, days: '' },
    ]);
  }

  protected addTyped(): void {
    const name = this.typed().trim().slice(0, MAX_NAME);
    if (name === '') return;
    this.typedCount++;
    this.people.update((people) => [
      ...people,
      { key: `typed-${String(this.typedCount)}`, name, days: '' },
    ]);
    this.typed.set('');
  }

  protected setDays(key: string, days: string): void {
    this.people.update((people) => people.map((p) => (p.key === key ? { ...p, days } : p)));
  }

  protected removePerson(key: string): void {
    this.people.update((people) => people.filter((p) => p.key !== key));
  }

  protected countLabel(count: NoticeCount): MessageKey {
    return COUNT_LABEL[count];
  }

  protected countSource(count: NoticeCount): MessageKey {
    return count === 'rva-e21' ? 'economic.count.rva-e21Source' : 'economic.count.weekdaysSource';
  }

  protected partialKey(kind: string): MessageKey {
    return `economic.class.${kind}` as MessageKey;
  }

  /** The company's own count, with when it was set and on whose advice; never called validated. */
  protected companyCountLine(): string {
    const choices = this.choices();
    if (choices === null || choices.economicNoticeCount === null) return '';
    const change = choices.changes.economicNotice ?? null;
    const advice = choices.economicNoticeAdvice ?? null;
    const when =
      change === null
        ? ''
        : new Intl.DateTimeFormat(this.i18n.locale(), { dateStyle: 'long' }).format(
            new Date(change.at),
          );
    return this.i18n.t(advice === null ? 'economic.companyCount' : 'economic.companyCountAdvice', {
      when,
      name: change?.byName ?? '',
      advice: advice === null ? '' : this.i18n.t(ADVICE_LABEL[advice]),
    });
  }

  protected long(date: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
  }

  private short(date: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
  }

  protected monthName(month: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${month}-15T12:00:00Z`));
  }

  protected weekdayName(day: Weekday): string {
    // 4 January 2027 is a Monday.
    return new Intl.DateTimeFormat(this.i18n.locale(), { weekday: 'long', timeZone: 'UTC' }).format(
      new Date(`${shiftDays('2027-01-03', day)}T12:00:00Z`),
    );
  }

  protected print(): void {
    document.body.classList.add('printing-economic');
    const done = (): void => {
      document.body.classList.remove('printing-economic');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
