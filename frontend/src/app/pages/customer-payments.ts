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
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { ListSearch } from '../shared/list-search';
import { amountText, parseAmountCents } from '../shared/quotations';
import { matchesSearch } from '../shared/site-search';
import { localToday } from '../shared/today';
import { BankruptcyWarning } from './bankruptcy-warning';
import { CustomerOverview } from './customer-overview';
import {
  askableCents,
  consumerTerm,
  CUSTOMER_KINDS,
  ENTRY_KINDS,
  GROUPS,
  groupOf,
  heldOpenCents,
  letterTerm,
  openCents,
  remindersOf,
  type Channel,
  type CollectedInvoice,
  type CustomerKind,
  type CustomerPayments,
  type EntryKind,
  type Group,
  type PaymentEntry,
} from './customer-payment-rules';
import { LateClaimPanel } from './late-claim';
import { LetterMail } from './letter-mail';
import { OfficePaper } from './office-paper';

const REFUSALS: ReadonlySet<string> = new Set([
  'switched-off',
  'stale-version',
  'too-many-records',
  'not-after-today',
  'before-invoice',
]);
const TONES: Readonly<Partial<Record<Group, string>>> = {
  'late-30': 'expired',
  'late-60': 'expired',
  'late-more': 'expired',
  settled: 'active',
};

/**
 * What customers paid on issued invoices and what is late (BC66, ADR 0133), for administrators,
 * while the company records it. The office types each payment and each reminder, or confirms a
 * payment found in a bank file (ADR 0178); Flie reads no bank account and sends nothing. The
 * reminder is a text to print or copy; interest and costs are worked out on request (ADR 0177).
 */
