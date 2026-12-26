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
import { I18n } from '../i18n/i18n.service';
import { hoursLabel } from '../shared/absences';
import { crewNotice, CrewPicker, recordForEach } from '../shared/crew';
import { holdFocus } from '../shared/focus';
import {
  approvedNote,
  combineNotes,
  parseTime,
  supplementArticle,
  supplementCsv,
  supplementOf,
  supplementPercent,
  type ApprovedDay,
  type ApprovedNote,
  type CombineNote,
  type SupplementHours,
} from '../shared/pay-records';
import { localToday } from '../shared/today';
import { AgreementLinks } from './agreement-links';
import { SUPPLEMENTS, type SupplementGroup } from './sector-allowances-data';

interface Month {
  readonly month: string;
  readonly specialWork: boolean;
  readonly shiftHours: boolean;
  readonly hours: readonly SupplementHours[];
  /** Absent in an answer from before it. */
  readonly approved?: readonly ApprovedDay[];
}

interface DayRow {
  readonly date: string;
  readonly hours: readonly SupplementHours[];
  readonly notes: readonly (CombineNote | ApprovedNote)[];
}

interface WorkerRow {
  readonly id: string;
  readonly name: string;
  readonly days: readonly DayRow[];
}

const GROUP_TITLES: Readonly<Record<SupplementGroup, MessageKey>> = {
  hours: 'allowances.hours',
  danger: 'allowances.danger',
  unhealthy: 'allowances.unhealthy',
  heavy: 'allowances.heavy',
};
const GROUPS = Object.keys(GROUP_TITLES) as readonly SupplementGroup[];

/** Refusals the page explains itself. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'kind-taken': 'payRecords.kindTaken',
  'choice-off': 'payRecords.off',
  future: 'payRecords.future',
};

/**
 * The time each worker spent on work with a sector supplement, a month at a time (BC35, ADR 0118),
 * for administrators, linked from the payroll export while the company records it. The month
 * downloads as a file with the article and percentage of each line; Flie computes no pay.
 */
