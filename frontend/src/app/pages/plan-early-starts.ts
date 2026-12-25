import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { earlyStarts, type EarlyShift, type OpenWithdrawal } from './early-start-rules';

/**
 * Beside the plan (BC79, ADR 0145): sites planned while the private customer can still withdraw and
 * no written request to start, or no withdrawal information, is recorded. Nothing shows when there is nothing to say. Advice
 * only: the plan still publishes.
 */
@Component({
  selector: 'flie-plan-early-starts',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <section class="card" aria-labelledby="plan-early-heading" data-early-starts>
        <h2 id="plan-early-heading">{{ i18n.t('early.title') }}</h2>
        <ul class="rows small">
          @for (line of lines(); track line.quotationId + line.worksiteId + line.missing) {
            <li class="row">
              <span class="row-title">{{
                i18n.t(
                  line.missing === 'request'
                    ? 'early.planLine'
                    : line.missing === 'information'
                      ? 'early.planLine.information'
                      : 'early.planLine.never-informed',
                  {
                    site: line.worksiteLabel,
                    days: days(line.days),
                    until: i18n.formatLocalDate(line.until),
                  }
                )
              }}</span>
              <a [routerLink]="'/quotations/' + line.quotationId">{{ i18n.t('early.open') }}</a>
            </li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('early.planNote') }}</p>
      </section>
    }
  `,
})
export class PlanEarlyStarts implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly shifts = input.required<readonly EarlyShift[]>();
  private readonly contracts = signal<readonly OpenWithdrawal[]>([]);
  protected readonly lines = computed(() => earlyStarts(this.contracts(), this.shifts()));

  ngOnInit(): void {
    void this.api
      .get<{ contracts: OpenWithdrawal[] }>('/open-withdrawals')
      .then(({ contracts }) => {
        this.contracts.set(contracts);
      })
      .catch(() => undefined);
  }

  protected days(dates: readonly string[]): string {
    return dates.map((date) => this.i18n.formatLocalDate(date)).join(', ');
  }
}
