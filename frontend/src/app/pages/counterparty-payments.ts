import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { PaymentDrafts, type WithheldAmounts } from '../shared/payment-draft';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday } from '../shared/today';
import { formatCompanyNumber } from './chain';
import {
  checkFindings,
  paymentKeptUntil,
  payments,
  paymentsCsv,
  type Payment,
  type PaymentEntry,
  type PaymentListing,
} from './counterparty-payment-rules';
import { isDay, type AdviceKind } from './payment-advice-rules';
import { PaymentInvoices } from './payment-invoices';
import type { ToPay } from './supplier-to-pay-rules';
import {
  counterpartyLines,
  readCompanyNumber,
  type CheckOutcome,
  type WithholdingListing,
} from './withholding-check-rules';

/** The three debts the official service can show, in the order of the proposal. */
const DEBTS = ['rsz', 'tax', 'rsvz'] as const;
type Debt = (typeof DEBTS)[number];
type DebtTexts = Readonly<Record<Debt, string>>;
const NO_TEXTS: DebtTexts = { rsz: '', tax: '', rsvz: '' };

/** Refusals the server explains; its check is the one that counts. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'paidOn:future': 'payments.future',
  'amountCents:range': 'payments.badAmount',
};

/**
 * Payments to counterparties recorded by hand (BC3, ADR 0053 amendment; administrators). The
 * office records what it paid; each payment keeps the withholding check that counted on its day.
 * A mistake is corrected by a new entry. One company's payments can be downloaded, and deleted
 * before their period ends when a person asks for erasure. Flie pays nothing and blocks nothing.
 */
