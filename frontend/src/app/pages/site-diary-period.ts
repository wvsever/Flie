import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { WorkOrder } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { PageKey } from '../i18n/messages';
import { PRINT_AREA_STYLES, printArea } from '../shared/print-area';
import {
  formatWorked,
  measuresText,
  weatherText,
  type DiaryEntry,
  type DiaryWeather,
} from '../shared/site-diary';
import { localToday, shiftDays } from '../shared/today';

interface PeriodDay extends Pick<DiaryEntry, 'dayMark' | 'measures'> {
  readonly date: string;
  readonly weather: DiaryWeather | null;
  readonly note: string;
  readonly companies: readonly {
    readonly employerName: string | null;
    readonly people: number;
    readonly workedMs: number;
    readonly notStopped: number;
  }[];
}

/** `GET /worksites/{id}/diary-period`. */
export interface DiaryPeriod {
  readonly siteLabel: string;
  readonly from: string;
  readonly to: string;
  readonly days: readonly PeriodDay[];
}

type SiteWorkOrder = Pick<WorkOrder, 'title' | 'state' | 'plannedOn'>;

const MAX_DAYS = 31;
/** A site's list of work orders holds this many, the newest planned day first. */
const MAX_ORDERS = 500;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * The site diary of several days (BC7, ADR 0051), on the screen and on one paper, for a customer
 * or an architect who asks for a week or a month. People and hours stand per company, never by
 * name; days without anything recorded are named in one line. Nothing is stored or sent.
 */
