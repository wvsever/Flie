import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { hoursLabel } from '../shared/absences';
import { AGREEMENT_ENDS_ON, workerPremiums, type Training } from './training-rules';

/**
 * What Constructiv could pay each worker after a winter, Saturday or evening course (BC74,
 * ADR 0143). Advice for the office: the company pays none of it, and Flie does not know who
 * passed.
 */
@Component({
  selector: 'flie-training-premiums',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <p class="small">
        <strong>{{ i18n.t('trainings.premium') }}</strong>
      </p>
      <ul class="small" data-premiums>
        @for (line of lines(); track $index) {
          <li>{{ line }}</li>
        }
      </ul>
      <p class="muted small">
        {{
          i18n.t(
            training().kind === 'evening'
              ? 'trainings.premium.evening'
              : 'trainings.premium.requested'
          )
        }}
        @if (late()) {
          {{ i18n.t('trainings.premium.late') }}
        }
      </p>
    }
  `,
})
export class TrainingPremiums {
  protected readonly i18n = inject(I18n);
  readonly training = input.required<Training>();
  /** Every training: evenings of one school year share a maximum. */
  readonly all = input.required<readonly Training[]>();
  readonly today = input.required<string>();
  readonly nameOf = input.required<(workerId: string) => string>();

  /** Days after the agreement's last day count, with a warning that it may not be extended. */
  protected readonly late = computed(() =>
    this.training().attendance.some(({ date }) => date > AGREEMENT_ENDS_ON),
  );
  protected readonly lines = computed(() =>
    workerPremiums(this.training(), this.all(), this.today()).map((one) => {
      const amount = new Intl.NumberFormat(this.i18n.locale(), {
        style: 'currency',
        currency: 'EUR',
      }).format(one.euro);
      const name = this.nameOf()(one.workerId);
      if (this.training().kind !== 'evening')
        return one.days === 0
          ? this.i18n.t('trainings.premium.noDay', { name })
          : this.i18n.t('trainings.premium.days', { name, days: one.days, amount });
      if (one.minutes === 0) return this.i18n.t('trainings.premium.noEvening', { name });
      return this.i18n.t(one.capped ? 'trainings.premium.capped' : 'trainings.premium.hours', {
        name,
        hours: hoursLabel(one.minutes),
        amount,
      });
    }),
  );
}
