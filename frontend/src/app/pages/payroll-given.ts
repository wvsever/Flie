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
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { GivenApproval, PayrollGiven } from './payroll-given-rules';

/**
 * Says of a payroll file's approved weeks that they were given to payroll (BC53, ADR 0199). A
 * download marks nothing: only a person knows whether the file was handed over. For one week the
 * mark is read, shown and can be taken away; after a longer file its complete weeks can be marked.
 */
@Component({
  selector: 'flie-payroll-given',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (week() !== null) {
      <h3 class="small">{{ i18n.t('payrollGiven.title') }}</h3>
      @if (marks() !== null) {
        <p class="small" data-given>
          {{
            i18n.t('payrollGiven.count', {
              given: givenCount(),
              total: approvals().length,
            })
          }}
          @if (open().length > 0 && givenCount() > 0) {
            {{ i18n.t('payrollGiven.open', { names: namesOf(open()) }) }}
          }
        </p>
        @if (changed(); as names) {
          <p class="notice" role="note" data-given-changed>
            {{ i18n.t('payrollGiven.changed', { names }) }}
          </p>
        }
      }
    }
    @if (message(); as message) {
      <p
        class="notice"
        [class.notice-error]="message.error"
        [attr.role]="message.error ? 'alert' : 'status'"
      >
        {{ message.text }}
      </p>
    }
    <div class="row-actions">
      @if (week() === null || (marks() !== null && open().length > 0)) {
        <button
          type="button"
          class="btn btn-secondary"
          [disabled]="busy() || done()"
          (click)="save(true)"
        >
          {{
            week() === null
              ? i18n.t('payrollGiven.markPeriod', { count: approvals().length })
              : i18n.t('payrollGiven.mark')
          }}
        </button>
      }
      @if (week() !== null && givenCount() > 0) {
        <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="save(false)">
          {{ i18n.t('payrollGiven.unmark') }}
        </button>
      }
    </div>
    <p class="muted small">
      {{ i18n.t(week() === null ? 'payrollGiven.periodHint' : 'payrollGiven.hint') }}
    </p>
  `,
})
export class PayrollGivenMark {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** The week shown, or null below a file of a month or a period. */
  readonly week = input.required<string | null>();
  readonly approvals = input.required<readonly GivenApproval[]>();
  readonly names = input.required<ReadonlyMap<string, string>>();
  /** A new value reads the marks again. */
  readonly refresh = input(0);
  readonly saved = output();

  protected readonly marks = signal<PayrollGiven | null>(null);
  protected readonly busy = signal(false);
  protected readonly done = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  private readonly markOf = computed(
    () => new Map((this.marks()?.weeks ?? []).map((week) => [week.workerId, week])),
  );
  protected readonly open = computed(() =>
    this.approvals().filter((one) => {
      const mark = this.markOf().get(one.workerId);
      // An approval newer than the page's is not the one that was marked.
      return mark?.approvedAt !== one.approvedAt || mark.givenAt === null;
    }),
  );
  protected readonly givenCount = computed(() => this.approvals().length - this.open().length);
  /** Given, then reopened: payroll may still hold the earlier figures. */
  protected readonly changed = computed(() =>
    (this.marks()?.weeks ?? [])
      .flatMap(({ workerId, givenAt, givenBefore }) =>
        givenAt === null && givenBefore !== null
          ? [
              `${this.nameOf(workerId)} (${this.i18n.formatDate(givenBefore, this.company.timeZone(), 'short')})`,
            ]
          : [],
      )
      .join(', '),
  );

  constructor() {
    effect(() => {
      const week = this.week();
      this.approvals();
      this.refresh();
      untracked(() => {
        this.message.set(null);
        this.done.set(false);
        this.marks.set(null);
        if (week !== null) void this.read(week);
      });
    });
  }

  private nameOf(workerId: string): string {
    return this.names().get(workerId) ?? this.i18n.t('wageCategories.unknownWorker');
  }

  protected namesOf(list: readonly GivenApproval[]): string {
    return list.map((one) => this.nameOf(one.workerId)).join(', ');
  }

  private async read(week: string): Promise<void> {
    try {
      const marks = await this.api.get<PayrollGiven>(`/payroll/given?week=${week}`);
      if (this.week() === week) this.marks.set(marks);
    } catch (error: unknown) {
      this.marks.set(null);
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(
        error instanceof ApiError
          ? error.reason === 'week-changed'
            ? 'payrollGiven.weekChanged'
            : error.messageKey()
          : 'error.generic',
      ),
      error: true,
    });
  }

  protected async save(given: boolean): Promise<void> {
    const week = this.week();
    const open = new Set(this.open());
    const approvals =
      week === null || given ? [...open] : this.approvals().filter((one) => !open.has(one));
    this.busy.set(true);
    try {
      await this.api.send('POST', '/payroll/given', { given, approvals });
      if (week !== null) await this.read(week);
      this.message.set({
        text: this.i18n.t(given ? 'payrollGiven.marked' : 'payrollGiven.unmarked'),
        error: false,
      });
      this.done.set(week === null);
      this.saved.emit();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }
}