@Component({
  selector: 'flie-site-diary-period',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: [
    PRINT_AREA_STYLES,
    `
      .diary-note {
        white-space: pre-line;
        overflow-wrap: anywhere;
      }
      .print-area .diary-day {
        break-inside: avoid;
      }
    `,
  ],
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id(), 'diary']"
        >← {{ i18n.t('diary.title') }}</a
      >
      <header class="page-header">
        <h1>{{ i18n.t('diaryPeriod.title') }}</h1>
        <p class="muted">{{ period()?.siteLabel }}</p>
      </header>

      <form class="form" (submit)="show($event)">
        <div class="form-row">
          <div class="field">
            <label class="field-label" for="period-from">{{ i18n.t('diaryPeriod.from') }}</label>
            <input
              id="period-from"
              type="date"
              [max]="today()"
              [value]="first()"
              (change)="first.set($any($event.target).value)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="period-to">{{ i18n.t('diaryPeriod.to') }}</label>
            <input
              id="period-to"
              type="date"
              [max]="today()"
              [value]="last()"
              (change)="last.set($any($event.target).value)"
            />
          </div>
        </div>
        <p class="small muted">{{ i18n.t('diaryPeriod.hint') }}</p>
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('diaryPeriod.show') }}
        </button>
      </form>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (period(); as period) {
        @if (partly(); as partly) {
          <p class="notice small">{{ partly }}</p>
        }
        @if (orders() === null) {
          <p class="notice small">{{ i18n.t('diaryPeriod.ordersUnread') }}</p>
        }
        @for (day of filled(); track day.date) {
          <section class="card" [attr.aria-labelledby]="'day-' + day.date">
            <h2 [id]="'day-' + day.date">{{ i18n.formatLocalDate(day.date) }}</h2>
            @for (line of day.about; track $index) {
              <p>{{ line }}</p>
            }
            <p class="diary-note">{{ day.note }}</p>
            <ul>
              @for (line of day.lines; track $index) {
                <li>{{ line }}</li>
              }
            </ul>
            <a
              [routerLink]="['/sites', id(), 'diary']"
              [queryParams]="{ date: day.date }"
              [attr.aria-describedby]="'day-' + day.date"
              >{{ i18n.t('diaryPeriod.open') }}</a
            >
          </section>
        } @empty {
          <p>{{ i18n.t('diaryPeriod.none') }}</p>
        }
        @if (filled().length > 0) {
          @if (empty(); as empty) {
            <p class="small muted">{{ empty }}</p>
          }
          @if (totals().length > 0) {
            <section class="card" aria-labelledby="period-totals">
              <h2 id="period-totals">{{ i18n.t('diaryPeriod.totals') }}</h2>
              <ul>
                @for (line of totals(); track $index) {
                  <li>{{ line }}</li>
                }
              </ul>
            </section>
          }
          <section class="card" [attr.aria-label]="i18n.t('diaryPeriod.print')">
            <p id="period-print-hint" class="small muted">{{ i18n.t('diaryPeriod.printHint') }}</p>
            <button
              type="button"
              class="btn btn-secondary"
              aria-describedby="period-print-hint"
              (click)="print(paper)"
            >
              {{ i18n.t('diaryPeriod.print') }}
            </button>
          </section>
        }
        <p class="small muted">{{ i18n.t('diary.advice') }}</p>

        <!-- Only on paper. -->
        <article class="print-area" #paper>
          <h1>{{ i18n.t('diary.title') }}</h1>
          <p>{{ company.name() }}</p>
          <p>
            <strong
              >{{ period.siteLabel }}, {{ i18n.formatLocalDate(period.from) }} –
              {{ i18n.formatLocalDate(period.to) }}</strong
            >
          </p>
          @if (partly(); as partly) {
            <p>{{ partly }}</p>
          }
          @if (orders() === null) {
            <p>{{ i18n.t('diaryPeriod.ordersUnread') }}</p>
          }
          @for (day of filled(); track day.date) {
            <section class="diary-day">
              <h2>{{ i18n.formatLocalDate(day.date) }}</h2>
              @for (line of day.about; track $index) {
                <p>{{ line }}</p>
              }
              <p class="diary-note">{{ day.note }}</p>
              <ul>
                @for (line of day.lines; track $index) {
                  <li>{{ line }}</li>
                }
              </ul>
            </section>
          }
          @if (empty(); as empty) {
            <p>{{ empty }}</p>
          }
          @if (totals().length > 0) {
            <h2>{{ i18n.t('diaryPeriod.totals') }}</h2>
            <ul>
              @for (line of totals(); track $index) {
                <li>{{ line }}</li>
              }
            </ul>
          }
          <p>{{ i18n.t('diary.advice') }}</p>
        </article>
      }
    </div>
  `,
})
export default class SiteDiaryPeriod implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly router = inject(Router);

  /** Bound from the route parameter. */
  readonly id = input.required<string>();
  /** Bound from the query parameters; the last seven days when absent. */
  readonly from = input<string | undefined>(undefined);
  readonly to = input<string | undefined>(undefined);

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly first = signal('');
  protected readonly last = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly period = signal<DiaryPeriod | null>(null);
  /** The site's work orders; null when they could not be read, or not back to the first day. */
  protected readonly orders = signal<readonly SiteWorkOrder[] | null>([]);

  private readonly days = computed(() =>
    (this.period()?.days ?? []).map((day) => {
      const orders = (this.orders() ?? []).filter((order) => order.plannedOn === day.date);
      const measures = measuresText(this.i18n, day);
      return {
        date: day.date,
        filled:
          day.weather !== null ||
          day.note !== '' ||
          measures !== null ||
          day.companies.length > 0 ||
          orders.length > 0,
        about: [
          `${this.i18n.t('diary.weather')}: ${weatherText(this.i18n, day.weather)}`,
          ...(measures === null ? [] : [measures]),
        ],
        note: day.note === '' ? this.i18n.t('diary.noNote') : day.note,
        lines: [
          ...(day.companies.length === 0
            ? [this.i18n.t('diaryPeriod.noTime')]
            : day.companies.map((one) => {
                const line = this.i18n.t('diaryPeriod.company', {
                  company: this.companyName(one.employerName),
                  people: one.people,
                  hours: formatWorked(one.workedMs),
                });
                return one.notStopped === 0
                  ? line
                  : `${line} (${this.i18n.t('diaryPeriod.notStopped', { count: one.notStopped })})`;
              })),
          ...orders.map(
            (order) => `${order.title}: ${this.i18n.t(`workOrderState.${order.state}`)}`,
          ),
        ],
      };
    }),
  );
  protected readonly filled = computed(() => this.days().filter((day) => day.filled));
  protected readonly empty = computed(() => {
    const days = this.days().filter((day) => !day.filled);
    return days.length === 0
      ? null
      : this.i18n.t('diaryPeriod.empty', {
          days: days.map((day) => this.i18n.formatLocalDate(day.date)).join(', '),
        });
  });
  /** A supervisor reads only the days on which they led the site; the page and the paper say so. */
  protected readonly partly = computed(() => {
    const period = this.period();
    if (period === null || shiftDays(period.from, period.days.length - 1) === period.to)
      return null;
    return this.i18n.t('diaryPeriod.partly', { count: period.days.length });
  });
  protected readonly totals = computed(() => {
    const hours = new Map<string | null, number>();
    for (const { employerName, workedMs } of (this.period()?.days ?? []).flatMap(
      (day) => day.companies,
    ))
      hours.set(employerName, (hours.get(employerName) ?? 0) + workedMs);
    return [...hours]
      .sort(([a], [b]) => (a === null ? 1 : b === null ? -1 : a.localeCompare(b)))
      .map(([name, ms]) =>
        this.i18n.t('diaryPeriod.totalLine', {
          company: this.companyName(name),
          hours: formatWorked(ms),
        }),
      );
  });

  ngOnInit(): void {
    const today = this.today();
    const asked = (value: string | undefined): string | null =>
      value !== undefined && DAY.test(value) && value <= today ? value : null;
    const last = asked(this.to()) ?? today;
    this.last.set(last);
    this.first.set(asked(this.from()) ?? shiftDays(last, -6));
    void this.load();
  }

  protected show(event: Event): void {
    event.preventDefault();
    void this.load();
  }

  protected print(paper: HTMLElement): void {
    printArea(paper);
  }

  private companyName(name: string | null): string {
    return name ?? this.i18n.t('diary.noEmployer');
  }

  private refusal(from: string, to: string): PageKey | null {
    if (!DAY.test(from) || !DAY.test(to) || from > to) return 'diaryPeriod.order';
    if (to > this.today()) return 'diaryPeriod.future';
    return shiftDays(from, MAX_DAYS - 1) < to ? 'diaryPeriod.tooLong' : null;
  }

  private async load(): Promise<void> {
    if (this.busy()) return;
    const [from, to] = [this.first(), this.last()];
    this.period.set(null);
    const refusal = this.refusal(from, to);
    this.error.set(refusal === null ? null : this.i18n.t(refusal));
    if (refusal !== null) return;
    this.busy.set(true);
    try {
      const [period, orders] = await Promise.all([
        this.api.get<DiaryPeriod>(`/worksites/${this.id()}/diary-period?from=${from}&to=${to}`),
        this.api
          .get<{ workOrders: SiteWorkOrder[] }>(`/worksites/${this.id()}/work-orders`)
          .catch(() => null),
      ]);
      const list = orders?.workOrders ?? null;
      const cutOff =
        list !== null && list.length >= MAX_ORDERS && list.every((one) => one.plannedOn >= from);
      this.orders.set(cutOff ? null : list);
      this.period.set(period);
      void this.router.navigate([], { queryParams: { from, to }, replaceUrl: true });
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }
}
