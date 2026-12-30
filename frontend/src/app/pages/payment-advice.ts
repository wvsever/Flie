import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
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
import { localToday } from '../shared/today';
import { formatCompanyNumber } from './chain';
import { BankruptcyWarning } from './bankruptcy-warning';
import { ClaimWarning } from './claim-warning';
import { isDay, paymentAdvice, type AdviceKind } from './payment-advice-rules';
import {
  counterpartyLines,
  readCompanyNumber,
  type CheckOutcome,
  type WithholdingCheck,
  type WithholdingListing,
  WITHHOLDING_SERVICE,
} from './withholding-check-rules';
import { WithholdingProposal } from './withholding-proposal';

/** The server returns at most this many checks of one company, newest first. */
const HISTORY_LIMIT = 200;

/**
 * Advice before a payment to a counterparty (BC3, ADR 0053). The office chooses the company and
 * the day it pays, or paid, and sees what its recorded withholding checks (ADR 0041) say about
 * that day: no check, stale, an obligation reported, or no answer from the service. Worked out
 * in the browser; nothing is stored and no payment is blocked or made. Where a fresh check
 * reported an obligation, a proposed withholding follows (BC34, ADR 0073).
 */
@Component({
  selector: 'flie-payment-advice',
  imports: [BankruptcyWarning, ClaimWarning, RouterLink, WithholdingProposal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .advice {
      display: grid;
      gap: 0.5rem;
      margin: 0 0 1rem;
      padding: 0;
      list-style: none;
    }

    /* A line to act on before paying stands apart from the information lines. */
    .advice-warning {
      background: var(--warn-soft);
    }

    /* Company names are long: on a phone the company takes the whole row, the day the next. */
    .company-field {
      flex: 2 1 16rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('paymentAdvice.title') }}</h1>
        <p class="muted">{{ i18n.t('paymentAdvice.hint') }}</p>
      </header>
      <p class="notice" role="note">
        {{ i18n.t('paymentAdvice.never') }}
        <a [href]="service" target="_blank" rel="noopener noreferrer">{{
          i18n.t('withholding.service')
        }}</a>
      </p>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (listing() !== null) {
        <form
          class="card form"
          aria-labelledby="payment-heading"
          (submit)="$event.preventDefault()"
        >
          <h2 id="payment-heading">{{ i18n.t('paymentAdvice.paymentTitle') }}</h2>
          <div class="form-row">
            <div class="field company-field">
              <label class="field-label" for="payment-company">{{
                i18n.t('paymentAdvice.company')
              }}</label>
              <select id="payment-company" (change)="companyNumber.set($any($event.target).value)">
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
              <label class="field-label" for="payment-day">{{ i18n.t('paymentAdvice.day') }}</label>
              <input
                id="payment-day"
                type="date"
                required
                [value]="paymentDay()"
                (input)="paymentDay.set($any($event.target).value)"
              />
            </div>
          </div>
          @if (options().length === 0) {
            <p class="muted small">{{ i18n.t('withholding.noCounterparties') }}</p>
          }
          @if (!dayValid()) {
            <p class="small notice-error" role="status">{{ i18n.t('paymentAdvice.badDay') }}</p>
          }
        </form>
      }

      <flie-bankruptcy-warning
        side="pay"
        [companyNumber]="chosen()?.companyNumber ?? null"
        [name]="chosen()?.name ?? ''"
      />
      <flie-claim-warning [companyNumber]="chosen()?.companyNumber ?? null" />

      @if (historyNeeded() !== null) {
        @if (historyFailed()) {
          <div class="notice notice-error" role="alert">
            <p>{{ i18n.t('paymentAdvice.earlierFailed') }}</p>
            <button type="button" class="btn btn-secondary" (click)="retryHistory()">
              {{ i18n.t('common.retry') }}
            </button>
          </div>
        } @else {
          <p class="muted" role="status">{{ i18n.t('paymentAdvice.earlierReading') }}</p>
        }
      }
      @if (historyCut()) {
        <p class="notice" role="note" data-history-cut>
          {{ i18n.t('paymentAdvice.earlierCut', { count: historyLimit }) }}
        </p>
      }

      @if (advice(); as advice) {
        <section class="card" aria-labelledby="advice-heading" data-payment-advice>
          <h2 id="advice-heading">
            {{ i18n.t('paymentAdvice.adviceFor', { name: chosenLabel() }) }}
          </h2>
          <ul class="advice" aria-live="polite">
            @for (line of advice.lines; track line.kind) {
              <li
                class="small notice"
                [class.advice-warning]="line.warning"
                [attr.data-advice]="line.kind"
              >
                @if (line.warning) {
                  <span class="badge" data-status="pending">{{
                    i18n.t('paymentAdvice.beforePaying')
                  }}</span>
                }
                {{ lineText(line.kind, advice.laterCount) }}
              </li>
            }
          </ul>
          @if (advice.latest; as latest) {
            <p class="small" data-latest-check>
              {{ i18n.t(outcomeKey(latest.outcome)) }} ·
              {{
                i18n.t('withholding.checkedWhen', {
                  when: when(latest.checkedAt),
                  age: age(advice.ageDays ?? 0),
                  name: latest.checkedByName,
                })
              }}
              @if (latest.evidenceReference !== null) {
                · {{ i18n.t('withholding.evidenceShown', { evidence: latest.evidenceReference }) }}
              }
              @if (projectLabel(latest.projectId); as project) {
                · {{ i18n.t('withholding.forProject', { project }) }}
              }
            </p>
          }
          <p class="small">
            <a
              routerLink="/withholding-checks"
              [queryParams]="{ number: chosenNumber(), name: chosenName() }"
              >{{ i18n.t('paymentAdvice.record', { name: chosenLabel() }) }}</a
            >
          </p>
          <p class="small">
            <a
              routerLink="/withholding-checks/payments"
              [queryParams]="{ number: chosen()?.companyNumber }"
              >{{ i18n.t('payments.recordFor', { name: chosenLabel() }) }}</a
            >
          </p>
          <p class="small muted">
            {{ i18n.t('paymentAdvice.staleSetting', { days: listing()?.staleAfterDays ?? 1 }) }}
          </p>
        </section>
        @if (proposalCheck(); as check) {
          <flie-withholding-proposal
            [companyNumber]="companyNumber()"
            [companyName]="chosenName() ?? ''"
            [paymentDay]="paymentDay()"
            [checkedAt]="check.checkedAt"
            [service]="listing()?.service ?? null"
          />
        }
      }

      <p class="small">
        <a routerLink="/withholding-checks">{{ i18n.t('paymentAdvice.back') }}</a>
      </p>
    </div>
  `,
})
export class PaymentAdvicePage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly service = WITHHOLDING_SERVICE;
  /** A company to advise on, from a link: bound from the query parameters, only to choose it. */
  readonly number = input<string | undefined>(undefined);

  protected readonly listing = signal<WithholdingListing | null>(null);
  protected readonly error = signal<string | null>(null);
  /** The chosen company's 10 digits; '' for none. */
  protected readonly companyNumber = signal('');
  /** The day of the payment, YYYY-MM-DD in the company's zone; today by default. */
  protected readonly paymentDay = signal('');

  /** Every counterparty the checks page lists, by name. */
  protected readonly options = computed(() => {
    const listing = this.listing();
    if (listing === null) return [];
    return counterpartyLines(listing, new Date())
      .map((line) => ({
        companyNumber: line.companyNumber,
        name: line.name,
        label:
          line.name === null
            ? formatCompanyNumber(line.companyNumber)
            : `${line.name} (${formatCompanyNumber(line.companyNumber)})`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  });
  protected readonly dayValid = computed(() => isDay(this.paymentDay()));
  protected readonly chosen = computed(
    () => this.options().find((option) => option.companyNumber === this.companyNumber()) ?? null,
  );
  protected readonly historyLimit = HISTORY_LIMIT;
  /** Every check read of a company, by number, once a day before its latest one was asked for. */
  private readonly histories = signal<ReadonlyMap<string, readonly WithholdingCheck[]>>(new Map());
  protected readonly historyFailed = signal(false);
  /**
   * The company whose earlier checks must be read first: the listing holds only the latest one,
   * which says nothing about a payment day before it.
   */
  protected readonly historyNeeded = computed(() => {
    const listing = this.listing();
    const number = this.chosen()?.companyNumber;
    if (listing === null || number === undefined || !this.dayValid()) return null;
    if (this.histories().has(number)) return null;
    const latest = listing.checks.find((check) => check.companyNumber === number);
    if (latest === undefined) return null;
    const day = localToday(this.company.timeZone(), new Date(latest.checkedAt));
    return day > this.paymentDay() ? number : null;
  });
  private readonly judged = computed(() => {
    const listing = this.listing();
    const chosen = this.chosen();
    if (listing === null || chosen === null || !this.dayValid() || this.historyNeeded() !== null)
      return null;
    return paymentAdvice(
      this.histories().get(chosen.companyNumber) ?? listing.checks,
      chosen.companyNumber,
      this.paymentDay(),
      listing.staleAfterDays,
      this.company.timeZone(),
    );
  });
  /** All checks read are later than the payment day, and older ones were not read. */
  protected readonly historyCut = computed(
    () =>
      this.judged()?.latest === null &&
      (this.histories().get(this.companyNumber())?.length ?? 0) >= HISTORY_LIMIT,
  );
  /** Nothing is said about a day whose checks were not all read. */
  protected readonly advice = computed(() => (this.historyCut() ? null : this.judged()));
  /** The check an amount may be proposed on: an obligation, and not stale on the payment day. */
  protected readonly proposalCheck = computed(() => {
    const advice = this.advice();
    if (advice === null || advice.latest?.outcome !== 'obligation') return null;
    return advice.lines.some((line) => line.kind === 'stale') ? null : advice.latest;
  });

  constructor() {
    effect(() => {
      const number = this.historyNeeded();
      if (number !== null) void this.readHistory(number);
    });
  }

  ngOnInit(): void {
    this.paymentDay.set(localToday(this.company.timeZone()));
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const listing = await this.api.get<WithholdingListing>('/withholding-checks');
      this.listing.set(listing);
      const asked = readCompanyNumber(this.number() ?? '');
      if (asked !== null && this.options().some((option) => option.companyNumber === asked))
        this.companyNumber.set(asked);
      this.error.set(null);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected retryHistory(): void {
    const number = this.historyNeeded();
    if (number !== null) void this.readHistory(number);
  }

  private async readHistory(number: string): Promise<void> {
    this.historyFailed.set(false);
    try {
      const { checks } = await this.api.get<WithholdingListing>(
        `/withholding-checks?companyNumber=${number}`,
      );
      this.histories.update((known) => new Map(known).set(number, checks));
    } catch {
      this.historyFailed.set(true);
    }
  }

  protected chosenNumber(): string {
    return formatCompanyNumber(this.chosen()?.companyNumber ?? '');
  }

  protected chosenName(): string | null {
    return this.chosen()?.name ?? null;
  }

  protected chosenLabel(): string {
    const chosen = this.chosen();
    return chosen === null ? '' : (chosen.name ?? formatCompanyNumber(chosen.companyNumber));
  }

  protected lineText(kind: AdviceKind, laterCount: number): string {
    const key: MessageKey = `paymentAdvice.line.${kind}`;
    return this.i18n.t(key, {
      days: this.listing()?.staleAfterDays ?? 1,
      count: laterCount,
    });
  }

  protected outcomeKey(outcome: CheckOutcome): MessageKey {
    return `withholding.outcome.${outcome}`;
  }

  protected projectLabel(projectId: string | null): string | null {
    if (projectId === null) return null;
    return this.listing()?.projects.find((project) => project.id === projectId)?.label ?? null;
  }

  protected when(at: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(at));
  }

  /** How long before the payment day the check was made, in calendar days. */
  protected age(days: number): string {
    if (days === 0) return this.i18n.t('paymentAdvice.age.same');
    return days === 1
      ? this.i18n.t('paymentAdvice.age.one')
      : this.i18n.t('paymentAdvice.age.many', { count: days });
  }
}