@Component({
  selector: 'flie-counterparty-payments',
  imports: [PaymentInvoices, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .payments {
      display: grid;
      gap: 0.75rem;
      margin: 0 0 1rem;
      padding: 0;
      list-style: none;
    }
    .payment {
      display: grid;
      gap: 0.25rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid var(--border);
    }
    .payment p {
      margin: 0;
      overflow-wrap: anywhere;
    }
    fieldset {
      display: grid;
      gap: 0.5rem;
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    .company-field {
      flex: 2 1 16rem;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('payments.title') }}</h1>
        <p class="muted">{{ i18n.t('payments.hint') }}</p>
      </header>
      <p class="notice" role="note">{{ i18n.t('payments.never') }}</p>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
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

      @if (checks() !== null) {
        <form class="card form" aria-labelledby="record-heading" (submit)="record($event)">
          <h2 id="record-heading">
            {{ i18n.t(correcting() === null ? 'payments.record' : 'payments.correctTitle') }}
          </h2>
          <div class="form-row">
            <div class="field company-field">
              <label class="field-label" for="paid-company">{{ i18n.t('payments.company') }}</label>
              <select
                id="paid-company"
                [disabled]="busy() || correcting() !== null"
                (change)="choose($any($event.target).value)"
              >
                <option value="" [selected]="companyNumber() === ''">
                  {{ i18n.t('paymentAdvice.chooseCompany') }}
                </option>
                @for (option of options(); track option.companyNumber) {
                  <option
                    [value]="option.companyNumber"
                    [selected]="option.companyNumber === companyNumber()"
                  >
                    {{ option.label }}
                  </option>
                }
              </select>
            </div>
            <div class="field grow">
              <label class="field-label" for="paid-on">{{ i18n.t('paymentAdvice.day') }}</label>
              <input
                id="paid-on"
                type="date"
                required
                [max]="today()"
                [value]="paidOn()"
                (input)="paidOn.set($any($event.target).value)"
              />
            </div>
          </div>
          @if (options().length === 0) {
            <p class="muted small">{{ i18n.t('withholding.noCounterparties') }}</p>
          }
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="paid-amount">{{ i18n.t('payments.amount') }}</label>
              <input
                id="paid-amount"
                inputmode="decimal"
                autocomplete="off"
                required
                aria-describedby="paid-amount-hint"
                [value]="amount()"
                (input)="amount.set($any($event.target).value)"
              />
              <span id="paid-amount-hint" class="muted small">{{
                i18n.t(correcting() === null ? 'payments.amountHint' : 'payments.zeroHint')
              }}</span>
            </div>
            <div class="field grow">
              <label class="field-label" for="paid-invoice">{{ i18n.t('payments.invoice') }}</label>
              <input
                id="paid-invoice"
                maxlength="100"
                autocomplete="off"
                [value]="invoice()"
                (input)="invoice.set($any($event.target).value)"
              />
            </div>
          </div>
          <fieldset [attr.aria-describedby]="'paid-withheld-hint'">
            <legend class="field-label">{{ i18n.t('payments.withheldTitle') }}</legend>
            <span id="paid-withheld-hint" class="muted small">{{
              i18n.t('payments.withheldHint')
            }}</span>
            <div class="form-row">
              @for (debt of debts; track debt) {
                <div class="field grow">
                  <label class="field-label" [for]="'withheld-' + debt">{{
                    i18n.t(debtKey(debt))
                  }}</label>
                  <input
                    [id]="'withheld-' + debt"
                    inputmode="decimal"
                    autocomplete="off"
                    [value]="withheld()[debt]"
                    (input)="setWithheld(debt, $any($event.target).value)"
                  />
                </div>
              }
            </div>
          </fieldset>
          <div class="actions">
            <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
              {{ busy() ? i18n.t('common.saving') : i18n.t('payments.save') }}
            </button>
            @if (correcting() !== null) {
              <button type="button" class="btn btn-secondary" (click)="resetForm()">
                {{ i18n.t('payments.cancel') }}
              </button>
            }
          </div>
        </form>
      }

      @if (listing(); as listing) {
        <section class="card" aria-labelledby="payments-heading">
          <h2 id="payments-heading">
            {{ i18n.t('payments.listTitle', { name: chosenLabel() }) }}
          </h2>
          @if (listing.truncated) {
            <p class="notice notice-error" role="alert">{{ i18n.t('payments.truncated') }}</p>
          }
          <ul class="payments">
            @for (payment of lines(); track payment.current.paymentId) {
              <li class="payment" [attr.data-payment]="payment.current.paymentId">
                <p>
                  <strong>{{ day(payment.current.paidOn) }}</strong> ·
                  {{
                    payment.current.amountCents === 0
                      ? i18n.t('payments.notMade')
                      : euro(payment.current)
                  }}
                  @if (payment.current.invoiceReference; as reference) {
                    · {{ i18n.t('payments.invoiceShown', { reference }) }}
                  }
                </p>
                @if (payment.current.withheld; as amounts) {
                  <p class="small" data-withheld>{{ withheldText(amounts) }}</p>
                }
                @if (payment.current.amountCents > 0) {
                  @for (finding of findings(payment.current); track finding.kind) {
                    <p class="small" [attr.data-finding]="finding.kind">
                      @if (finding.warning) {
                        <span class="badge" data-status="pending">{{
                          i18n.t('payments.attention')
                        }}</span>
                      }
                      {{ i18n.t(findingKey(finding.kind)) }}
                    </p>
                  }
                  @if (payment.current.check; as check) {
                    <p class="small muted">
                      {{ i18n.t(outcomeKey(check.outcome)) }} · {{ when(check.checkedAt) }}
                      @if (check.evidenceReference; as evidence) {
                        · {{ i18n.t('withholding.evidenceShown', { evidence }) }}
                      }
                    </p>
                  }
                }
                @if (toPay(); as all) {
                  <flie-payment-invoices
                    [paymentId]="payment.current.paymentId"
                    [all]="all"
                    (linkedNow)="invoiceLinked()"
                  />
                }
                <p class="small muted">
                  {{
                    i18n.t('payments.recordedBy', {
                      name: payment.current.recordedByName,
                      when: when(payment.current.recordedAt),
                    })
                  }}
                  {{ i18n.t('payments.keptUntil', { day: keptUntil(payment, listing.years) }) }}
                </p>
                @for (entry of payment.earlier; track entry.id) {
                  <p class="small muted" data-earlier>
                    {{
                      i18n.t('payments.earlier', {
                        day: day(entry.paidOn),
                        amount: euro(entry),
                        reference: entry.invoiceReference ?? '–',
                        name: entry.recordedByName,
                      })
                    }}
                  </p>
                }
                <div>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('payments.correctNamed', {
                        day: day(payment.current.paidOn),
                        amount: euro(payment.current),
                      })
                    "
                    (click)="correct(payment)"
                  >
                    {{ i18n.t('payments.correct') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('payments.none') }}</li>
            }
          </ul>
          @if (toPay() !== null) {
            <p class="small">
              <a routerLink="/withholding-checks/supplier-invoices/to-pay">{{
                i18n.t('toPay.title')
              }}</a>
            </p>
          }
          @if (lines().length > 0) {
            <button type="button" class="btn btn-secondary" (click)="download()">
              {{ i18n.t('payments.download') }}
            </button>
            <h3>{{ i18n.t('payments.deleteTitle') }}</h3>
            <p class="small">
              {{ i18n.t('payments.deleteHint', { years: listing.years }) }}
              <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
            </p>
            <button type="button" class="btn btn-danger" [disabled]="busy()" (click)="remove()">
              {{ i18n.t('payments.delete') }}
            </button>
          }
        </section>
      }

      <p class="small">
        <a routerLink="/withholding-checks">{{ i18n.t('paymentAdvice.back') }}</a>
      </p>
    </div>
  `,
})
export class CounterpartyPaymentsPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly drafts = inject(PaymentDrafts);
  protected readonly debts = DEBTS;
  /** A company to choose, from a link. */
  readonly number = input<string | undefined>(undefined);

  protected readonly checks = signal<WithholdingListing | null>(null);
  private readonly companies = signal<PaymentListing['companies']>([]);
  /** The chosen company's payments; null until they are read. */
  protected readonly listing = signal<PaymentListing | null>(null);
  /** Supplier invoices and their links; null without a payment, or when they could not be read. */
  protected readonly toPay = signal<ToPay | null>(null);
  protected readonly companyNumber = signal('');
  protected readonly paidOn = signal('');
  protected readonly amount = signal('');
  protected readonly invoice = signal('');
  protected readonly withheld = signal<DebtTexts>(NO_TEXTS);
  /** The entry the form corrects; null when it records a new payment. */
  protected readonly correcting = signal<PaymentEntry | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** Kept until the entry is saved, so sending it again after a lost answer records it once. */
  private entryId = crypto.randomUUID();

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly lines = computed(() => payments(this.listing()?.entries ?? []));
  /** The companies the checks page lists, and any other with payments, by name. */
  protected readonly options = computed(() => {
    const checks = this.checks();
    if (checks === null) return [];
    const names = new Map<string, string | null>(
      this.companies().map((paid) => [paid.companyNumber, paid.name]),
    );
    for (const line of counterpartyLines(checks, new Date()))
      names.set(line.companyNumber, line.name ?? names.get(line.companyNumber) ?? null);
    return [...names]
      .map(([companyNumber, name]) => ({
        companyNumber,
        name,
        label:
          name === null
            ? formatCompanyNumber(companyNumber)
            : `${name} (${formatCompanyNumber(companyNumber)})`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  });
  private readonly chosen = computed(
    () => this.options().find((option) => option.companyNumber === this.companyNumber()) ?? null,
  );
  private readonly cents = computed(() => parseAmountCents(this.amount()));
  /**
   * The typed amounts; null when all three are empty, or for a payment that was not made, and
   * undefined when one can't be read. An empty one beside others counts as 0.
   */
  private readonly withheldAmounts = computed((): WithheldAmounts | null | undefined => {
    const texts = this.withheld();
    if (this.cents() === 0 || DEBTS.every((debt) => texts[debt].trim() === '')) return null;
    const [rszCents, taxCents, rsvzCents] = DEBTS.map((debt) =>
      texts[debt].trim() === '' ? 0 : parseAmountCents(texts[debt]),
    );
    return rszCents == null || taxCents == null || rsvzCents == null
      ? undefined
      : { rszCents, taxCents, rsvzCents };
  });
  protected readonly complete = computed(() => {
    const cents = this.cents();
    return (
      this.companyNumber() !== '' &&
      isDay(this.paidOn()) &&
      this.paidOn() <= this.today() &&
      cents !== null &&
      this.withheldAmounts() !== undefined &&
      (cents > 0 || this.correcting() !== null)
    );
  });

  ngOnInit(): void {
    this.paidOn.set(this.today());
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [checks, paid] = await Promise.all([
        this.api.get<WithholdingListing>('/withholding-checks'),
        this.api.get<PaymentListing>('/counterparty-payments'),
      ]);
      this.companies.set(paid.companies);
      this.checks.set(checks);
      const asked = readCompanyNumber(this.number() ?? '');
      if (asked !== null && this.options().some((option) => option.companyNumber === asked))
        await this.choose(asked);
      // Amounts confirmed on Before a payment, once and only for the company they belong to.
      const draft = this.drafts.take();
      if (draft === null || draft.companyNumber !== this.companyNumber()) return;
      this.paidOn.set(draft.paidOn);
      this.amount.set(amountText(draft.amountCents));
      this.invoice.set(draft.invoiceReference);
      this.fillWithheld(draft.withheld);
    } catch (error: unknown) {
      this.error.set(this.failure(error));
    }
  }

  protected async choose(companyNumber: string): Promise<void> {
    this.companyNumber.set(companyNumber);
    this.listing.set(null);
    this.toPay.set(null);
    this.message.set(null);
    await this.refresh();
  }

  private async refresh(): Promise<void> {
    const number = this.companyNumber();
    if (number === '') return;
    try {
      const listing = await this.api.get<PaymentListing>(
        `/counterparty-payments?companyNumber=${number}`,
      );
      // Another company chosen meanwhile: its own answer counts.
      if (this.companyNumber() !== number) return;
      this.companies.set(listing.companies);
      this.listing.set(listing);
      this.error.set(null);
      void this.loadInvoices(listing);
    } catch (error: unknown) {
      if (this.companyNumber() === number) this.error.set(this.failure(error));
    }
  }

  /** Beside the payments, which stay usable when this fails. */
  private async loadInvoices(listing: PaymentListing): Promise<void> {
    let all: ToPay | null = null;
    try {
      if (listing.entries.length > 0) all = await this.api.get<ToPay>('/supplier-invoices-to-pay');
    } catch {
      // Nothing is shown then: the page with the invoices to pay says what is wrong.
    }
    // Another company chosen, or the list read again meanwhile: that answer counts.
    if (this.listing() === listing) this.toPay.set(all);
  }

  protected async invoiceLinked(): Promise<void> {
    this.message.set({ text: this.i18n.t('toPay.saved'), error: false });
    await this.refresh();
  }

  protected correct(payment: Payment): void {
    const { current } = payment;
    this.correcting.set(current);
    this.entryId = crypto.randomUUID();
    this.paidOn.set(current.paidOn);
    this.amount.set(amountText(current.amountCents));
    this.invoice.set(current.invoiceReference ?? '');
    this.fillWithheld(current.withheld);
    this.message.set(null);
    document.getElementById('paid-amount')?.focus();
  }

  protected resetForm(): void {
    this.correcting.set(null);
    this.entryId = crypto.randomUUID();
    this.paidOn.set(this.today());
    this.amount.set('');
    this.invoice.set('');
    this.withheld.set(NO_TEXTS);
  }

  protected async record(event: Event): Promise<void> {
    event.preventDefault();
    if (this.busy() || !this.complete()) return;
    const correcting = this.correcting();
    this.busy.set(true);
    this.message.set(null);
    try {
      await this.api.send('POST', '/counterparty-payments', {
        id: this.entryId,
        companyNumber: this.companyNumber(),
        paidOn: this.paidOn(),
        amountCents: this.cents(),
        invoiceReference: this.invoice(),
        withheld: this.withheldAmounts(),
        corrects:
          correcting === null
            ? null
            : { paymentId: correcting.paymentId, revision: correcting.revision },
      });
      this.resetForm();
      this.message.set({ text: this.i18n.t('payments.saved'), error: false });
      await this.refresh();
    } catch (error: unknown) {
      this.message.set({ text: this.failure(error), error: true });
      // Corrected or deleted meanwhile: show what is stored now.
      if (error instanceof ApiError && (error.status === 409 || error.status === 404)) {
        if (correcting !== null) this.resetForm();
        await this.refresh();
      }
    } finally {
      this.busy.set(false);
    }
  }

  /** Builds the chosen company's CSV on the device. */
  protected download(): void {
    const listing = this.listing();
    if (listing === null) return;
    const url = URL.createObjectURL(
      new Blob([paymentsCsv(listing.entries, this.chosen()?.name ?? null)], {
        type: 'text/csv;charset=utf-8',
      }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-payments-${this.companyNumber()}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  protected async remove(): Promise<void> {
    const count = this.lines().length;
    const name = this.chosenLabel();
    if (!window.confirm(this.i18n.t('payments.confirmDelete', { count, name }))) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      const deleted = await this.api.send<{ payments: number }>(
        'POST',
        '/counterparty-payment-deletions',
        { companyNumber: this.companyNumber() },
      );
      this.resetForm();
      this.message.set({
        text: this.i18n.t('payments.deleted', { count: deleted.payments }),
        error: false,
      });
      await this.refresh();
    } catch (error: unknown) {
      this.message.set({ text: this.failure(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  private failure(error: unknown): string {
    if (!(error instanceof ApiError)) return this.i18n.t('error.generic');
    if (error.reason === 'stale-version') return this.i18n.t('payments.changed');
    const refusal = REFUSALS[`${error.field ?? ''}:${error.reason ?? ''}`];
    return this.i18n.t(refusal ?? error.messageKey());
  }

  protected debtKey(debt: Debt): MessageKey {
    return `withholdingProposal.regime.${debt}`;
  }

  protected setWithheld(debt: Debt, text: string): void {
    this.withheld.update((texts) => ({ ...texts, [debt]: text }));
  }

  private fillWithheld(amounts: WithheldAmounts | null): void {
    this.withheld.set(
      amounts === null
        ? NO_TEXTS
        : {
            rsz: amountText(amounts.rszCents),
            tax: amountText(amounts.taxCents),
            rsvz: amountText(amounts.rsvzCents),
          },
    );
  }

  /** The debts something was withheld for, or that nothing was. */
  protected withheldText(amounts: WithheldAmounts): string {
    const parts = DEBTS.map((debt) => ({ debt, cents: amounts[`${debt}Cents`] }))
      .filter(({ cents }) => cents > 0)
      .map(({ debt, cents }) =>
        this.i18n.t('payments.withheldPart', {
          name: this.i18n.t(this.debtKey(debt)),
          amount: formatEuro(cents, this.i18n.locale()),
        }),
      );
    return parts.length === 0
      ? this.i18n.t('payments.withheldNone')
      : this.i18n.t('payments.withheldShown', { parts: parts.join(' · ') });
  }

  protected chosenLabel(): string {
    const chosen = this.chosen();
    return chosen === null
      ? formatCompanyNumber(this.companyNumber())
      : (chosen.name ?? formatCompanyNumber(chosen.companyNumber));
  }

  protected findings(entry: PaymentEntry): ReturnType<typeof checkFindings> {
    return checkFindings(entry, this.checks()?.staleAfterDays ?? 1, this.company.timeZone());
  }

  protected findingKey(kind: AdviceKind): MessageKey {
    return `payments.check.${kind}` as MessageKey;
  }

  protected outcomeKey(outcome: CheckOutcome): MessageKey {
    return `withholding.outcome.${outcome}`;
  }

  protected keptUntil(payment: Payment, years: number): string {
    return this.day(paymentKeptUntil(payment, years));
  }

  protected euro(entry: PaymentEntry): string {
    return formatEuro(entry.amountCents, this.i18n.locale());
  }

  protected day(date: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'medium',
      timeZone: 'UTC',
    }).format(new Date(`${date}T00:00:00Z`));
  }

  protected when(at: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(at));
  }
}
