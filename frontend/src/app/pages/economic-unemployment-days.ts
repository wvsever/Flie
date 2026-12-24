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
import type { OfficialIdentifiers } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { AgreementLinks } from './agreement-links';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import type { CalendarEntry } from '../shared/calendar';
import { pc124FitOn, type Pc124Fit, type WorkerCategories } from '../shared/joint-committee';
import { localToday, shiftDays } from '../shared/today';
import { EconomicUnemploymentCrew } from './economic-unemployment-crew';
import {
  economicPeriods,
  monthlyChecklist,
  serviceYearCounts,
  serviceYearOf,
  type EconomicPeriod,
  type MonthlyChecklist,
  type ServiceYearCount,
} from './economic-unemployment-plan-rules';
import { weekday, type DaysOff, type Weekday } from './economic-unemployment-rules';

type NoticeKind = 'full' | 'partial';
type NoticeForm = 'posting-site' | 'posting-company' | 'letter';

interface EconomicNotice {
  readonly id: string;
  readonly kind: NoticeKind;
  readonly firstDay: string;
  readonly lastDay: string;
  readonly form: NoticeForm;
  readonly worksiteId: string | null;
  readonly workerIds: readonly string[];
  readonly noticeDate: string | null;
  readonly rvaNumber: string | null;
  readonly rvaDate: string | null;
  readonly version: number;
}

interface EconomicView {
  readonly from: string;
  readonly to: string;
  readonly workers: readonly { readonly id: string; readonly displayName: string }[];
  readonly engagements: readonly {
    readonly workerId: string;
    readonly employerId: string;
    readonly employerName: string;
    readonly startsOn: string;
    readonly endsOn: string | null;
  }[];
  readonly assignments: readonly {
    readonly workerId: string;
    readonly worksiteId: string;
    readonly startsOn: string;
    readonly endsOn: string | null;
  }[];
  readonly worksites: readonly {
    readonly id: string;
    readonly label: string;
    readonly address: string;
  }[];
  readonly days: readonly {
    readonly id: string;
    readonly workerId: string;
    readonly date: string;
  }[];
  readonly notices: readonly EconomicNotice[];
}

interface WorkerSummary {
  readonly id: string;
  readonly name: string;
  readonly fit: Pc124Fit;
  readonly days: readonly { readonly id: string; readonly date: string }[];
  readonly periods: readonly EconomicPeriod[];
  readonly years: readonly ServiceYearCount[];
  readonly checklist: readonly (MonthlyChecklist & { readonly employers: string })[];
  /** Administrators only: the last four digits of the recorded INSZ, '' when none is recorded. */
  readonly insz: string | null;
}

/** At most this many days are planned in one go. */
const MAX_DAYS_AT_ONCE = 70;
const WEEKDAYS: readonly Weekday[] = [1, 2, 3, 4, 5, 6];
const KINDS: readonly NoticeKind[] = ['full', 'partial'];
const FORMS: readonly NoticeForm[] = ['posting-site', 'posting-company', 'letter'];

const PERIOD_LABEL: Readonly<Record<EconomicPeriod['kind'], MessageKey>> = {
  full: 'econDays.period.full',
  light: 'economic.class.light',
  heavy: 'economic.class.heavy',
  'heavy-short': 'economic.class.heavy-short',
  'no-work': 'economic.class.no-work',
  'no-days': 'economic.class.no-days',
};

/**
 * Economic unemployment on the plan, per worker (BC42 Part B, ADR 0064 amendment of 16 December
 * 2026). Supervisors plan days of "no work, economic reasons" for the workers of their sites and
 * administrators for anyone, one worker at a time or a site's crew in one action (amendment of 23
 * December 2026); the browser counts per worker the periods against their limits and
 * the days planned in Flie per service year, and fills the RVA monthly-message checklist from what
 * Flie holds. Administrators record the notices as the office states them, with the RVA's number.
 * The INSZ is never shown: administrators see whether one is recorded and its last four digits
 * (ADR 0019); supervisors never ask for it. Advice only; nothing is refused because of a count.
 */
