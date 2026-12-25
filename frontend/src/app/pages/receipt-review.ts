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
import type {
  ExpenseCategory,
  ExpenseReceipt,
  ExpenseReceiptReview,
  ReceiptRejection,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { costByProject, formatEuro, receiptsCsv } from '../shared/expense-receipts';
import { localToday, shiftDays } from '../shared/today';
import { ReceiptRepayments } from './receipt-repayments';

const REFUSALS = ['already-decided', 'version-mismatch'];

/**
 * The invoice fields an approval sends: only those the approver changed, trimmed, blank as none.
 * The server checks them again and records each change in the approval's audit event.
 */
export function invoiceChanges(
  receipt: Pick<ExpenseReceipt, 'supplierName' | 'invoiceNumber'>,
  draft: { readonly supplierName: string; readonly invoiceNumber: string },
): { supplierName?: string | null; invoiceNumber?: string | null } {
  const typed = (text: string): string | null => (text.trim() === '' ? null : text.trim());
  const supplierName = typed(draft.supplierName);
  const invoiceNumber = typed(draft.invoiceNumber);
  return {
    ...(supplierName === receipt.supplierName ? {} : { supplierName }),
    ...(invoiceNumber === receipt.invoiceNumber ? {} : { invoiceNumber }),
  };
}

/**
 * One earlier rejection of a receipt sent again (ADR 0037 amendment), for the reviewer and the
 * worker alike: what was claimed then, and who rejected it for what reason.
 */
export function rejectionLine(i18n: I18n, rejection: ReceiptRejection): string {
  return i18n.t('expenseReceipts.history', {
    round: rejection.round,
    amount: formatEuro(rejection.amountCents, i18n.locale()),
    date: i18n.formatLocalDate(rejection.spentOn),
    site: rejection.worksiteLabel,
    name: rejection.decidedByName ?? '',
    reason: rejection.reason,
  });
}

/** The supplier and invoice number as typed in the review, before they are sent. */
interface InvoiceDraft {
  readonly supplierName: string;
  readonly invoiceNumber: string;
}

/**
 * Receipts to decide and account for (BC14, ADR 0037), for supervisors and administrators: every
 * receipt waiting on their sites, and the decided ones paid in the period. The photo is fetched
 * only when asked for. A rejection needs a reason, which the worker sees. The approver may fill in
 * or correct the supplier and invoice number at approval (ADR 0037 amendment of 6 December 2026);
 * only what changed is sent and the server audits it. The cost per project and the accountant's
 * CSV file are made here from the approved receipts the server returned.
 */
@Component({
  selector: 'flie-receipt-review',
  imports: [ReceiptRepayments, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .receipt-image {
      display: block;
      max-width: min(100%, 24rem);
      max-height: 32rem;
      margin: 0.5rem 0;
      border-radius: 8px;
    }
    /* Alone under the download button, so it needs a touch size and room of its own. */
    [data-invoice-export] {
      display: inline-block;
      margin-top: 0.5rem;
      padding: 0.25rem 0;
    }
    .totals {
      list-style: none;
      padding: 0;
      margin: 0 0 0.75rem;
    }
  `,
  template: `
    <section class="card" aria-labelledby="receipt-review-heading">
      <h2 id="receipt-review-heading">{{ i18n.t('expenseReceipts.reviewTitle') }}</h2>
      <form class="form" (submit)="load($event)">
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="receipt-from">{{
              i18n.t('expenseReceipts.from')
            }}</label>
            <input
              id="receipt-from"
              type="date"
              required
              [value]="from()"
              (input)="from.set(value($event))"
            />
          </div>
          <div class="field grow">
            <label class="field-label" for="receipt-to">{{ i18n.t('expenseReceipts.to') }}</label>
            <input
              id="receipt-to"
              type="date"
              required
              [min]="from()"
              [value]="to()"
              (input)="to.set(value($event))"
            />
          </div>
        </div>
        <div class="row-actions">
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('expenseReceipts.show') }}
          </button>
          <button
            id="receipt-download"
            type="button"
            class="btn btn-secondary"
            [disabled]="busy() || approvedCount() === 0"
            (click)="download()"
          >
            {{ i18n.t('expenseReceipts.download') }}
          </button>
        </div>
      </form>
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
      @if (admin()) {
        <!-- The invoices for a period with their files, for an inspector (ADR 0045 amendment). -->
        <p>
          <a routerLink="/settings/invoices" data-invoice-export>{{
            i18n.t('expenseReceipts.invoiceExport')
          }}</a>
        </p>
      }

      <h3>{{ i18n.t('expenseReceipts.costs') }}</h3>
      @if (costs().length === 0) {
        <p class="muted">{{ i18n.t('expenseReceipts.noCosts') }}</p>
      } @else {
        <ul class="totals">
          @for (cost of costs(); track cost.projectId) {
            <li>
              {{ cost.projectLabel ?? i18n.t('expenseReceipts.noProject') }}:
              <strong>{{ euro(cost.cents) }}</strong>
              ({{ i18n.t('expenseReceipts.approvedCount', { count: cost.count }) }})
            </li>
          }
        </ul>
      }

      <h3>{{ i18n.t('expenseReceipts.toDecide', { count: waiting().length }) }}</h3>
      <ul class="rows">
        @for (receipt of waiting(); track receipt.id) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">
                {{ receipt.submitterName }} · {{ euro(receipt.amountCents) }} ·
                {{ i18n.t(categoryKey(receipt.category)) }}
              </span>
              <span class="row-meta">
                {{ i18n.formatLocalDate(receipt.spentOn) }} · {{ receipt.worksiteLabel }}
                @if (receipt.workOrderTitle) {
                  · {{ receipt.workOrderTitle }}
                }
                @if (receipt.note) {
                  · {{ receipt.note }}
                }
              </span>
              @if (!receipt.mine || admin()) {
                <!-- Only where this reader may approve: the fields go with the approval. -->
                <div class="form-row" data-invoice-fields>
                  <div class="field grow">
                    <label class="field-label" [for]="'supplier-' + receipt.id">{{
                      i18n.t('expenseReceipts.supplier')
                    }}</label>
                    <input
                      [id]="'supplier-' + receipt.id"
                      maxlength="120"
                      autocomplete="off"
                      [value]="draft(receipt).supplierName"
                      (input)="edit(receipt, 'supplierName', value($event))"
                    />
                  </div>
                  <div class="field grow">
                    <label class="field-label" [for]="'invoice-' + receipt.id">{{
                      i18n.t('expenseReceipts.invoiceNumber')
                    }}</label>
                    <input
                      [id]="'invoice-' + receipt.id"
                      maxlength="60"
                      autocomplete="off"
                      [value]="draft(receipt).invoiceNumber"
                      (input)="edit(receipt, 'invoiceNumber', value($event))"
                    />
                  </div>
                </div>
              } @else if (invoiceLine(receipt); as line) {
                <span class="row-meta">{{ line }}</span>
              }
              @if (receipt.submittedAt) {
                <span class="row-meta">
                  {{ i18n.t('expenseReceipts.sentAt', { date: sentOn(receipt.submittedAt) }) }}
                  @if (receipt.rejections.length > 0) {
                    · <span class="badge">{{ i18n.t('expenseReceipts.resubmitted') }}</span>
                  }
                </span>
              }
              @for (rejection of receipt.rejections; track rejection.round) {
                <span class="row-meta">{{ history(rejection) }}</span>
              }
              @if (shown() === receipt.id) {
                <img
                  class="receipt-image"
                  [src]="imageUrl(receipt)"
                  [alt]="i18n.t('expenseReceipts.imageAlt', { name: receipt.submitterName })"
                />
              }
              @if (rejecting() === receipt.id) {
                <div class="field">
                  <label class="field-label" [for]="'reject-' + receipt.id">{{
                    i18n.t('expenseReceipts.rejectReason')
                  }}</label>
                  <input
                    [id]="'reject-' + receipt.id"
                    maxlength="300"
                    [value]="reason()"
                    (input)="reason.set(value($event))"
                  />
                </div>
              }
            </div>
            <div class="row-actions">
              @if (receipt.hasImage) {
                <button type="button" class="btn btn-secondary" (click)="toggleImage(receipt)">
                  {{
                    i18n.t(
                      shown() === receipt.id
                        ? 'expenseReceipts.hideImage'
                        : 'expenseReceipts.showImage'
                    )
                  }}
                </button>
              }
              @if (!receipt.mine || admin()) {
                @if (rejecting() === receipt.id) {
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="busy()"
                    (click)="decide(receipt, 'reject')"
                  >
                    {{ i18n.t('expenseReceipts.confirmReject') }}
                  </button>
                } @else {
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="busy()"
                    (click)="decide(receipt, 'approve')"
                  >
                    {{ i18n.t('expenseReceipts.approve') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    (click)="startReject(receipt)"
                  >
                    {{ i18n.t('expenseReceipts.reject') }}
                  </button>
                }
              }
            </div>
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('expenseReceipts.nothingToDecide') }}</li>
        }
      </ul>

      @if (admin() && list() !== null) {
        <flie-receipt-repayments [receipts]="receipts()" (changed)="load()" />
      }

      <h3>{{ i18n.t('expenseReceipts.decided') }}</h3>
      <ul class="rows">
        @for (receipt of decided(); track receipt.id) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">
                {{ i18n.formatLocalDate(receipt.spentOn) }} · {{ receipt.submitterName }} ·
                {{ euro(receipt.amountCents) }}
              </span>
              <span class="row-meta">
                <span class="badge">{{ i18n.t(stateKey(receipt.state)) }}</span>
                {{ receipt.projectLabel ?? i18n.t('expenseReceipts.noProject') }} ·
                {{ receipt.worksiteLabel }}
                @if (invoiceLine(receipt); as line) {
                  · {{ line }}
                }
                @if (receipt.state === 'rejected') {
                  ·
                  {{
                    i18n.t('expenseReceipts.reasonWas', { reason: receipt.decisionReason ?? '' })
                  }}
                }
              </span>
            </div>
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('expenseReceipts.noneDecided') }}</li>
        }
      </ul>
      @if (list()?.complete === false) {
        <p class="notice">{{ i18n.t('expenseReceipts.incomplete') }}</p>
      }
    </section>
  `,
})
export class ReceiptReview implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly session = inject(Session);

  protected readonly from = signal(shiftDays(localToday(this.company.timeZone()), -30));
  protected readonly to = signal(localToday(this.company.timeZone()));
  protected readonly list = signal<ExpenseReceiptReview | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly shown = signal<string | null>(null);
  protected readonly rejecting = signal<string | null>(null);
  protected readonly reason = signal('');
  /** Supplier and invoice number typed per waiting receipt, until it is decided. */
  private readonly drafts = signal<ReadonlyMap<string, InvoiceDraft>>(new Map());
  protected readonly admin = computed(() => this.session.isAdmin());

  protected readonly receipts = computed(() => this.list()?.receipts ?? []);
  protected readonly waiting = computed(() =>
    this.receipts().filter((receipt) => receipt.state === 'submitted'),
  );
  protected readonly decided = computed(() =>
    this.receipts().filter((receipt) => receipt.state !== 'submitted'),
  );
  protected readonly costs = computed(() => costByProject(this.receipts()));
  protected readonly approvedCount = computed(
    () => this.receipts().filter((receipt) => receipt.state === 'approved').length,
  );

  ngOnInit(): void {
    void this.load();
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected categoryKey(category: ExpenseCategory): MessageKey {
    return `expenseReceipts.category.${category}` as MessageKey;
  }

  protected stateKey(state: ExpenseReceipt['state']): MessageKey {
    return `expenseReceipts.state.${state}` as MessageKey;
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected sentOn(iso: string): string {
    return this.i18n.formatDate(iso, this.company.timeZone(), 'short');
  }

  protected history(rejection: ReceiptRejection): string {
    return rejectionLine(this.i18n, rejection);
  }

  /** What the review shows in the two fields: what was typed here, else the receipt's own. */
  protected draft(receipt: ExpenseReceipt): InvoiceDraft {
    return (
      this.drafts().get(receipt.id) ?? {
        supplierName: receipt.supplierName ?? '',
        invoiceNumber: receipt.invoiceNumber ?? '',
      }
    );
  }

  protected edit(receipt: ExpenseReceipt, field: keyof InvoiceDraft, text: string): void {
    const next = new Map(this.drafts());
    next.set(receipt.id, { ...this.draft(receipt), [field]: text });
    this.drafts.set(next);
  }

  /** The supplier and invoice number of a decided receipt, when it has them. */
  protected invoiceLine(receipt: ExpenseReceipt): string {
    return [receipt.supplierName, receipt.invoiceNumber]
      .filter((part): part is string => part !== null && part !== '')
      .join(' · ');
  }

  protected imageUrl(receipt: ExpenseReceipt): string {
    return `/api/v1/expense-receipts/${receipt.id}/image`;
  }

  async load(event?: Event): Promise<void> {
    event?.preventDefault();
    this.busy.set(true);
    try {
      this.list.set(
        await this.api.get<ExpenseReceiptReview>(
          `/expense-receipts?from=${this.from()}&to=${this.to()}`,
        ),
      );
      if (event !== undefined) this.message.set(null);
    } catch (error: unknown) {
      this.message.set({ text: this.failure(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  protected toggleImage(receipt: ExpenseReceipt): void {
    this.shown.set(this.shown() === receipt.id ? null : receipt.id);
  }

  protected startReject(receipt: ExpenseReceipt): void {
    this.rejecting.set(receipt.id);
    this.reason.set('');
  }

  protected async decide(receipt: ExpenseReceipt, decision: 'approve' | 'reject'): Promise<void> {
    const reason = this.reason().trim();
    if (decision === 'reject' && reason === '') {
      this.message.set({ text: this.i18n.t('expenseReceipts.reasonMissing'), error: true });
      return;
    }
    this.busy.set(true);
    try {
      await this.api.send('POST', `/expense-receipts/${receipt.id}/decision`, {
        decision,
        version: receipt.version,
        ...(decision === 'reject' ? { reason } : invoiceChanges(receipt, this.draft(receipt))),
      });
      this.rejecting.set(null);
      const left = new Map(this.drafts());
      left.delete(receipt.id);
      this.drafts.set(left);
      this.message.set({
        text: this.i18n.t(
          decision === 'approve' ? 'expenseReceipts.approved' : 'expenseReceipts.rejected',
          { name: receipt.submitterName },
        ),
        error: false,
      });
      await this.load();
    } catch (error: unknown) {
      this.message.set({ text: this.failure(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  /** Builds the accountant's CSV file on the device: approved receipts only. */
  protected download(): void {
    const list = this.list();
    if (list === null) return;
    const blob = new Blob([receiptsCsv(list.receipts, location.origin)], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-expenses-${list.from}-${list.to}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    this.message.set({ text: this.i18n.t('expenseReceipts.downloaded'), error: false });
  }

  private failure(error: unknown): string {
    if (error instanceof ApiError && error.reason !== null && REFUSALS.includes(error.reason))
      return this.i18n.t(`expenseReceipts.refused.${error.reason}` as MessageKey);
    return this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic');
  }
}
