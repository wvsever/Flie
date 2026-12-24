import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { VehicleView } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { letterReminder, type DueLetter } from './vehicle-letter-rules';

/** Reminders listed by name; the page has the rest. */
const LISTED = 5;

/**
 * The Overview's lines about letters on vehicle fines (BC60, ADR 0128), for administrators: the
 * vehicle and the last day, never a person or the kind of letter. Shown only when there is
 * something to answer; a failure leaves them out.
 */
@Component({
  selector: 'flie-vehicle-letter-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-letter-reminder>
        <p>{{ i18n.t('vehicleLetters.reminder') }}</p>
        <ul>
          @for (line of lines().slice(0, listed); track line.id) {
            <li>{{ line.text }}</li>
          }
        </ul>
        <p>
          <a routerLink="/vehicle-letters">{{ i18n.t('choices.letters.link') }}</a>
        </p>
      </div>
    }
  `,
})
export class VehicleLetterReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly listed = LISTED;
  private readonly letters = signal<readonly DueLetter[]>([]);
  private readonly labels = signal<ReadonlyMap<string, string>>(new Map());
  protected readonly lines = computed(() => {
    const today = localToday(this.company.timeZone());
    return this.letters()
      .flatMap((letter) => {
        const reminder = letterReminder(letter, today);
        return reminder === null ? [] : [{ letter, ...reminder }];
      })
      .sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''))
      .map(({ letter, kind, date }) => ({
        id: letter.id,
        text: this.i18n.t(`vehicleLetters.reminder${kind}`, {
          vehicle: this.labels().get(letter.vehicleId) ?? '—',
          date: date === null ? '' : this.i18n.formatLocalDate(date),
        }),
      }));
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const { letters } = await this.api.get<{ letters: DueLetter[] }>('/vehicle-letters/due');
      // A company without such letters pays for no second read.
      if (letters.length === 0) return;
      const { vehicles } = await this.api.get<{ vehicles: VehicleView[] }>('/vehicles');
      this.labels.set(new Map(vehicles.map((vehicle) => [vehicle.id, vehicle.label])));
      this.letters.set(letters);
    } catch {
      this.letters.set([]);
    }
  }
}
