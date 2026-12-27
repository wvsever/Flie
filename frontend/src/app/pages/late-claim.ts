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
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import { parseAmountCents } from '../shared/quotations';
import { remindersOf, type CollectedInvoice } from './customer-payment-rules';
import { InterestRateForm } from './interest-rate-form';
import {
  percentText,
  readPercent,
  type InterestLine,
  type InterestRate,
  type RateKind,
} from './interest-rules';
import { lateClaim } from './late-claim-rules';
import { LetterMail } from './letter-mail';
import { OfficePaper } from './office-paper';

/**
 * Interest and costs on one late invoice (BC66, ADR 0177), with the letter that asks for them. The
 * office types what its own terms say; nothing of the calculation is stored, and the invoice does not
 * change. The letter can go by e-mail (ADR 0190); Flie then keeps that letter as it went.
 */
@Component({
  selector: 'flie-late-claim',
  imports: [FormField, InterestRateForm, LetterMail, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (needsDay()) {
      <flie-form-field
        name="claim-day"
        kind="date"
        [label]="i18n.t('lateClaim.lastDay')"
        [hint]="i18n.t('lateClaim.lastDayHint')"
        [min]="invoice().issuedOn"
        [max]="today()"
        [value]="lastDay()"
        (valueChange)="lastDay.set($event)"
      />
    }
    @if (asksRate()) {
      <flie-form-field
        name="claim-rate"
        mode="decimal"
        [label]="i18n.t('lateClaim.rate')"
        [hint]="i18n.t(consumer() ? 'lateClaim.rateHint.consumer' : 'lateClaim.rateHint.business')"
        [max]="6"
        [value]="rate()"
        (valueChange)="rate.set($event)"
      />
    }
    @if (consumer()) {
      <flie-form-field
        name="claim-compensation"
        mode="decimal"
        [label]="i18n.t('lateClaim.compensation')"
        [hint]="i18n.t('lateClaim.compensationHint')"
        [max]="12"
        [value]="compensation()"
        (valueChange)="compensation.set($event)"
      />
      @if (rateBp() !== null) {
        <p>
          <label>
            <input
              type="checkbox"
              [checked]="fromReminder()"
              (change)="fromReminder.set($any($event.target).checked)"
            />
            {{ i18n.t('lateClaim.fromReminder') }}
          </label>
        </p>
      }
    }
    @if (wrong()) {
      <p class="notice notice-error" role="alert">{{ i18n.t('lateClaim.wrong') }}</p>
    }
    @if (loadFailed()) {
      <p class="notice notice-error" role="alert">{{ i18n.t('lateClaim.failed') }}</p>
    }
    @if (rates() !== null && !wrong()) {
      @if (ready(); as claim) {
        @for (period of claim.interest.missing; track period) {
          <flie-interest-rate-form
            [kind]="rateKind"
            [startsOn]="period"
            (saved)="rates.set($event)"
          />
        }
        @if (claim.interest.missing.length === 0) {
          <ul class="rows">
            @for (line of claim.interest.lines; track line.from) {
              <li class="row" data-interest>
                <span class="row-main">{{ lineText(line) }}</span>
                <span>{{ euro(line.interestCents) }}</span>
              </li>
            }
            @if (claim.costsCents > 0) {
              <li class="row" data-costs>
                <span class="row-main">{{ costsText() }}</span>
                <span>{{ euro(claim.costsCents) }}</span>
              </li>
            }
          </ul>
          <p>
            <strong>{{
              i18n.t('lateClaim.total', {
                extra: euro(claim.interest.totalCents + claim.costsCents),
                total: euro(claim.totalCents),
              })
            }}</strong>
          </p>
          @if (claim.rateLowered) {
            <p class="notice small" role="note">{{ i18n.t('lateClaim.rateLowered') }}</p>
          }
          @if (claim.costsLowered) {
            <p class="notice small" role="note">{{ i18n.t('lateClaim.costsLowered') }}</p>
          }
          <p class="muted small">
            {{ i18n.t(consumer() ? 'lateClaim.check.consumer' : 'lateClaim.check.business') }}
          </p>
          @if (invoice().customerKind === 'authority') {
            <p class="muted small">{{ i18n.t('lateClaim.check.authority') }}</p>
          }
          <p class="muted small">{{ i18n.t('lateClaim.counted') }}</p>
          <flie-office-paper [label]="i18n.t('lateClaim.letter')" [paragraphs]="letter()" />
          <flie-letter-mail
            kind="late-claim"
            label="lateClaim.mail"
            [subjectId]="invoice().id"
            [title]="i18n.t('lateClaim.doc.subject', { number: invoice().number })"
            [paragraphs]="letter()"
            [writtenOn]="today()"
          />
        }
      } @else {
        <p class="notice small" role="note" data-claim-state>{{ stateText() }}</p>
      }
    }
    <p class="muted small">{{ i18n.t('lateClaim.source') }}</p>
  `,
})
export class LateClaimPanel implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly invoice = input.required<CollectedInvoice>();
  readonly today = input.required<string>();

  protected readonly rateKind: RateKind = 'commercial';
  /** What the office typed for periods this version does not know; null until the server answered. */
  protected readonly rates = signal<readonly InterestRate[] | null>(null);
  protected readonly loadFailed = signal(false);
  protected readonly lastDay = signal('');
  protected readonly rate = signal('');
  protected readonly compensation = signal('');
  protected readonly fromReminder = signal(false);

  protected readonly consumer = computed(() => this.invoice().customerKind === 'consumer');
  protected readonly asksRate = computed(
    () => this.consumer() || this.invoice().customerKind === 'business',
  );
  protected readonly needsDay = computed(
    () => this.invoice().dueOn === null && this.invoice().customerKind !== 'unknown',
  );
  protected readonly rateBp = computed(() => readPercent(this.rate()));
  private readonly compensationCents = computed(() => parseAmountCents(this.compensation()));
  protected readonly wrong = computed(
    () =>
      (this.rate().trim() !== '' && this.rateBp() === null) ||
      (this.compensation().trim() !== '' && this.compensationCents() === null),
  );
  private readonly claim = computed(() =>
    lateClaim(
      this.invoice(),
      {
        lastDay: this.invoice().dueOn ?? (this.lastDay() === '' ? null : this.lastDay()),
        rateBp: this.rateBp(),
        compensationCents: this.compensationCents(),
        fromReminder: this.fromReminder(),
      },
      this.today(),
      this.rates() ?? [],
    ),
  );
  protected readonly ready = computed(() => {
    const claim = this.claim();
    return claim.state === 'ready' ? claim : null;
  });
  protected readonly stateText = computed(() => {
    const claim = this.claim();
    return this.i18n.t(`lateClaim.state.${claim.state}` as MessageKey, {
      day: claim.state === 'term-runs' ? this.day(claim.until) : '',
    });
  });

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

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  private day(value: string): string {
    return this.i18n.formatLocalDate(value);
  }
  protected lineText(line: InterestLine): string {
    return this.i18n.t(line.days === 1 ? 'lateClaim.line.one' : 'lateClaim.line', {
      rate: percentText(line.rateBp, this.i18n.locale()),
      amount: this.euro(line.cents),
      from: this.day(line.from),
      until: this.day(line.until),
      days: line.days,
    });
  }
  protected costsText(): string {
    return this.i18n.t(this.consumer() ? 'lateClaim.costs.consumer' : 'lateClaim.costs.business');
  }

  protected readonly letter = computed((): string[] => {
    const claim = this.ready();
    if (claim === null) return [];
    const { i18n } = this;
    const invoice = this.invoice();
    const dueOn = invoice.dueOn ?? this.lastDay();
    const first = remindersOf(invoice).find(({ happenedOn }) => happenedOn > dueOn);
    const lines = (...parts: (string | null)[]): string =>
      parts.filter((part) => part !== null && part !== '').join('\n');
    return [
      lines(
        invoice.sellerName,
        invoice.sellerAddress,
        invoice.sellerVatNumber === null
          ? null
          : i18n.t('customerPayments.doc.number', { number: invoice.sellerVatNumber }),
      ),
      lines(invoice.billToName, invoice.billToAddress),
      this.day(this.today()),
      i18n.t('lateClaim.doc.subject', { number: invoice.number }),
      i18n.t(claim.openCents > 0 ? 'lateClaim.doc.open' : 'lateClaim.doc.late', {
        number: invoice.number,
        day: this.day(dueOn),
        amount: this.euro(claim.openCents),
      }),
      this.consumer() && first !== undefined
        ? i18n.t('lateClaim.doc.reminded', { day: this.day(first.happenedOn) })
        : '',
      i18n.t(this.consumer() ? 'lateClaim.doc.basis.consumer' : 'lateClaim.doc.basis.business'),
      lines(
        ...claim.interest.lines.map(
          (line) => `${this.lineText(line)}: ${this.euro(line.interestCents)}`,
        ),
        claim.costsCents === 0 ? null : `${this.costsText()}: ${this.euro(claim.costsCents)}`,
        claim.openCents > 0
          ? i18n.t('customerPayments.doc.left', { amount: this.euro(claim.openCents) })
          : null,
        i18n.t('lateClaim.doc.total', {
          amount: this.euro(claim.totalCents),
          day: this.day(this.today()),
        }),
      ),
      claim.openCents > 0 && claim.interest.lines.length > 0 ? i18n.t('lateClaim.doc.runs') : '',
      invoice.sellerBankAccount === null
        ? ''
        : i18n.t('customerPayments.doc.account', {
            account: invoice.sellerBankAccount,
            number: invoice.number,
          }),
      i18n.t('customerPayments.doc.crossed'),
      i18n.t('customerPayments.doc.sign', { company: invoice.sellerName }),
    ].filter((paragraph) => paragraph !== '');
  });
}
