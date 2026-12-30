import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Employer, Worker, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { localToday } from '../shared/today';
import type { RestOwed } from '../shared/working-time';
import { readCatchUp } from './catch-up-ledger';
import {
  breakdownDates,
  crewOf,
  NO_WORK_CAUSES,
  type CrewMember,
  type NoWorkCause,
  type PlannedAtSite,
} from './no-work-rules';
import { PrintButton } from './print-button';

const CAUSES: Readonly<Record<NoWorkCause, MessageKey>> = {
  breakdown: 'noWork.cause.breakdown',
  strike: 'noWork.cause.strike',
  weather: 'noWork.cause.weather',
};

/**
 * What to do when a crew cannot work and it is not the weather (BC113, ADR 0243): who is paid for
 * the day, and for a technical breakdown the days the law sets. For administrators, linked from the
 * payroll page. Nothing is stored or sent, and Flie never asks who strikes or belongs to a union.
 */
@Component({
  selector: 'flie-no-work',
  imports: [FormField, PrintButton, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .paper-text {
      white-space: pre-line;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        </p>
        <h1>{{ i18n.t('noWork.title') }}</h1>
        <p class="muted">{{ i18n.t('noWork.intro') }}</p>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (loaded()) {
        <section class="card" aria-labelledby="no-work-what">
          <h2 id="no-work-what">{{ i18n.t('noWork.what') }}</h2>
          <div class="form">
            <flie-form-field
              name="no-work-cause"
              kind="select"
              [label]="i18n.t('noWork.cause')"
              [options]="causeOptions()"
              [value]="cause()"
              (valueChange)="cause.set($any($event))"
            />
            @if (cause() !== 'weather') {
              <flie-form-field
                name="no-work-day"
                kind="date"
                [label]="i18n.t('noWork.day')"
                [value]="day()"
                (valueChange)="chooseDay($event)"
              />
              <flie-form-field
                name="no-work-site"
                kind="select"
                [label]="i18n.t('noWork.site')"
                [options]="siteOptions()"
                [value]="siteId()"
                (valueChange)="siteId.set($event)"
              />
              <flie-form-field
                name="no-work-about"
                kind="area"
                [max]="600"
                [label]="
                  i18n.t(cause() === 'strike' ? 'noWork.aboutStrike' : 'noWork.aboutBreakdown')
                "
                [value]="about()"
                (valueChange)="about.set($event)"
              />
            }
          </div>
          @if (cause() === 'weather') {
            <p data-weather>
              {{ i18n.t('noWork.weather') }}
              <a routerLink="/payroll/weather-stops">{{ i18n.t('payroll.weatherLink') }}</a>
            </p>
          } @else {
            <p class="muted small">{{ i18n.t('noWork.notKept') }}</p>
          }
        </section>

        @if (cause() !== 'weather' && day() !== '') {
          <flie-print-button [sheet]="sheet" />
          <article class="print-sheet" #sheet tabindex="0" aria-labelledby="no-work-sheet">
            <h2 id="no-work-sheet">
              {{ i18n.t(cause() === 'strike' ? 'noWork.sheetStrike' : 'noWork.sheetBreakdown') }}
            </h2>
            <p>
              {{ company.name() }}<br />
              @if (site(); as site) {
                {{ site.label }}, {{ site.address }}<br />
              }
              {{ i18n.t('noWork.day') }}: {{ date(day()) }}
            </p>
            @if (about() !== '') {
              <p class="paper-text">{{ about() }}</p>
            }
            <h3>{{ i18n.t('noWork.pay') }}</h3>
            @if (cause() === 'strike') {
              <ul data-pay>
                <li>{{ i18n.t('noWork.strike.onTheWay') }}</li>
                <li>{{ i18n.t('noWork.strike.atWork') }}</li>
              </ul>
              <h3>{{ i18n.t('noWork.report') }}</h3>
              <p>{{ i18n.t('noWork.strike.report') }}</p>
              <ul data-report>
                @for (key of strikeReport; track key) {
                  <li>{{ i18n.t(key) }}</li>
                }
              </ul>
              <p>{{ i18n.t('noWork.strike.notFor') }}</p>
            } @else {
              @let dates = this.dates();
              <ul data-pay>
                <li>{{ i18n.t('noWork.breakdown.first', { date: date(day()) }) }}</li>
                <li data-last-paid>
                  {{ i18n.t('noWork.breakdown.seven', { date: date(dates.lastPaidDay) }) }}
                </li>
                <li>{{ i18n.t('noWork.breakdown.other') }}</li>
              </ul>
              <h3>{{ i18n.t('noWork.report') }}</h3>
              <ul data-report>
                <li data-notice>
                  {{
                    i18n.t('noWork.breakdown.notice', {
                      date: date(dates.noticeBy),
                      from: date(dates.suspensionFrom),
                    })
                  }}
                </li>
                <li data-council>
                  {{ i18n.t('noWork.breakdown.council', { date: date(dates.councilBy) }) }}
                </li>
                <li data-names>
                  {{ i18n.t('noWork.breakdown.list', { date: date(dates.listBy) }) }}
                </li>
                <li data-suspension>
                  {{ i18n.t('noWork.breakdown.suspension', { date: date(dates.suspensionFrom) }) }}
                </li>
              </ul>
              <p>{{ i18n.t('noWork.breakdown.late') }}</p>
            }
            <h3>{{ i18n.t('noWork.crew') }}</h3>
            @if (siteId() === '') {
              <p>{{ i18n.t('noWork.chooseSite') }}</p>
            } @else if (crew(); as crew) {
              @if (crew.own.length > 0) {
                <ul data-own>
                  @for (member of crew.own; track member.workerId) {
                    <li>
                      {{ member.name }}
                      @if (member.rest.length > 0 && cause() === 'breakdown') {
                        <strong data-rest>{{ rest(member) }}</strong>
                      }
                    </li>
                  }
                </ul>
                <p class="small">{{ i18n.t('noWork.numbers') }}</p>
              } @else {
                <p>{{ i18n.t('noWork.nobody') }}</p>
              }
              @if (crew.others.length > 0) {
                <p>{{ i18n.t('noWork.others') }}</p>
                <ul data-others>
                  @for (other of crew.others; track $index) {
                    <li>
                      {{ other.name }}
                      ({{ other.employer ?? i18n.t('noWork.employerUnknown') }})
                    </li>
                  }
                </ul>
              }
              @if (cause() === 'breakdown') {
                <p class="small">
                  {{ i18n.t(restLines() === null ? 'noWork.restUnread' : 'noWork.restFirst') }}
                </p>
              }
            } @else if (planFailed()) {
              <p>{{ i18n.t('noWork.planFailed') }}</p>
            } @else {
              <p>{{ i18n.t('common.loading') }}</p>
            }
            <h3>{{ i18n.t('wageDeduction.ask') }}</h3>
            <p>
              {{ i18n.t(cause() === 'strike' ? 'noWork.strike.ask' : 'noWork.breakdown.ask') }}
            </p>
          </article>
        }
        <p class="muted small">{{ i18n.t('noWork.source') }}</p>
      } @else if (error() === null) {
        <p class="muted">{{ i18n.t('common.loading') }}</p>
      }
    </div>
  `,
})
export class NoWork implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly today = localToday(this.company.timeZone());
  /** What the RVA's leaflet E25 asks for. */
  protected readonly strikeReport: readonly MessageKey[] = [
    'noWork.strike.report.company',
    'noWork.strike.report.workers',
    'noWork.strike.report.day',
    'noWork.strike.report.place',
    'noWork.strike.report.strike',
    'noWork.strike.report.unit',
  ];

  protected readonly cause = signal<NoWorkCause>('breakdown');
  protected readonly day = signal(this.today);
  protected readonly siteId = signal('');
  protected readonly about = signal('');
  protected readonly loaded = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly planFailed = signal(false);
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly employers = signal<readonly Employer[]>([]);
  private readonly sites = signal<readonly Worksite[]>([]);
  private readonly shifts = signal<readonly PlannedAtSite[] | null>(null);
  /** Null while the catch-up rest could not be read. */
  protected readonly restLines = signal<readonly RestOwed[] | null>(null);

  protected readonly dates = computed(() => breakdownDates(this.day()));
  protected readonly site = computed(
    () => this.sites().find(({ id }) => id === this.siteId()) ?? null,
  );
  protected readonly crew = computed(() => {
    const shifts = this.shifts();
    return shifts === null
      ? null
      : crewOf(
          shifts,
          this.siteId(),
          this.day(),
          this.workers(),
          this.employers(),
          this.restLines() ?? [],
        );
  });
  protected readonly causeOptions = computed((): FieldOption[] =>
    NO_WORK_CAUSES.map((value) => ({ value, label: this.i18n.t(CAUSES[value]) })),
  );
  protected readonly siteOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('noWork.chooseSite') },
    ...this.sites()
      .filter(({ id, state }) => state === 'active' || id === this.siteId())
      .map(({ id, label }) => ({ value: id, label })),
  ]);

  ngOnInit(): void {
    void this.load();
  }

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }
  protected rest(member: CrewMember): string {
    return this.i18n.t('noWork.rest', {
      count: member.rest.length,
      days: member.rest.map((day) => this.date(day)).join('; '),
    });
  }

  protected chooseDay(day: string): void {
    this.day.set(day);
    void this.readPlan(day);
  }

  /** An answer for a day that is no longer chosen is dropped. */
  private async readPlan(day: string): Promise<void> {
    this.shifts.set(null);
    this.planFailed.set(false);
    if (day === '') return;
    try {
      const { shifts } = await this.api.get<{ shifts: PlannedAtSite[] }>(
        `/plan?from=${day}&to=${day}`,
      );
      if (this.day() === day) this.shifts.set(shifts);
    } catch {
      if (this.day() === day) this.planFailed.set(true);
    }
  }

  private async load(): Promise<void> {
    try {
      const [{ workers }, { employers }, { worksites }, rest] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ employers: Employer[] }>('/employers'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
        readCatchUp(this.api, this.i18n, this.today).catch(() => null),
        this.readPlan(this.day()),
      ]);
      this.workers.set(workers);
      this.employers.set(employers);
      this.sites.set(worksites);
      this.restLines.set(rest?.lines ?? null);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }
}
