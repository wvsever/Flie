import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { ExpenseReceipt } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro, toRepay, type PersonToRepay } from '../shared/expense-receipts';
import { localToday } from '../shared/today';

/**
 * What the company still has to pay back per person (BC14, ADR 0037 amendment of 24 December
 * 2026), for administrators, from the approved receipts of the period shown. Flie pays nothing:
 * an administrator records the day it was done, and can clear it again. A receipt paid with the
 * company's own card is unticked, because Flie does not know how it was paid.
 */
@Component({
  selector: 'flie-receipt-repayments',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3 id="receipt-repay-heading" tabindex="-1">{{ i18n.t('expenseReceipts.repay.title') }}</h3>
    <p class="small muted">{{ i18n.t('expenseReceipts.repay.intro') }}</p>
    @if (message(); as message) {
      <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
    }
    @if (people().length > 0) {
      <div class="field">
        <label class="field-label" for="receipt-repaid-on">{{
          i18n.t('expenseReceipts.repay.day')
        }}</label>
        <input
          id="receipt-repaid-on"
          type="date"
          required
          [max]="today()"
          [value]="day()"
          (input)="day.set($any($event.target).value)"
        />
      </div>
    }
    <ul class="rows">
      @for (person of people(); track person.key) {
        <li class="row" data-repay>
          <div class="row-main">
            <span class="row-title">{{ person.name }} · {{ total(person) }}</span>
            @for (receipt of person.receipts; track receipt.id) {
              <label class="check small">
                <input
                  type="checkbox"
                  [checked]="!skipped().has(receipt.id)"
                  (change)="tick(receipt.id, $any($event.target).checked)"
                />
                <span
                  >{{ i18n.formatLocalDate(receipt.spentOn) }} · {{ euro(receipt.amountCents) }} ·
                  {{ category(receipt) }}</span
                >
              </label>
            }
          </div>
          <div class="row-actions">
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy() || chosen(person).length === 0"
              [attr.aria-label]="
                i18n.t('expenseReceipts.repay.recordFor', {
                  name: person.name,
                  amount: total(person),
                })
              "
              (click)="record(person)"
            >
              {{ i18n.t('expenseReceipts.repay.record') }}
            </button>
          </div>
        </li>
      } @empty {
        <li class="muted">{{ i18n.t('expenseReceipts.repay.none') }}</li>
      }
    </ul>
    @if (repaid().length > 0) {
      <details>
        <summary>{{ i18n.t('expenseReceipts.repay.done', { count: repaid().length }) }}</summary>
        <ul class="rows">
          @for (receipt of repaid(); track receipt.id) {
            <li class="row">
              <span class="row-main small">{{ line(receipt) }}</span>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('expenseReceipts.repay.undoFor', { receipt: line(receipt) })
                  "
                  (click)="undo(receipt)"
                >
                  {{ i18n.t('expenseReceipts.repay.undo') }}
                </button>
              </div>
            </li>
          }
        </ul>
      </details>
    }
  `,
})
export class ReceiptRepayments {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly receipts = input.required<readonly ExpenseReceipt[]>();
  /** Something was recorded: the parent reads its list again. */
  readonly changed = output();

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly day = signal(localToday(this.company.timeZone()));
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** Receipts the administrator unticked, for example paid with the company's card. */
  protected readonly skipped = signal<ReadonlySet<string>>(new Set());
  protected readonly people = computed(() => toRepay(this.receipts()));
  protected readonly repaid = computed(() =>
    this.receipts().filter((receipt) => receipt.repaidOn !== null),
  );

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected category(receipt: ExpenseReceipt): string {
    return this.i18n.t(`expenseReceipts.category.${receipt.category}` as MessageKey);
  }

  protected chosen(person: PersonToRepay): ExpenseReceipt[] {
    return person.receipts.filter((receipt) => !this.skipped().has(receipt.id));
  }

  protected total(person: PersonToRepay): string {
    return this.euro(this.chosen(person).reduce((sum, receipt) => sum + receipt.amountCents, 0));
  }

  protected line(receipt: ExpenseReceipt): string {
    return this.i18n.t('expenseReceipts.repay.line', {
      name: receipt.submitterName,
      amount: this.euro(receipt.amountCents),
      spent: this.i18n.formatLocalDate(receipt.spentOn),
      date: this.i18n.formatLocalDate(receipt.repaidOn ?? ''),
    });
  }

  protected tick(id: string, checked: boolean): void {
    const next = new Set(this.skipped());
    if (checked) next.delete(id);
    else next.add(id);
    this.skipped.set(next);
  }

  protected async record(person: PersonToRepay): Promise<void> {
    if (this.day() === '') {
      this.message.set({ text: this.i18n.t('expenseReceipts.repay.dayMissing'), error: true });
      return;
    }
    const amount = this.total(person);
    await this.send(
      this.chosen(person),
      this.day(),
      this.i18n.t('expenseReceipts.repay.recorded', { name: person.name, amount }),
    );
  }

  protected async undo(receipt: ExpenseReceipt): Promise<void> {
    await this.send([receipt], null, this.i18n.t('expenseReceipts.repay.undone'));
  }

  private async send(
    receipts: readonly ExpenseReceipt[],
    repaidOn: string | null,
    done: string,
  ): Promise<void> {
    this.busy.set(true);
    try {
      await this.api.send('POST', '/expense-receipts/repayment', {
        receiptIds: receipts.map((receipt) => receipt.id),
        repaidOn,
      });
      this.message.set({ text: done, error: false });
      // The button that was pressed goes with its row, so focus stays at this part of the page.
      document.getElementById('receipt-repay-heading')?.focus();
      this.changed.emit();
    } catch (error: unknown) {
      const early = error instanceof ApiError && error.reason === 'before-expense';
      this.message.set({
        text: this.i18n.t(
          early
            ? 'expenseReceipts.repay.beforeExpense'
            : error instanceof ApiError
              ? error.messageKey()
              : 'error.generic',
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
