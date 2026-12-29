import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Worker } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import {
  changedByWorker,
  type ChangedWeek,
  type ChangedWorker,
  type LaterChange,
} from './payroll-given-rules';

const KINDS: Readonly<Record<LaterChange, MessageKey>> = {
  'wage-category': 'payrollChanges.category',
  'travel-day': 'payrollChanges.travel',
  'supplement-hours': 'payrollChanges.supplement',
  leave: 'payrollChanges.leave',
};

/**
 * On the payroll page: weeks marked as given to payroll of which the office changed something
 * afterwards that the file also holds (BC35, BC53, ADR 0199). Nothing shows while there is none.
 */
@Component({
  selector: 'flie-payroll-changes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (rows().length > 0 || message() !== null) {
      <section class="card" aria-labelledby="payroll-changes-heading">
        <h2 id="payroll-changes-heading" tabindex="-1">{{ i18n.t('payrollChanges.title') }}</h2>
        @if (message(); as message) {
          <p
            class="notice"
            [class.notice-error]="message.error"
            [attr.role]="message.error ? 'alert' : 'status'"
          >
            {{ message.text }}
          </p>
        }
        @if (rows().length > 0) {
          <p class="small">{{ i18n.t('payrollChanges.intro') }}</p>
          <ul class="rows">
            @for (row of rows(); track row.workerId) {
              <li class="row" [attr.data-changed]="row.workerId">
                <div class="row-main">
                  <span class="row-title">{{ nameOf(row.workerId) }}</span>
                  <span class="small">{{ kindsOf(row) }}</span>
                  <span class="muted small">{{ weeksOf(row) }}</span>
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="
                      i18n.t('payrollChanges.openOne', { name: nameOf(row.workerId) })
                    "
                    (click)="weekChosen.emit(row.weeks[0]?.weekStart ?? '')"
                  >
                    {{ i18n.t('payrollChanges.open') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('payrollChanges.toldOne', { name: nameOf(row.workerId) })
                    "
                    (click)="told(row)"
                  >
                    {{ i18n.t('payrollChanges.told') }}
                  </button>
                </div>
              </li>
            }
          </ul>
        }
      </section>
    }
  `,
})
export class PayrollChanges {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** A new value reads the list again. */
  readonly refresh = input(0);
  readonly saved = output();
  readonly weekChosen = output<string>();

  private readonly weeks = signal<readonly ChangedWeek[]>([]);
  /** The moment the list was read: a change after it stays on the list. */
  private at = '';
  private readonly names = signal<ReadonlyMap<string, string>>(new Map());
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly rows = computed(() =>
    changedByWorker(this.weeks()).sort((a, b) =>
      this.nameOf(a.workerId).localeCompare(this.nameOf(b.workerId)),
    ),
  );

  constructor() {
    effect(() => {
      this.refresh();
      // The payroll file does not wait for this list, and shows without it on a failure.
      untracked(() => void this.read().catch(() => undefined));
    });
  }

  protected nameOf(workerId: string): string {
    return this.names().get(workerId) ?? this.i18n.t('wageCategories.unknownWorker');
  }

  protected kindsOf(row: ChangedWorker): string {
    return new Intl.ListFormat(this.i18n.locale()).format(
      row.kinds.map((kind) => this.i18n.t(KINDS[kind])),
    );
  }

  protected weeksOf({ weeks }: ChangedWorker): string {
    const from = this.i18n.formatLocalDate(weeks[0]?.weekStart ?? '');
    return weeks.length === 1
      ? this.i18n.t('payrollChanges.week', { from })
      : this.i18n.t('payrollChanges.weeks', {
          count: weeks.length,
          from,
          to: this.i18n.formatLocalDate(weeks.at(-1)?.weekStart ?? ''),
        });
  }

  protected async told(row: ChangedWorker): Promise<void> {
    const restore = holdFocus(() => document.getElementById('payroll-changes-heading'));
    const name = this.nameOf(row.workerId);
    this.busy.set(true);
    try {
      await this.api.send('POST', '/payroll/given', {
        given: true,
        told: this.at,
        approvals: row.weeks.map(({ workerId, weekStart, approvedAt }) => ({
          workerId,
          weekStart,
          approvedAt,
        })),
      });
      this.message.set({ text: this.i18n.t('payrollChanges.saved', { name }), error: false });
      this.weeks.update((weeks) => weeks.filter((week) => week.workerId !== row.workerId));
      this.saved.emit();
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(
          error instanceof ApiError
            ? error.reason === 'week-changed'
              ? 'payrollChanges.stale'
              : error.messageKey()
            : 'error.generic',
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
      restore();
    }
  }

  private async read(): Promise<void> {
    const { at, weeks } = await this.api.get<{ at: string; weeks: ChangedWeek[] }>(
      '/payroll/given/changes',
    );
    if (weeks.length === 0) {
      this.weeks.set([]);
      return;
    }
    const { workers } = await this.api.get<{ workers: Worker[] }>('/workers');
    this.names.set(new Map(workers.map((worker) => [worker.id, worker.displayName])));
    this.at = at;
    this.weeks.set(weeks);
  }
}
