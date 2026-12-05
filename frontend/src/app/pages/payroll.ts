import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
  type WritableSignal,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import {
  buildPayrollFile,
  customPeriod,
  expectedTotals,
  halfMonthPeriods,
  hoursAndMinutes,
  MAX_PERIOD_DAYS,
  monthPeriod,
  payrollCsv,
  periodPayrollFile,
  reconcile,
  weeksOfPeriod,
  type AgencyPayrollChoice,
  type AgencyWorker,
  type PayrollKind,
  type PayPeriod,
  type PayrollMapping,
  type PayrollWeek,
} from '../shared/payroll';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { PayrollMappingEditor } from './payroll-mapping';

/**
 * The payroll export (E2, ADR 0023), for administrators: approved hours and approved leave of a
 * week as lines with the company's payroll codes, built and reconciled on this device, and the
 * mapping's versions. The file can be downloaded when it matches the approved figures; a kind of
 * hours without a code keeps its lines with an empty code, named once above the file.
 */
@Component({
  selector: 'flie-payroll',
  imports: [PayrollMappingEditor, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page page-split">
      <header class="page-header">
        <h1>{{ i18n.t('payroll.title') }}</h1>
        <p class="muted">{{ i18n.t('payroll.intro') }}</p>
        <p class="small">
          <a routerLink="agency-invoices" [queryParams]="{ week: week() }">{{
            i18n.t('payroll.agencyLink')
          }}</a>
        </p>
      </header>

      <nav class="week-nav" [attr.aria-label]="i18n.t('timesheets.week')">
        <button type="button" class="btn btn-secondary" (click)="move(-7)">
          ← {{ i18n.t('timesheets.previous') }}
        </button>
        <p class="week-label">{{ weekLabel() }}</p>
        <button type="button" class="btn btn-secondary" (click)="move(7)">
          {{ i18n.t('timesheets.next') }} →
        </button>
      </nav>

      <div class="col col-main">
        <section class="card" aria-labelledby="payroll-export-heading">
          <h2 id="payroll-export-heading">{{ i18n.t('payroll.exportTitle') }}</h2>
          <div class="field">
            <label class="field-label" for="payroll-version">{{
              i18n.t('payroll.versionChoice')
            }}</label>
            <select id="payroll-version" (change)="choose($any($event.target).value)">
              <option value="" [selected]="chosen() === null">
                {{ i18n.t('payroll.versionInForce') }}
              </option>
              @for (mapping of mappings(); track mapping.version) {
                <option [value]="mapping.version" [selected]="chosen() === mapping.version">
                  {{
                    i18n.t('payroll.versionOption', {
                      version: mapping.version,
                      date: i18n.formatLocalDate(mapping.effectiveFrom),
                    })
                  }}
                </option>
              }
            </select>
          </div>

          @if (error(); as error) {
            <p class="notice notice-error" role="alert">{{ error }}</p>
          }

          @if (data(); as data) {
            @if (data.mapping; as mapping) {
              <p>
                {{
                  i18n.t('payroll.inForce', {
                    version: mapping.version,
                    format: mapping.formatName,
                    date: i18n.formatLocalDate(mapping.effectiveFrom),
                  })
                }}
              </p>
            } @else {
              <p class="notice">{{ i18n.t('payroll.noMapping') }}</p>
            }
            <!-- The company's choice for agency workers, so the office sees which rule built the file. -->
            <p class="small">{{ i18n.t(choiceKey(data.agencyWorkers)) }}</p>

            @if (file().heldBack.length > 0) {
              <p class="notice notice-pending">
                {{ i18n.t('payroll.heldBack', { names: heldBackNames() }) }}
              </p>
            }
            @if (data.mapping !== null && file().missing.length > 0) {
              <p class="notice">
                {{
                  i18n.t('payroll.missing', {
                    version: data.mapping.version,
                    kinds: missingKinds(),
                  })
                }}
              </p>
            }

            @if (result().rows.length === 0) {
              <p class="muted">{{ i18n.t('payroll.nothing') }}</p>
            } @else {
              <h3 class="small">{{ i18n.t('payroll.reconciliation') }}</h3>
              <p
                class="notice"
                [class.notice-error]="!result().matches"
                [attr.role]="result().matches ? 'status' : 'alert'"
              >
                {{
                  result().matches
                    ? i18n.t('payroll.matches')
                    : i18n.t('payroll.differs', { count: differing() })
                }}
              </p>
              <!-- A wide table scrolls inside its box, never the page (WCAG 1.4.10 allows this for data tables). -->
              <div
                class="payroll-scroll"
                tabindex="0"
                role="region"
                [attr.aria-label]="i18n.t('payroll.reconciliation')"
              >
                <table class="payroll-table">
                  <caption class="visually-hidden">
                    {{
                      i18n.t('payroll.reconciliation')
                    }}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">{{ i18n.t('payroll.person') }}</th>
                      <th scope="col">{{ i18n.t('payroll.kind') }}</th>
                      <th scope="col">{{ i18n.t('payroll.approved') }}</th>
                      <th scope="col">{{ i18n.t('payroll.inFile') }}</th>
                      <th scope="col">{{ i18n.t('payroll.difference') }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of result().rows; track row.workerId + row.kind) {
                      <tr [class.payroll-differs]="row.difference !== 0">
                        <th scope="row">{{ names().get(row.workerId) ?? row.workerId }}</th>
                        <td>{{ kindLabel(row.kind) }}</td>
                        <td>{{ hours(row.expected) }}</td>
                        <td>{{ hours(row.exported) }}</td>
                        <td>
                          {{
                            row.difference === 0
                              ? i18n.t('payroll.rowMatches')
                              : (row.difference > 0 ? '+' : '') + hours(row.difference)
                          }}
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }
            @if (data.agencyWorkers === 'leave-out' && file().agency.length > 0) {
              <p class="muted small">{{ i18n.t('payroll.agencyLeftOut') }}</p>
            }

            @if (file().agency.length > 0) {
              <h3 class="small" id="payroll-agency-heading">{{ i18n.t('payroll.agencyTitle') }}</h3>
              <p class="small">{{ i18n.t(agencyIntroKey(data.agencyWorkers)) }}</p>
              <div
                class="payroll-scroll"
                tabindex="0"
                role="region"
                aria-labelledby="payroll-agency-heading"
              >
                <table class="payroll-table payroll-agency">
                  <caption class="visually-hidden">
                    {{
                      i18n.t('payroll.agencyTitle')
                    }}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">{{ i18n.t('payroll.person') }}</th>
                      <th scope="col">{{ i18n.t('payroll.agencyName') }}</th>
                      <th scope="col">{{ i18n.t('payroll.agencyDays') }}</th>
                      <th scope="col">{{ i18n.t('payroll.agencyHours') }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of file().agency; track row.worker.workerId) {
                      <tr>
                        <th scope="row">{{ row.worker.workerName }}</th>
                        <td>{{ row.agencies.join(', ') }}</td>
                        <td>{{ daysText(row) }}</td>
                        <td>
                          {{
                            row.minutes === null
                              ? i18n.t('payroll.agencyNotApproved')
                              : hours(row.minutes)
                          }}
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }

            <p>
              <button
                type="button"
                class="btn btn-primary"
                [disabled]="!downloadable()"
                (click)="download()"
              >
                {{ i18n.t('payroll.download') }}
              </button>
            </p>
            <p class="muted small">{{ i18n.t('payroll.downloadHint') }}</p>

            <h3 class="small" id="payroll-month-heading">{{ i18n.t('payroll.monthTitle') }}</h3>
            <form
              class="form"
              aria-labelledby="payroll-month-heading"
              (submit)="$event.preventDefault(); downloadMonth()"
            >
              <div class="field">
                <label class="field-label" for="payroll-month">{{
                  i18n.t('payroll.monthField')
                }}</label>
                <input
                  id="payroll-month"
                  type="month"
                  required
                  [value]="month()"
                  (input)="month.set($any($event.target).value)"
                />
              </div>
              <p>
                <button
                  type="submit"
                  class="btn btn-secondary"
                  [disabled]="monthBusy() || !validMonth()"
                >
                  {{ i18n.t('payroll.monthDownload') }}
                </button>
              </p>
              <p class="muted small">{{ i18n.t('payroll.monthHint') }}</p>
              @if (monthMessage(); as message) {
                <p class="notice" [class.notice-error]="message.error" role="status">
                  {{ message.text }}
                </p>
              }
            </form>

            <h3 class="small" id="payroll-period-heading">{{ i18n.t('payroll.periodTitle') }}</h3>
            <form
              class="form"
              aria-labelledby="payroll-period-heading"
              (submit)="$event.preventDefault(); downloadPeriod()"
            >
              <div class="field">
                <label class="field-label" for="payroll-period">{{
                  i18n.t('payroll.periodChoice')
                }}</label>
                <select id="payroll-period" (change)="periodKind.set($any($event.target).value)">
                  <option value="first" [selected]="periodKind() === 'first'">
                    {{ i18n.t('payroll.periodFirst') }}
                  </option>
                  <option value="second" [selected]="periodKind() === 'second'">
                    {{ i18n.t('payroll.periodSecond') }}
                  </option>
                  <option value="own" [selected]="periodKind() === 'own'">
                    {{ i18n.t('payroll.periodOwn', { max: maxDays }) }}
                  </option>
                </select>
              </div>
              @if (periodKind() === 'own') {
                <div class="field">
                  <label class="field-label" for="payroll-period-start">{{
                    i18n.t('payroll.periodStart')
                  }}</label>
                  <input
                    id="payroll-period-start"
                    type="date"
                    required
                    [value]="periodStart()"
                    (input)="periodStart.set($any($event.target).value)"
                  />
                </div>
                <div class="field">
                  <label class="field-label" for="payroll-period-days">{{
                    i18n.t('payroll.periodDays', { max: maxDays })
                  }}</label>
                  <input
                    id="payroll-period-days"
                    type="number"
                    inputmode="numeric"
                    min="1"
                    [max]="maxDays"
                    step="1"
                    required
                    [value]="periodDays()"
                    (input)="periodDays.set(+$any($event.target).value)"
                  />
                </div>
              } @else {
                <div class="field">
                  <label class="field-label" for="payroll-period-month">{{
                    i18n.t('payroll.periodMonth')
                  }}</label>
                  <input
                    id="payroll-period-month"
                    type="month"
                    required
                    [value]="periodMonth()"
                    (input)="periodMonth.set($any($event.target).value)"
                  />
                </div>
              }
              @if (period(); as period) {
                <p class="small">
                  {{
                    i18n.t('payroll.periodRange', {
                      from: i18n.formatLocalDate(period.from),
                      to: i18n.formatLocalDate(period.to),
                    })
                  }}
                </p>
              } @else {
                <p class="small">{{ i18n.t('payroll.periodInvalid', { max: maxDays }) }}</p>
              }
              <p>
                <button
                  type="submit"
                  class="btn btn-secondary"
                  [disabled]="periodBusy() || period() === null"
                >
                  {{ i18n.t('payroll.periodDownload') }}
                </button>
              </p>
              <p class="muted small">{{ i18n.t('payroll.periodHint', { max: maxDays }) }}</p>
              @if (periodMessage(); as message) {
                <p class="notice" [class.notice-error]="message.error" role="status">
                  {{ message.text }}
                </p>
              }
            </form>
          }
        </section>
      </div>

      <!-- Laptops: the codes beside the file they produce. -->
      <div class="col col-side">
        <flie-payroll-mapping [mappings]="mappings()" (changed)="reloadAll()" />
      </div>
    </div>
  `,
  styleUrls: ['../shared/week-nav.css'],
  styles: `
    .payroll-scroll {
      overflow-x: auto;
      max-width: 100%;
    }
    .payroll-table {
      width: 100%;
      border-collapse: collapse;
      font-variant-numeric: tabular-nums;
    }
    .payroll-table th,
    .payroll-table td {
      padding: 0.375rem 0.5rem;
      text-align: left;
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
    }
    .payroll-differs td,
    .payroll-differs th {
      font-weight: 700;
    }
  `,
})
export class Payroll implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  /** A link may name the week (?week=YYYY-MM-DD); any day is moved to its Monday. */
  private readonly linkedWeek = inject(ActivatedRoute).snapshot.queryParamMap.get('week');
  protected readonly week = signal(
    mondayOf(
      this.linkedWeek !== null && /^\d{4}-\d{2}-\d{2}$/.test(this.linkedWeek)
        ? this.linkedWeek
        : localToday(this.company.timeZone()),
    ),
  );
  protected readonly mappings = signal<readonly PayrollMapping[]>([]);
  /** A version chosen to build an earlier file again; null for the version in force. */
  protected readonly chosen = signal<number | null>(null);
  protected readonly data = signal<PayrollWeek | null>(null);
  protected readonly error = signal<string | null>(null);

  protected readonly file = computed(() => {
    const data = this.data();
    return data === null
      ? { lines: [], missing: [], heldBack: [], agency: [] }
      : buildPayrollFile(data);
  });
  protected readonly result = computed(() => {
    const data = this.data();
    return reconcile(this.file().lines, data === null ? [] : expectedTotals(data));
  });
  protected readonly differing = computed(
    () => this.result().rows.filter((row) => row.difference !== 0).length,
  );
  protected readonly names = computed(
    () => new Map((this.data()?.workers ?? []).map((w) => [w.workerId, w.workerName])),
  );
  protected readonly heldBackNames = computed(() =>
    this.file()
      .heldBack.map((worker) => worker.workerName)
      .join(', '),
  );
  protected readonly missingKinds = computed(() =>
    this.file()
      .missing.map((missing) => `${this.kindLabel(missing.kind)} (${this.hours(missing.minutes)})`)
      .join(', '),
  );
  protected readonly downloadable = computed(
    () => this.data() !== null && this.file().lines.length > 0 && this.result().matches,
  );
  /** The month of the whole-month file, `YYYY-MM`; the month of the week shown at first. */
  protected readonly month = signal(this.week().slice(0, 7));
  protected readonly validMonth = computed(() => /^\d{4}-(0[1-9]|1[0-2])$/.test(this.month()));
  protected readonly monthBusy = signal(false);
  protected readonly monthMessage = signal<{ text: string; error: boolean } | null>(null);
  /**
   * The pay-period file (ADR 0023, amendment of 5 December 2026): the 1st to the 15th or the 16th
   * to the end of a month, or a period the company sets of at most 16 days.
   */
  protected readonly maxDays = MAX_PERIOD_DAYS;
  protected readonly periodKind = signal<'first' | 'second' | 'own'>('first');
  protected readonly periodMonth = signal(this.week().slice(0, 7));
  protected readonly periodStart = signal(this.week());
  protected readonly periodDays = signal(14);
  protected readonly period = computed((): PayPeriod | null => {
    const kind = this.periodKind();
    if (kind === 'own') return customPeriod(this.periodStart(), this.periodDays());
    const month = this.periodMonth();
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return null;
    return halfMonthPeriods(month)[kind === 'first' ? 0 : 1];
  });
  protected readonly periodBusy = signal(false);
  protected readonly periodMessage = signal<{ text: string; error: boolean } | null>(null);
  protected readonly weekLabel = computed(() =>
    this.i18n.t('timesheets.weekOf', {
      from: this.i18n.formatLocalDate(this.week()),
      to: this.i18n.formatLocalDate(shiftDays(this.week(), 6)),
    }),
  );

  ngOnInit(): void {
    void this.reloadAll();
  }

  protected async reloadAll(): Promise<void> {
    try {
      this.mappings.set(
        (await this.api.get<{ mappings: PayrollMapping[] }>('/payroll/mappings')).mappings,
      );
    } catch (error: unknown) {
      this.fail(error);
    }
    await this.load();
  }

  protected async move(days: number): Promise<void> {
    this.week.set(shiftDays(this.week(), days));
    await this.load();
  }

  protected async choose(value: string): Promise<void> {
    this.chosen.set(value === '' ? null : Number(value));
    await this.load();
  }

  private async load(): Promise<void> {
    this.error.set(null);
    const version = this.chosen();
    try {
      this.data.set(
        await this.api.get<PayrollWeek>(
          `/payroll/week?week=${this.week()}${version === null ? '' : `&version=${String(version)}`}`,
        ),
      );
    } catch (error: unknown) {
      this.data.set(null);
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
  }

  protected kindLabel(kind: PayrollKind): string {
    return this.i18n.t(kind === 'worked' ? 'payroll.kind.worked' : `absence.category.${kind}`);
  }

  protected hours(minutes: number): string {
    return hoursAndMinutes(minutes);
  }

  protected choiceKey(choice: AgencyPayrollChoice): MessageKey {
    return `payroll.agencyChoice.${choice}`;
  }

  protected agencyIntroKey(choice: AgencyPayrollChoice): MessageKey {
    return choice === 'mark' ? 'payroll.agencyIntro.mark' : 'payroll.agencyIntro.leave-out';
  }

  /** The days the agency pays: all of the worker's week, or the dates when the rest is ours. */
  protected daysText(row: AgencyWorker): string {
    return row.partly
      ? row.days.map((day) => this.i18n.formatLocalDate(day)).join(', ')
      : this.i18n.t('payroll.agencyOnly');
  }

  /**
   * The whole month's file: reads each week of the month as the weekly view does, builds and
   * checks each one on this device with the weekly builder, and keeps the days of the month.
   */
  protected async downloadMonth(): Promise<void> {
    const month = this.month();
    if (!this.validMonth()) return;
    await this.downloadDays(
      monthPeriod(month),
      `flie-payroll-${month}.csv`,
      'payroll.monthEmpty',
      this.monthBusy,
      this.monthMessage,
    );
  }

  /** The pay period's file, built like the month's from the weeks that overlap the period. */
  protected async downloadPeriod(): Promise<void> {
    const period = this.period();
    if (period === null) return;
    await this.downloadDays(
      period,
      `flie-payroll-${period.from}-to-${period.to}.csv`,
      'payroll.periodEmpty',
      this.periodBusy,
      this.periodMessage,
    );
  }

  /**
   * Reads each week that overlaps the days, builds and checks each one on this device with the
   * weekly builder, keeps the days inside, and downloads the file. A week whose totals differ is
   * named and the file waits; weeks with empty codes are named and the file is still built.
   */
  private async downloadDays(
    period: PayPeriod,
    name: string,
    empty: MessageKey,
    busy: WritableSignal<boolean>,
    message: WritableSignal<{ text: string; error: boolean } | null>,
  ): Promise<void> {
    busy.set(true);
    message.set(null);
    const version = this.chosen();
    try {
      const weeks = await Promise.all(
        weeksOfPeriod(period).map((week) =>
          this.api.get<PayrollWeek>(
            `/payroll/week?week=${week}${version === null ? '' : `&version=${String(version)}`}`,
          ),
        ),
      );
      const result = periodPayrollFile(period, weeks);
      if (result.notReady.length > 0)
        message.set({
          text: this.i18n.t('payroll.monthNotReady', {
            weeks: result.notReady.map((week) => this.i18n.formatLocalDate(week)).join(', '),
          }),
          error: true,
        });
      else if (result.csv === null) message.set({ text: this.i18n.t(empty), error: false });
      else {
        this.save(result.csv, name);
        const ready = this.i18n.t('payroll.monthReady', { n: result.lines });
        message.set({
          text:
            result.withoutCode.length === 0
              ? ready
              : `${ready} ${this.i18n.t('payroll.monthWithoutCode', {
                  weeks: result.withoutCode
                    .map((week) => this.i18n.formatLocalDate(week))
                    .join(', '),
                })}`,
          error: false,
        });
      }
    } catch (error: unknown) {
      message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      busy.set(false);
    }
  }

  /** Builds the file on this device and hands it to the browser; nothing is sent anywhere. */
  protected download(): void {
    const data = this.data();
    if (data === null || !this.downloadable()) return;
    const csv = payrollCsv(data.week, data.mapping, this.file().lines, data.agencyWorkers);
    this.save(
      csv,
      `flie-payroll-${data.week}-${data.mapping === null ? 'no-mapping' : `v${String(data.mapping.version)}`}.csv`,
    );
  }

  private save(csv: string, name: string): void {
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 0);
  }
}
