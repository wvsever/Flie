import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
  untracked,
  type WritableSignal,
  type OnInit,
} from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { PaymentDrafts } from '../shared/payment-draft';
import { InvoicePrefills, partOf } from '../shared/payment-prefill';
import { localToday } from '../shared/today';
import type { PaymentEntry, PaymentListing } from './counterparty-payment-rules';
import { formatMoney, parseCents, plainAmount } from './invoice-rules';
import type { RetainmentMode } from './withholding-check-rules';
import { WithholdingConsult } from './withholding-consult';
import {
  proposalCsv,
  proposeWithholding,
  REGIMES,
  withheldSince,
  WITHHOLDING_RATES,
  type Certificate,
  type PaymentKind,
  type ProposalLine,
  type Regime,
} from './withholding-proposal-rules';

type Texts = Readonly<Partial<Record<Regime, string>>>;

/**
 * The proposed withholding on a payment (BC34, ADR 0073), under the advice for a company whose
 * check reported an obligation. The office types the payment and what the official service shows,
 * confirms or changes each amount and downloads the list for the bank or accountant. Everything
 * stays in this page until the office takes the confirmed amounts to the payments page and saves
 * them there. Nothing is sent, paid or blocked.
 */
@Component({
  selector: 'flie-withholding-proposal',
  imports: [WithholdingConsult],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      display: grid;
      gap: 0.5rem;
      margin: 0;
      padding: 0;
      border: 0;
    }

    .choice input {
      flex: none;
    }

    .lines {
      display: grid;
      gap: 1rem;
      margin: 0 0 1rem;
      padding: 0;
      list-style: none;
    }
  `,
  template: `
    <form
      class="card form"
      aria-labelledby="proposal-heading"
      (submit)="$event.preventDefault()"
      data-withholding-proposal
    >
      <h2 id="proposal-heading">{{ i18n.t('withholdingProposal.title') }}</h2>
      <p class="small muted">{{ i18n.t('withholdingProposal.hint') }}</p>
      <div class="form-row">
        <div class="field grow">
          <label class="field-label" for="proposal-kind">{{
            i18n.t('withholdingProposal.kind')
          }}</label>
          <select id="proposal-kind" (change)="kind.set($any($event.target).value)">
            @for (option of kinds; track option) {
              <option [value]="option" [selected]="option === kind()">
                {{ i18n.t(kindKey(option)) }}
              </option>
            }
          </select>
        </div>
        <div class="field grow">
          <label class="field-label" for="proposal-reference">{{
            i18n.t('withholdingProposal.reference')
          }}</label>
          <input
            id="proposal-reference"
            maxlength="60"
            autocomplete="off"
            [value]="reference()"
            (input)="reference.set($any($event.target).value)"
          />
        </div>
      </div>
      <div class="form-row">
        <div class="field grow">
          <label class="field-label" for="proposal-invoice">{{
            i18n.t('withholdingProposal.invoice')
          }}</label>
          <input
            id="proposal-invoice"
            inputmode="decimal"
            autocomplete="off"
            [value]="invoice()"
            (input)="invoice.set($any($event.target).value)"
          />
        </div>
        <div class="field grow">
          <label class="field-label" for="proposal-payment">{{
            i18n.t('withholdingProposal.payment')
          }}</label>
          <input
            id="proposal-payment"
            inputmode="decimal"
            autocomplete="off"
            [value]="payment()"
            (input)="payment.set($any($event.target).value)"
          />
        </div>
        <div class="field grow">
          <label class="field-label" for="proposal-vat">{{
            i18n.t('withholdingProposal.vat')
          }}</label>
          <input
            id="proposal-vat"
            inputmode="decimal"
            autocomplete="off"
            [value]="vat()"
            (input)="vat.set($any($event.target).value)"
          />
        </div>
      </div>
      @if (start(); as start) {
        <p class="small" role="note" data-start>{{ start }}</p>
      }
      @if (askable(); as mode) {
        <flie-withholding-consult
          [companyNumber]="companyNumber()"
          [mode]="mode"
          [forPayment]="true"
          (useDebts)="shown.set($event)"
        />
      }
      <fieldset>
        <legend class="field-label">{{ i18n.t('withholdingProposal.shown') }}</legend>
        @for (regime of regimes; track regime) {
          <label class="choice">
            <input
              type="checkbox"
              [checked]="shown()[regime]"
              (change)="show(regime, $any($event.target).checked)"
            />
            <span>{{ i18n.t(regimeKey(regime)) }}</span>
          </label>
        }
      </fieldset>
      @for (regime of certificateRegimes(); track regime) {
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" [for]="'certificate-debt-' + regime">{{
              i18n.t('withholdingProposal.certificateDebt', { name: i18n.t(regimeKey(regime)) })
            }}</label>
            <input
              [id]="'certificate-debt-' + regime"
              inputmode="decimal"
              autocomplete="off"
              [value]="certificateDebt()[regime] ?? ''"
              (input)="setText(certificateDebt, regime, $any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" [for]="'certificate-day-' + regime">{{
              i18n.t('withholdingProposal.certificateDay', { name: i18n.t(regimeKey(regime)) })
            }}</label>
            <input
              [id]="'certificate-day-' + regime"
              type="date"
              [value]="certificateDay()[regime] ?? ''"
              (input)="setText(certificateDay, regime, $any($event.target).value)"
            />
          </div>
        </div>
        @if (alreadyWithheld()[regime]; as cents) {
          <p class="small notice" role="note" [attr.data-already]="regime">
            {{
              i18n.t('withholdingProposal.already', {
                name: i18n.t(regimeKey(regime)),
                day: i18n.formatLocalDate(certificateDay()[regime] ?? ''),
                amount: money(cents),
              })
            }}
          </p>
        }
      }
      @if (certificateRegimes().length > 0 && recorded() === 'failed') {
        <p class="small muted" role="status">{{ i18n.t('withholdingProposal.alreadyUnread') }}</p>
      }

      <div aria-live="polite">
        @if (proposal().refusal; as refusal) {
          <p class="small notice" data-refusal>{{ i18n.t(refusalKey(refusal)) }}</p>
        }
      </div>
      @if (lines().length > 0) {
        <ul class="lines">
          @for (line of lines(); track line.regime) {
            <li [attr.data-line]="line.regime">
              <div class="field">
                <label class="field-label" [for]="'confirm-' + line.regime">{{
                  i18n.t('withholdingProposal.confirm', { name: i18n.t(regimeKey(line.regime)) })
                }}</label>
                <input
                  [id]="'confirm-' + line.regime"
                  inputmode="decimal"
                  autocomplete="off"
                  [value]="confirmedText()[line.regime] ?? plain(line.cents)"
                  [attr.aria-describedby]="'why-' + line.regime"
                  (input)="setText(confirmedText, line.regime, $any($event.target).value)"
                />
              </div>
              <p class="small muted" [id]="'why-' + line.regime">
                {{
                  i18n.t('withholdingProposal.why', {
                    amount: money(line.cents),
                    percent: line.percent,
                    source: source(line.regime),
                  })
                }}
                @for (note of line.notes; track note) {
                  {{ i18n.t(noteKey(note)) }}
                }
              </p>
            </li>
          }
        </ul>
        @if (rest(); as rest) {
          <p data-rest>
            <strong>{{
              i18n.t('withholdingProposal.rest', {
                withheld: money(rest.withheldCents),
                rest: money(rest.restCents),
              })
            }}</strong>
          </p>
          <button type="button" class="btn btn-secondary" (click)="download()">
            {{ i18n.t('withholdingProposal.download') }}
          </button>
          @if (mayRecord()) {
            <button type="button" class="btn btn-secondary" (click)="record()">
              {{ i18n.t('withholdingProposal.record') }}
            </button>
          }
        } @else {
          <p class="small notice-error" role="status">
            {{ i18n.t('withholdingProposal.badConfirmed') }}
          </p>
        }
        <p class="small muted">
          {{
            i18n.t('withholdingProposal.rates', {
              version: rates.version,
              day: i18n.formatLocalDate(rates.readOn),
            })
          }}
        </p>
      }
    </form>
  `,
})
export class WithholdingProposal implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly drafts = inject(PaymentDrafts);
  private readonly prefills = inject(InvoicePrefills);
  private readonly company = inject(CompanyProfile);
  readonly companyNumber = input.required<string>();
  readonly companyName = input.required<string>();
  readonly paymentDay = input.required<string>();
  /** When the check that counts was made, for the file. */
  readonly checkedAt = input.required<string>();
  /** How RSZ's service is configured; null where it is not. */
  readonly service = input<RetainmentMode | null>(null);

  protected readonly rates = WITHHOLDING_RATES;
  protected readonly regimes = REGIMES;
  protected readonly kinds: readonly PaymentKind[] = ['invoice', 'advance', 'credit-note'];

  protected readonly kind = this.perCompany<PaymentKind>(() => 'invoice');
  protected readonly reference = this.perCompany(() => '');
  protected readonly invoice = this.perCompany(() => '');
  protected readonly payment = this.perCompany(() => '');
  protected readonly vat = this.perCompany(() => '0');
  protected readonly shown = this.perCompany<Readonly<Record<Regime, boolean>>>(() => ({
    rsz: false,
    tax: false,
    rsvz: false,
  }));
  protected readonly certificateDebt = this.perCompany<Texts>(() => ({}));
  protected readonly certificateDay = this.perCompany<Texts>(() => ({}));

  /** Another company starts empty: one company's invoice never carries over to the next. */
  private perCompany<T>(initial: () => T): WritableSignal<T> {
    return linkedSignal({ source: () => this.companyNumber(), computation: initial });
  }

  /** What the page says about the payment it started with; null for a whole invoice. */
  protected readonly start = this.perCompany<string | null>(() => null);

  /** A supplier's document the office came from fills in its amounts, with what is left to pay. */
  ngOnInit(): void {
    const document = this.prefills.take(this.companyNumber());
    if (document === null) return;
    this.kind.set(document.kind);
    this.reference.set(document.number);
    this.invoice.set(plainAmount(document.netCents));
    const part = partOf(document);
    this.payment.set(plainAmount(part.netCents));
    this.vat.set(plainAmount(part.vatCents));
    const { payCents } = document;
    if (payCents === null) this.start.set(this.i18n.t('withholdingProposal.start.unknown'));
    else if (payCents === 0) this.start.set(this.i18n.t('withholdingProposal.start.settled'));
    else if (payCents !== undefined && payCents < document.netCents + document.vatCents)
      this.start.set(
        this.i18n.t('withholdingProposal.start.part', { amount: this.money(payCents) }),
      );
  }

  private readonly vatCents = computed(() => parseCents(this.vat()));
  protected readonly certificateRegimes = computed(() =>
    REGIMES.filter(
      (regime) =>
        this.shown()[regime] &&
        WITHHOLDING_RATES.regimes[regime].certificate &&
        (parseCents(this.invoice()) ?? 0) >= WITHHOLDING_RATES.certificateFromCents,
    ),
  );

  /** The payments recorded for this company, read only once a certificate can limit an amount. */
  protected readonly recorded = signal<readonly PaymentEntry[] | 'failed'>([]);
  protected readonly alreadyWithheld = computed(() => {
    const entries = this.recorded();
    const sums: Partial<Record<Regime, number>> = {};
    if (entries === 'failed') return sums;
    for (const regime of this.certificateRegimes())
      sums[regime] = withheldSince(
        entries,
        regime,
        this.certificateDay()[regime] ?? '',
        this.paymentDay(),
      );
    return sums;
  });
  /** The company whose payments are needed; null while no certificate field is shown. */
  private readonly paymentsOf = computed(() =>
    this.certificateRegimes().length > 0 ? this.companyNumber() : null,
  );

  constructor() {
    effect(() => {
      const number = this.paymentsOf();
      untracked(() => {
        this.recorded.set([]);
        if (number !== null) void this.loadPayments(number);
      });
    });
  }

  private async loadPayments(number: string): Promise<void> {
    let entries: readonly PaymentEntry[] | 'failed' = 'failed';
    try {
      entries = (
        await this.api.get<PaymentListing>(`/counterparty-payments?companyNumber=${number}`)
      ).entries;
    } catch {
      // The proposal stays usable; the page says that it could not look.
    }
    // Another company chosen meanwhile: its own payments count.
    if (this.paymentsOf() === number) this.recorded.set(entries);
  }

  protected readonly proposal = computed(() => {
    const paymentCents = parseCents(this.payment());
    const invoiceCents = parseCents(this.invoice());
    const certificates: Partial<Record<Regime, Certificate>> = {};
    for (const regime of this.certificateRegimes()) {
      const debt = this.certificateDebt()[regime]?.trim() ?? '';
      const debtCents = debt === '' ? null : parseCents(debt);
      if (debtCents !== null)
        certificates[regime] = { debtCents, issuedOn: this.certificateDay()[regime] ?? '' };
    }
    return proposeWithholding({
      kind: this.kind(),
      paymentDay: this.paymentDay(),
      paymentCents: this.vatCents() === null ? 0 : (paymentCents ?? 0),
      invoiceCents: invoiceCents ?? 0,
      shown: this.shown(),
      certificates,
    });
  });
  protected readonly lines = computed<readonly ProposalLine[]>(() => {
    const proposal = this.proposal();
    return proposal.refusal === null ? proposal.lines : [];
  });
  /** What the office typed over a proposal; a new proposal clears it. */
  protected readonly confirmedText = linkedSignal<readonly ProposalLine[], Texts>({
    source: this.lines,
    computation: () => ({}),
  });
  private readonly confirmed = computed<Readonly<Partial<Record<Regime, number>>> | null>(() => {
    const result: Partial<Record<Regime, number>> = {};
    for (const line of this.lines()) {
      const text = this.confirmedText()[line.regime];
      const cents = text === undefined ? line.cents : text.trim() === '' ? null : parseCents(text);
      if (cents === null) return null;
      result[line.regime] = cents;
    }
    return result;
  });
  /** The withheld total and what is left for the contractor; null while an amount can't be right. */
  protected readonly rest = computed(() => {
    const confirmed = this.confirmed();
    if (confirmed === null) return null;
    const withheldCents = Object.values(confirmed).reduce((sum, cents) => sum + cents, 0);
    const paymentCents = parseCents(this.payment()) ?? 0;
    if (withheldCents > paymentCents) return null;
    return { withheldCents, restCents: paymentCents + (this.vatCents() ?? 0) - withheldCents };
  });

  /** An obligation shown holds only when it is asked, so the service says nothing of another day. */
  protected readonly askable = computed(() =>
    this.paymentDay() === localToday(this.company.timeZone()) ? this.service() : null,
  );

  /** Only a payment made can be recorded, so not one planned for a later day. */
  protected readonly mayRecord = computed(
    () => this.paymentDay() <= localToday(this.company.timeZone()),
  );

  /** Fills in the payment on the payments page; the office saves it there. */
  protected record(): void {
    const confirmed = this.confirmed();
    const rest = this.rest();
    if (confirmed === null || rest === null) return;
    this.drafts.put({
      companyNumber: this.companyNumber(),
      paidOn: this.paymentDay(),
      amountCents: rest.restCents,
      invoiceReference: this.reference().trim(),
      withheld: {
        rszCents: confirmed.rsz ?? 0,
        taxCents: confirmed.tax ?? 0,
        rsvzCents: confirmed.rsvz ?? 0,
      },
    });
    void this.router.navigate(['/withholding-checks/payments'], {
      queryParams: { number: this.companyNumber() },
    });
  }

  protected show(regime: Regime, checked: boolean): void {
    this.shown.update((shown) => ({ ...shown, [regime]: checked }));
  }

  protected setText(
    target: { update(change: (texts: Texts) => Texts): void },
    regime: Regime,
    text: string,
  ): void {
    target.update((texts) => ({ ...texts, [regime]: text }));
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected plain(cents: number): string {
    return plainAmount(cents);
  }

  protected source(regime: Regime): string {
    return WITHHOLDING_RATES.regimes[regime].source;
  }

  protected kindKey(kind: PaymentKind): MessageKey {
    return `withholdingProposal.kind.${kind}`;
  }

  protected regimeKey(regime: Regime): MessageKey {
    return `withholdingProposal.regime.${regime}`;
  }

  protected refusalKey(
    refusal: NonNullable<ReturnType<typeof this.proposal>['refusal']>,
  ): MessageKey {
    return `withholdingProposal.refusal.${refusal}`;
  }

  protected noteKey(note: ProposalLine['notes'][number]): MessageKey {
    return `withholdingProposal.note.${note}`;
  }

  protected download(): void {
    const confirmed = this.confirmed();
    if (confirmed === null || this.rest() === null) return;
    const csv = proposalCsv({
      companyNumber: this.companyNumber(),
      companyName: this.companyName(),
      paymentDay: this.paymentDay(),
      invoiceReference: this.reference().trim(),
      paymentCents: parseCents(this.payment()) ?? 0,
      vatCents: this.vatCents() ?? 0,
      checkedAt: this.checkedAt(),
      lines: this.lines(),
      confirmed,
    });
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-withholding-${this.companyNumber()}-${this.paymentDay()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
}