@Component({
  selector: 'flie-supplement-hours',
  imports: [RouterLink, AgreementLinks, CrewPicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        </p>
        <h1>{{ i18n.t('payRecords.hoursTitle') }}</h1>
        <p class="muted">{{ i18n.t('payRecords.hoursIntro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="supplement-hours-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (off()) {
        <p class="notice" role="note">
          {{ i18n.t('payRecords.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      } @else {
        <section class="card" aria-labelledby="supplement-add-heading">
          <h2 id="supplement-add-heading">{{ i18n.t('travelDays.addTitle') }}</h2>
          <form class="form" (submit)="$event.preventDefault(); add()">
            <div class="field">
              <label class="field-label" for="supplement-worker">{{
                i18n.t('wageCategories.worker')
              }}</label>
              <select
                id="supplement-worker"
                required
                (change)="workerId.set($any($event.target).value)"
              >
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
              <label class="field-label" for="supplement-date">{{
                i18n.t('travelDays.date')
              }}</label>
              <input
                id="supplement-date"
                type="date"
                required
                [max]="today()"
                [value]="date()"
                (input)="date.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="supplement-kind">{{
                i18n.t('payRecords.kind')
              }}</label>
              <select
                id="supplement-kind"
                required
                aria-describedby="supplement-kind-hint"
                (change)="choose($any($event.target).value)"
              >
                <option value="" [selected]="kind() === ''">
                  {{ i18n.t('payRecords.kindChoose') }}
                </option>
                @for (group of kinds(); track group.group) {
                  <optgroup [label]="i18n.t(group.title)">
                    @for (one of group.rows; track one.id) {
                      <option [value]="one.id" [selected]="one.id === kind()">
                        {{ one.text[i18n.language()] }}
                      </option>
                    }
                  </optgroup>
                }
              </select>
              <!-- The whole text: a phone cuts a long choice off. -->
              <span id="supplement-kind-hint" class="muted small">{{ hint() }}</span>
            </div>
            @if (percents().length > 1) {
              <div class="field">
                <label class="field-label" for="supplement-case">{{
                  i18n.t('payRecords.case')
                }}</label>
                <select
                  id="supplement-case"
                  aria-describedby="supplement-case-hint"
                  (change)="caseNo.set(+$any($event.target).value)"
                >
                  @for (percent of percents(); track $index) {
                    <option [value]="$index" [selected]="$index === caseNo()">
                      {{ percentLabel(percent) }}
                    </option>
                  }
                </select>
                <span id="supplement-case-hint" class="muted small">{{
                  i18n.t('payRecords.caseHint')
                }}</span>
              </div>
            }
            <div class="field">
              <label class="field-label" for="supplement-time">{{
                i18n.t('payRecords.time')
              }}</label>
              <input
                id="supplement-time"
                type="text"
                required
                autocomplete="off"
                aria-describedby="supplement-time-hint"
                [value]="time()"
                (input)="time.set($any($event.target).value)"
              />
              <span id="supplement-time-hint" class="muted small">{{
                i18n.t('payRecords.timeHint')
              }}</span>
            </div>
            <flie-crew-picker
              [workers]="active()"
              [first]="workerId()"
              [hint]="i18n.t('payRecords.crewHint')"
              (crewChange)="crew.set($event)"
            />
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('wageCategories.add') }}
            </button>
          </form>
        </section>
        <section class="card" aria-labelledby="supplement-list-heading">
          <h2 id="supplement-list-heading">{{ i18n.t('travelDays.listTitle') }}</h2>
          <div class="field">
            <label class="field-label" for="supplement-month">{{
              i18n.t('travelDays.month')
            }}</label>
            <input
              id="supplement-month"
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
                    <ul class="rows">
                      @for (day of row.days; track day.date) {
                        <li class="row">
                          <div class="row-main small">
                            <span>{{ i18n.formatLocalDate(day.date) }}</span>
                            @for (note of day.notes; track note) {
                              <span class="muted" [attr.data-note]="note">{{
                                i18n.t(noteKey(note))
                              }}</span>
                            }
                            @for (value of day.hours; track value.id) {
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
                <li class="muted">{{ i18n.t('payRecords.hoursEmpty') }}</li>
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
      }
      <p class="muted small">{{ i18n.t('payRecords.hoursSource') }}</p>
      <flie-agreement-links [numbers]="['123049']" />
    </div>
  `,
})
export class SupplementHoursPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** Null while the chosen month has not been read. */
  private readonly stored = signal<Month | null>(null);
  private readonly workers = signal<readonly Worker[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly today = signal('');
  protected readonly month = signal('');
  protected readonly workerId = signal('');
  /** The others of a crew, by id; the person chosen above may be among them. */
  protected readonly crew = signal<ReadonlySet<string>>(new Set());
  protected readonly date = signal('');
  protected readonly kind = signal('');
  protected readonly caseNo = signal(0);
  protected readonly time = signal('');
  protected readonly off = computed(() => {
    const stored = this.stored();
    return stored !== null && !stored.specialWork && !stored.shiftHours;
  });
  protected readonly active = computed(() =>
    this.workers()
      .filter((worker) => worker.active && !worker.erased)
      .sort((a, b) => a.displayName.localeCompare(b.displayName)),
  );
  /** The kinds of work the company records: shifts and special work are two choices. */
  protected readonly kinds = computed(() => {
    const stored = this.stored();
    return GROUPS.filter((group) =>
      group === 'hours' ? stored?.shiftHours === true : stored?.specialWork === true,
    ).map((group) => ({
      group,
      title: GROUP_TITLES[group],
      rows: SUPPLEMENTS.filter((one) => one.group === group),
    }));
  });
  protected readonly percents = computed(() => supplementOf(this.kind())?.percents ?? []);
  protected readonly hint = computed(() => {
    const one = supplementOf(this.kind());
    if (one === null) return this.i18n.t('payRecords.kindHint');
    return this.i18n.t('payRecords.kindWhole', {
      work: one.text[this.i18n.language()],
      article: supplementArticle(one),
      percent: one.percents.map((percent) => this.percentLabel(percent)).join(' / '),
    });
  });
  private readonly names = computed(
    () => new Map(this.workers().map((worker) => [worker.id, worker.displayName])),
  );
  protected readonly rows = computed((): WorkerRow[] | null => {
    const stored = this.stored();
    if (stored === null) return null;
    const { hours: all, approved } = stored;
    return [...new Set(all.map((one) => one.workerId))]
      .map((id) => {
        const own = all.filter((one) => one.workerId === id);
        return {
          id,
          name: this.nameOf(id),
          days: [...new Set(own.map((one) => one.date))].sort().map((date) => {
            const hours = own.filter((one) => one.date === date);
            const time = approvedNote(hours, approved);
            return { date, hours, notes: [...combineNotes(hours), ...(time ? [time] : [])] };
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

  protected choose(kind: string): void {
    this.kind.set(kind);
    this.caseNo.set(0);
  }

  protected noteKey(note: CombineNote | ApprovedNote): MessageKey {
    return `payRecords.note.${note}`;
  }

  protected percentLabel(percent: number): string {
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 });
    return `+${number.format(percent)}%`;
  }

  protected describe(value: SupplementHours): string {
    return this.i18n.t('payRecords.value', {
      time: hoursLabel(value.minutes),
      work: supplementOf(value.supplement)?.text[this.i18n.language()] ?? value.supplement,
      percent: this.percentLabel(supplementPercent(value)),
    });
  }

  protected dated(value: SupplementHours): string {
    return this.i18n.t('travelDays.on', {
      value: this.describe(value),
      date: this.i18n.formatLocalDate(value.date),
    });
  }

  /** Shows a month; an answer for a month that is no longer chosen is dropped. */
  protected async show(month: string): Promise<void> {
    if (!/^\d{4}-\d{2}$/.test(month)) return;
    if (month !== this.month()) this.stored.set(null);
    this.month.set(month);
    try {
      const stored = await this.api.get<Month>(`/payroll/supplement-hours?month=${month}`);
      if (this.month() === month) this.stored.set(stored);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async add(): Promise<void> {
    const worker = this.active().find((w) => w.id === this.workerId());
    if (worker === undefined || this.date() === '' || this.kind() === '') return;
    const minutes = parseTime(this.time());
    if (minutes === null) {
      this.notice.set({ text: this.i18n.t('payRecords.badTime'), error: true });
      return;
    }
    const value: SupplementHours = {
      id: crypto.randomUUID(),
      workerId: worker.id,
      date: this.date(),
      supplement: this.kind(),
      caseNo: this.caseNo(),
      minutes,
    };
    const crew = [
      worker,
      ...this.active().filter((one) => one.id !== worker.id && this.crew().has(one.id)),
    ];
    // Everything typed stays, so the next day or person takes one change.
    await this.run(value.date.slice(0, 7), async () =>
      crewNotice(
        this.i18n,
        await recordForEach(crew, 'kind-taken', ({ id }) =>
          this.api.send('POST', '/payroll/supplement-hours', {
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

  protected async remove(name: string, value: SupplementHours): Promise<void> {
    await this.run(this.month(), async () => {
      await this.api.send('DELETE', `/payroll/supplement-hours/${value.id}`);
      return {
        text: this.i18n.t('wageCategories.removed', { name, value: this.dated(value) }),
        error: false,
      };
    });
  }

  /** Builds the month's file on the device and hands it to the browser as a download. */
  protected download(): void {
    const csv = supplementCsv(
      this.stored()?.hours ?? [],
      (id) => this.nameOf(id),
      this.i18n.language(),
    );
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-supplements-${this.month()}.csv`;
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
    const restore = holdFocus(() => document.getElementById('supplement-hours-notice'));
    this.busy.set(true);
    try {
      this.notice.set(await action());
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