@Component({
  selector: 'flie-customer-payments',
  imports: [
    BankruptcyWarning,
    CustomerOverview,
    LateClaimPanel,
    LetterMail,
    ListSearch,
    RouterLink,
    OfficePaper,
  ],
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
        <h1>{{ i18n.t('customerPayments.title') }}</h1>
        <p class="muted">{{ i18n.t('customerPayments.hint') }}</p>
        <p>
          <a routerLink="/invoices">{{ i18n.t('invoices.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (listed(); as listed) {
        @if (!listed.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('customerPayments.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <p class="notice small" role="note">{{ i18n.t('customerPayments.never') }}</p>
          <p>
            <a class="btn btn-secondary" routerLink="/invoices/bank-file">{{
              i18n.t('bankFile.title')
            }}</a>
          </p>
          @if (listed.truncated) {
            <p class="notice small" role="note">{{ i18n.t('customerPayments.truncated') }}</p>
          }
          <flie-customer-overview
            [invoices]="listed.invoices"
            [today]="today()"
            [reread]="reread"
          />
          <flie-list-search
            fieldId="customer-payments-search"
            [hint]="i18n.t('customerPayments.searchHint')"
            [shown]="countInvoices(shownGroups())"
            [total]="countInvoices(groups())"
            [query]="query()"
            (queryChange)="query.set($event)"
          />
          @for (group of shownGroups(); track group.name) {
            <section
              class="card"
              [attr.aria-labelledby]="'group-' + group.name"
              [attr.data-group]="group.name"
            >
              <h2 [id]="'group-' + group.name">{{ i18n.t(groupKey(group.name)) }}</h2>
              @if (group.name !== 'settled' && query().trim() === '') {
                <p class="amount">
                  {{ i18n.t('customerPayments.total', { amount: euro(group.cents) }) }}
                </p>
              }
              @if (group.name === 'no-day') {
                <p class="muted small">{{ i18n.t('customerPayments.noDayHint') }}</p>
              }
              <ul class="rows">
                @for (invoice of group.invoices; track invoice.id) {
                  <li class="row" [attr.data-invoice]="invoice.number">
                    <div class="row-main">
                      <span class="row-title">
                        <a [routerLink]="['/invoices', invoice.id]">{{ invoice.number }}</a>
                        {{ invoice.billToName }}
                        <span class="badge" [attr.data-status]="tone(group.name)">{{
                          status(invoice, group.name)
                        }}</span>
                      </span>
                      <span class="row-meta">{{ meta(invoice) }}</span>
                      @if (heldBack(invoice); as line) {
                        <span class="small"
                          >{{ line }}
                          <a routerLink="/held-amounts">{{ i18n.t('held.title') }}</a></span
                        >
                      }
                      @if (termLine(invoice); as line) {
                        <span class="small">{{ line }}</span>
                      }
                    </div>
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [attr.aria-expanded]="opened() === invoice.id"
                        [attr.aria-label]="
                          i18n.t('customerPayments.openNamed', { number: invoice.number })
                        "
                        (click)="toggle(invoice)"
                      >
                        {{ i18n.t('customerPayments.open') }}
                      </button>
                    </div>
                    @if (opened() === invoice.id) {
                      <div class="panel">
                        <flie-bankruptcy-warning
                          side="collect"
                          [companyNumber]="invoice.billToVatNumber"
                          [name]="invoice.billToName"
                        />
                        <h3>{{ i18n.t('customerPayments.record') }}</h3>
                        <form class="form" (submit)="add($event, invoice)">
                          <div class="form-row">
                            <div class="field grow">
                              <label class="field-label" for="entry-kind">{{
                                i18n.t('customerPayments.kind')
                              }}</label>
                              <select id="entry-kind" (change)="pick($any($event.target).value)">
                                @for (known of kinds; track known) {
                                  <option [value]="known" [selected]="known === kind()">
                                    {{ i18n.t(kindKey(known)) }}
                                  </option>
                                }
                              </select>
                            </div>
                            <div class="field grow">
                              <label class="field-label" for="entry-day">{{
                                i18n.t('customerPayments.day')
                              }}</label>
                              <input
                                id="entry-day"
                                type="date"
                                required
                                [max]="today()"
                                [value]="day()"
                                (input)="change(day, $any($event.target).value)"
                              />
                            </div>
                            @if (kind() === 'reminder') {
                              <div class="field grow">
                                <label class="field-label" for="entry-channel">{{
                                  i18n.t('customerPayments.channel')
                                }}</label>
                                <select
                                  id="entry-channel"
                                  (change)="change(channel, $any($event.target).value)"
                                >
                                  <option value="post" [selected]="channel() === 'post'">
                                    {{ i18n.t('customerPayments.channel.post') }}
                                  </option>
                                  <option
                                    value="electronic"
                                    [selected]="channel() === 'electronic'"
                                  >
                                    {{ i18n.t('customerPayments.channel.electronic') }}
                                  </option>
                                </select>
                              </div>
                            } @else {
                              <div class="field grow">
                                <label class="field-label" for="entry-amount">{{
                                  i18n.t('customerPayments.amount')
                                }}</label>
                                <input
                                  id="entry-amount"
                                  inputmode="decimal"
                                  autocomplete="off"
                                  required
                                  [value]="amount()"
                                  (input)="change(amount, $any($event.target).value)"
                                />
                              </div>
                            }
                          </div>
                          @if (kind() === 'withheld') {
                            <p class="muted small">{{ i18n.t('customerPayments.withheldHint') }}</p>
                          }
                          <button
                            type="submit"
                            class="btn btn-primary"
                            [disabled]="busy() || !complete()"
                          >
                            {{ i18n.t('customerPayments.save') }}
                          </button>
                        </form>

                        @if (invoice.entries.length > 0) {
                          <h3>{{ i18n.t('customerPayments.entries') }}</h3>
                          <ul class="rows">
                            @for (entry of invoice.entries; track entry.id) {
                              <li class="row" data-entry>
                                <span class="row-main">{{ entryText(entry) }}</span>
                                <button
                                  type="button"
                                  class="btn btn-secondary"
                                  [disabled]="busy()"
                                  [attr.aria-label]="
                                    i18n.t('customerPayments.removeNamed', {
                                      entry: entryText(entry),
                                    })
                                  "
                                  (click)="remove(entry)"
                                >
                                  {{ i18n.t('customerPayments.remove') }}
                                </button>
                              </li>
                            }
                          </ul>
                        }

                        <h3>{{ i18n.t('customerPayments.customer') }}</h3>
                        <div class="form-row">
                          <div class="field grow">
                            <label class="field-label" for="customer-kind">{{
                              i18n.t('customerPayments.customerKind')
                            }}</label>
                            <select
                              id="customer-kind"
                              [disabled]="busy()"
                              (change)="
                                collect(
                                  invoice,
                                  $any($event.target).value,
                                  invoice.disputedSince ?? ''
                                )
                              "
                            >
                              @for (known of customerKinds; track known) {
                                <option [value]="known" [selected]="known === invoice.customerKind">
                                  {{ i18n.t(customerKey(known)) }}
                                </option>
                              }
                            </select>
                          </div>
                          <div class="field grow">
                            <label class="field-label" for="customer-disputed">{{
                              i18n.t('customerPayments.disputedSince')
                            }}</label>
                            <input
                              id="customer-disputed"
                              type="date"
                              [min]="invoice.issuedOn"
                              [max]="today()"
                              [disabled]="busy()"
                              [value]="invoice.disputedSince ?? ''"
                              (change)="
                                collect(invoice, invoice.customerKind, $any($event.target).value)
                              "
                            />
                          </div>
                        </div>

                        @if (askable(invoice) > 0) {
                          <h3>{{ i18n.t('customerPayments.letter') }}</h3>
                          @if (invoice.disputedSince !== null) {
                            <p class="notice small" role="note">
                              {{ i18n.t('customerPayments.letterDisputed') }}
                            </p>
                          } @else {
                            @if (invoice.customerKind === 'unknown') {
                              <p class="notice small" role="note">
                                {{ i18n.t('customerPayments.letterUnknown') }}
                              </p>
                            }
                            <p class="muted small">{{ i18n.t('customerPayments.letterHint') }}</p>
                            @if (asksClause(invoice)) {
                              <div class="field">
                                <label class="field-label" for="letter-clause">{{
                                  i18n.t('customerPayments.clause')
                                }}</label>
                                <input
                                  id="letter-clause"
                                  maxlength="160"
                                  autocomplete="off"
                                  aria-describedby="letter-clause-hint"
                                  [value]="clause()"
                                  (input)="clause.set($any($event.target).value)"
                                />
                                <span id="letter-clause-hint" class="muted small">{{
                                  i18n.t('customerPayments.clauseHint')
                                }}</span>
                              </div>
                            }
                            <flie-office-paper
                              [label]="i18n.t('customerPayments.letter')"
                              [paragraphs]="letter()"
                            />
                            <flie-letter-mail
                              kind="payment-reminder"
                              [subjectId]="invoice.id"
                              [title]="
                                i18n.t('customerPayments.doc.subject', { number: invoice.number })
                              "
                              [paragraphs]="mailText()"
                              [writtenOn]="today()"
                              (sent)="refresh()"
                            />
                          }
                        }

                        <h3>{{ i18n.t('lateClaim.title') }}</h3>
                        @if (claiming()) {
                          <flie-late-claim [invoice]="invoice" [today]="today()" />
                        } @else {
                          <button
                            type="button"
                            class="btn btn-secondary"
                            (click)="claiming.set(true)"
                          >
                            {{ i18n.t('lateClaim.open') }}
                          </button>
                        }
                      </div>
                    }
                  </li>
                }
              </ul>
            </section>
          } @empty {
            @if (groups().length === 0) {
              <p class="muted">{{ i18n.t('customerPayments.none') }}</p>
            }
          }
          <p class="muted small">{{ i18n.t('customerPayments.kept', { years: listed.years }) }}</p>
          <p class="muted small">{{ i18n.t('customerPayments.source') }}</p>
        }
      }
    </div>
  `,
})
export class CustomerPaymentsPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly kinds = ENTRY_KINDS;
  protected readonly customerKinds = CUSTOMER_KINDS;
  /** Null until the server answered. */
  protected readonly listed = signal<CustomerPayments | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** The one invoice that is open, so its fields and its letter appear once. */
  protected readonly opened = signal<string | null>(null);
  /** Whether the open invoice shows its interest and costs. */
  protected readonly claiming = signal(false);
  protected readonly kind = signal<EntryKind>('payment');
  protected readonly day = signal('');
  protected readonly amount = signal('');
  protected readonly channel = signal<Channel>('post');
  /** What the company's terms claim after the first reminder; printed in it and never sent. */
  protected readonly clause = signal('');
  /** Kept until the entry is saved or edited, so sending the same one again adds it once. */
  private sendId: string = crypto.randomUUID();

  protected readonly groups = computed(() => {
    const today = this.today();
    const invoices = this.listed()?.invoices ?? [];
    return GROUPS.map((name) => {
      const own = invoices.filter((invoice) => groupOf(invoice, today) === name);
      return {
        name,
        invoices: own,
        cents: own.reduce((sum, invoice) => sum + openCents(invoice), 0),
      };
    }).filter((group) => group.invoices.length > 0);
  });
  protected readonly query = signal('');
  /** The invoices that match the search; a group's total is hidden while it shows only some. */
  protected readonly shownGroups = computed(() =>
    this.groups().flatMap((group) => {
      const invoices = group.invoices.filter((invoice) =>
        matchesSearch(this.query(), [
          invoice.number,
          invoice.billToName,
          invoice.billToVatNumber,
          invoice.customerReference,
          invoice.projectLabel,
          ...[invoice.grossCents, openCents(invoice)].flatMap((cents) => [
            amountText(cents),
            this.euro(cents),
          ]),
        ]),
      );
      return invoices.length === 0 ? [] : [{ ...group, invoices }];
    }),
  );
  protected readonly complete = computed(
    () =>
      this.day() !== '' &&
      (this.kind() === 'reminder' || (parseAmountCents(this.amount()) ?? 0) > 0),
  );
  protected readonly letter = computed(() => {
    const invoice = this.listed()?.invoices.find(({ id }) => id === this.opened());
    return invoice === undefined ? [] : this.letterFor(invoice);
  });
  /** The same reminder for an e-mail: the term of a first one starts the day after it was sent. */
  protected readonly mailText = computed(() => {
    const invoice = this.listed()?.invoices.find(({ id }) => id === this.opened());
    return invoice === undefined ? [] : this.letterFor(invoice, 'electronic');
  });

  ngOnInit(): void {
    void this.run(() => Promise.resolve());
  }

  protected countInvoices(groups: readonly { readonly invoices: readonly unknown[] }[]): number {
    return groups.reduce((sum, { invoices }) => sum + invoices.length, 0);
  }
  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  protected askable(invoice: CollectedInvoice): number {
    return askableCents(invoice);
  }
  /** What the customer holds back, so nobody asks for it as if it were late. */
  protected heldBack(invoice: CollectedInvoice): string | null {
    const held = heldOpenCents(invoice);
    return held === 0 ? null : this.i18n.t('customerPayments.held', { amount: this.euro(held) });
  }
  protected groupKey(group: Group): MessageKey {
    return `customerPayments.group.${group}`;
  }
  protected kindKey(kind: EntryKind): MessageKey {
    return `customerPayments.kind.${kind}`;
  }
  protected customerKey(kind: CustomerKind): MessageKey {
    return `customerPayments.customer.${kind}`;
  }
  protected tone(group: Group): string {
    return TONES[group] ?? 'pending';
  }

  protected change<T>(field: { set(value: T): void }, value: T): void {
    this.sendId = crypto.randomUUID();
    field.set(value);
  }
  protected pick(kind: EntryKind): void {
    this.change(this.kind, kind);
  }

  protected toggle(invoice: CollectedInvoice): void {
    this.message.set(null);
    this.clause.set('');
    this.claiming.set(false);
    this.opened.update((id) => (id === invoice.id ? null : invoice.id));
    this.fresh(invoice);
  }

  /** The likeliest entry: all that is open and not held back, paid today; or paid back when too much was paid. */
  private fresh(invoice: CollectedInvoice): void {
    const open = openCents(invoice);
    this.change(this.kind, open < 0 ? 'refund' : 'payment');
    this.day.set(this.today());
    this.amount.set(open === 0 ? '' : amountText(Math.abs(askableCents(invoice) || open)));
  }

  protected status(invoice: CollectedInvoice, group: Group): string {
    const amount = this.euro(Math.abs(openCents(invoice)));
    return group === 'settled'
      ? this.i18n.t('customerPayments.settled')
      : this.i18n.t(group === 'overpaid' ? 'customerPayments.over' : 'customerPayments.stillOpen', {
          amount,
        });
  }

  protected meta(invoice: CollectedInvoice): string {
    return [
      invoice.projectLabel,
      this.i18n.t('customerPayments.issued', { day: this.i18n.formatLocalDate(invoice.issuedOn) }),
      invoice.dueOn === null
        ? this.i18n.t('customerPayments.noDay')
        : this.i18n.t('customerPayments.due', { day: this.i18n.formatLocalDate(invoice.dueOn) }),
      this.i18n.t('customerPayments.gross', { amount: this.euro(invoice.grossCents) }),
      invoice.creditedCents === 0
        ? ''
        : this.i18n.t('customerPayments.credited', { amount: this.euro(invoice.creditedCents) }),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  /** The reminders sent, and for a private customer until when the first one gives time. */
  protected termLine(invoice: CollectedInvoice): string | null {
    const [first, ...later] = remindersOf(invoice);
    if (first === undefined || askableCents(invoice) <= 0) return null;
    const last = later.at(-1) ?? first;
    const reminded = this.i18n.t('customerPayments.reminded', {
      count: later.length + 1,
      day: this.i18n.formatLocalDate(last.happenedOn),
    });
    if (invoice.customerKind !== 'consumer') return reminded;
    const { until } = consumerTerm(first.happenedOn, first.channel ?? 'post');
    const day = this.i18n.formatLocalDate(until);
    return `${reminded} ${this.i18n.t(
      until < this.today() ? 'customerPayments.termOver' : 'customerPayments.termRuns',
      { day },
    )}`;
  }

  /** Only a first reminder with a term has to name the amount of the penalty clause. */
  protected asksClause(invoice: CollectedInvoice): boolean {
    return letterTerm(invoice, this.today()) !== null;
  }

  protected entryText(entry: PaymentEntry): string {
    const day = this.i18n.formatLocalDate(entry.happenedOn);
    return entry.kind === 'reminder'
      ? `${day}: ${this.i18n.t(this.kindKey('reminder'))} (${this.i18n.t(
          `customerPayments.channel.${entry.channel ?? 'post'}`,
        )})`
      : `${day}: ${this.i18n.t(this.kindKey(entry.kind))}, ${this.euro(entry.amountCents ?? 0)}`;
  }

  /** The reminder's text: the facts of the invoice, what is open, the term, and no costs. */
  private letterFor(invoice: CollectedInvoice, channel: Channel = 'post'): string[] {
    const { i18n } = this;
    const day = (value: string): string => i18n.formatLocalDate(value);
    const today = this.today();
    const lines = (...parts: (string | null)[]): string =>
      parts.filter((part) => part !== null && part !== '').join('\n');
    const earlier = remindersOf(invoice);
    const open = this.euro(askableCents(invoice));
    const held = heldOpenCents(invoice);
    const paid = invoice.grossCents - openCents(invoice);
    const until = letterTerm(invoice, today, channel);
    const clause = this.clause().trim();
    return [
      lines(
        invoice.sellerName,
        invoice.sellerAddress,
        invoice.sellerVatNumber === null
          ? null
          : i18n.t('customerPayments.doc.number', { number: invoice.sellerVatNumber }),
      ),
      lines(invoice.billToName, invoice.billToAddress),
      day(today),
      i18n.t('customerPayments.doc.subject', { number: invoice.number }),
      i18n.t('customerPayments.doc.open', { number: invoice.number, amount: open }),
      lines(
        i18n.t('customerPayments.doc.work', { project: invoice.projectLabel }),
        i18n.t('customerPayments.doc.issued', { day: day(invoice.issuedOn) }),
        invoice.dueOn === null
          ? null
          : i18n.t('customerPayments.doc.due', { day: day(invoice.dueOn) }),
        i18n.t('customerPayments.doc.gross', { amount: this.euro(invoice.grossCents) }),
        paid === 0 ? null : i18n.t('customerPayments.doc.paid', { amount: this.euro(paid) }),
        held === 0 ? null : i18n.t('customerPayments.doc.held', { amount: this.euro(held) }),
        i18n.t('customerPayments.doc.left', { amount: open }),
        invoice.customerReference === null
          ? null
          : i18n.t('customerPayments.doc.reference', { reference: invoice.customerReference }),
      ),
      ...(earlier.length === 0
        ? []
        : [
            i18n.t('customerPayments.doc.earlier', {
              days: earlier.map((entry) => day(entry.happenedOn)).join(', '),
            }),
          ]),
      until === null
        ? i18n.t('customerPayments.doc.now')
        : i18n.t('customerPayments.doc.term', { day: day(until) }),
      until === null || clause === '' ? '' : i18n.t('customerPayments.doc.clause', { clause }),
      ...(invoice.sellerBankAccount === null
        ? []
        : [
            i18n.t('customerPayments.doc.account', {
              account: invoice.sellerBankAccount,
              number: invoice.number,
            }),
          ]),
      i18n.t('customerPayments.doc.noCosts'),
      i18n.t('customerPayments.doc.crossed'),
      i18n.t('customerPayments.doc.sign', { company: invoice.sellerName }),
    ].filter((paragraph) => paragraph !== '');
  }

  protected async add(event: Event, invoice: CollectedInvoice): Promise<void> {
    event.preventDefault();
    const kind = this.kind();
    const reminder = kind === 'reminder';
    await this.run(async () => {
      await this.api.send('POST', `/invoices/${invoice.id}/payment-entries`, {
        id: this.sendId,
        kind,
        happenedOn: this.day(),
        amountCents: reminder ? null : parseAmountCents(this.amount()),
        channel: reminder ? this.channel() : null,
      });
      this.message.set({ text: this.i18n.t('customerPayments.saved'), error: false });
    });
    const stored = this.listed()?.invoices.find(({ id }) => id === invoice.id);
    if (stored !== undefined && this.message()?.error !== true) this.fresh(stored);
  }

  protected async remove(entry: PaymentEntry): Promise<void> {
    const name = this.entryText(entry);
    if (!window.confirm(this.i18n.t('customerPayments.confirmRemove', { entry: name }))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/invoice-payment-entries/${entry.id}`);
      this.message.set({ text: this.i18n.t('customerPayments.removed'), error: false });
    });
  }

  protected async collect(
    invoice: CollectedInvoice,
    customerKind: CustomerKind,
    disputedSince: string,
  ): Promise<void> {
    await this.run(async () => {
      await this.api.send('PUT', `/invoices/${invoice.id}/collection`, {
        customerKind,
        disputedSince: disputedSince === '' ? null : disputedSince,
        version: invoice.version,
      });
      this.message.set({ text: this.i18n.t('customerPayments.saved'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      this.listed.set(await this.api.get<CustomerPayments>('/customer-payments'));
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? (error.reason ?? '') : '';
      this.message.set({
        text: this.i18n.t(
          REFUSALS.has(reason)
            ? (`customerPayments.error.${reason}` as MessageKey)
            : 'customerPayments.failed',
        ),
        error: true,
      });
      if (reason === 'stale-version') await this.reload();
    } finally {
      this.busy.set(false);
    }
  }

  protected readonly reread = (): Promise<void> => this.reload();

  /** A reminder that was e-mailed is recorded by the server. */
  protected refresh(): void {
    void this.reload();
  }

  private async reload(): Promise<void> {
    try {
      this.listed.set(await this.api.get<CustomerPayments>('/customer-payments'));
    } catch {
      // The message above already says that something went wrong.
    }
  }
}
