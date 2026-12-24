import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { CatenaFailure } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatCompanyNumber } from './chain';
import type { CheckOutcome, RetainmentMode } from './withholding-check-rules';
import { debtsShown, type Regime } from './withholding-proposal-rules';

export interface RetainmentPart {
  readonly situation: 'obligation' | 'no-obligation' | 'not-in-domain';
  readonly percentage: number;
  readonly validUntil: string | null;
}
export interface RetainmentStatus {
  readonly reference: string | null;
  readonly social: RetainmentPart;
  readonly tax: RetainmentPart;
}
export type RetainmentReading = {
  readonly mode: RetainmentMode;
  readonly companyNumber: string;
  readonly consultedAt: string;
} & (
  | { readonly outcome: 'read'; readonly status: RetainmentStatus }
  | { readonly outcome: 'failed'; readonly failure: CatenaFailure }
);

/** What the answer fills in on the check form. */
export interface ConsultedCheck {
  readonly consultedAt: string;
  readonly outcome: CheckOutcome;
  readonly evidence: string;
}

/** The check a status stands for: an obligation when either part has one. */
export function checkOf(
  reading: Extract<RetainmentReading, { outcome: 'read' }>,
  mock: boolean,
): ConsultedCheck {
  const { reference, social, tax } = reading.status;
  // The stored evidence keeps the service's answer per part, whatever language the reader uses.
  const part = (name: string, { situation, percentage, validUntil }: RetainmentPart): string =>
    [
      `${name}: ${situation}`,
      situation === 'obligation' ? `${String(percentage)}%` : null,
      validUntil === null ? null : `(${validUntil})`,
    ]
      .filter((word) => word !== null)
      .join(' ');
  return {
    consultedAt: reading.consultedAt,
    outcome:
      social.situation === 'obligation' || tax.situation === 'obligation'
        ? 'obligation'
        : 'no-obligation',
    evidence: [
      mock ? 'TEST' : null,
      reference === null ? 'BillRetainment' : `BillRetainment ${reference}`,
      part('RSZ/ONSS', social),
      part('FOD/SPF', tax),
    ]
      .filter((text) => text !== null)
      .join('; '),
  };
}

/**
 * Asks RSZ's BillRetainment service about the company on the check form (BC34, ADR 0081), when an
 * administrator presses the button. It records nothing: the answer fills in the form. The page
 * shows it only where the installation configured the service. On a proposed withholding it ticks
 * the debts the answer stands for instead (`forPayment`).
 */
