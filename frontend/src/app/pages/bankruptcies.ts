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
import type { InvoiceOverview } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday } from '../shared/today';
import type { AfterSalesList } from './after-sales-rules';
import {
  claimState,
  claimTotal,
  heldBy,
  lateUntil,
  LINE_KINDS,
  nameGuaranteeBy,
  owedBy,
  paidSince,
  PARTY_KINDS,
  remarksAbout,
  securityOf,
  type BankruptcyFile,
  type ClaimLine,
  type ClaimState,
  type LineKind,
  type OpenRemark,
  type OwedInvoice,
  type PartyKind,
} from './bankruptcy-rules';
import { formatCompanyNumber } from './chain';
import { openCents, type CustomerPayments } from './customer-payment-rules';
import { outstanding, type HeldAmount } from './held-rules';
import { OfficePaper } from './office-paper';

const DAY_FIELDS = ['judgmentOn', 'claimBy', 'enteredOn', 'closedOn'] as const;
const TEXT_FIELDS = [
  { id: 'court', max: 120 },
  { id: 'trustee', max: 200 },
  { id: 'reference', max: 60 },
] as const;
type Field =
  'partyName' | 'companyNumber' | (typeof DAY_FIELDS)[number] | (typeof TEXT_FIELDS)[number]['id'];
interface DraftLine {
  readonly kind: LineKind;
  readonly invoiceId: string | null;
  readonly description: string;
  readonly amount: string;
}
interface Draft extends Readonly<Record<Field, string>> {
  readonly partyKind: PartyKind;
  readonly lines: readonly DraftLine[];
}
interface Listed {
  readonly enabled: boolean;
  readonly years: number;
  readonly files: readonly BankruptcyFile[];
}

const EMPTY: Draft = {
  partyKind: 'customer',
  partyName: '',
  companyNumber: '',
  judgmentOn: '',
  claimBy: '',
  court: '',
  trustee: '',
  enteredOn: '',
  reference: '',
  closedOn: '',
  lines: [],
};
const NEW_LINE: DraftLine = { kind: 'work', invoiceId: null, description: '', amount: '' };
const REFUSALS: ReadonlySet<string> = new Set([
  'switched-off',
  'stale-version',
  'too-many-records',
  'not-after-today',
  'before-judgment',
  'company-number',
]);
const TONES: Readonly<Record<ClaimState, string>> = {
  closed: 'active',
  entered: 'active',
  'no-day': 'pending',
  open: 'pending',
  soon: 'pending',
  passed: 'expired',
};

/**
 * Files for the claim when a customer or subcontractor goes bankrupt (BC77, ADR 0136), for
 * administrators, while the company keeps them: the judgment's days, what the company is owed and
 * when the office entered its claim. Flie enters no claim and says nothing about priority, set-off
 * or stopping the work.
 */
