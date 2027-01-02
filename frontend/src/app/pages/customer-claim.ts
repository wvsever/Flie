import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import type { LateCustomer } from './customer-overview-rules';
import type { CollectedInvoice } from './customer-payment-rules';
import { InterestRateForm } from './interest-rate-form';
import { percentText, readPercent, type InterestLine, type InterestRate } from './interest-rules';
import { lateClaim, type LateClaim } from './late-claim-rules';
import { OfficePaper } from './office-paper';

type Ready = Extract<LateClaim, { state: 'ready' }>;

/**
 * Interest and costs on all late invoices of a business or a public authority, with one letter
 * (BC66, ADR 0177 amendment of 2 January 2027). Each invoice is worked out by itself, as on the
 * invoice alone; nothing is stored.
 */
@Component({
  selector: 'flie-customer-claim',
  imports: [FormField, InterestRateForm, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (business()) {
      <flie-form-field
        name="all-claim-rate"
        mode="decimal"
        [label]="i18n.t('lateClaim.rate')"
        [hint]="i18n.t('lateClaim.rateHint.business')"
        [max]="6"
        [value]="rate()"
        (valueChange)="rate.set($event)"
      />
    }
    @if (wrong()) {
      <p class="notice notice-error" role="alert">{{ i18n.t('lateClaim.wrong') }}</p>
    }
    @if (loadFailed()) {
      <p class="notice notice-error" role="alert">{{ i18n.t('lateClaim.failed') }}</p>
    }
    @if (rates() !== null && !wrong()) {
      @for (period of missing(); track period) {
        <flie-interest-rate-form
          kind="commercial"
          [startsOn]="period"
          (saved)="rates.set($event)"
        />
      } @empty {
        <ul class="rows">
          @for (each of claims(); track each.invoice.id) {
            <li class="row" [attr.data-claim]="each.invoice.number">
              <span class="row-main">{{
                i18n.t('customerClaim.line', {
                  number: each.invoice.number,
                  interest: euro(each.claim.interest.totalCents),
                  costs: euro(each.claim.costsCents),
                })
              }}</span>
              <span>{{ euro(each.claim.totalCents) }}</span>
            </li>
          }
        </ul>
        <p>
          <strong>{{
            i18n.t('lateClaim.total', { extra: euro(extraCents()), total: euro(totalCents()) })
          }}</strong>
        </p>
        <p class="muted small">{{ i18n.t('lateClaim.check.business') }}</p>
        @if (authority()) {
          <p class="muted small">{{ i18n.t('lateClaim.check.authority') }}</p>
        }
        <p class="muted small">{{ i18n.t('lateClaim.counted') }}</p>
        <flie-office-paper [label]="i18n.t('lateClaim.letter')" [paragraphs]="letter()" />
      }
    }
    <p class="muted small">{{ i18n.t('lateClaim.source') }}</p>
  `,
})
export class CustomerClaim implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly customer = input.required<LateCustomer>();
  readonly today = input.required<string>();

  /** What the office typed for periods this version does not know; null until the server answered. */
  protected readonly rates = signal<readonly InterestRate[] | null>(null);
  protected readonly loadFailed = signal(false);
  protected readonly rate = signal('');
  private readonly rateBp = computed(() => readPercent(this.rate()));
  protected readonly wrong = computed(() => this.rate().trim() !== '' && this.rateBp() === null);
  /** An agreed rate never binds a public authority, so only a business is asked for one. */
  protected readonly business = computed(() => this.has('business'));
  protected readonly authority = computed(() => this.has('authority'));

  protected readonly claims = computed(() =>
    this.customer().invoices.flatMap(
      (invoice): { readonly invoice: CollectedInvoice; readonly claim: Ready }[] => {
        const claim = lateClaim(
          invoice,
          {
            lastDay: invoice.dueOn,
            rateBp: this.rateBp(),
            compensationCents: null,
            fromReminder: false,
          },
          this.today(),
          this.rates() ?? [],
        );
        return claim.state === 'ready' ? [{ invoice, claim }] : [];
      },
    ),
  );
  /** The half years whose official rate nobody knows; no total is shown until all are typed. */
  protected readonly missing = computed(() =>
    [...new Set(this.claims().flatMap(({ claim }) => claim.interest.missing))].sort(),
  );
  protected readonly totalCents = computed(() =>
    this.claims().reduce((sum, { claim }) => sum + claim.totalCents, 0),
  );
  protected readonly extraCents = computed(() =>
    this.claims().reduce((sum, { claim }) => sum + claim.interest.totalCents + claim.costsCents, 0),
  );

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.rates.set((await this.api.get<{ rates: InterestRate[] }>('/interest-rates')).rates);
    } catch {
      this.loadFailed.set(true);
    }
  }

  private has(kind: CollectedInvoice['customerKind']): boolean {
    return this.customer().invoices.some(({ customerKind }) => customerKind === kind);
  }
  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  private lineText(line: InterestLine): string {
    const text = this.i18n.t(line.days === 1 ? 'lateClaim.line.one' : 'lateClaim.line', {
      rate: percentText(line.rateBp, this.i18n.locale()),
      amount: this.euro(line.cents),
      from: this.i18n.formatLocalDate(line.from),
      until: this.i18n.formatLocalDate(line.until),
      days: line.days,
    });
    return `${text}: ${this.euro(line.interestCents)}`;
  }

  protected readonly letter = computed((): string[] => {
    const { i18n } = this;
    const claims = this.claims();
    const seller = claims.at(-1)?.invoice;
    if (seller === undefined) return [];
    const today = i18n.formatLocalDate(this.today());
    const lines = (...parts: (string | null)[]): string =>
      parts.filter((part) => part !== null && part !== '').join('\n');
    const accounts = new Map<string, string[]>();
    for (const { invoice } of claims)
      if (invoice.sellerBankAccount !== null)
        accounts.set(invoice.sellerBankAccount, [
          ...(accounts.get(invoice.sellerBankAccount) ?? []),
          invoice.number,
        ]);
    return [
      lines(
        seller.sellerName,
        seller.sellerAddress,
        seller.sellerVatNumber === null
          ? null
          : i18n.t('customerPayments.doc.number', { number: seller.sellerVatNumber }),
      ),
      lines(seller.billToName, seller.billToAddress),
      today,
      i18n.t('customerClaim.doc.subject', { count: claims.length }),
      i18n.t('customerClaim.doc.open', { count: claims.length }),
      i18n.t('lateClaim.doc.basis.business'),
      ...claims.map(({ invoice, claim }) =>
        lines(
          i18n.t('customerOverview.doc.invoice', { number: invoice.number }),
          i18n.t('customerPayments.doc.due', { day: i18n.formatLocalDate(invoice.dueOn ?? '') }),
          i18n.t('customerPayments.doc.left', { amount: this.euro(claim.openCents) }),
          ...claim.interest.lines.map((line) => this.lineText(line)),
          `${i18n.t('lateClaim.costs.business')}: ${this.euro(claim.costsCents)}`,
          invoice.customerReference === null
            ? null
            : i18n.t('customerPayments.doc.reference', { reference: invoice.customerReference }),
        ),
      ),
      i18n.t('lateClaim.doc.total', { amount: this.euro(this.totalCents()), day: today }),
      i18n.t('lateClaim.doc.runs'),
      ...[...accounts].map(([account, numbers]) =>
        i18n.t('customerPayments.doc.account', { account, number: numbers.join(', ') }),
      ),
      i18n.t('customerOverview.doc.crossed'),
      i18n.t('customerPayments.doc.sign', { company: seller.sellerName }),
    ];
  });
}
