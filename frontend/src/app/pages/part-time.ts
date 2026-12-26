import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  ViewEncapsulation,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { holdFocus } from '../shared/focus';
import {
  deviations,
  hoursText,
  keepsLongEnough,
  newestHours,
  noticeOf,
  parseWeeklyHours,
  weeklyHoursText,
  type DeviationDay,
  type NoticeStep,
  type PartTimeEngagement,
  type PartTimeOverview,
  type PartTimeTerms,
  type RecordedSession,
} from '../shared/part-time';
import { localToday, mondayOf, shiftDays } from '../shared/today';

type Print = 'notice' | 'period' | 'blank';
const REFUSALS: Readonly<Record<string, MessageKey>> = { 'choice-off': 'partTime.off' };
const CONDITIONS = ['times', 'moment', 'consult', 'kept', 'union'] as const;

/**
 * Part-time workers (BC55, ADR 0124), for administrators from the Hours page, once the company
 * switched it on: what the contract says, the notice of a variable schedule against the published
 * plans, and where the recorded time differs from the plan. It prints a dated notice, a file for
 * one worker and period, and an empty control form. Advice only.
 */
@Component({
  selector: 'flie-part-time',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the app, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .part-time-print {
      display: none;
    }
    @media print {
      body.printing-part-time * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-part-time:has(.part-time-print)
        :not(:has(.part-time-print), .part-time-print, .part-time-print *) {
        display: none;
      }
      body.printing-part-time .part-time-print,
      body.printing-part-time .part-time-print * {
        visibility: visible;
      }
      body.printing-part-time .part-time-print {
        display: block;
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
        padding: 1cm;
      }
      .part-time-print table {
        border-collapse: collapse;
        width: 100%;
      }
      .part-time-print th,
      .part-time-print td {
        border: 1px solid #999;
        padding: 0.25rem 0.375rem;
        text-align: left;
        vertical-align: top;
      }
      .part-time-print .part-time-blank td {
        height: 1cm;
      }
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/timesheets">← {{ i18n.t('partTime.back') }}</a>
        </p>
        <h1>{{ i18n.t('partTime.title') }}</h1>
        <p class="muted">{{ i18n.t('partTime.intro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="part-time-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (data()?.enabled === false) {
        <p class="notice" role="note" data-off>
          {{ i18n.t('partTime.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('partTime.settings') }}</a>
        </p>
      }
      @if (data(); as data) {
        @if (data.enabled) {
          <section class="card" aria-labelledby="part-time-terms">
            <h2 id="part-time-terms">{{ i18n.t('partTime.terms') }}</h2>
            <p class="muted small">{{ i18n.t('partTime.termsHint') }}</p>
            <ul class="rows">
              @for (row of recorded(); track row.engagementId) {
                <li class="row" [attr.data-terms]="row.workerId">
                  <div class="row-main">
                    <span class="row-title">{{ row.workerName }}</span>
                    <span class="row-meta">{{ describe(row.terms) }}</span>
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('partTime.clearOne', { name: row.workerName })"
                      (click)="clear(row)"
                    >
                      {{ i18n.t('partTime.clear') }}
                    </button>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('partTime.nobody') }}</li>
              }
            </ul>
            <form class="form" (submit)="$event.preventDefault(); save()">
              <div class="field">
                <label class="field-label" for="part-time-worker">{{
                  i18n.t('partTime.worker')
                }}</label>
                <select id="part-time-worker" required (change)="choose($any($event.target).value)">
                  <option value="" [selected]="engagementId() === ''">
                    {{ i18n.t('partTime.choose') }}
                  </option>
                  @for (row of data.engagements; track row.engagementId) {
                    <option
                      [value]="row.engagementId"
                      [selected]="row.engagementId === engagementId()"
                    >
                      {{ row.workerName }}
                    </option>
                  }
                </select>
              </div>
              <fieldset class="chooser">
                <legend>{{ i18n.t('partTime.schedule') }}</legend>
                @for (option of schedules; track option) {
                  <label class="choice">
                    <input
                      type="radio"
                      name="part-time-schedule"
                      [value]="option"
                      [checked]="schedule() === option"
                      (change)="schedule.set(option)"
                    />
                    <span>{{ i18n.t(scheduleKey(option)) }}</span>
                  </label>
                }
              </fieldset>
              <div class="field">
                <label class="field-label" for="part-time-hours">{{
                  i18n.t('partTime.hours')
                }}</label>
                <input
                  id="part-time-hours"
                  type="text"
                  required
                  autocomplete="off"
                  aria-describedby="part-time-hours-hint"
                  [value]="hours()"
                  (input)="hours.set($any($event.target).value)"
                />
                <span id="part-time-hours-hint" class="muted small">{{
                  i18n.t('partTime.hoursHint')
                }}</span>
              </div>
              @if (schedule() === 'variable') {
                <div class="field">
                  <label class="field-label" for="part-time-months">{{
                    i18n.t('partTime.months')
                  }}</label>
                  <input
                    id="part-time-months"
                    type="number"
                    min="1"
                    max="12"
                    aria-describedby="part-time-months-hint"
                    [value]="months()"
                    (input)="months.set($any($event.target).value)"
                  />
                  <span id="part-time-months-hint" class="muted small">{{
                    i18n.t('partTime.monthsHint')
                  }}</span>
                </div>
              }
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('partTime.save') }}
              </button>
            </form>
          </section>

          <section class="card" aria-labelledby="part-time-period">
            <h2 id="part-time-period">{{ i18n.t('partTime.period') }}</h2>
            <div class="field">
              <label class="field-label" for="part-time-from">{{ i18n.t('partTime.from') }}</label>
              <input
                id="part-time-from"
                type="date"
                required
                [value]="from()"
                (change)="period($any($event.target).value, to())"
              />
            </div>
            <div class="field">
              <label class="field-label" for="part-time-to">{{ i18n.t('partTime.to') }}</label>
              <input
                id="part-time-to"
                type="date"
                required
                [value]="to()"
                (change)="period(from(), $any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="part-time-show">{{ i18n.t('partTime.show') }}</label>
              <select id="part-time-show" (change)="show($any($event.target).value)">
                <option value="" [selected]="workerId() === ''">
                  {{ i18n.t('partTime.choose') }}
                </option>
                @for (row of shownWorkers(); track row.workerId) {
                  <option [value]="row.workerId" [selected]="row.workerId === workerId()">
                    {{ row.workerName }}
                  </option>
                }
              </select>
            </div>
          </section>

          @if (worker(); as worker) {
            @if (worker.terms?.schedule === 'variable') {
              <section class="card" aria-labelledby="part-time-given">
                <h2 id="part-time-given">{{ i18n.t('partTime.given') }}</h2>
                <p class="small">
                  {{
                    data.agreement === null
                      ? i18n.t('partTime.rule', { days: data.noticeDays })
                      : i18n.t('partTime.ruleAgreement', {
                          days: data.noticeDays,
                          agreement: data.agreement,
                        })
                  }}
                </p>
                <p class="small" data-app-notice>{{ i18n.t(appNoticeKey()) }}</p>
                @if (!data.historyComplete) {
                  <p class="notice small" role="note" data-history>
                    {{ i18n.t('partTime.history') }}
                  </p>
                }
                <ul class="rows">
                  @for (day of notices(); track day.date) {
                    <li class="row" [attr.data-notice]="day.date">
                      <div class="row-main">
                        <span class="row-title">{{ i18n.formatLocalDate(day.date) }}</span>
                        <span class="row-meta">{{
                          i18n.t('partTime.lastDay', { date: i18n.formatLocalDate(day.lastDay) })
                        }}</span>
                        @for (step of day.steps; track $index) {
                          <span class="small" [attr.data-late]="step.late ? step.kind : null">{{
                            stepText(step)
                          }}</span>
                        }
                      </div>
                    </li>
                  } @empty {
                    <li class="muted">{{ i18n.t('partTime.noPlan') }}</li>
                  }
                </ul>
                @if (anyLate()) {
                  <p class="small" data-late-note>{{ i18n.t('partTime.lateNote') }}</p>
                }
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="planRows().length === 0"
                  (click)="print('notice')"
                >
                  {{ i18n.t('partTime.printNotice') }}
                </button>
              </section>
            }

            <section class="card" aria-labelledby="part-time-deviations">
              <h2 id="part-time-deviations">{{ i18n.t('partTime.deviations') }}</h2>
              @if (rows(); as rows) {
                <ul class="rows">
                  @for (row of differing(); track row.date) {
                    <li class="row" [attr.data-day]="row.date" [attr.data-kind]="row.kind">
                      <div class="row-main">
                        <span class="row-title">{{ i18n.formatLocalDate(row.date) }}</span>
                        <span class="row-meta">{{
                          i18n.t('partTime.compare', {
                            planned: row.planned || i18n.t('partTime.nothing'),
                            recorded: recordedText(row) || i18n.t('partTime.nothing'),
                          })
                        }}</span>
                        <span class="small">{{ difference(row) }}</span>
                        @if (originText(row); as origin) {
                          <span class="small" data-origin>{{ origin }}</span>
                        }
                      </div>
                    </li>
                  } @empty {
                    <li class="muted">{{ i18n.t('partTime.noDeviations') }}</li>
                  }
                </ul>
                @if (voided() > 0) {
                  <p class="small" data-voided>
                    {{ i18n.t('partTime.voided', { count: voided() }) }}
                  </p>
                }
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="rows.length === 0"
                  (click)="print('period')"
                >
                  {{ i18n.t('partTime.printPeriod') }}
                </button>
              }
            </section>
          }

          <section class="card" aria-labelledby="part-time-form">
            <h2 id="part-time-form">{{ i18n.t('partTime.form') }}</h2>
            <p class="small">{{ i18n.t('partTime.formIntro') }}</p>
            <ul class="small">
              @for (condition of conditions; track condition) {
                <li>{{ i18n.t(conditionKey(condition)) }}</li>
              }
            </ul>
            @if (years() !== undefined && !longEnough()) {
              <p class="notice small" role="note" data-retention>
                {{
                  years() === null
                    ? i18n.t('partTime.keepNone')
                    : i18n.t('partTime.keepShort', { years: years() ?? 0 })
                }}
                <a routerLink="/settings">{{ i18n.t('partTime.keepLink') }}</a>
              </p>
            }
            @if (planYears() !== null && !plansLongEnough()) {
              <p class="notice small" role="note" data-plan-retention>
                {{ i18n.t('partTime.keepPlans', { years: planYears() ?? 0 }) }}
                <a routerLink="/settings">{{ i18n.t('partTime.keepLink') }}</a>
              </p>
            }
            <button type="button" class="btn btn-secondary" (click)="print('blank')">
              {{ i18n.t('partTime.printBlank') }}
            </button>
          </section>
        }
      }
      <p class="muted small">{{ i18n.t('partTime.source') }}</p>

      <div class="part-time-print" aria-hidden="true">
        @switch (printing()) {
          @case ('notice') {
            <h2>{{ i18n.t('partTime.print.noticeTitle') }}</h2>
            <p>
              {{
                i18n.t('partTime.print.head', {
                  company: company.name(),
                  name: worker()?.workerName ?? '',
                  date: i18n.formatLocalDate(today()),
                })
              }}
            </p>
            <table>
              <thead>
                <tr>
                  <th>{{ i18n.t('partTime.print.date') }}</th>
                  <th>{{ i18n.t('partTime.print.hours') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (row of planRows(); track row.date) {
                  <tr>
                    <td>{{ i18n.formatLocalDate(row.date) }}</td>
                    <td>{{ row.hours }}</td>
                  </tr>
                }
              </tbody>
            </table>
            <p>{{ i18n.t('partTime.print.sign') }}</p>
          }
          @case ('period') {
            <h2>{{ i18n.t('partTime.print.periodTitle') }}</h2>
            <p>
              {{
                i18n.t('partTime.print.periodHead', {
                  company: company.name(),
                  name: worker()?.workerName ?? '',
                  from: i18n.formatLocalDate(from()),
                  to: i18n.formatLocalDate(to()),
                  date: i18n.formatLocalDate(today()),
                })
              }}
            </p>
            <p>{{ describe(worker()?.terms ?? null) }}</p>
            <table>
              <thead>
                <tr>
                  <th>{{ i18n.t('partTime.print.date') }}</th>
                  <th>{{ i18n.t('partTime.print.planned') }}</th>
                  <th>{{ i18n.t('partTime.print.recorded') }}</th>
                  <th>{{ i18n.t('partTime.print.breaks') }}</th>
                  <th>{{ i18n.t('partTime.print.difference') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (row of rows() ?? []; track row.date) {
                  <tr>
                    <td>{{ i18n.formatLocalDate(row.date) }}</td>
                    <td>{{ row.planned }}</td>
                    <td>{{ recordedText(row) }}</td>
                    <td>{{ breaksText(row) }}</td>
                    <td>{{ difference(row) }} {{ originText(row) }}</td>
                  </tr>
                }
              </tbody>
            </table>
            @if (voided() > 0) {
              <p>{{ i18n.t('partTime.voided', { count: voided() }) }}</p>
            }
            <p>{{ i18n.t('partTime.print.periodFoot') }}</p>
          }
          @case ('blank') {
            <h2>{{ i18n.t('partTime.print.blankTitle') }}</h2>
            <p>{{ i18n.t('partTime.print.blankHead', { company: company.name() }) }}</p>
            <table class="part-time-blank">
              <thead>
                <tr>
                  <th>{{ i18n.t('partTime.print.date') }}</th>
                  <th>{{ i18n.t('partTime.print.start') }}</th>
                  <th>{{ i18n.t('partTime.print.breaks') }}</th>
                  <th>{{ i18n.t('partTime.print.end') }}</th>
                  <th>{{ i18n.t('partTime.print.signature') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (line of blankLines; track line) {
                  <tr>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                }
              </tbody>
            </table>
            <p>{{ i18n.t('partTime.print.blankFoot') }}</p>
          }
        }
      </div>
    </div>
  `,
})
export class PartTimePage implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly schedules = ['fixed', 'variable'] as const;
  protected readonly conditions = CONDITIONS;
  protected readonly blankLines = Array.from({ length: 14 }, (_, index) => index);
  protected readonly data = signal<PartTimeOverview | null>(null);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly today = signal('');
  protected readonly from = signal('');
  protected readonly to = signal('');
  /** Undefined until read; null when the company keeps time records without an end. */
  protected readonly years = signal<number | null | undefined>(undefined);
  /** Null while unread, or when the company keeps old plans without an end. */
  protected readonly planYears = signal<number | null>(null);
  protected readonly printing = signal<Print | null>(null);

  protected readonly engagementId = signal('');
  protected readonly schedule = signal<PartTimeTerms['schedule']>('variable');
  protected readonly hours = signal('');
  protected readonly months = signal('');

  protected readonly workerId = signal('');
  private readonly records = signal<{
    readonly sessions: readonly RecordedSession[];
    readonly voided: number;
  } | null>(null);

  protected readonly recorded = computed(() =>
    (this.data()?.engagements ?? []).filter((row) => row.terms !== null),
  );
  /** One line per person, whose newest engagement in the period counts. */
  protected readonly shownWorkers = computed(() => [
    ...new Map(this.recorded().map((row) => [row.workerId, row])).values(),
  ]);
  protected readonly worker = computed(
    () => this.shownWorkers().find((row) => row.workerId === this.workerId()) ?? null,
  );
  private readonly planned = computed(() =>
    (this.data()?.planned ?? []).filter((day) => day.workerId === this.workerId()),
  );
  protected readonly notices = computed(() => {
    const data = this.data();
    if (data === null) return [];
    return this.planned().map((day) => noticeOf(day, data.noticeDays, data.daysOff, data.timeZone));
  });
  protected readonly anyLate = computed(() => this.notices().some((day) => day.late));
  protected readonly planRows = computed(() =>
    this.planned()
      .map((day) => ({ date: day.date, hours: hoursText(newestHours(day)) }))
      .filter((row) => row.hours !== ''),
  );
  protected readonly voided = computed(() => this.records()?.voided ?? 0);
  protected readonly rows = computed((): DeviationDay[] | null => {
    const [data, records] = [this.data(), this.records()];
    return data === null || records === null
      ? null
      : deviations(this.planned(), records.sessions, data.timeZone, this.today());
  });
  protected readonly differing = computed(() =>
    (this.rows() ?? []).filter((row) => row.kind !== 'same' || row.later || row.corrected),
  );
  protected readonly appNoticeKey = computed((): MessageKey => {
    const answer = this.data()?.appNotice ?? 'unknown';
    return `partTime.app.${answer}`;
  });
  protected readonly plansLongEnough = computed(() => keepsLongEnough(this.planYears()));
  protected readonly longEnough = computed(() => keepsLongEnough(this.years() ?? null));

  ngOnInit(): void {
    const today = localToday(this.company.timeZone());
    this.today.set(today);
    this.from.set(shiftDays(mondayOf(today), -7));
    this.to.set(shiftDays(mondayOf(today), 13));
    void this.load();
    void this.api
      .get<{ timeRecordYears: number | null; planYears: number | null }>('/retention-policy')
      .then(({ timeRecordYears, planYears }) => {
        this.years.set(timeRecordYears);
        this.planYears.set(planYears);
      })
      .catch(() => undefined);
  }

  ngOnDestroy(): void {
    document.body.classList.remove('printing-part-time');
  }

  protected scheduleKey(schedule: PartTimeTerms['schedule']): MessageKey {
    return `partTime.schedule.${schedule}`;
  }

  protected conditionKey(condition: (typeof CONDITIONS)[number]): MessageKey {
    return `partTime.condition.${condition}`;
  }

  protected describe(terms: PartTimeTerms | null): string {
    if (terms === null) return '';
    const base = this.i18n.t('partTime.described', {
      schedule: this.i18n.t(this.scheduleKey(terms.schedule)),
      hours: weeklyHoursText(terms.weeklyMinutes),
    });
    return terms.referenceMonths === null
      ? base
      : `${base} ${this.i18n.t('partTime.average', { months: terms.referenceMonths })}`;
  }

  protected stepText(step: NoticeStep): string {
    const text = this.i18n.t(`partTime.step.${step.kind}`, {
      date: this.i18n.formatLocalDate(step.publishedOn),
      hours: step.hours,
    });
    return step.late ? `${text} ${this.i18n.t('partTime.late')}` : text;
  }

  protected recordedText(row: DeviationDay): string {
    return row.recorded.map((part) => `${part.start}–${part.end || '…'}`).join(', ');
  }

  protected breaksText(row: DeviationDay): string {
    return row.recorded.flatMap((part) => part.breaks).join(', ');
  }

  protected difference(row: DeviationDay): string {
    if (row.kind !== 'differs') return this.i18n.t(`partTime.kind.${row.kind}`);
    const part = (diff: number, later: MessageKey, earlier: MessageKey): string[] =>
      diff === 0
        ? []
        : [this.i18n.t(diff > 0 ? later : earlier, { minutes: String(Math.abs(diff)) })];
    const parts = [
      ...part(row.startDiff, 'partTime.startLater', 'partTime.startEarlier'),
      ...part(row.endDiff, 'partTime.endLater', 'partTime.endEarlier'),
    ];
    return parts.length === 0 ? this.i18n.t('partTime.kind.differs') : parts.join(' ');
  }

  protected originText(row: DeviationDay): string {
    return [
      ...(row.later ? [this.i18n.t('partTime.origin.later')] : []),
      ...(row.corrected ? [this.i18n.t('partTime.origin.correction')] : []),
    ].join(' ');
  }

  /** Puts what is recorded for the engagement in the form. */
  protected choose(id: string): void {
    this.engagementId.set(id);
    const terms = this.data()?.engagements.find((row) => row.engagementId === id)?.terms;
    this.schedule.set(terms?.schedule ?? 'variable');
    this.hours.set(terms == null ? '' : weeklyHoursText(terms.weeklyMinutes));
    this.months.set(terms?.referenceMonths == null ? '' : String(terms.referenceMonths));
  }

  protected async save(): Promise<void> {
    const row = this.data()?.engagements.find((e) => e.engagementId === this.engagementId());
    if (row === undefined) return;
    const weeklyMinutes = parseWeeklyHours(this.hours());
    if (weeklyMinutes === null) {
      this.notice.set({ text: this.i18n.t('partTime.badHours'), error: true });
      return;
    }
    const schedule = this.schedule();
    const typed = this.months().trim();
    const referenceMonths = schedule === 'variable' && typed !== '' ? Number(typed) : null;
    const terms = { schedule, weeklyMinutes, referenceMonths };
    await this.write(row, terms, this.i18n.t('partTime.saved', { name: row.workerName }));
  }

  protected async clear(row: PartTimeEngagement): Promise<void> {
    await this.write(
      row,
      { schedule: null },
      this.i18n.t('partTime.cleared', { name: row.workerName }),
    );
  }

  protected period(from: string, to: string): void {
    if (from === '' || to === '') return;
    this.from.set(from);
    this.to.set(to);
    // The server reads at most 31 days of one worker's records.
    if (to < from || to > shiftDays(from, 30)) {
      this.notice.set({ text: this.i18n.t('partTime.badPeriod'), error: true });
      return;
    }
    this.notice.set(null);
    void this.load();
  }

  protected show(workerId: string): void {
    this.workerId.set(workerId);
    void this.loadRecords();
  }

  protected print(what: Print): void {
    this.printing.set(what);
    document.body.classList.add('printing-part-time');
    const done = (): void => {
      document.body.classList.remove('printing-part-time');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    // After the print area holds the chosen sheet.
    setTimeout(() => {
      window.print();
    }, 0);
  }

  private async write(
    row: PartTimeEngagement,
    terms: PartTimeTerms | { readonly schedule: null },
    done: string,
  ): Promise<void> {
    const restore = holdFocus(() => document.getElementById('part-time-notice'));
    this.busy.set(true);
    try {
      await this.api.send('PUT', `/engagements/${row.engagementId}/part-time`, {
        ...terms,
        version: row.version,
      });
      this.notice.set({ text: done, error: false });
      await this.load();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  /** Reads the period; an answer for a period no longer chosen is dropped. */
  private async load(): Promise<void> {
    const [from, to] = [this.from(), this.to()];
    try {
      const data = await this.api.get<PartTimeOverview>(`/part-time?from=${from}&to=${to}`);
      if (this.from() !== from || this.to() !== to) return;
      this.data.set(data);
      if (this.worker() === null) this.workerId.set('');
      await this.loadRecords();
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async loadRecords(): Promise<void> {
    this.records.set(null);
    const [workerId, from, to] = [this.workerId(), this.from(), this.to()];
    if (workerId === '') return;
    try {
      const records = await this.api.get<{ sessions: RecordedSession[]; voided: number }>(
        `/part-time/records?workerId=${workerId}&from=${from}&to=${to}`,
      );
      if (this.workerId() === workerId && this.from() === from && this.to() === to)
        this.records.set(records);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) key = REFUSALS[error.reason ?? ''] ?? error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
