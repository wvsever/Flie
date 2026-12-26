import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';

/** The RVA's page on the electronic control card, infosheet T71 (guidance, not law). */
export const CONTROL_CARD_URL =
  'https://www.onem.be/burgers/tijdelijke-werkloosheid/de-elektronische-controlekaart-ec3.2';
/** On this device only: the last day not worked whose note the worker has read. */
const READ_KEY = 'flie.weather-return-read';

function readDay(): string | null {
  try {
    return localStorage.getItem(READ_KEY);
  } catch {
    return null;
  }
}

/**
 * After a day not worked because of the weather, a construction worker reads once to fill in the
 * electronic control card before starting again (BC6, ADR 0091 amendment of 24 December 2026).
 * Only while the company shows it. Flie does not know whether the card was filled in.
 */
@Component({
  selector: 'flie-my-weather-return',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [CARD_HEAD_STYLES],
  template: `
    @if (lastDay(); as day) {
      <section class="card" aria-labelledby="weather-return-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="hours" /></span>
          <h2 id="weather-return-heading">{{ i18n.t('weatherReturn.title') }}</h2>
        </div>
        <p>{{ i18n.t('weatherReturn.text', { date: i18n.formatLocalDate(day) }) }}</p>
        <p>
          <a [href]="url" target="_blank" rel="noopener noreferrer">{{
            i18n.t('weatherReturn.link')
          }}</a>
        </p>
        <button type="button" class="btn btn-secondary" (click)="read(day)">
          {{ i18n.t('weatherReturn.read') }}
        </button>
      </section>
    }
  `,
})
export class MyWeatherReturn implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly url = CONTROL_CARD_URL;
  protected readonly lastDay = signal<string | null>(null);

  ngOnInit(): void {
    void this.api
      .get<{ lastDay: string | null }>('/me/weather-return')
      .then(({ lastDay }) => {
        this.lastDay.set(lastDay === readDay() ? null : lastDay);
      })
      // Offline or refused: the note stays hidden.
      .catch(() => undefined);
  }

  protected read(day: string): void {
    try {
      localStorage.setItem(READ_KEY, day);
    } catch {
      // Without storage the note comes back on the next visit.
    }
    this.lastDay.set(null);
  }
}
