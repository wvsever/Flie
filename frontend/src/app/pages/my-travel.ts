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
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';
import type { TravelRole } from '../shared/travel-days';

interface OwnDay {
  readonly date: string;
  readonly role: TravelRole;
  readonly kilometres: number;
}
interface MyTravelAnswer {
  readonly days: readonly OwnDay[];
  readonly year: {
    readonly year: number;
    readonly kilometres: number;
    readonly thresholdKilometres: number;
  } | null;
}

/**
 * The signed-in worker's own travel of this month and last month, as the office recorded it (BC35,
 * ADR 0077 amendment of 26 December 2026), while the company shows it. For reading only. Hidden
 * while there is none, and offline.
 */
@Component({
  selector: 'flie-my-travel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [CARD_HEAD_STYLES],
  template: `
    @if (months().length > 0) {
      <section class="card" aria-labelledby="my-travel-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="vehicles" /></span>
          <h2 id="my-travel-heading">{{ i18n.t('myTravel.title') }}</h2>
        </div>
        @for (month of months(); track month.id) {
          <details data-month>
            <summary>{{ month.title }}</summary>
            <ul class="rows">
              @for (day of month.days; track day.date + day.role) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ i18n.formatLocalDate(day.date) }}</span>
                    <span class="row-meta">{{ describe(day) }}</span>
                  </div>
                </li>
              }
            </ul>
          </details>
        }
        @if (answer()?.year; as year) {
          <p data-year>
            {{
              i18n.t('myTravel.year', {
                year: '' + year.year,
                km: km(year.kilometres),
                limit: km(year.thresholdKilometres),
              })
            }}
            @if (year.kilometres >= year.thresholdKilometres) {
              {{ i18n.t('myTravel.reached', { next: '' + (year.year + 1) }) }}
            }
          </p>
        }
        <p class="muted small">{{ i18n.t('myTravel.hint') }}</p>
      </section>
    }
  `,
})
export class MyTravel implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly answer = signal<MyTravelAnswer | null>(null);
  protected readonly months = computed(() => {
    const all = this.answer()?.days ?? [];
    return [...new Set(all.map(({ date }) => date.slice(0, 7)))].map((id) => {
      const days = all.filter(({ date }) => date.startsWith(id));
      const tenths = days.reduce((sum, day) => sum + Math.round(day.kilometres * 10), 0);
      const month = new Intl.DateTimeFormat(this.i18n.locale(), {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(`${id}-01T12:00:00Z`));
      return {
        id,
        days,
        title: this.i18n.t('myTravel.month', { month, km: this.km(tenths / 10) }),
      };
    });
  });

  ngOnInit(): void {
    void this.load();
  }

  protected km(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 }).format(value);
  }

  protected describe({ role, kilometres }: OwnDay): string {
    return this.i18n.t('travelDays.value', {
      role: this.i18n.t(`travelDays.role.${role}`),
      km: this.km(kilometres),
    });
  }

  private async load(): Promise<void> {
    try {
      this.answer.set(await this.api.get<MyTravelAnswer>('/me/travel'));
    } catch {
      // Offline or refused: the card stays hidden.
    }
  }
}
