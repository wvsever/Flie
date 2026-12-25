import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { FormField } from '../shared/form-field';
import { RATE_PAGE, readPercent, type InterestRate, type RateKind } from './interest-rules';

/**
 * Asks the office for the official rate of a period that this version of Flie does not know (ADR
 * 0177). The rate is stored for the whole company, so it is typed once.
 */
@Component({
  selector: 'flie-interest-rate-form',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="form" (submit)="save($event)">
      <p class="notice small" role="note">
        {{
          i18n.t(kind() === 'legal' ? 'interest.missing.legal' : 'interest.missing.commercial', {
            day: i18n.formatLocalDate(startsOn()),
          })
        }}
        <a [href]="page" target="_blank" rel="noopener">{{ i18n.t('interest.official') }}</a>
      </p>
      <flie-form-field
        [name]="'rate-' + kind() + startsOn()"
        mode="decimal"
        [label]="i18n.t('interest.rate', { day: i18n.formatLocalDate(startsOn()) })"
        [required]="true"
        [max]="6"
        [value]="typed()"
        (valueChange)="typed.set($event)"
      />
      @if (failed()) {
        <p class="notice notice-error" role="alert">{{ i18n.t('interest.failed') }}</p>
      }
      <p>
        <button type="submit" class="btn btn-secondary" [disabled]="busy() || rateBp() === null">
          {{ i18n.t('interest.save') }}
        </button>
      </p>
    </form>
  `,
})
export class InterestRateForm {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly kind = input.required<RateKind>();
  /** The first day of the period. */
  readonly startsOn = input.required<string>();
  /** Every rate the company typed, after this one was stored. */
  readonly saved = output<readonly InterestRate[]>();

  protected readonly page = RATE_PAGE;
  protected readonly typed = signal('');
  protected readonly rateBp = computed(() => readPercent(this.typed()));
  protected readonly busy = signal(false);
  protected readonly failed = signal(false);

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.busy.set(true);
    this.failed.set(false);
    try {
      const { rates } = await this.api.send<{ rates: InterestRate[] }>('PUT', '/interest-rates', {
        kind: this.kind(),
        startsOn: this.startsOn(),
        rateBp: this.rateBp(),
      });
      this.saved.emit(rates);
    } catch {
      this.failed.set(true);
    } finally {
      this.busy.set(false);
    }
  }
}
