import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { InvoicePrefills } from '../shared/payment-prefill';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday } from '../shared/today';
import { paymentAdvice, type AdviceKind } from './payment-advice-rules';
import {
  askedCents,
  groupOf,
  GROUPS,
  payNowCents,
  SETTLEMENT_REFUSALS,
  sourcesFor,
  type FiledInvoice,
  type Group,
  type ListedSettlement,
  type PayableDocument,
  type Source,
  type ToPay,
} from './supplier-to-pay-rules';
import { BankruptcyWarning, readBankruptParties, type BankruptParties } from './bankruptcy-warning';
import { HeldBackNote } from './held-back-note';
import { OpenCreditNote } from './open-credit-note';
import { ReceiptMatchNote } from './receipt-match';
import type { WithholdingListing } from './withholding-check-rules';

/**
 * Supplier invoices to pay this week (BC70, ADR 0135), for administrators: what is still open by
 * due day, the withholding check beside it, and which payment settled which invoice. Flie pays
 * nothing and never says that a payment may be made; a payment file has its own page (ADR 0179).
 */
@Component({
  selector: 'flie-supplier-to-pay',
  imports: [BankruptcyWarning, HeldBackNote, OpenCreditNote, ReceiptMatchNote, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
    .panel {
      flex: 1 1 100%;
      min-width: 0;
    }
    .amount {
      font-variant-numeric: tabular-nums;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('toPay.title') }}</h1>
        <p class="muted">{{ i18n.t('toPay.hint') }}</p>
        <p>
          <a routerLink="/withholding-checks/supplier-invoices">{{
            i18n.t('supplierInvoices.title')
          }}</a>
          ·
          <a routerLink="/withholding-checks/supplier-invoices/answers">{{
            i18n.t('contest.listTitle')
          }}</a>
        </p>
      </header>
      <p class="notice small" role="note">{{ i18n.t('toPay.never') }}</p>
      <p>
        <a
          class="btn btn-secondary"
          routerLink="/withholding-checks/supplier-invoices/payment-file"
          >{{ i18n.t('paymentFile.title') }}</a
        >
        <a class="btn btn-secondary" routerLink="/withholding-checks/supplier-invoices/bank-file">{{
          i18n.t('bankPaid.title')
        }}</a>
      </p>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (bankrupt() === 'failed') {
        <p class="notice small" role="note">{{ i18n.t('bankruptcy.warningFailedAll') }}</p>
      }
      @if (listed()?.truncated) {
        <p class="notice small" role="note">{{ i18n.t('supplierInvoices.truncated') }}</p>
      }
      @for (group of groups(); track group.name) {
        <section
          class="card"
          [attr.aria-labelledby]="'group-' + group.name"
          [attr.data-group]="group.name"
        >
          <h2 [id]="'group-' + group.name">{{ i18n.t(groupKey(group.name)) }}</h2>
          @if (group.name !== 'settled') {
            <p class="amount">{{ i18n.t('toPay.total', { amount: euro(group.cents) }) }}</p>
          }
          @if (group.name === 'no-day') {
            <p class="muted small">{{ i18n.t('toPay.noDayHint') }}</p>
          }
          <ul class="rows">
            @for (item of group.items; track item.id) {
              <li class="row" [attr.data-invoice]="item.number">
                <div class="row-main">
                  <span class="row-title">
                    {{ item.supplierName }} · {{ item.number }}
                    @if (item.openCents > 0) {
                      <span
                        class="badge"
                        [attr.data-status]="group.name === 'overdue' ? 'expired' : 'pending'"
                        >{{ i18n.t('toPay.stillOpen', { amount: euro(item.openCents) }) }}</span
                      >
                    }
                  </span>
                  <span class="row-meta">{{ meta(item) }}</span>
                  @if (item.kind === 'invoice' && item.openCents > 0) {
                    @if (item.approval === 'open') {
                      <span class="small">{{ i18n.t('toPay.notApproved') }}</span>
                    }
                    @if (known().has(item.companyNumber)) {
                      @for (line of advice(item); track line.kind) {
                        <span class="small" [attr.data-advice]="line.kind">{{ line.text }}</span>
                      }
                    } @else {
                      <span class="small">{{ i18n.t('supplierInvoices.notKnown') }}</span>
                    }
                  }
                  @if (item.openCents > 0) {
                    <flie-bankruptcy-warning
                      [side]="item.kind === 'invoice' ? 'pay' : 'collect'"
                      [companyNumber]="item.companyNumber"
                      [name]="item.supplierName"
                      [known]="bankruptList()"
                    />
                  }
                  <flie-held-back-note [invoice]="item" />
                  <flie-open-credit-note [invoice]="item" [all]="listed()" />
                  <flie-receipt-match [invoiceId]="item.id" [matches]="listed()?.receipts" />
                  @if (item.openCents > 0) {
                    @for (one of filedOf(item); track one.fileId) {
                      <span class="small" data-filed>{{
                        i18n.t('paymentFile.filed', {
                          day: i18n.formatLocalDate(one.payOn),
                          amount: euro(one.amountCents),
                        })
                      }}</span>
                    }
                  }
                  @for (link of settlementsOf(item); track link.id) {
                    <span class="small" data-settlement>
                      {{ settlementText(link) }}
                      <button
                        type="button"
                        class="link-button"
                        [disabled]="busy()"
                        [attr.aria-label]="
                          i18n.t('toPay.undoNamed', { link: settlementText(link) })
                        "
                        (click)="undo(link)"
                      >
                        {{ i18n.t('toPay.undo') }}
                      </button>
                    </span>
                  }
                </div>
                @if (item.openCents > 0) {
                  <div class="row-actions">
                    @if (item.kind === 'invoice' && known().has(item.companyNumber)) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [attr.aria-label]="
                          i18n.t('supplierInvoices.payNamed', { number: item.number })
                        "
                        (click)="before(item)"
                      >
                        {{ i18n.t('supplierInvoices.pay') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-expanded]="opened() === item.id"
                      [attr.aria-label]="i18n.t(own(item, 'paidNamed'), { number: item.number })"
                      (click)="toggle(item)"
                    >
                      {{ i18n.t(own(item, 'paid')) }}
                    </button>
                  </div>
                }
                @if (opened() === item.id) {
                  <div class="panel">
                    <form class="form" (submit)="settle($event, item)">
                      @if (item.kind === 'invoice') {
                        <div class="field">
                          <label class="field-label" for="settle-source">{{
                            i18n.t('toPay.source')
                          }}</label>
                          <select id="settle-source" (change)="pick($any($event.target).value)">
                            @for (option of sources(); track option.value) {
                              <option
                                [value]="option.value"
                                [selected]="option.value === source()?.value"
                              >
                                {{ sourceText(option) }}
                              </option>
                            }
                          </select>
                        </div>
                      }
                      <div class="form-row">
                        @if (source()?.value === 'day') {
                          <div class="field grow">
                            <label class="field-label" for="settle-day">{{
                              i18n.t(own(item, 'paidOn'))
                            }}</label>
                            <input
                              id="settle-day"
                              type="date"
                              required
                              [max]="today()"
                              [value]="day()"
                              (input)="change(day, $any($event.target).value)"
                            />
                          </div>
                        }
                        <div class="field grow">
                          <label class="field-label" for="settle-amount">{{
                            i18n.t(own(item, 'amount'))
                          }}</label>
                          <input
                            id="settle-amount"
                            inputmode="decimal"
                            autocomplete="off"
                            required
                            aria-describedby="settle-amount-hint"
                            [value]="amount()"
                            (input)="change(amount, $any($event.target).value)"
                          />
                          <span id="settle-amount-hint" class="muted small">{{
                            i18n.t(own(item, 'amountHint'))
                          }}</span>
                        </div>
                      </div>
                      <button
                        type="submit"
                        class="btn btn-primary"
                        [disabled]="busy() || !complete()"
                      >
                        {{ i18n.t(own(item, 'save')) }}
                      </button>
                    </form>
                  </div>
                }
              </li>
            }
          </ul>
        </section>
      } @empty {
        @if (listed() !== null) {
          <p class="muted">{{ i18n.t('toPay.none') }}</p>
        }
      }
    </div>
  `,
})
export class SupplierToPay implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly router = inject(Router);
  private readonly prefills = inject(InvoicePrefills);

  /** Null until the server answered. */
  protected readonly listed = signal<ToPay | null>(null);
  private readonly checks = signal<WithholdingListing | null>(null);
  /** Read once for the whole list; a failure is said once, above it. */
  protected readonly bankrupt = signal<BankruptParties | null>(null);
  protected readonly bankruptList = computed(() => {
    const parties = this.bankrupt();
    return parties === 'failed' ? [] : parties;
  });
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly opened = signal<string | null>(null);
  private readonly picked = signal('');
  protected readonly day = signal('');
  protected readonly amount = signal('');
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** Kept until the link is saved or edited, so sending the same one again adds it once. */
  private sendId: string = crypto.randomUUID();

  /** Companies in a project's chain or checked before; others have no check to show. */
  protected readonly known = computed(
    () =>
      new Set([
        ...(this.checks()?.counterparties ?? []).map(({ companyNumber }) => companyNumber),
        ...(this.checks()?.checks ?? []).map(({ companyNumber }) => companyNumber),
      ]),
  );
  protected readonly groups = computed(() => {
    const today = this.today();
    const documents = this.listed()?.documents ?? [];
    return GROUPS.map((name) => {
      const items = documents
        .filter((item) => groupOf(item, today) === name)
        .sort((a, b) => (name === 'settled' ? 0 : (a.dueOn ?? '').localeCompare(b.dueOn ?? '')));
      // Held and disputed money and credit notes have their own total; elsewhere it is what is asked now.
      const cents = (item: PayableDocument): number =>
        ['held', 'disputed', 'credit'].includes(name) ? item.openCents : askedCents(item);
      return { name, items, cents: items.reduce((sum, item) => sum + cents(item), 0) };
    }).filter((group) => group.items.length > 0);
  });
  protected readonly sources = computed((): Source[] => {
    const all = this.listed();
    const item = all?.documents.find(({ id }) => id === this.opened());
    return all === null || item === undefined ? [] : sourcesFor(item, all);
  });
  protected readonly source = computed(
    () =>
      this.sources().find(({ value }) => value === this.picked()) ?? this.sources().at(0) ?? null,
  );
  protected readonly complete = computed(
    () =>
      (parseAmountCents(this.amount()) ?? 0) > 0 &&
      (this.source()?.value !== 'day' || this.day() !== ''),
  );

  ngOnInit(): void {
    void readBankruptParties(this.api).then((parties) => {
      this.bankrupt.set(parties);
    });
    void this.run(async () => {
      this.checks.set(await this.api.get<WithholdingListing>('/withholding-checks'));
    });
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  protected groupKey(group: Group): MessageKey {
    return `toPay.group.${group}`;
  }
  /** The form says other things of a credit note, which the supplier paid back. */
  protected own(
    { kind }: PayableDocument,
    name: 'paid' | 'paidNamed' | 'paidOn' | 'amount' | 'amountHint' | 'save',
  ): MessageKey {
    return kind === 'invoice' ? `toPay.${name}` : `toPay.refund.${name}`;
  }
  /** What the office knows when it would pay today. */
  protected advice(item: PayableDocument): readonly { kind: AdviceKind; text: string }[] {
    const checks = this.checks();
    if (checks === null) return [];
    const { lines, laterCount } = paymentAdvice(
      checks.checks,
      item.companyNumber,
      this.today(),
      checks.staleAfterDays,
      this.company.timeZone(),
    );
    return lines.map(({ kind }) => ({
      kind,
      text: this.i18n.t(kind === 'obligation' ? 'toPay.obligation' : `paymentAdvice.line.${kind}`, {
        days: checks.staleAfterDays,
        count: laterCount,
      }),
    }));
  }

  protected meta(item: PayableDocument): string {
    return [
      this.i18n.t(`supplierInvoices.kind.${item.kind}`),
      this.i18n.formatLocalDate(item.issuedOn),
      item.dueOn === null
        ? ''
        : this.i18n.t('supplierInvoices.due', { day: this.i18n.formatLocalDate(item.dueOn) }),
      this.i18n.t('toPay.gross', { amount: this.euro(item.netCents + item.vatCents) }),
      this.checks()?.projects.find(({ id }) => id === item.projectId)?.label ?? '',
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected settlementsOf(item: PayableDocument): readonly ListedSettlement[] {
    return (this.listed()?.settlements ?? []).filter(({ invoiceId }) => invoiceId === item.id);
  }

  protected filedOf(item: PayableDocument): readonly FiledInvoice[] {
    return (this.listed()?.filed ?? []).filter(({ invoiceId }) => invoiceId === item.id);
  }

  protected settlementText(link: ListedSettlement): string {
    const params = {
      amount: this.euro(link.amountCents),
      day: this.i18n.formatLocalDate(link.on),
      number: this.listed()?.documents.find(({ id }) => id === link.creditNoteId)?.number ?? '–',
    };
    if (link.cancelled) return this.i18n.t('toPay.by.cancelled', params);
    if (link.creditNoteId !== null) return this.i18n.t('toPay.by.credit', params);
    const settled = this.listed()?.documents.find(({ id }) => id === link.invoiceId);
    if (settled?.kind === 'credit-note') return this.i18n.t('toPay.by.refund', params);
    return this.i18n.t(link.paymentId === null ? 'toPay.by.day' : 'toPay.by.payment', params);
  }

  protected sourceText({ payment, creditNote }: Source): string {
    if (payment !== null)
      return [
        this.i18n.t('toPay.source.payment', {
          day: this.i18n.formatLocalDate(payment.paidOn),
          amount: this.euro(payment.leftCents),
        }),
        payment.invoiceReference ?? '',
      ]
        .filter((part) => part !== '')
        .join(' · ');
    return creditNote === null
      ? this.i18n.t('toPay.source.day')
      : this.i18n.t('toPay.source.credit', {
          number: creditNote.number,
          amount: this.euro(creditNote.openCents),
        });
  }

  protected change(field: { set(value: string): void }, value: string): void {
    this.sendId = crypto.randomUUID();
    field.set(value);
  }

  protected toggle(item: PayableDocument): void {
    this.message.set(null);
    this.opened.update((id) => (id === item.id ? null : item.id));
    this.day.set(this.today());
    this.pick('');
  }

  protected pick(value: string): void {
    this.change(this.picked, value);
    const cents = this.source()?.cents;
    this.amount.set(cents === undefined ? '' : amountText(cents));
  }

  /** Opens "Before a payment" with this invoice, where the check and the payment are recorded. */
  protected before(item: PayableDocument): void {
    this.prefills.put({ ...item, payCents: payNowCents(item) });
    void this.router.navigate(['/withholding-checks/before-payment'], {
      queryParams: { number: item.companyNumber },
    });
  }

  protected async settle(event: Event, item: PayableDocument): Promise<void> {
    event.preventDefault();
    const source = this.source();
    if (source === null) return;
    await this.run(async () => {
      await this.api.send('POST', `/supplier-invoices/${item.id}/settlements`, {
        id: this.sendId,
        paymentId: source.payment?.paymentId ?? null,
        creditNoteId: source.creditNote?.id ?? null,
        paidOn: source.value === 'day' ? this.day() : null,
        amountCents: parseAmountCents(this.amount()),
      });
      this.opened.set(null);
      this.message.set({
        text: this.i18n.t(item.kind === 'invoice' ? 'toPay.saved' : 'toPay.refund.saved'),
        error: false,
      });
    });
  }

  protected async undo(link: ListedSettlement): Promise<void> {
    if (!window.confirm(this.i18n.t('toPay.confirmUndo', { link: this.settlementText(link) })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/supplier-invoice-settlements/${link.id}`);
      this.message.set({ text: this.i18n.t('toPay.undone'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      this.listed.set(await this.api.get<ToPay>('/supplier-invoices-to-pay'));
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? (error.reason ?? '') : '';
      this.message.set({
        text: this.i18n.t(
          SETTLEMENT_REFUSALS.has(reason)
            ? (`toPay.error.${reason}` as MessageKey)
            : 'toPay.failed',
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