@Component({
  selector: 'flie-economic-unemployment-days',
  imports: [RouterLink, EconomicUnemploymentCrew, AgreementLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .econ-days {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 1rem;
    }
    .econ-worker {
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--line, #ddd);
    }
    .econ-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
      list-style: none;
      padding: 0;
    }
    .econ-check dt {
      font-weight: 600;
    }
    .econ-check dd {
      margin: 0 0 0.25rem 0;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('econDays.title') }}</h1>
        <p class="muted">{{ i18n.t('econDays.intro') }}</p>
        @if (admin()) {
          <p class="small">
            <a routerLink="/plan/economic-unemployment">{{ i18n.t('econDays.noticeHelper') }}</a>
          </p>
        }
      </header>

      @if (message(); as m) {
        <p
          class="notice"
          [class.notice-error]="m.error"
          [attr.role]="m.error ? 'alert' : 'status'"
          data-testid="econ-notice"
        >
          {{ m.text }}
        </p>
      }

      <nav class="econ-days" [attr.aria-label]="i18n.t('econDays.yearNav')">
        <button type="button" class="btn btn-secondary" (click)="moveYear(-1)">
          ← {{ i18n.t('econDays.previousYear') }}
        </button>
        <strong data-testid="econ-year">{{
          i18n.t('econDays.serviceYear', { from: date(year().from), to: date(year().to) })
        }}</strong>
        <button type="button" class="btn btn-secondary" (click)="moveYear(1)">
          {{ i18n.t('econDays.nextYear') }} →
        </button>
      </nav>
      <flie-agreement-links [numbers]="['199120']" />

      <section class="card" aria-labelledby="econ-mark-heading">
        <h2 id="econ-mark-heading">{{ i18n.t('econDays.markTitle') }}</h2>
        <fieldset class="chooser">
          <legend>{{ i18n.t('econDays.who') }}</legend>
          @for (crew of whoOptions; track crew) {
            <label class="choice">
              <input
                type="radio"
                name="econ-who"
                [checked]="forCrew() === crew"
                (change)="forCrew.set(crew)"
              />
              <span>{{ i18n.t(crew ? 'econDays.who.crew' : 'econDays.who.worker') }}</span>
            </label>
          }
        </fieldset>
        @if (!forCrew()) {
          <div class="field">
            <label class="field-label" for="econ-worker">{{ i18n.t('econDays.worker') }}</label>
            <select
              id="econ-worker"
              [value]="workerId()"
              (change)="workerId.set($any($event.target).value)"
            >
              <option value="">{{ i18n.t('econDays.chooseWorker') }}</option>
              @for (worker of view()?.workers ?? []; track worker.id) {
                <option [value]="worker.id">{{ worker.displayName }}</option>
              }
            </select>
          </div>
        }
        <div class="field">
          <label class="field-label" for="econ-from">{{ i18n.t('econDays.from') }}</label>
          <input
            id="econ-from"
            type="date"
            [value]="from()"
            (change)="from.set($any($event.target).value)"
          />
        </div>
        <div class="field">
          <label class="field-label" for="econ-to">{{ i18n.t('econDays.to') }}</label>
          <input
            id="econ-to"
            type="date"
            [value]="to()"
            (change)="to.set($any($event.target).value)"
          />
        </div>
        <fieldset class="chooser">
          <legend>{{ i18n.t('econDays.weekdays') }}</legend>
          <div class="econ-days">
            @for (day of weekdayOptions; track day) {
              <label class="choice">
                <input
                  type="checkbox"
                  [checked]="chosenDays().includes(day)"
                  (change)="toggleDay(day)"
                />
                <span>{{ weekdayName(day) }}</span>
              </label>
            }
          </div>
        </fieldset>
        <p class="small muted">{{ i18n.t('econDays.daysOffSkipped') }}</p>
        @if (forCrew()) {
          <p class="small" data-testid="econ-to-plan">
            {{ i18n.t('econDays.crew.days', { count: chosenDates().length }) }}
          </p>
          @if (chosenDates().length <= maxDays) {
            <flie-economic-unemployment-crew
              [dates]="chosenDates()"
              [planned]="view()?.days ?? []"
              [categories]="categories()"
              (changed)="crewPlanned()"
            />
          }
        } @else {
          <p class="small" data-testid="econ-to-plan">
            {{ i18n.t('econDays.toPlan', { count: toPlan().length }) }}
          </p>
          <button
            type="button"
            class="btn btn-primary"
            [disabled]="
              busy() || workerId() === '' || toPlan().length === 0 || toPlan().length > maxDays
            "
            (click)="markDays()"
          >
            {{ i18n.t('econDays.mark') }}
          </button>
        }
        @if ((forCrew() ? chosenDates() : toPlan()).length > maxDays) {
          <p class="small">{{ i18n.t('econDays.tooMany', { count: maxDays }) }}</p>
        }
      </section>

      <section class="card" aria-labelledby="econ-counts-heading">
        <h2 id="econ-counts-heading">{{ i18n.t('econDays.countsTitle') }}</h2>
        <p class="small muted" data-testid="econ-label">{{ i18n.t('econDays.countLabel') }}</p>
        @if (!admin()) {
          <p class="small muted">{{ i18n.t('econDays.statutoryOnly') }}</p>
        }
        @if (leftOut() > 0) {
          <p class="small muted" data-testid="econ-left-out">
            {{ i18n.t('econDays.leftOut', { count: leftOut() }) }}
          </p>
        }
        @for (worker of summaries(); track worker.id) {
          <article class="econ-worker" [attr.data-testid]="'econ-worker-' + worker.id">
            <h3>{{ worker.name }}</h3>
            @if (worker.fit === 'if') {
              <p class="small" data-testid="econ-if">{{ i18n.t('econDays.ifManual') }}</p>
            }
            @for (year of worker.years; track year.from) {
              <p [attr.data-testid]="'econ-year-count-' + worker.id">
                {{
                  i18n.t('econDays.yearCount', {
                    days: year.days,
                    from: date(year.from),
                    to: date(year.to),
                  })
                }}
                {{ i18n.t(bandKey(year.band)) }}
              </p>
            }
            <ul>
              @for (period of worker.periods; track period.first) {
                <li [attr.data-testid]="'econ-period-' + worker.id">
                  <strong>{{ periodLine(period) }}</strong>
                  <span class="small"> {{ i18n.t(periodLabel(period)) }}</span>
                  @if (period.overFrom) {
                    <p class="notice" data-testid="econ-over">
                      {{
                        i18n.t(
                          period.kind === 'full' ? 'economic.fullOver' : 'economic.partialOver',
                          {
                            date: date(period.overFrom),
                          }
                        )
                      }}
                    </p>
                  } @else if (period.lastAllowed) {
                    <p class="small">
                      {{ i18n.t('economic.lastAllowed', { date: date(period.lastAllowed) }) }}
                    </p>
                  }
                  @if (period.rvaOverFrom) {
                    <p class="small">
                      {{ i18n.t('economic.rvaTwelve', { date: date(period.rvaOverFrom) }) }}
                    </p>
                  }
                  @if (period.nextPeriodFrom) {
                    <p class="small">
                      {{ i18n.t('economic.workingWeek', { date: date(period.nextPeriodFrom) }) }}
                    </p>
                  }
                </li>
              }
            </ul>
            <details>
              <summary>{{ i18n.t('econDays.dayList', { count: worker.days.length }) }}</summary>
              <ul class="econ-chips">
                @for (day of worker.days; track day.id) {
                  <li>
                    {{ date(day.date) }}
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('econDays.removeDay', { name: worker.name, date: date(day.date) })
                      "
                      (click)="removeDay(day.id)"
                    >
                      ×
                    </button>
                  </li>
                }
              </ul>
            </details>
          </article>
        } @empty {
          <p class="muted">{{ i18n.t('econDays.none') }}</p>
        }
        <p class="small muted">{{ i18n.t('economic.unknownReturn') }}</p>
      </section>

      <section class="card" aria-labelledby="econ-rva-heading">
        <h2 id="econ-rva-heading">{{ i18n.t('econDays.rvaTitle') }}</h2>
        <p class="small muted">{{ i18n.t('econDays.rvaIntro') }}</p>
        @for (worker of summaries(); track worker.id) {
          @for (line of worker.checklist; track line.month) {
            <dl class="econ-check" [attr.data-testid]="'econ-check-' + worker.id">
              <dt>{{ i18n.t('econDays.rvaMonth', { name: worker.name, month: line.month }) }}</dt>
              <dd>
                {{ i18n.t('economic.item1') }} {{ line.employers || i18n.t('econDays.notInFlie') }}
              </dd>
              <dd>{{ i18n.t('econDays.rvaWorker', { name: worker.name }) }}</dd>
              <dd data-testid="econ-insz">
                @if (worker.insz === null) {
                  {{ i18n.t('econDays.inszAdminsOnly') }}
                } @else if (worker.insz === '') {
                  {{ i18n.t('econDays.inszMissing') }}
                } @else {
                  {{ i18n.t('econDays.inszRecorded', { last4: worker.insz }) }}
                }
              </dd>
              <dd>
                {{
                  i18n.t('econDays.rvaFirstDay', {
                    first: date(line.firstDay),
                    next: date(line.nextWorkingDay),
                  })
                }}
              </dd>
              <dd>
                {{ i18n.t('economic.item4') }}
                @for (place of line.addresses; track place.site) {
                  <span>{{ place.site }}: {{ place.address }}. </span>
                } @empty {
                  {{ i18n.t('econDays.noSite') }}
                }
              </dd>
              <dd>
                {{
                  line.rvaNumber
                    ? i18n.t('econDays.rvaNumber', { number: line.rvaNumber })
                    : i18n.t('econDays.rvaNumberMissing')
                }}
              </dd>
              <dd class="muted" data-testid="econ-rva-unknown">
                {{ i18n.t('econDays.rvaFieldsUnknown') }}
              </dd>
            </dl>
          }
        }
      </section>

      <section class="card" aria-labelledby="econ-notices-heading">
        <h2 id="econ-notices-heading">{{ i18n.t('econDays.noticesTitle') }}</h2>
        <p class="small muted">{{ i18n.t('econDays.noticesIntro') }}</p>
        <ul>
          @for (notice of view()?.notices ?? []; track notice.id) {
            <li data-testid="econ-notice-row">
              <strong>{{
                i18n.t(notice.kind === 'full' ? 'economic.full' : 'economic.partial')
              }}</strong>
              {{ noticeLine(notice) }}
              @if (notice.rvaNumber) {
                {{
                  i18n.t('econDays.rvaStated', {
                    number: notice.rvaNumber,
                    date: notice.rvaDate ? date(notice.rvaDate) : '—',
                  })
                }}
              }
              @if (admin()) {
                <button type="button" class="btn btn-secondary" (click)="edit(notice)">
                  {{ i18n.t('econDays.correct') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="removeNotice(notice.id)"
                >
                  {{ i18n.t('econDays.removeNotice') }}
                </button>
              }
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('econDays.noNotices') }}</li>
          }
        </ul>

        @if (admin()) {
          <form (submit)="$event.preventDefault(); saveNotice()" data-testid="econ-notice-form">
            <h3>{{ i18n.t(editing() ? 'econDays.correctTitle' : 'econDays.recordTitle') }}</h3>
            <fieldset class="chooser">
              <legend>{{ i18n.t('economic.regime') }}</legend>
              @for (option of kinds; track option) {
                <label class="choice">
                  <input
                    type="radio"
                    name="econ-kind"
                    [checked]="noticeKind() === option"
                    (change)="noticeKind.set(option)"
                  />
                  <span>{{
                    i18n.t(option === 'full' ? 'economic.full' : 'economic.partial')
                  }}</span>
                </label>
              }
            </fieldset>
            <div class="field">
              <label class="field-label" for="econ-n-first">{{ i18n.t('econDays.from') }}</label>
              <input
                id="econ-n-first"
                type="date"
                [value]="noticeFirst()"
                (change)="noticeFirst.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="econ-n-last">{{ i18n.t('econDays.to') }}</label>
              <input
                id="econ-n-last"
                type="date"
                [value]="noticeLast()"
                (change)="noticeLast.set($any($event.target).value)"
              />
            </div>
            <fieldset class="chooser">
              <legend>{{ i18n.t('econDays.form') }}</legend>
              @for (option of forms; track option) {
                <label class="choice">
                  <input
                    type="radio"
                    name="econ-form"
                    [checked]="noticeForm() === option"
                    (change)="noticeForm.set(option)"
                  />
                  <span>{{ i18n.t(formKey(option)) }}</span>
                </label>
              }
            </fieldset>
            @if (noticeForm() === 'posting-site') {
              <div class="field">
                <label class="field-label" for="econ-n-site">{{ i18n.t('econDays.site') }}</label>
                <select
                  id="econ-n-site"
                  [value]="noticeSite()"
                  (change)="noticeSite.set($any($event.target).value)"
                >
                  <option value="">{{ i18n.t('econDays.chooseSite') }}</option>
                  @for (site of view()?.worksites ?? []; track site.id) {
                    <option [value]="site.id">{{ site.label }}</option>
                  }
                </select>
              </div>
            }
            <fieldset class="chooser">
              <legend>{{ i18n.t('econDays.noticeWorkers') }}</legend>
              @for (worker of view()?.workers ?? []; track worker.id) {
                <label class="choice">
                  <input
                    type="checkbox"
                    [checked]="noticeWorkers().includes(worker.id)"
                    (change)="toggleNoticeWorker(worker.id)"
                  />
                  <span>{{ worker.displayName }}</span>
                </label>
              }
            </fieldset>
            <div class="field">
              <label class="field-label" for="econ-n-date">{{
                i18n.t('econDays.noticeDate')
              }}</label>
              <input
                id="econ-n-date"
                type="date"
                [value]="noticeDate()"
                (change)="noticeDate.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="econ-n-rva">{{
                i18n.t('econDays.rvaNumberField')
              }}</label>
              <input
                id="econ-n-rva"
                maxlength="40"
                [value]="rvaNumber()"
                (input)="rvaNumber.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="econ-n-rva-date">{{
                i18n.t('econDays.rvaDateField')
              }}</label>
              <input
                id="econ-n-rva-date"
                type="date"
                [value]="rvaDate()"
                (change)="rvaDate.set($any($event.target).value)"
              />
            </div>
            <p class="small muted">{{ i18n.t('econDays.statedOnly') }}</p>
            <button type="submit" class="btn btn-primary" [disabled]="busy() || !noticeReady()">
              {{ i18n.t(editing() ? 'econDays.saveCorrection' : 'econDays.saveNotice') }}
            </button>
            @if (editing()) {
              <button type="button" class="btn btn-secondary" (click)="resetNotice()">
                {{ i18n.t('econDays.cancel') }}
              </button>
            }
          </form>
        }
      </section>
    </div>
  `,
})
export class EconomicUnemploymentDays implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  private readonly company = inject(CompanyProfile);

  protected readonly admin = computed(() => this.session.isAdmin());
  protected readonly weekdayOptions = WEEKDAYS;
  /** One worker, or a site's crew. */
  protected readonly whoOptions = [false, true] as const;
  protected readonly kinds = KINDS;
  protected readonly forms = FORMS;
  protected readonly maxDays = MAX_DAYS_AT_ONCE;

  private readonly today = localToday(this.company.timeZone());
  protected readonly year = signal(serviceYearOf(this.today));
  protected readonly view = signal<EconomicView | null>(null);
  protected readonly categories = signal<WorkerCategories | null>(null);
  /** Administrators only: worker id → last four digits of the recorded INSZ. */
  private readonly identifiers = signal<ReadonlyMap<string, string> | null>(null);
  private readonly entries = signal<readonly CalendarEntry[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  /** Plan for a site's crew instead of one worker. */
  protected readonly forCrew = signal(false);
  protected readonly workerId = signal('');
  protected readonly from = signal(this.today);
  protected readonly to = signal(this.today);
  protected readonly chosenDays = signal<readonly Weekday[]>([1, 2, 3, 4, 5]);

  protected readonly editing = signal<EconomicNotice | null>(null);
  protected readonly noticeKind = signal<NoticeKind>('full');
  protected readonly noticeFirst = signal('');
  protected readonly noticeLast = signal('');
  protected readonly noticeForm = signal<NoticeForm>('letter');
  protected readonly noticeSite = signal('');
  protected readonly noticeWorkers = signal<readonly string[]>([]);
  protected readonly noticeDate = signal('');
  protected readonly rvaNumber = signal('');
  protected readonly rvaDate = signal('');

  /** Days off for the counts: the statutory holidays and, for administrators, the calendar's. */
  private readonly daysOff = computed<DaysOff>(() =>
    this.offDays(['public-holiday', 'rest-day', 'building-holiday']),
  );
  private readonly messageDaysOff = computed<DaysOff>(() =>
    this.offDays(['public-holiday', 'rest-day']),
  );

  /** The days of the chosen period and weekdays that are not days off; one more than fits at most. */
  protected readonly chosenDates = computed(() => {
    const from = this.from();
    const to = this.to();
    const view = this.view();
    if (view === null || from === '' || to === '' || to < from) return [];
    const dates: string[] = [];
    const last = to < view.to ? to : view.to;
    for (
      let day = from > view.from ? from : view.from;
      day <= last && dates.length <= MAX_DAYS_AT_ONCE;
      day = shiftDays(day, 1)
    )
      if (this.chosenDays().includes(weekday(day)) && !this.daysOff().has(day)) dates.push(day);
    return dates;
  });

  /** The same for one worker, without the days they already have. */
  protected readonly toPlan = computed(() => {
    const planned = new Set(
      (this.view()?.days ?? [])
        .filter((day) => day.workerId === this.workerId())
        .map((day) => day.date),
    );
    return this.chosenDates().filter((day) => !planned.has(day));
  });

  private readonly allSummaries = computed<WorkerSummary[]>(() => {
    const view = this.view();
    if (view === null) return [];
    const ids = this.identifiers();
    return view.workers
      .map((worker) => {
        const days = view.days
          .filter((day) => day.workerId === worker.id)
          .sort((a, b) => a.date.localeCompare(b.date));
        const dates = days.map((day) => day.date);
        const engagements = view.engagements.filter((e) => e.workerId === worker.id);
        const checklist = monthlyChecklist(
          worker.id,
          dates,
          this.messageDaysOff(),
          view.assignments.filter((a) => a.workerId === worker.id),
          view.worksites,
          view.notices,
        ).map((line) => ({
          ...line,
          employers: [
            ...new Set(
              engagements
                .filter(
                  (e) =>
                    e.startsOn <= line.firstDay && (e.endsOn === null || line.firstDay <= e.endsOn),
                )
                .map((e) => e.employerName),
            ),
          ].join(', '),
        }));
        return {
          id: worker.id,
          name: worker.displayName,
          fit: pc124FitOn(this.categories(), worker.id, dates[0] ?? this.today),
          days,
          periods: economicPeriods(dates, this.daysOff()),
          years: serviceYearCounts(dates),
          checklist,
          insz: ids === null ? null : (ids.get(worker.id) ?? ''),
        };
      })
      .filter((worker) => worker.days.length > 0);
  });

  /** Workers the company records as not PC 124 manual workers are left out of the counts. */
  protected readonly summaries = computed(() =>
    this.allSummaries().filter((worker) => worker.fit !== 'no'),
  );
  protected readonly leftOut = computed(() => this.allSummaries().length - this.summaries().length);

  protected readonly noticeReady = computed(
    () =>
      this.noticeFirst() !== '' &&
      this.noticeLast() !== '' &&
      this.noticeLast() >= this.noticeFirst() &&
      this.noticeWorkers().length > 0 &&
      (this.noticeForm() !== 'posting-site' || this.noticeSite() !== ''),
  );

  ngOnInit(): void {
    void this.api
      .get<WorkerCategories>('/worker-categories')
      .then((categories) => {
        this.categories.set(categories);
      })
      .catch(() => undefined);
    // The INSZ stays in the restricted table; administrators read only whether one is recorded
    // and its last four digits. Supervisors never ask for it.
    if (this.admin())
      void this.api
        .get<OfficialIdentifiers>('/official-identifiers')
        .then(({ workers }) => {
          this.identifiers.set(new Map(workers.map((w) => [w.workerId, w.last4])));
        })
        .catch(() => undefined);
    void this.load();
  }

  protected date(value: string): string {
    return this.i18n.formatLocalDate(value);
  }

  protected weekdayName(day: Weekday): string {
    // 2027-01-04 is a Monday.
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'short',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(2027, 0, 3 + day)));
  }

  protected periodLine(period: EconomicPeriod): string {
    return this.i18n.t('econDays.periodLine', {
      first: this.date(period.first),
      last: this.date(period.last),
      weeks: period.weeks,
      days: period.days,
      count: period.dates.length,
    });
  }

  protected noticeLine(notice: EconomicNotice): string {
    const site = notice.worksiteId === null ? '' : ` ${this.siteLabel(notice.worksiteId)}`;
    const stated =
      notice.noticeDate === null
        ? this.i18n.t('econDays.noticeDateMissing')
        : this.i18n.t('econDays.noticeDateStated', { date: this.date(notice.noticeDate) });
    return `${this.date(notice.firstDay)} – ${this.date(notice.lastDay)}; ${this.i18n.t(
      this.formKey(notice.form),
    )}${site}; ${this.names(notice.workerIds)}. ${stated}`;
  }

  protected bandKey(band: ServiceYearCount['band']): MessageKey {
    return `econDays.band.${band}`;
  }

  protected periodLabel(period: EconomicPeriod): MessageKey {
    return PERIOD_LABEL[period.kind];
  }

  protected formKey(form: NoticeForm): MessageKey {
    return `econDays.form.${form}`;
  }

  protected siteLabel(id: string): string {
    return this.view()?.worksites.find((site) => site.id === id)?.label ?? '';
  }

  protected names(ids: readonly string[]): string {
    const workers = this.view()?.workers ?? [];
    return ids
      .map((id) => workers.find((worker) => worker.id === id)?.displayName ?? '—')
      .join(', ');
  }

  protected toggleDay(day: Weekday): void {
    this.chosenDays.update((days) =>
      days.includes(day) ? days.filter((d) => d !== day) : [...days, day],
    );
  }

  protected toggleNoticeWorker(id: string): void {
    this.noticeWorkers.update((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id],
    );
  }

  protected async moveYear(step: number): Promise<void> {
    const from = Number(this.year().from.slice(0, 4)) + step;
    this.year.set({ from: `${from}-10-01`, to: `${from + 1}-09-30` });
    await this.load();
  }

  protected async markDays(): Promise<void> {
    const workerId = this.workerId();
    const dates = this.toPlan();
    this.busy.set(true);
    let planned = 0;
    let refused: string | null = null;
    for (const date of dates) {
      try {
        await this.api.send('POST', '/economic-unemployment/days', {
          id: crypto.randomUUID(),
          workerId,
          date,
        });
        planned++;
      } catch (error: unknown) {
        refused ??= this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic');
      }
    }
    this.busy.set(false);
    this.message.set(
      refused === null
        ? { text: this.i18n.t('econDays.marked', { count: planned }), error: false }
        : {
            text: this.i18n.t('econDays.markedSome', {
              count: planned,
              failed: dates.length - planned,
              reason: refused,
            }),
            error: true,
          },
    );
    await this.load();
  }

  /** The crew part shows its own result; the counts are read again. */
  protected async crewPlanned(): Promise<void> {
    this.message.set(null);
    await this.load();
  }

  protected async removeDay(id: string): Promise<void> {
    await this.run(
      () => this.api.send('DELETE', `/economic-unemployment/days/${id}`),
      'econDays.removed',
    );
  }

  protected edit(notice: EconomicNotice): void {
    this.editing.set(notice);
    this.noticeKind.set(notice.kind);
    this.noticeFirst.set(notice.firstDay);
    this.noticeLast.set(notice.lastDay);
    this.noticeForm.set(notice.form);
    this.noticeSite.set(notice.worksiteId ?? '');
    this.noticeWorkers.set(notice.workerIds);
    this.noticeDate.set(notice.noticeDate ?? '');
    this.rvaNumber.set(notice.rvaNumber ?? '');
    this.rvaDate.set(notice.rvaDate ?? '');
  }

  protected resetNotice(): void {
    this.editing.set(null);
    this.noticeKind.set('full');
    this.noticeFirst.set('');
    this.noticeLast.set('');
    this.noticeForm.set('letter');
    this.noticeSite.set('');
    this.noticeWorkers.set([]);
    this.noticeDate.set('');
    this.rvaNumber.set('');
    this.rvaDate.set('');
  }

  protected async saveNotice(): Promise<void> {
    const editing = this.editing();
    const fields = {
      kind: this.noticeKind(),
      firstDay: this.noticeFirst(),
      lastDay: this.noticeLast(),
      form: this.noticeForm(),
      worksiteId: this.noticeForm() === 'posting-site' ? this.noticeSite() : null,
      workerIds: this.noticeWorkers(),
      noticeDate: this.noticeDate() || null,
      rvaNumber: this.rvaNumber().trim() || null,
      rvaDate: this.rvaDate() || null,
    };
    const saved = await this.run(
      () =>
        editing === null
          ? this.api.send('POST', '/economic-unemployment/notices', {
              id: crypto.randomUUID(),
              ...fields,
            })
          : this.api.send('PUT', `/economic-unemployment/notices/${editing.id}`, {
              version: editing.version,
              ...fields,
            }),
      'econDays.noticeSaved',
    );
    if (saved) this.resetNotice();
  }

  protected async removeNotice(id: string): Promise<void> {
    await this.run(
      () => this.api.send('DELETE', `/economic-unemployment/notices/${id}`),
      'econDays.noticeRemoved',
    );
  }

  private async run(action: () => Promise<unknown>, done: MessageKey): Promise<boolean> {
    this.busy.set(true);
    let ok = false;
    try {
      await action();
      this.message.set({ text: this.i18n.t(done), error: false });
      ok = true;
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
    await this.load();
    return ok;
  }

  private async load(): Promise<void> {
    const { from, to } = this.year();
    try {
      this.view.set(
        await this.api.get<EconomicView>(`/economic-unemployment?from=${from}&to=${to}`),
      );
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    }
    if (this.admin()) {
      try {
        const { entries } = await this.api.get<{ entries: CalendarEntry[] }>(
          `/calendar?from=${from}&to=${to}`,
        );
        this.entries.set(entries);
      } catch {
        // Offline or refused: the statutory public holidays still count.
      }
    }
  }

  private offDays(kinds: readonly CalendarEntry['kind'][]): DaysOff {
    const off = new Map<string, string>();
    const first = Number(this.year().from.slice(0, 4));
    for (const year of [first, first + 1])
      for (const { holiday, date } of belgianPublicHolidays(year))
        off.set(date, this.i18n.t(`calendar.holiday.${holiday}`));
    for (const entry of this.entries()) {
      if (!kinds.includes(entry.kind)) continue;
      for (let day = entry.startsOn; day <= entry.endsOn; day = shiftDays(day, 1))
        off.set(day, entry.name);
    }
    return off;
  }
}
