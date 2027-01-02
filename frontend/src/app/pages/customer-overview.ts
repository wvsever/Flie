import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { holdFocus } from '../shared/focus';
import { BankruptcyWarning } from './bankruptcy-warning';
import { lateCustomers, sharedTerm, type LateCustomer } from './customer-overview-rules';
import { CustomerClaim } from './customer-claim';
import {
  askableCents,
  entryRefusal,
  heldOpenCents,
  openCents,
  remindersOf,
  type Channel,
  type CollectedInvoice,
} from './customer-payment-rules';
import { LetterMail } from './letter-mail';
import { OfficePaper } from './office-paper';

/**
 * One letter that reminds a customer of all late invoices (BC66, ADR 0133 amendment), on the page
 * of payments. To print or copy, after which the office records the reminder on every invoice in it
 * at once; or to e-mail from Flie, which records it by itself (ADR 0190).
 */
@Component({
  selector: 'flie-customer-overview',
  imports: [BankruptcyWarning, CustomerClaim, LetterMail, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
    .panel {
      flex: 1 1 100%;
      min-width: 0;
    }
  `,
  template: `
    @if (customers().length > 0) {
      <section class="card" aria-labelledby="customer-overview" data-customer-overview>
        <h2 id="customer-overview" tabindex="-1">{{ i18n.t('customerOverview.title') }}</h2>
        <p class="muted small">{{ i18n.t('customerOverview.hint') }}</p>
        <ul class="rows">
          @for (customer of customers(); track customer.key) {
            <li class="row" [attr.data-customer]="customer.name">
              <div class="row-main">
                <span class="row-title">{{ customer.name }}</span>
                <span class="row-meta">{{
                  i18n.t('customerOverview.count', {
                    count: customer.invoices.length,
                    amount: euro(customer.openCents),
                  })
                }}</span>
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-expanded]="opened() === customer.key"
                  [attr.aria-label]="i18n.t('customerOverview.openNamed', { name: customer.name })"
                  (click)="toggle(customer)"
                >
                  {{ i18n.t('customerOverview.open') }}
                </button>
              </div>
              @if (opened() === customer.key) {
                <div class="panel">
                  <flie-bankruptcy-warning
                    side="collect"
                    [companyNumber]="customer.invoices[0]?.billToVatNumber ?? null"
                    [name]="customer.name"
                  />
                  @if (unknownKind(customer)) {
                    <p class="notice small" role="note">
                      {{ i18n.t('customerOverview.unknown') }}
                    </p>
                  }
                  <div class="field">
                    <label class="field-label" for="overview-channel">{{
                      i18n.t('customerPayments.channel')
                    }}</label>
                    <select
                      id="overview-channel"
                      [disabled]="busy()"
                      (change)="channel.set($any($event.target).value)"
                    >
                      @for (known of channels; track known) {
                        <option [value]="known" [selected]="known === channel()">
                          {{
                            i18n.t(
                              known === 'post'
                                ? 'customerPayments.channel.post'
                                : 'customerPayments.channel.electronic'
                            )
                          }}
                        </option>
                      }
                    </select>
                  </div>
                  @if (term(customer) !== null) {
                    <div class="field">
                      <label class="field-label" for="overview-clause">{{
                        i18n.t('customerPayments.clause')
                      }}</label>
                      <input
                        id="overview-clause"
                        maxlength="160"
                        autocomplete="off"
                        aria-describedby="overview-clause-hint"
                        [value]="clause()"
                        (input)="clause.set($any($event.target).value)"
                      />
                      <span id="overview-clause-hint" class="muted small">{{
                        i18n.t('customerOverview.clauseHint')
                      }}</span>
                    </div>
                  }
                  <flie-office-paper
                    [label]="i18n.t('customerPayments.letter')"
                    [paragraphs]="letter()"
                  />
                  @if (mail(); as mail) {
                    <flie-letter-mail
                      kind="payment-reminder"
                      label="customerOverview.mail"
                      [subjectId]="mail.subjectId"
                      [alsoInvoiceIds]="mail.also"
                      [title]="mail.title"
                      [paragraphs]="mail.paragraphs"
                      [writtenOn]="today()"
                      (sent)="reread()()"
                    />
                  }
                  @if (failure(); as text) {
                    <p class="notice notice-error small" role="alert">{{ text }}</p>
                  }
                  @if (toRecord(customer).length > 0) {
                    <button
                      type="button"
                      class="btn btn-primary"
                      [disabled]="busy()"
                      (click)="record(customer)"
                    >
                      {{ i18n.t('customerOverview.record') }}
                    </button>
                  } @else {
                    <p class="notice small" role="status" id="overview-recorded" tabindex="-1">
                      {{ i18n.t('customerOverview.recorded') }}
                    </p>
                  }
                  <h3>{{ i18n.t('lateClaim.title') }}</h3>
                  @if (!ownsInterest(customer)) {
                    <p class="muted small">{{ i18n.t('customerClaim.perInvoice') }}</p>
                  } @else if (claiming()) {
                    <flie-customer-claim [customer]="customer" [today]="today()" />
                  } @else {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      data-claim-all
                      (click)="claiming.set(true)"
                    >
                      {{ i18n.t('customerClaim.open') }}
                    </button>
                  }
                </div>
              }
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class CustomerOverview {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);

  readonly invoices = input.required<readonly CollectedInvoice[]>();
  readonly today = input.required<string>();
  /** Reads the list again: the server may hold new reminders, also when one of them failed. */
  readonly reread = input.required<() => Promise<void>>();

  protected readonly channels: readonly Channel[] = ['post', 'electronic'];
  protected readonly customers = computed(() => lateCustomers(this.invoices(), this.today()));
  protected readonly opened = signal<string | null>(null);
  protected readonly channel = signal<Channel>('post');
  /** What the company's terms claim after the term; printed in the letter and never sent. */
  protected readonly clause = signal('');
  /** Whether the open customer shows interest and costs. */
  protected readonly claiming = signal(false);
  protected readonly busy = signal(false);
  protected readonly failure = signal<string | null>(null);
  /** One id per invoice, day and channel, so sending again after a lost answer adds nothing. */
  private readonly ids = new Map<string, string>();

  protected readonly letter = computed(() => {
    const customer = this.customers().find(({ key }) => key === this.opened());
    return customer === undefined ? [] : this.letterFor(customer, this.channel());
  });
  /** The same letter for an e-mail: the term of a first reminder starts the day after it was sent. */
  protected readonly mail = computed(() => {
    const customer = this.customers().find(({ key }) => key === this.opened());
    const [first, ...others] = customer?.invoices ?? [];
    // The server takes at most thirty invoices in one letter.
    if (customer === undefined || first === undefined || others.length > 29) return null;
    return {
      subjectId: first.id,
      also: others.map(({ id }) => id),
      title: this.i18n.t('customerOverview.doc.subject', { count: customer.invoices.length }),
      paragraphs: this.letterFor(customer, 'electronic'),
    };
  });

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  protected unknownKind(customer: LateCustomer): boolean {
    return customer.invoices.some(({ customerKind }) => customerKind === 'unknown');
  }
  /** A private person owes only what the terms say, after a term per invoice (ADR 0177). */
  protected ownsInterest(customer: LateCustomer): boolean {
    return customer.invoices.every(
      ({ customerKind }) => customerKind === 'business' || customerKind === 'authority',
    );
  }
  protected term(customer: LateCustomer): string | null {
    return sharedTerm(customer.invoices, this.today(), this.channel());
  }
  /** The invoices in the letter that have no reminder of today yet. */
  protected toRecord(customer: LateCustomer): readonly CollectedInvoice[] {
    return customer.invoices.filter(
      (invoice) => !remindersOf(invoice).some(({ happenedOn }) => happenedOn === this.today()),
    );
  }

  protected toggle(customer: LateCustomer): void {
    this.opened.update((key) => (key === customer.key ? null : customer.key));
    this.channel.set('post');
    this.clause.set('');
    this.claiming.set(false);
    this.failure.set(null);
  }

  protected async record(customer: LateCustomer): Promise<void> {
    const restore = holdFocus(() => document.getElementById('overview-recorded'));
    const happenedOn = this.today();
    const channel = this.channel();
    this.busy.set(true);
    this.failure.set(null);
    try {
      for (const invoice of this.toRecord(customer)) {
        const key = [invoice.id, happenedOn, channel].join(' ');
        const id = this.ids.get(key) ?? crypto.randomUUID();
        this.ids.set(key, id);
        await this.api.send('POST', `/invoices/${invoice.id}/payment-entries`, {
          id,
          kind: 'reminder',
          happenedOn,
          amountCents: null,
          channel,
        });
      }
    } catch (error: unknown) {
      this.failure.set(this.i18n.t(entryRefusal(error)));
    } finally {
      // Focus moves only once the new list shows, because the button may then be gone.
      await this.reread()();
      this.busy.set(false);
      restore();
    }
  }

  /** The facts of each invoice, one last day for all of them, and no interest or costs. */
  private letterFor(customer: LateCustomer, channel: Channel): string[] {
    const { i18n } = this;
    const { invoices } = customer;
    const seller = invoices.at(-1);
    if (seller === undefined) return [];
    const day = (value: string): string => i18n.formatLocalDate(value);
    const lines = (...parts: (string | null)[]): string =>
      parts.filter((part) => part !== null && part !== '').join('\n');
    const until = sharedTerm(invoices, this.today(), channel);
    const clause = this.clause().trim();
    const accounts = new Map<string, string[]>();
    for (const { sellerBankAccount: account, number } of invoices)
      if (account !== null) accounts.set(account, [...(accounts.get(account) ?? []), number]);
    return [
      lines(
        seller.sellerName,
        seller.sellerAddress,
        seller.sellerVatNumber === null
          ? null
          : i18n.t('customerPayments.doc.number', { number: seller.sellerVatNumber }),
      ),
      lines(seller.billToName, seller.billToAddress),
      day(this.today()),
      i18n.t('customerOverview.doc.subject', { count: invoices.length }),
      i18n.t('customerOverview.doc.open', {
        count: invoices.length,
        amount: this.euro(customer.openCents),
      }),
      ...invoices.map((invoice) => {
        const held = heldOpenCents(invoice);
        const paid = invoice.grossCents - openCents(invoice);
        const earlier = remindersOf(invoice).filter(({ happenedOn }) => happenedOn < this.today());
        return lines(
          i18n.t('customerOverview.doc.invoice', { number: invoice.number }),
          i18n.t('customerPayments.doc.work', { project: invoice.projectLabel }),
          i18n.t('customerPayments.doc.issued', { day: day(invoice.issuedOn) }),
          invoice.dueOn === null
            ? null
            : i18n.t('customerPayments.doc.due', { day: day(invoice.dueOn) }),
          i18n.t('customerPayments.doc.gross', { amount: this.euro(invoice.grossCents) }),
          paid === 0 ? null : i18n.t('customerPayments.doc.paid', { amount: this.euro(paid) }),
          held === 0 ? null : i18n.t('customerPayments.doc.held', { amount: this.euro(held) }),
          i18n.t('customerPayments.doc.left', { amount: this.euro(askableCents(invoice)) }),
          invoice.customerReference === null
            ? null
            : i18n.t('customerPayments.doc.reference', { reference: invoice.customerReference }),
          earlier.length === 0
            ? null
            : i18n.t('customerPayments.doc.earlier', {
                days: earlier.map(({ happenedOn }) => day(happenedOn)).join(', '),
              }),
        );
      }),
      i18n.t('customerOverview.doc.total', { amount: this.euro(customer.openCents) }),
      until === null
        ? i18n.t('customerPayments.doc.now')
        : i18n.t('customerPayments.doc.term', { day: day(until) }),
      until === null || clause === '' ? '' : i18n.t('customerPayments.doc.clause', { clause }),
      ...[...accounts].map(([account, numbers]) =>
        i18n.t('customerPayments.doc.account', { account, number: numbers.join(', ') }),
      ),
      i18n.t('customerPayments.doc.noCosts'),
      i18n.t('customerOverview.doc.crossed'),
      i18n.t('customerPayments.doc.sign', { company: seller.sellerName }),
    ].filter((paragraph) => paragraph !== '');
  }
}