@Component({
  selector: 'flie-bankruptcies',
  imports: [RouterLink, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
    /* Three buttons: they move below the name before they squeeze it. */
    .row-main {
      flex-basis: 20rem;
    }
    .panel {
      flex: 1 1 100%;
      min-width: 0;
    }
    fieldset {
      min-width: 0;
      margin: 0;
      padding: 0.75rem;
      border: 1px solid var(--border);
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('bankruptcy.title') }}</h1>
        <p class="muted">{{ i18n.t('bankruptcy.hint') }}</p>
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
            {{ i18n.t('bankruptcy.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <p class="notice small" role="note">{{ i18n.t('bankruptcy.never') }}</p>

          <section class="card" aria-labelledby="file-list">
            <h2 id="file-list">{{ i18n.t('bankruptcy.list') }}</h2>
            <ul class="rows">
              @for (file of listed.files; track file.id) {
                <li class="row" data-file>
                  <div class="row-main">
                    <span class="row-title">
                      {{ file.partyName }}
                      <span class="badge" [attr.data-status]="status(file).tone">{{
                        status(file).text
                      }}</span>
                    </span>
                    <span class="row-meta">{{ meta(file) }}</span>
                    @if (lateLine(file); as line) {
                      <span class="small">{{ line }}</span>
                    }
                    @if (file.closedOn === null && hasOwnGoods(file.lines)) {
                      <span class="small" data-own-goods>{{ i18n.t('bankruptcy.ownGoods') }}</span>
                    }
                    @if (remarksOf(file); as count) {
                      <span class="small" data-remarks>
                        {{ i18n.t(remarksKey(file.partyKind), { count }) }}
                        <a routerLink="/after-sales">{{ i18n.t('afterSales.title') }}</a>
                      </span>
                    }
                    @if (heldOf(file); as amount) {
                      <span class="small" data-held>
                        {{ i18n.t('bankruptcy.heldOpen', { amount }) }}
                        <a routerLink="/held-amounts">{{ i18n.t('held.title') }}</a>
                      </span>
                    }
                    @for (line of paidOf(file); track $index) {
                      <span class="small" data-paid-since>{{ line }}</span>
                    }
                    @if (securityLines(file); as lines) {
                      <span class="small" data-security>
                        {{ i18n.t('bankruptcy.security', { list: lines.join('; ') }) }}
                        @if (guaranteeDay(file); as day) {
                          {{ i18n.t('bankruptcy.securityGuarantee', { day }) }}
                        }
                        <a routerLink="/held-amounts">{{ i18n.t('held.title') }}</a>
                      </span>
                    }
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-expanded]="paper() === file.id"
                      [attr.aria-label]="named('bankruptcy.paper', file)"
                      (click)="togglePaper(file.id)"
                    >
                      {{ i18n.t('bankruptcy.paper') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="named('bankruptcy.edit', file)"
                      (click)="edit(file)"
                    >
                      {{ i18n.t('bankruptcy.edit') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="named('bankruptcy.remove', file)"
                      (click)="remove(file)"
                    >
                      {{ i18n.t('bankruptcy.remove') }}
                    </button>
                  </div>
                  @if (paper() === file.id) {
                    <div class="panel">
                      <flie-office-paper
                        [label]="i18n.t('bankruptcy.paper')"
                        [paragraphs]="paperFor(file)"
                      />
                    </div>
                  }
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('bankruptcy.none') }}</li>
              }
            </ul>
            <p class="muted small">{{ i18n.t('bankruptcy.kept', { years: listed.years }) }}</p>
          </section>

          <section class="card" aria-labelledby="file-form">
            <h2 id="file-form">
              {{ i18n.t(editing() === null ? 'bankruptcy.add' : 'bankruptcy.change') }}
            </h2>
            <form class="form" (submit)="save($event)">
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="file-kind">{{
                    i18n.t('bankruptcy.partyKind')
                  }}</label>
                  <select id="file-kind" (change)="set('partyKind', $any($event.target).value)">
                    @for (kind of partyKinds; track kind) {
                      <option [value]="kind" [selected]="kind === draft().partyKind">
                        {{ i18n.t(partyKey(kind)) }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field grow">
                  <label class="field-label" for="file-name">{{
                    i18n.t('bankruptcy.partyName')
                  }}</label>
                  <input
                    id="file-name"
                    required
                    maxlength="160"
                    autocomplete="off"
                    list="file-customers"
                    [value]="draft().partyName"
                    (input)="set('partyName', $any($event.target).value)"
                  />
                  <datalist id="file-customers">
                    @for (name of customers(); track name) {
                      <option [value]="name"></option>
                    }
                  </datalist>
                </div>
                <div class="field grow">
                  <label class="field-label" for="file-number">{{
                    i18n.t('bankruptcy.companyNumber')
                  }}</label>
                  <input
                    id="file-number"
                    maxlength="20"
                    autocomplete="off"
                    [value]="draft().companyNumber"
                    (input)="set('companyNumber', $any($event.target).value)"
                  />
                </div>
              </div>
              <div class="form-row">
                @for (field of dayFields; track field) {
                  <div class="field grow">
                    <label class="field-label" [for]="'file-' + field">{{
                      i18n.t(fieldKey(field))
                    }}</label>
                    <input
                      [id]="'file-' + field"
                      type="date"
                      [required]="field === 'judgmentOn'"
                      [min]="field === 'judgmentOn' ? '' : draft().judgmentOn"
                      [max]="field === 'claimBy' ? '' : today()"
                      [value]="draft()[field]"
                      (input)="set(field, $any($event.target).value)"
                    />
                  </div>
                }
              </div>
              <p class="muted small">{{ i18n.t('bankruptcy.claimByHint') }}</p>
              <div class="form-row">
                @for (field of textFields; track field.id) {
                  <div class="field grow">
                    <label class="field-label" [for]="'file-' + field.id">{{
                      i18n.t(fieldKey(field.id))
                    }}</label>
                    <input
                      [id]="'file-' + field.id"
                      autocomplete="off"
                      [attr.maxlength]="field.max"
                      [value]="draft()[field.id]"
                      (input)="set(field.id, $any($event.target).value)"
                    />
                  </div>
                }
              </div>
              <h3>{{ i18n.t('bankruptcy.lines') }}</h3>
              @for (line of draft().lines; track $index) {
                <fieldset>
                  <legend>{{ i18n.t('bankruptcy.line', { number: $index + 1 }) }}</legend>
                  <div class="form-row">
                    <div class="field">
                      <label class="field-label" [for]="'line-kind-' + $index">{{
                        i18n.t('bankruptcy.lineKind')
                      }}</label>
                      <select
                        [id]="'line-kind-' + $index"
                        [disabled]="line.invoiceId !== null"
                        (change)="setLine($index, { kind: $any($event.target).value })"
                      >
                        @for (kind of lineKinds; track kind) {
                          <option [value]="kind" [selected]="kind === line.kind">
                            {{ i18n.t(lineKey(kind)) }}
                          </option>
                        }
                      </select>
                    </div>
                    <div class="field grow">
                      <label class="field-label" [for]="'line-text-' + $index">{{
                        i18n.t('bankruptcy.description')
                      }}</label>
                      <input
                        [id]="'line-text-' + $index"
                        required
                        maxlength="200"
                        autocomplete="off"
                        [value]="line.description"
                        (input)="setLine($index, { description: $any($event.target).value })"
                      />
                    </div>
                    <div class="field">
                      <label class="field-label" [for]="'line-amount-' + $index">{{
                        i18n.t('bankruptcy.amount')
                      }}</label>
                      <input
                        [id]="'line-amount-' + $index"
                        inputmode="decimal"
                        autocomplete="off"
                        [value]="line.amount"
                        (input)="setLine($index, { amount: $any($event.target).value })"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('bankruptcy.removeLineNamed', { number: $index + 1 })"
                    (click)="dropLine($index)"
                  >
                    {{ i18n.t('bankruptcy.removeLine') }}
                  </button>
                </fieldset>
              }
              @if (hasOwnGoods(draft().lines)) {
                <p class="notice small" role="note">{{ i18n.t('bankruptcy.ownGoods') }}</p>
              }
              <div class="row-actions">
                @if (owed().length > 0) {
                  <button type="button" class="btn btn-secondary" (click)="addInvoices()">
                    {{ i18n.t('bankruptcy.addInvoices', { count: owed().length }) }}
                  </button>
                }
                @if (heldToAdd().length > 0) {
                  <button type="button" class="btn btn-secondary" (click)="addHeld()">
                    {{ i18n.t('bankruptcy.addHeld', { count: heldToAdd().length }) }}
                  </button>
                }
                @if (remarksToAdd().length > 0) {
                  <button type="button" class="btn btn-secondary" (click)="addRemarks()">
                    {{ i18n.t('bankruptcy.addRemarks', { count: remarksToAdd().length }) }}
                  </button>
                }
                <button type="button" class="btn btn-secondary" (click)="addLine()">
                  {{ i18n.t('bankruptcy.addLine') }}
                </button>
              </div>
              @if (heldToAdd().length > 0) {
                <p class="muted small">{{ i18n.t('bankruptcy.addHeldHint') }}</p>
              }
              @if (remarksToAdd().length > 0) {
                <p class="muted small">{{ i18n.t('bankruptcy.addRemarksHint') }}</p>
              }
              @if (owed().length > 0) {
                <p class="muted small">
                  {{
                    i18n.t(withPayments() ? 'bankruptcy.invoicesOpen' : 'bankruptcy.invoicesFull')
                  }}
                </p>
              }
              <div class="row-actions">
                <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
                  {{ i18n.t('bankruptcy.save') }}
                </button>
                @if (editing() !== null) {
                  <button type="button" class="btn btn-secondary" (click)="reset()">
                    {{ i18n.t('common.cancel') }}
                  </button>
                }
              </div>
            </form>
          </section>
          <p class="muted small">{{ i18n.t('bankruptcy.vat') }}</p>
          <p class="muted small">{{ i18n.t('bankruptcy.source') }}</p>
        }
      }
    </div>
  `,
})
export class Bankruptcies implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly partyKinds = PARTY_KINDS;
  protected readonly lineKinds = LINE_KINDS;
  protected readonly dayFields = DAY_FIELDS;
  protected readonly textFields = TEXT_FIELDS;
  /** Null until the server answered. */
  protected readonly listed = signal<Listed | null>(null);
  private readonly invoices = signal<readonly OwedInvoice[]>([]);
  /** Complaints after handover, while the company keeps them. */
  private readonly remarks = signal<readonly OpenRemark[]>([]);
  /** Money held back, theirs and ours. */
  private readonly held = signal<readonly HeldAmount[]>([]);
  /** The company's own number as its invoices state it; null while none is known. */
  private readonly ownNumber = signal<string | null>(null);
  /** Whether the invoices show what is open, or their full amount. */
  protected readonly withPayments = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** The file being changed; null while starting a new one. */
  protected readonly editing = signal<BankruptcyFile | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  /** The one file whose paper is open, so printing never prints two. */
  protected readonly paper = signal<string | null>(null);
  /** Kept until the file is saved or edited, so sending the same one again adds it once. */
  private sendId: string = crypto.randomUUID();

  protected readonly customers = computed(() =>
    [...new Set(this.invoices().map(({ customer }) => customer))].sort(),
  );
  protected readonly owed = computed(() =>
    owedBy(this.draft().partyName, this.invoices(), this.draft().lines),
  );
  /** A subcontractor's open complaints that have no line yet; for a customer they are no claim. */
  protected readonly remarksToAdd = computed(() => {
    const draft = this.draft();
    if (draft.partyKind !== 'subcontractor') return [];
    const used = new Set(draft.lines.map(({ description }) => description));
    return remarksAbout(draft, this.remarks(), this.invoices())
      .map((remark) => this.remarkLine(remark))
      .filter((line) => !used.has(line));
  });
  /** Money this party holds back of the company that has no line yet. */
  protected readonly heldToAdd = computed(() => this.heldLines(this.draft()));
  protected readonly complete = computed(() => {
    const { partyName, judgmentOn, lines } = this.draft();
    return (
      partyName.trim() !== '' &&
      judgmentOn !== '' &&
      lines.every(
        ({ description, amount }) =>
          description.trim() !== '' && (amount.trim() === '' || parseAmountCents(amount) !== null),
      )
    );
  });

  ngOnInit(): void {
    void this.run(() => Promise.resolve()).then(() =>
      this.listed()?.enabled === true
        ? Promise.all([this.loadInvoices(), this.loadRemarks(), this.loadHeld()])
        : undefined,
    );
  }

  /** Only fills in lines; without them the office types what is owed. */
  private async loadInvoices(): Promise<void> {
    try {
      const paid = await this.api.get<CustomerPayments>('/customer-payments');
      this.withPayments.set(paid.enabled);
      if (paid.enabled) {
        this.ownNumber.set(
          paid.invoices.find(({ sellerVatNumber }) => sellerVatNumber !== null)?.sellerVatNumber ??
            null,
        );
        this.invoices.set(
          paid.invoices.map((invoice) => ({
            id: invoice.id,
            number: invoice.number,
            customer: invoice.billToName,
            projectLabel: invoice.projectLabel,
            cents: openCents(invoice),
          })),
        );
        return;
      }
      const { invoices, settings } = await this.api.get<InvoiceOverview>('/invoices');
      this.ownNumber.set(settings?.sellerVatNumber ?? null);
      this.invoices.set(
        invoices
          .filter(({ kind, state }) => kind === 'invoice' && state === 'issued')
          .map((invoice) => ({
            id: invoice.id,
            number: invoice.number ?? '',
            customer: invoice.billToName,
            projectLabel: invoice.projectLabel,
            cents: invoice.grossCents ?? 0,
          })),
      );
    } catch {
      this.invoices.set([]);
    }
  }

  /** Only a help too: a company that keeps no complaints has none here. */
  private async loadRemarks(): Promise<void> {
    try {
      const { enabled, files } = await this.api.get<AfterSalesList>('/after-sales');
      this.remarks.set(enabled ? files : []);
    } catch {
      this.remarks.set([]);
    }
  }

  /** Only a help: without it the office types what is held back. */
  private async loadHeld(): Promise<void> {
    try {
      this.held.set((await this.api.get<{ amounts: HeldAmount[] }>('/held-amounts')).amounts);
    } catch {
      this.held.set([]);
    }
  }

  private heldLines({
    partyName,
    lines,
  }: {
    readonly partyName: string;
    readonly lines: readonly { readonly description: string }[];
  }): { readonly description: string; readonly cents: number }[] {
    const used = new Set(lines.map(({ description }) => description));
    return heldBy(partyName, this.held(), this.invoices())
      .map((held) => ({ description: this.heldLine(held), cents: outstanding(held) }))
      .filter(({ description }) => !used.has(description));
  }

  private heldLine({ projectLabel, invoiceNumber, reference, heldOn }: HeldAmount): string {
    return [
      `${projectLabel}: ${this.i18n.t('bankruptcy.heldLine')}`,
      invoiceNumber === null
        ? null
        : this.i18n.t('bankruptcy.invoiceLine', { number: invoiceNumber }),
      reference,
      heldOn === null ? null : this.i18n.formatLocalDate(heldOn),
    ]
      .filter((part) => part !== null)
      .join(', ')
      .replace(/\s+/g, ' ')
      .slice(0, 200)
      .trim();
  }

  /** What an open file does not claim yet of the money held back; null when nothing. */
  protected heldOf(file: BankruptcyFile): string | null {
    if (file.closedOn !== null) return null;
    const cents = this.heldLines(file).reduce((sum, line) => sum + line.cents, 0);
    return cents === 0 ? null : formatEuro(cents, this.i18n.locale());
  }

  /** What an open file claims although it was paid, credited or released since. */
  protected paidOf(file: BankruptcyFile): string[] {
    if (file.closedOn !== null) return [];
    const euro = (cents: number): string => formatEuro(cents, this.i18n.locale());
    const open = ({ invoiceId, description }: ClaimLine): number | null => {
      if (invoiceId !== null)
        return this.withPayments()
          ? (this.invoices().find(({ id }) => id === invoiceId)?.cents ?? null)
          : null;
      const held = this.held().find((one) => this.heldLine(one) === description);
      return held === undefined ? null : outstanding(held);
    };
    return paidSince(file.lines, open).map(({ description, claimedCents, leftCents }) =>
      this.i18n.t(file.enteredOn === null ? 'bankruptcy.paidSince' : 'bankruptcy.paidEntered', {
        line: description,
        claimed: euro(claimedCents),
        left: euro(leftCents),
      }),
    );
  }

  /** What the company holds of this party, one text for each; null when nothing. */
  protected securityLines(file: BankruptcyFile): string[] | null {
    if (file.closedOn !== null) return null;
    const { i18n } = this;
    const lines = securityOf(file.partyName, this.held()).map((held) =>
      [
        `${i18n.t(`held.form.${held.form}`)} ${formatEuro(outstanding(held), i18n.locale())}`,
        held.projectLabel,
        held.reference,
        held.endsOn === null
          ? null
          : i18n.t('held.ends', { date: i18n.formatLocalDate(held.endsOn) }),
      ]
        .filter((part) => part !== null)
        .join(', '),
    );
    return lines.length === 0 ? null : lines;
  }

  /** The last day to name a guarantee of a bank or insurer; null when the company holds none. */
  protected guaranteeDay(file: BankruptcyFile): string | null {
    return securityOf(file.partyName, this.held()).some(
      ({ form }) => form === 'bank-guarantee' || form === 'insurance',
    )
      ? this.i18n.formatLocalDate(nameGuaranteeBy(file.judgmentOn))
      : null;
  }

  private remarkLine({ reportedOn, projectLabel, description }: OpenRemark): string {
    const day = this.i18n.formatLocalDate(reportedOn);
    const text = this.i18n.t('bankruptcy.remarkLine', { day, text: description });
    return (projectLabel === null ? text : `${projectLabel}: ${text}`)
      .replace(/\s+/g, ' ')
      .slice(0, 200)
      .trim();
  }

  protected remarksOf(file: BankruptcyFile): number {
    return file.closedOn === null ? remarksAbout(file, this.remarks(), this.invoices()).length : 0;
  }
  protected remarksKey(kind: PartyKind): MessageKey {
    return `bankruptcy.remarks.${kind}`;
  }

  /** Material on site can still be the company's own, which a claim does not get back. */
  protected hasOwnGoods(lines: readonly { readonly kind: LineKind }[]): boolean {
    return lines.some(({ kind }) => kind === 'material');
  }
  protected partyKey(kind: PartyKind): MessageKey {
    return `bankruptcy.party.${kind}`;
  }
  protected lineKey(kind: LineKind): MessageKey {
    return `bankruptcy.kind.${kind}`;
  }
  protected fieldKey(
    field: (typeof DAY_FIELDS)[number] | (typeof TEXT_FIELDS)[number]['id'],
  ): MessageKey {
    return `bankruptcy.${field}`;
  }
  protected named(key: MessageKey, file: BankruptcyFile): string {
    return `${this.i18n.t(key)}: ${file.partyName}`;
  }

  protected set<K extends keyof Draft>(field: K, value: Draft[K]): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
  protected setLine(index: number, change: Partial<DraftLine>): void {
    this.set(
      'lines',
      this.draft().lines.map((line, at) => (at === index ? { ...line, ...change } : line)),
    );
  }
  protected dropLine(index: number): void {
    this.set(
      'lines',
      this.draft().lines.filter((_, at) => at !== index),
    );
  }
  protected addLine(): void {
    this.set('lines', [...this.draft().lines, NEW_LINE]);
  }
  protected addRemarks(): void {
    this.set('lines', [
      ...this.draft().lines,
      ...this.remarksToAdd().map((description) => ({
        ...NEW_LINE,
        kind: 'other' as const,
        description,
      })),
    ]);
  }
  protected addHeld(): void {
    this.set('lines', [
      ...this.draft().lines,
      ...this.heldToAdd().map(({ description, cents }) => ({
        kind: 'other' as const,
        invoiceId: null,
        description,
        amount: amountText(cents),
      })),
    ]);
  }
  protected addInvoices(): void {
    this.set('lines', [
      ...this.draft().lines,
      ...this.owed().map(({ id, number, cents }) => ({
        kind: 'invoice' as const,
        invoiceId: id,
        description: this.i18n.t('bankruptcy.invoiceLine', { number }),
        amount: amountText(cents),
      })),
    ]);
  }

  protected edit(file: BankruptcyFile): void {
    this.message.set(null);
    this.editing.set(file);
    this.draft.set({
      partyKind: file.partyKind,
      partyName: file.partyName,
      companyNumber: file.companyNumber ?? '',
      judgmentOn: file.judgmentOn,
      claimBy: file.claimBy ?? '',
      court: file.court ?? '',
      trustee: file.trustee ?? '',
      enteredOn: file.enteredOn ?? '',
      reference: file.reference ?? '',
      closedOn: file.closedOn ?? '',
      lines: file.lines.map((line) => ({
        ...line,
        amount: line.amountCents === null ? '' : amountText(line.amountCents),
      })),
    });
    document.getElementById('file-kind')?.focus();
  }

  protected reset(): void {
    this.editing.set(null);
    this.draft.set(EMPTY);
    this.sendId = crypto.randomUUID();
  }

  protected togglePaper(id: string): void {
    this.paper.update((open) => (open === id ? null : id));
  }

  protected status(file: BankruptcyFile): { readonly text: string; readonly tone: string } {
    const state = claimState(file, this.today());
    const day = file.closedOn ?? file.enteredOn ?? file.claimBy;
    return {
      text: this.i18n.t(`bankruptcy.state.${state === 'soon' ? 'open' : state}`, {
        day: day === null ? '' : this.i18n.formatLocalDate(day),
      }),
      tone: TONES[state],
    };
  }

  private total(file: BankruptcyFile): string {
    const { cents, without } = claimTotal(file.lines);
    return this.i18n.t(without === 0 ? 'bankruptcy.total' : 'bankruptcy.totalWithout', {
      amount: formatEuro(cents, this.i18n.locale()),
      count: without,
    });
  }

  protected meta(file: BankruptcyFile): string {
    return [
      this.i18n.t(this.partyKey(file.partyKind)),
      file.companyNumber === null ? '' : formatCompanyNumber(file.companyNumber),
      this.i18n.t('bankruptcy.judged', { day: this.i18n.formatLocalDate(file.judgmentOn) }),
      this.total(file),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  /** What the Code says about a claim after the last day, while none was entered. */
  protected lateLine(file: BankruptcyFile): string | null {
    if (claimState(file, this.today()) !== 'passed') return null;
    const until = lateUntil(file.judgmentOn);
    return this.i18n.t(until < this.today() ? 'bankruptcy.lateOver' : 'bankruptcy.late', {
      day: this.i18n.formatLocalDate(until),
    });
  }

  protected paperFor(file: BankruptcyFile): string[] {
    const { i18n } = this;
    const day = (key: MessageKey, value: string | null): string =>
      value === null ? '' : `${i18n.t(key)}: ${i18n.formatLocalDate(value)}`;
    const text = (key: MessageKey, value: string | null): string =>
      value === null ? '' : `${i18n.t(key)}: ${value}`;
    const lines = (...parts: string[]): string => parts.filter((part) => part !== '').join('\n');
    return [
      i18n.t('bankruptcy.doc.title', { name: file.partyName }),
      lines(
        `${i18n.t('bankruptcy.doc.creditor')}: ${this.company.name()}`,
        `${i18n.t('bankruptcy.doc.ownNumber')}: ${
          this.ownNumber() ?? i18n.t('bankruptcy.doc.toComplete')
        }`,
        text(
          'bankruptcy.doc.partyNumber',
          file.companyNumber === null ? null : formatCompanyNumber(file.companyNumber),
        ),
        day('bankruptcy.judgmentOn', file.judgmentOn),
        day('bankruptcy.claimBy', file.claimBy),
        text('bankruptcy.court', file.court),
        text('bankruptcy.trustee', file.trustee),
        day('bankruptcy.enteredOn', file.enteredOn),
        text('bankruptcy.reference', file.reference),
      ),
      lines(
        ...file.lines.map(
          ({ kind, description, amountCents }: ClaimLine) =>
            `${i18n.t(this.lineKey(kind))}: ${description}, ${
              amountCents === null
                ? i18n.t('bankruptcy.noAmount')
                : formatEuro(amountCents, i18n.locale())
            }`,
        ),
      ),
      this.total(file),
      lines(
        ...(this.securityLines(file) ?? []).map(
          (line) => `${i18n.t('bankruptcy.doc.security')}: ${line}`,
        ),
      ),
      i18n.t('bankruptcy.doc.attach'),
      i18n.t('bankruptcy.doc.state'),
    ].filter((paragraph) => paragraph !== '');
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const draft = this.draft();
    const editing = this.editing();
    const optional = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    const fields = {
      partyKind: draft.partyKind,
      partyName: draft.partyName.trim(),
      companyNumber: optional(draft.companyNumber),
      judgmentOn: draft.judgmentOn,
      claimBy: optional(draft.claimBy),
      court: optional(draft.court),
      trustee: optional(draft.trustee),
      enteredOn: optional(draft.enteredOn),
      reference: optional(draft.reference),
      closedOn: optional(draft.closedOn),
      lines: draft.lines.map(({ kind, invoiceId, description, amount }) => ({
        kind,
        invoiceId,
        description: description.trim(),
        amountCents: amount.trim() === '' ? null : parseAmountCents(amount),
      })),
    };
    await this.run(async () => {
      if (editing === null)
        await this.api.send('POST', '/bankruptcy-files', { id: this.sendId, ...fields });
      else
        await this.api.send('PUT', `/bankruptcy-files/${editing.id}`, {
          ...fields,
          version: editing.version,
        });
      this.reset();
      this.message.set({ text: this.i18n.t('bankruptcy.saved'), error: false });
    });
  }

  protected async remove(file: BankruptcyFile): Promise<void> {
    if (!window.confirm(this.i18n.t('bankruptcy.confirmRemove', { name: file.partyName }))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/bankruptcy-files/${file.id}`);
      if (this.editing()?.id === file.id) this.reset();
      this.message.set({ text: this.i18n.t('bankruptcy.removed'), error: false });
    });
  }

  private async reopen(): Promise<void> {
    const id = this.editing()?.id;
    const text = this.message();
    try {
      const listed = await this.api.get<Listed>('/bankruptcy-files');
      this.listed.set(listed);
      const stored = listed.files.find((file) => file.id === id);
      if (stored === undefined) this.reset();
      else this.edit(stored);
      this.message.set(text);
    } catch {
      // The message already says that the change was not saved.
    }
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      this.listed.set(await this.api.get<Listed>('/bankruptcy-files'));
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? (error.reason ?? '') : '';
      this.message.set({
        text: this.i18n.t(
          REFUSALS.has(reason) ? (`bankruptcy.error.${reason}` as MessageKey) : 'bankruptcy.failed',
        ),
        error: true,
      });
      // What somebody else changed is loaded, so the next try starts from it.
      if (reason === 'stale-version') await this.reopen();
    } finally {
      this.busy.set(false);
    }
  }
}
