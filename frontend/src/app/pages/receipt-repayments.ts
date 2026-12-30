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
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { ExpenseReceipt } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro, toRepay, type PersonToRepay } from '../shared/expense-receipts';
import { localToday } from '../shared/today';

interface ReceiptsToRepay {
  readonly complete: boolean;
  readonly receipts: readonly ExpenseReceipt[];
  /** Absent in an answer from before it. */
  readonly invoices?: readonly {
    readonly receiptId: string;
    readonly supplierName: string;
    readonly number: string;
    readonly issuedOn: string;
    readonly amountCents: number;
  }[];
}

/**
 * What the company still has to pay back per person (BC14, ADR 0037 amendments of 24 and 26
 * December 2026), for administrators, whatever the day of the expense. Flie pays nothing: an
 * administrator records the day it was done, or that the company paid it itself, and can clear
 * that again below, where the receipts of the period shown are listed.
 */
@Component({
  selector: 'flie-receipt-repayments',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3 id="receipt-repay-heading" tabindex="-1">{{ i18n.t('expenseReceipts.repay.title') }}</h3>
    <p class="small muted">{{ i18n.t('expenseReceipts.repay.intro') }}</p>
    <p class="small">
      <a routerLink="/withholding-checks/supplier-invoices/bank-file">{{
        i18n.t('expenseReceipts.repay.bankFile')
      }}</a>
    </p>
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
                  [attr.aria-describedby]="
                    invoicesLike(receipt).length > 0 ? 'receipt-invoice-' + receipt.id : null
                  "
                  [checked]="!skipped().has(receipt.id)"
                  (change)="tick(receipt.id, $any($event.target).checked)"
                />
                <span
                  >{{ i18n.formatLocalDate(receipt.spentOn) }} · {{ euro(receipt.amountCents) }} ·
                  {{ category(receipt) }}</span
                >
              </label>
              @if (invoicesLike(receipt); as alike) {
                @if (alike.length > 0) {
                  <span class="small" data-receipt-invoice [id]="'receipt-invoice-' + receipt.id">{{
                    alike.join(' ')
                  }}</span>
                }
              }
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
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy() || chosen(person).length === 0"
              [attr.aria-label]="
                i18n.t('expenseReceipts.repay.notNeededFor', {
                  name: person.name,
                  amount: total(person),
                })
              "
              (click)="skip(person)"
            >
              {{ i18n.t('expenseReceipts.repay.notNeeded') }}
            </button>
          </div>
        </li>
      } @empty {
        @if (open() !== null) {
          <li class="muted">{{ i18n.t('expenseReceipts.repay.none') }}</li>
        }
      }
    </ul>
    @if (open()?.complete === false) {
      <p class="notice">{{ i18n.t('expenseReceipts.repay.more') }}</p>
    }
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
  /** The receipts of the period shown; a new list also means that one may have been approved. */
  readonly receipts = input.required<readonly ExpenseReceipt[]>();
  /** Something was recorded: the parent reads its list again. */
  readonly changed = output();

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly day = signal(localToday(this.company.timeZone()));
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly open = signal<ReceiptsToRepay | null>(null);
  /** Receipts the administrator unticked, until something is recorded. */
  protected readonly skipped = signal<ReadonlySet<string>>(new Set());
  protected readonly people = computed(() => toRepay(this.open()?.receipts ?? []));
  protected readonly repaid = computed(() =>
    this.receipts().filter((receipt) => receipt.repaidOn !== null || receipt.repaymentNotNeeded),
  );

  constructor() {
    effect(() => {
      this.receipts();
      untracked(() => void this.load());
    });
  }

  private async load(): Promise<void> {
    try {
      this.open.set(await this.api.get<ReceiptsToRepay>('/expense-receipts/repayment'));
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    }
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected category(receipt: ExpenseReceipt): string {
    return this.i18n.t(`expenseReceipts.category.${receipt.category}` as MessageKey);
  }

  /** Invoices that look like the same purchase, so that the office checks first (ADR 0135). */
  protected invoicesLike({ id }: ExpenseReceipt): string[] {
    return (this.open()?.invoices ?? [])
      .filter(({ receiptId }) => receiptId === id)
      .map(({ supplierName, number, issuedOn, amountCents }) =>
        this.i18n.t('expenseReceipts.repay.invoice', {
          supplier: supplierName,
          number,
          day: this.i18n.formatLocalDate(issuedOn),
          amount: this.euro(amountCents),
        }),
      );
  }

  protected chosen(person: PersonToRepay): ExpenseReceipt[] {
    return person.receipts.filter((receipt) => !this.skipped().has(receipt.id));
  }

  protected total(person: PersonToRepay): string {
    return this.euro(this.chosen(person).reduce((sum, receipt) => sum + receipt.amountCents, 0));
  }

  protected line(receipt: ExpenseReceipt): string {
    const facts = {
      name: receipt.submitterName,
      amount: this.euro(receipt.amountCents),
      spent: this.i18n.formatLocalDate(receipt.spentOn),
    };
    return receipt.repaidOn === null
      ? this.i18n.t('expenseReceipts.repay.lineNotNeeded', facts)
      : this.i18n.t('expenseReceipts.repay.line', {
          ...facts,
          date: this.i18n.formatLocalDate(receipt.repaidOn),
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
      { repaidOn: this.day() },
      this.i18n.t('expenseReceipts.repay.recorded', { name: person.name, amount }),
    );
  }

  protected async skip(person: PersonToRepay): Promise<void> {
    const amount = this.total(person);
    await this.send(
      this.chosen(person),
      { repaidOn: null, notNeeded: true },
      this.i18n.t('expenseReceipts.repay.skipped', { name: person.name, amount }),
    );
  }

  protected async undo(receipt: ExpenseReceipt): Promise<void> {
    await this.send([receipt], { repaidOn: null }, this.i18n.t('expenseReceipts.repay.undone'));
  }

  private async send(
    receipts: readonly ExpenseReceipt[],
    repayment: { readonly repaidOn: string | null; readonly notNeeded?: true },
    done: string,
  ): Promise<void> {
    this.busy.set(true);
    try {
      await this.api.send('POST', '/expense-receipts/repayment', {
        receiptIds: receipts.map((receipt) => receipt.id),
        ...repayment,
      });
      this.skipped.set(new Set());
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
