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
import type { VehicleView } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import {
  certificateNotes,
  type CertificateNote,
  type PaperShift,
  type VehiclePaper,
  type VehiclePaperAnswer,
} from './vehicle-paper-rules';

/**
 * On the Plan page (BC45, ADR 0049): vehicles held by someone planned in the week on screen on a
 * day after the vehicle's latest inspection certificate ended. Worked out in the browser from
 * the plan, the vehicles' assignments and the end dates typed on Vehicles; shown only when there
 * is such a day. Advice only: the plan still publishes and nothing blocks a trip.
 */
@Component({
  selector: 'flie-plan-vehicle-papers',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .items {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.5rem;
    }
  `,
  template: `
    @if (notes().length > 0) {
      <section class="card" aria-labelledby="vehicle-papers-heading">
        <h2 id="vehicle-papers-heading">{{ i18n.t('vehiclePapers.notesTitle') }}</h2>
        <ul class="items">
          @for (note of notes(); track note.vehicleId) {
            <li class="small">
              <span class="badge" data-status="expired">{{ i18n.t('ready.gap') }}</span>
              {{ text(note) }}
              <a routerLink="/vehicles">{{ i18n.t('vehiclePapers.openVehicles') }}</a>
            </li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('vehiclePapers.notesHint') }}</p>
      </section>
    }
  `,
})
export class PlanVehiclePapers implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The shifts of the week on screen. */
  readonly shifts = input.required<readonly PaperShift[]>();
  private readonly papers = signal<readonly VehiclePaper[]>([]);
  private readonly vehicles = signal<readonly VehicleView[]>([]);
  protected readonly notes = computed(() =>
    certificateNotes(this.papers(), this.vehicles(), this.shifts()),
  );

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const { papers } = await this.api.get<VehiclePaperAnswer>('/vehicle-papers');
      // A company that records no certificate sees nothing and pays for no second read.
      if (!papers.some((paper) => paper.kind === 'inspection-certificate')) return;
      const { vehicles } = await this.api.get<{ vehicles: VehicleView[] }>('/vehicles');
      this.papers.set(papers);
      this.vehicles.set(vehicles);
    } catch {
      // Unknown: the plan works without it, and Vehicles shows the papers.
      this.papers.set([]);
    }
  }

  protected text(note: CertificateNote): string {
    const dates = new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
      note.dates.map((date) => this.i18n.formatLocalDate(date)),
    );
    return this.i18n.t('vehiclePapers.note', {
      vehicle: note.plate === null ? note.vehicleLabel : `${note.vehicleLabel} (${note.plate})`,
      date: this.i18n.formatLocalDate(note.endedOn),
      dates,
      names: note.workerNames.join(', '),
    });
  }
}
