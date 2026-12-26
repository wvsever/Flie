import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { hoursLabel } from '../shared/absences';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';
import type { SupplementHours, supplementOf } from '../shared/pay-records';

type OwnHours = Omit<SupplementHours, 'id' | 'workerId'>;

interface Line {
  readonly date: string;
  readonly text: string;
}

/**
 * The signed-in worker's own hours with a sector supplement, this month and last month, as the
 * office recorded them (BC35, ADR 0118 amendment of 26 December 2026), while the company shows
 * them. For reading only, without an amount. Hidden while there are none, and offline.
 */
@Component({
  selector: 'flie-my-supplement-hours',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [CARD_HEAD_STYLES],
  template: `
    @if (days().length > 0) {
      <section class="card" aria-labelledby="my-supplements-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="hours" /></span>
          <h2 id="my-supplements-heading">{{ i18n.t('mySupplements.title') }}</h2>
        </div>
        <ul class="rows">
          @for (day of days(); track day.date) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ i18n.formatLocalDate(day.date) }}</span>
                @for (text of day.texts; track $index) {
                  <span class="row-meta">{{ text }}</span>
                }
              </div>
            </li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('mySupplements.hint') }}</p>
      </section>
    }
  `,
})
export class MySupplementHours implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly hours = signal<readonly OwnHours[]>([]);
  /** The agreement's words, loaded only for a worker who has such hours. */
  private readonly words = signal<{ readonly supplementOf: typeof supplementOf } | null>(null);
  private readonly lines = computed((): Line[] => {
    const words = this.words();
    if (words === null) return [];
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 });
    return this.hours().map((one) => {
      const kind = words.supplementOf(one.supplement);
      return {
        date: one.date,
        text: this.i18n.t('payRecords.value', {
          time: hoursLabel(one.minutes),
          percent: `+${number.format(kind?.percents[one.caseNo] ?? 0)}%`,
          work: kind?.text[this.i18n.language()] ?? one.supplement,
        }),
      };
    });
  });
  protected readonly days = computed(() =>
    [...new Set(this.lines().map(({ date }) => date))].map((date) => ({
      date,
      texts: this.lines()
        .filter((line) => line.date === date)
        .map(({ text }) => text),
    })),
  );

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const { hours } = await this.api.get<{ hours: readonly OwnHours[] }>('/me/supplement-hours');
      if (hours.length === 0) return;
      this.words.set(await import('../shared/pay-records'));
      this.hours.set(hours);
    } catch {
      // Offline or refused: the card stays hidden.
    }
  }
}
