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
import type { Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { AgreementLinks } from './agreement-links';
import { I18n } from '../i18n/i18n.service';
import { crewNotice, CrewPicker, recordForEach } from '../shared/crew';
import { holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import {
  belowAllowance,
  parseKilometres,
  totalKilometres,
  TRAVEL_ARTICLES,
  TRAVEL_ROLES,
  travelCsv,
  type TravelDay,
  type TravelRole,
} from '../shared/travel-days';
import { TravelYearCard } from './travel-year';

/** One worker's day: its totals per role, and whether it stays under 10 km. */
interface DayRow {
  readonly date: string;
  readonly days: readonly TravelDay[];
  readonly total: number;
  readonly short: boolean;
}

interface WorkerRow {
  readonly id: string;
  readonly name: string;
  readonly total: number;
  readonly days: readonly DayRow[];
}

/** Refusals the page explains itself. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'role-taken': 'travelDays.roleTaken',
  future: 'travelDays.future',
};

/**
 * Each worker's daily travel, a month at a time (BC35, ADR 0077 amendment), for administrators,
 * linked from the payroll export. The office records how someone travelled and the day's
 * kilometres; the month downloads as a file for the payroll office. No address and no amount.
 */
@Component({
  selector: 'flie-travel-days',
  imports: [RouterLink, TravelYearCard, AgreementLinks, CrewPicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        </p>
        <h1>{{ i18n.t('travelDays.title') }}</h1>
        <p class="muted">{{ i18n.t('travelDays.intro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="travel-days-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <section class="card" aria-labelledby="travel-add-heading">
        <h2 id="travel-add-heading">{{ i18n.t('travelDays.addTitle') }}</h2>
        <form class="form" (submit)="$event.preventDefault(); add()">
          <div class="field">
            <label class="field-label" for="travel-worker">{{
              i18n.t('wageCategories.worker')
            }}</label>
            <select id="travel-worker" required (change)="workerId.set($any($event.target).value)">
              <option value="" [selected]="workerId() === ''">
                {{ i18n.t('wageCategories.workerChoose') }}
              </option>
              @for (worker of active(); track worker.id) {
                <option [value]="worker.id" [selected]="worker.id === workerId()">
                  {{ worker.displayName }}
                </option>
              }
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="travel-date">{{ i18n.t('travelDays.date') }}</label>
            <input
              id="travel-date"
              type="date"
              required
              [max]="today()"
              [value]="date()"
              (input)="date.set($any($event.target).value)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="travel-role">{{ i18n.t('travelDays.role') }}</label>
            <select
              id="travel-role"
              aria-describedby="travel-role-hint"
              (change)="role.set($any($event.target).value)"
            >
              @for (option of roles; track option) {
                <option [value]="option" [selected]="option === role()">
                  {{ i18n.t(roleKey(option)) }}
                </option>
              }
            </select>
            <span id="travel-role-hint" class="muted small">{{ hint() }}</span>
          </div>
          <div class="field">
            <label class="field-label" for="travel-km">{{ i18n.t('travelDays.km') }}</label>
            <input
              id="travel-km"
              type="text"
              inputmode="decimal"
              required
              autocomplete="off"
              aria-describedby="travel-km-hint"
              [value]="kilometres()"
              (input)="kilometres.set($any($event.target).value)"
            />
            <span id="travel-km-hint" class="muted small">{{ i18n.t('travelDays.kmHint') }}</span>
          </div>
          <flie-crew-picker
            [workers]="active()"
            [first]="workerId()"
            [hint]="i18n.t('travelDays.crewHint')"
            (crewChange)="crew.set($event)"
          />
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('wageCategories.add') }}
          </button>
        </form>
      </section>
      <section class="card" aria-labelledby="travel-list-heading">
        <h2 id="travel-list-heading">{{ i18n.t('travelDays.listTitle') }}</h2>
        <div class="field">
          <label class="field-label" for="travel-month">{{ i18n.t('travelDays.month') }}</label>
          <input
            id="travel-month"
            type="month"
            required
            [value]="month()"
            (change)="show($any($event.target).value)"
          />
        </div>
        @if (rows(); as rows) {
          <ul class="rows">
            @for (row of rows; track row.id) {
              <li class="row" [attr.data-worker]="row.id">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{
                    i18n.t('travelDays.monthTotal', { km: km(row.total) })
                  }}</span>
                  <ul class="rows">
                    @for (day of row.days; track day.date) {
                      <li class="row">
                        <div class="row-main small">
                          <span>{{
                            i18n.t('travelDays.dayTotal', {
                              date: i18n.formatLocalDate(day.date),
                              km: km(day.total),
                            })
                          }}</span>
                          @if (day.short) {
                            <span class="muted" data-short>{{ i18n.t('travelDays.short') }}</span>
                          }
                          @for (value of day.days; track value.id) {
                            <div class="row">
                              <span class="row-main">{{ describe(value) }}</span>
                              <div class="row-actions">
                                <button
                                  type="button"
                                  class="btn btn-secondary"
                                  [disabled]="busy()"
                                  [attr.aria-label]="
                                    i18n.t('wageCategories.removeOne', {
                                      name: row.name,
                                      value: dated(value),
                                    })
                                  "
                                  (click)="remove(row.name, value)"
                                >
                                  {{ i18n.t('wageCategories.remove') }}
                                </button>
                              </div>
                            </div>
                          }
                        </div>
                      </li>
                    }
                  </ul>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('travelDays.empty') }}</li>
            }
          </ul>
          @if (rows.length > 0) {
            <p>
              <button type="button" class="btn btn-secondary" (click)="download()">
                {{ i18n.t('travelDays.download') }}
              </button>
            </p>
          }
        }
      </section>
      @if (year(); as year) {
        <flie-travel-year [year]="year" [revision]="revision()" [nameOf]="nameOfWorker" />
      }
      <p class="muted small">{{ i18n.t('travelDays.source') }}</p>
      <flie-agreement-links [numbers]="['156421', '181686', '198496']" />
    </div>
  `,
})
export class TravelDays implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly roles = TRAVEL_ROLES;
  /** Null while the chosen month has not been read. */
  private readonly days = signal<readonly TravelDay[] | null>(null);
  private readonly workers = signal<readonly Worker[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly today = signal('');
  protected readonly month = signal('');
  /** The year of the month shown, for the yearly count. */
  protected readonly year = computed(() => Number(this.month().slice(0, 4)));
  protected readonly revision = signal(0);
  protected readonly nameOfWorker = (id: string): string => this.nameOf(id);
  protected readonly workerId = signal('');
  /** The others of a crew, by id; the person chosen above may be among them. */
  protected readonly crew = signal<ReadonlySet<string>>(new Set());
  protected readonly date = signal('');
  protected readonly role = signal<TravelRole>('passenger');
  protected readonly kilometres = signal('');
  protected readonly active = computed(() =>
    this.workers()
      .filter((worker) => worker.active && !worker.erased)
      .sort((a, b) => a.displayName.localeCompare(b.displayName)),
  );
  protected readonly hint = computed(() =>
    this.i18n.t(`travelDays.hint.${this.role()}`, { article: TRAVEL_ARTICLES[this.role()] }),
  );
  private readonly names = computed(
    () => new Map(this.workers().map((worker) => [worker.id, worker.displayName])),
  );
  protected readonly rows = computed((): WorkerRow[] | null => {
    const all = this.days();
    if (all === null) return null;
    return [...new Set(all.map((day) => day.workerId))]
      .map((id) => {
        const own = all.filter((day) => day.workerId === id);
        return {
          id,
          name: this.nameOf(id),
          total: totalKilometres(own),
          days: [...new Set(own.map((day) => day.date))].sort().map((date) => {
            const days = own.filter((day) => day.date === date);
            return { date, days, total: totalKilometres(days), short: belowAllowance(days) };
          }),
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  });

  ngOnInit(): void {
    const today = localToday(this.company.timeZone());
    this.today.set(today);
    this.date.set(today);
    void this.show(today.slice(0, 7));
    void this.api
      .get<{ workers: Worker[] }>('/workers')
      .then(({ workers }) => {
        this.workers.set(workers);
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected roleKey(role: TravelRole): MessageKey {
    return `travelDays.role.${role}`;
  }

  protected km(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 }).format(value);
  }

  protected describe(value: TravelDay): string {
    return this.i18n.t('travelDays.value', {
      role: this.i18n.t(this.roleKey(value.role)),
      km: this.km(value.kilometres),
    });
  }

  protected dated(value: TravelDay): string {
    return this.i18n.t('travelDays.on', {
      value: this.describe(value),
      date: this.i18n.formatLocalDate(value.date),
    });
  }

  /** Shows a month; an answer for a month that is no longer chosen is dropped. */
  protected async show(month: string): Promise<void> {
    if (!/^\d{4}-\d{2}$/.test(month)) return;
    if (month !== this.month()) this.days.set(null);
    this.month.set(month);
    try {
      const { days } = await this.api.get<{ days: TravelDay[] }>(
        `/payroll/travel-days?month=${month}`,
      );
      if (this.month() === month) this.days.set(days);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async add(): Promise<void> {
    const worker = this.active().find((w) => w.id === this.workerId());
    if (worker === undefined || this.date() === '') return;
    const kilometres = parseKilometres(this.kilometres());
    if (kilometres === null) {
      this.notice.set({ text: this.i18n.t('travelDays.badKm'), error: true });
      return;
    }
    const value: TravelDay = {
      id: crypto.randomUUID(),
      workerId: worker.id,
      date: this.date(),
      role: this.role(),
      kilometres,
    };
    const crew = [
      worker,
      ...this.active().filter((one) => one.id !== worker.id && this.crew().has(one.id)),
    ];
    // Everything typed stays, so the next day or person takes one change.
    await this.run(value.date.slice(0, 7), async () =>
      crewNotice(
        this.i18n,
        await recordForEach(crew, 'role-taken', ({ id }) =>
          this.api.send('POST', '/payroll/travel-days', {
            ...value,
            id: crypto.randomUUID(),
            workerId: id,
          }),
        ),
        this.dated(value),
        (error) => this.i18n.t(this.errorKey(error)),
      ),
    );
  }

  protected async remove(name: string, value: TravelDay): Promise<void> {
    await this.run(this.month(), async () => {
      await this.api.send('DELETE', `/payroll/travel-days/${value.id}`);
      return {
        text: this.i18n.t('wageCategories.removed', { name, value: this.dated(value) }),
        error: false,
      };
    });
  }

  /** Builds the month's file on the device and hands it to the browser as a download. */
  protected download(): void {
    const csv = travelCsv(this.days() ?? [], (id) => this.nameOf(id));
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-travel-${this.month()}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 0);
  }

  private nameOf(workerId: string): string {
    return this.names().get(workerId) ?? this.i18n.t('wageCategories.unknownWorker');
  }

  private async run(
    month: string,
    action: () => Promise<{ text: string; error: boolean }>,
  ): Promise<void> {
    const restore = holdFocus(() => document.getElementById('travel-days-notice'));
    this.busy.set(true);
    try {
      this.notice.set(await action());
      this.revision.update((n) => n + 1);
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.show(month);
    restore();
  }

  private errorKey(error: unknown): MessageKey {
    if (!(error instanceof ApiError)) return 'error.generic';
    return REFUSALS[error.reason ?? ''] ?? error.messageKey();
  }

  private fail(error: unknown): void {
    this.notice.set({ text: this.i18n.t(this.errorKey(error)), error: true });
  }
}