@Component({
  selector: 'flie-withholding-consult',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      margin-bottom: 0.75rem;
    }
    ul {
      margin: 0.25rem 0 0.5rem;
      padding-left: 1.25rem;
    }
  `,
  template: `
    <section aria-labelledby="consult-heading">
      <h3 id="consult-heading">{{ i18n.t('withholdingConsult.title') }}</h3>
      <p id="consult-hint" class="small muted">
        {{ i18n.t(forPayment() ? 'withholdingConsult.paymentHint' : 'withholdingConsult.hint') }}
      </p>
      @if (mode() === 'mock') {
        <p class="small">
          <span class="badge">{{ i18n.t('withholdingConsult.mock') }}</span>
        </p>
      } @else if (mode() === 'simulation') {
        <p class="small">
          <span class="badge">{{ i18n.t('withholdingConsult.simulation') }}</span>
        </p>
      }
      <button
        type="button"
        class="btn btn-secondary"
        aria-describedby="consult-hint"
        [disabled]="busy() || companyNumber() === null"
        (click)="ask()"
      >
        {{ i18n.t(busy() ? 'withholdingConsult.busy' : 'withholdingConsult.ask') }}
      </button>
      @if (companyNumber() === null) {
        <p class="small muted">{{ i18n.t('withholdingConsult.numberFirst') }}</p>
      }
      @if (error(); as error) {
        <p class="notice notice-error small" role="alert">{{ error }}</p>
      }
      @if (shown(); as reading) {
        <div role="status">
          <p class="small">
            <strong>{{
              i18n.t('withholdingConsult.answer', {
                number: format(reading.companyNumber),
                when: when(reading.consultedAt),
              })
            }}</strong>
          </p>
          <ul class="small">
            <li data-part="social">
              {{ i18n.t('withholdingConsult.social') }}: {{ text(reading.status.social) }}
            </li>
            <li data-part="tax">
              {{ i18n.t('withholdingConsult.tax') }}: {{ text(reading.status.tax) }}
            </li>
            @if (reading.status.reference; as reference) {
              <li>{{ i18n.t('withholdingConsult.reference', { reference }) }}</li>
            }
          </ul>
        </div>
      }
      @if (shown() !== null && forPayment()) {
        @if (debts(); as debts) {
          @if (debts.rsz || debts.tax || debts.rsvz) {
            @if (mode() !== 'simulation') {
              <button type="button" class="btn btn-secondary" (click)="useDebts.emit(debts)">
                {{ i18n.t('withholdingConsult.useDebts') }}
              </button>
            }
          } @else {
            <p class="small notice" data-debts="none">
              {{ i18n.t('withholdingConsult.noDebts') }}
            </p>
          }
        } @else {
          <p class="small notice" data-debts="unknown">
            {{ i18n.t('withholdingConsult.unknownDebts') }}
          </p>
        }
      } @else if (shown() !== null && mode() !== 'simulation') {
        <button type="button" class="btn btn-secondary" (click)="fillIn()">
          {{ i18n.t('withholdingConsult.use') }}
        </button>
        <p class="small muted">{{ i18n.t('withholdingConsult.useHint') }}</p>
      }
    </section>
  `,
})
export class WithholdingConsult {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** The number on the form, ten digits; null while it is not a valid one. */
  readonly companyNumber = input.required<string | null>();
  readonly mode = input.required<RetainmentMode>();
  readonly use = output<ConsultedCheck>();
  /** On a proposed withholding, where the answer ticks debts and fills in no check. */
  readonly forPayment = input(false);
  readonly useDebts = output<Readonly<Record<Regime, boolean>>>();

  protected readonly busy = signal(false);
  private readonly failed = signal<{ number: string; text: string } | null>(null);
  private readonly reading = signal<Extract<RetainmentReading, { outcome: 'read' }> | null>(null);
  /** An answer belongs to one company: it goes when the form names another. */
  protected readonly shown = computed(() => {
    const reading = this.reading();
    return reading?.companyNumber === this.companyNumber() ? reading : null;
  });
  protected readonly debts = computed(() => {
    const reading = this.shown();
    return reading === null ? null : debtsShown(reading.status);
  });
  protected readonly error = computed(() => {
    const failed = this.failed();
    return failed !== null && failed.number === this.companyNumber() ? failed.text : null;
  });

  protected async ask(): Promise<void> {
    const number = this.companyNumber();
    if (number === null) return;
    this.busy.set(true);
    this.failed.set(null);
    this.reading.set(null);
    try {
      const reading = await this.api.send<RetainmentReading>('POST', '/withholding-consultations', {
        companyNumber: number,
      });
      if (reading.outcome === 'read') this.reading.set(reading);
      else this.failed.set({ number, text: this.failureText(reading.failure) });
    } catch (error: unknown) {
      const key = error instanceof ApiError ? error.messageKey() : 'error.generic';
      this.failed.set({ number, text: this.i18n.t(key) });
    } finally {
      this.busy.set(false);
    }
  }

  protected fillIn(): void {
    const reading = this.shown();
    if (reading !== null) this.use.emit(checkOf(reading, this.mode() === 'mock'));
  }

  protected format(number: string): string {
    return formatCompanyNumber(number);
  }

  protected when(at: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(at));
  }

  protected text({ situation, percentage, validUntil }: RetainmentPart): string {
    const status = this.i18n.t(`withholdingConsult.${situation}`, { percentage });
    return validUntil === null
      ? status
      : `${status} (${this.i18n.t('withholdingConsult.until', {
          day: this.i18n.formatLocalDate(validUntil),
        })})`;
  }

  private failureText(failure: CatenaFailure): string {
    if (failure.kind === 'refused')
      return this.i18n.t('withholdingConsult.refused', { code: failure.code });
    if (failure.kind === 'unreadable') return this.i18n.t('withholdingConsult.unreadable');
    return this.i18n.t(
      failure.note === 'no-token' ? 'withholdingConsult.noToken' : 'withholdingConsult.unavailable',
    );
  }
}
