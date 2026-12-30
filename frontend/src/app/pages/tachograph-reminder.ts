import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { cardsDue, vehiclesDue, type DriverCard, type TachographList } from './tachograph-rules';

/**
 * The Overview's line about tachographs to download or inspect, and for administrators how many
 * drivers' cards are due (BC119, ADR 0248). No driver is named. A failure leaves the line out.
 */
@Component({
  selector: 'flie-tachograph-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ul {
      margin-block-end: 0.75rem;
    }
  `,
  template: `
    @if (lines().length > 0) {
      <ul class="notice rows" data-tachographs>
        @for (line of lines(); track line) {
          <li>
            <a routerLink="/tachographs">{{ line }}</a>
          </li>
        }
      </ul>
    }
  `,
})
export class TachographReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  protected readonly lines = signal<readonly string[]>([]);

  ngOnInit(): void {
    // The rest of the Overview shows without this line, whatever goes wrong here.
    void this.load().catch(() => undefined);
  }

  private async load(): Promise<void> {
    const list = await this.api.get<TachographList>('/vehicle-tachographs');
    const vehicles = vehiclesDue(list).map(({ label }) => label);
    this.lines.set(
      vehicles.length === 0
        ? []
        : [
            this.i18n.t('tacho.open.vehicles', {
              vehicles: new Intl.ListFormat(this.i18n.locale()).format(vehicles.slice(0, 5)),
              count: vehicles.length,
            }),
          ],
    );
    if (!this.session.isAdmin()) return;
    const { records } = await this.api.get<{ records: readonly DriverCard[] }>('/driver-cards');
    const cards = cardsDue(records, list.today).length;
    if (cards > 0)
      this.lines.update((lines) => [...lines, this.i18n.t('tacho.open.cards', { count: cards })]);
  }
}
