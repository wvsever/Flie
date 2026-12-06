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
import { papersEndingSoon, type VehiclePaperAnswer } from './vehicle-paper-rules';
import { paperName } from './vehicle-papers';

/** Reminders listed by name; the rest are counted. */
const LISTED = 5;

/**
 * The Overview's reminder about vehicle papers (BC45, ADR 0049), for administrators: papers of
 * active vehicles whose last day is within the company's reminder period, with no later paper
 * of the same kind recorded. Shown only when there is something to say; a failure leaves it
 * out. Nothing is sent by e-mail, and nothing blocks a trip.
 */
@Component({
  selector: 'flie-vehicle-paper-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (reminder(); as reminder) {
      @if (reminder.items.length > 0) {
        <div class="notice" role="status">
          <p>
            {{
              i18n.t('vehiclePapers.reminder', {
                days: reminder.days,
                count: reminder.items.length,
              })
            }}
          </p>
          <ul>
            @for (item of reminder.items.slice(0, listed); track item.id) {
              <li>{{ item.text }}</li>
            }
          </ul>
          <p>
            <a routerLink="/vehicles">{{ i18n.t('vehiclePapers.openVehicles') }}</a>
          </p>
        </div>
      }
    }
  `,
})
export class VehiclePaperReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly listed = LISTED;
  private readonly answer = signal<{
    papers: VehiclePaperAnswer;
    vehicles: readonly VehicleView[];
  } | null>(null);
  protected readonly reminder = computed(() => {
    const answer = this.answer();
    if (answer === null) return null;
    const { papers, reminderDays } = answer.papers;
    const active = answer.vehicles.filter((vehicle) => vehicle.state === 'active');
    const labels = new Map(active.map((vehicle) => [vehicle.id, vehicle.label]));
    const items = papersEndingSoon(
      papers,
      localToday(this.company.timeZone()),
      reminderDays,
      new Set(labels.keys()),
    ).map((paper) => ({
      id: paper.id,
      text: this.i18n.t('vehiclePapers.reminderItem', {
        name: paperName(this.i18n, paper),
        vehicle: labels.get(paper.vehicleId) ?? '—',
        date: this.i18n.formatLocalDate(paper.validUntil),
      }),
    }));
    return { days: reminderDays, items };
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const papers = await this.api.get<VehiclePaperAnswer>('/vehicle-papers');
      // A company that records no paper pays for no second read.
      if (papers.papers.length === 0) return;
      const { vehicles } = await this.api.get<{ vehicles: VehicleView[] }>('/vehicles');
      this.answer.set({ papers, vehicles });
    } catch {
      this.answer.set(null);
    }
  }
}
