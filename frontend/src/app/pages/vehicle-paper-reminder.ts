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
import type { Derogation, LowEmissionZone, VehicleView } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import {
  derogationsEndingSoon,
  extensionHorizon,
  extensionsToAsk,
} from '../shared/derogations-ending';
import { localToday } from '../shared/today';
import { papersEndingSoon, type VehiclePaperAnswer } from './vehicle-paper-rules';
import { paperName } from './vehicle-papers';
import { servicesDue } from './vehicle-service-rules';

/** Reminders listed by name; the rest are counted. */
const LISTED = 5;

/**
 * The Overview's reminder about vehicle papers (BC45, ADR 0049), for administrators: papers of
 * active vehicles whose last day is within the company's reminder period, with no later paper
 * of the same kind recorded, their derogations for a low-emission zone and, in Brussels, the day by
 * which an extension must be asked (BC21), and the next service the office typed (ADR 0215). Shown only when there is something to say; a failure leaves it
 * out. Nothing is sent by e-mail, and nothing blocks a trip.
 */
@Component({
  selector: 'flie-vehicle-paper-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (services(); as services) {
      <div class="notice" role="status" data-service-reminder>
        <p>{{ i18n.t('vehicleService.reminder', { count: services.length }) }}</p>
        <ul>
          @for (item of services.slice(0, listed); track item.id) {
            <li>{{ item.text }}</li>
          }
        </ul>
        <p>
          <a routerLink="/vehicles">{{ i18n.t('vehiclePapers.openVehicles') }}</a>
        </p>
      </div>
    }
    @if (extensions(); as extensions) {
      <div class="notice" role="status" data-extension-reminder>
        <p>{{ i18n.t('vehiclePapers.extension', { count: extensions.length }) }}</p>
        <ul>
          @for (item of extensions.slice(0, listed); track item.id) {
            <li>{{ item.text }}</li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('vehiclePapers.extensionSource') }}</p>
        <p>
          <a routerLink="/plan">{{ i18n.t('vehiclePapers.openPlan') }}</a>
        </p>
      </div>
    }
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
    derogations: readonly Derogation[];
    zones: readonly LowEmissionZone[];
  } | null>(null);
  /** Extensions to ask in the Brussels zone; the ordinary reminder leaves these out. */
  private readonly toAsk = computed(() => {
    const answer = this.answer();
    if (answer === null) return [];
    return extensionsToAsk(
      answer.derogations,
      localToday(this.company.timeZone()),
      answer.papers.reminderDays,
      new Set(answer.vehicles.filter(({ state }) => state === 'active').map(({ id }) => id)),
      new Set(answer.zones.filter(({ region }) => region === 'brussels').map(({ id }) => id)),
    );
  });
  protected readonly extensions = computed(() => {
    const today = localToday(this.company.timeZone());
    const labels = new Map(this.answer()?.vehicles.map(({ id, label }) => [id, label]));
    const items = this.toAsk().map(({ derogation, askBy }) => ({
      id: derogation.id,
      text: this.i18n.t(
        askBy < today ? 'vehiclePapers.extensionPast' : 'vehiclePapers.extensionItem',
        {
          vehicle: labels.get(derogation.vehicleId) ?? '—',
          date: this.i18n.formatLocalDate(derogation.lastDay),
          askBy: this.i18n.formatLocalDate(askBy),
        },
      ),
    }));
    return items.length === 0 ? null : items;
  });
  protected readonly reminder = computed(() => {
    const answer = this.answer();
    if (answer === null) return null;
    const { papers, reminderDays } = answer.papers;
    const active = answer.vehicles.filter((vehicle) => vehicle.state === 'active');
    const labels = new Map(active.map((vehicle) => [vehicle.id, vehicle.label]));
    const today = localToday(this.company.timeZone());
    const ids = new Set(labels.keys());
    const zones = new Map(answer.zones.map((zone) => [zone.id, zone.name]));
    const text = (name: string, vehicleId: string, lastDay: string): string =>
      this.i18n.t('vehiclePapers.reminderItem', {
        name,
        vehicle: labels.get(vehicleId) ?? '—',
        date: this.i18n.formatLocalDate(lastDay),
      });
    const ending = papersEndingSoon(papers, today, reminderDays, ids).map((paper) => ({
      id: paper.id,
      day: paper.validUntil,
      text: text(paperName(this.i18n, paper), paper.vehicleId, paper.validUntil),
    }));
    const asked = new Set(this.toAsk().map(({ derogation }) => derogation.id));
    const derogations = derogationsEndingSoon(answer.derogations, today, reminderDays, ids)
      .filter((one) => !asked.has(one.id))
      .map((one) => ({
        id: one.id,
        day: one.lastDay,
        text: text(
          this.i18n.t('vehiclePapers.derogation', { zone: zones.get(one.zoneId) ?? '—' }),
          one.vehicleId,
          one.lastDay,
        ),
      }));
    const items = [...ending, ...derogations].sort((a, b) => a.day.localeCompare(b.day));
    return { days: reminderDays, items };
  });

  protected readonly services = computed(() => {
    const answer = this.answer();
    if (answer === null) return null;
    const due = servicesDue(
      answer.vehicles,
      localToday(this.company.timeZone()),
      answer.papers.reminderDays,
    );
    const items = due.map(({ vehicle, day, reading }) => ({
      id: vehicle.id,
      text: this.i18n.t('vehicleService.reminderItem', {
        vehicle: vehicle.label,
        when: [
          ...(day === null ? [] : [this.i18n.formatLocalDate(day)]),
          ...(reading === null
            ? []
            : [`${new Intl.NumberFormat(this.i18n.locale()).format(reading)} ${vehicle.unit}`]),
        ].join(' · '),
      }),
    }));
    return items.length === 0 ? null : items;
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const papers = await this.api.get<VehiclePaperAnswer>('/vehicle-papers');
      const today = localToday(this.company.timeZone());
      const to = extensionHorizon(today, papers.reminderDays);
      const { derogations } = await this.api.get<{ derogations: Derogation[] }>(
        `/low-emission-derogations?from=${today}&to=${to}`,
      );
      const [{ vehicles }, { zones }] = await Promise.all([
        this.api.get<{ vehicles: VehicleView[] }>('/vehicles'),
        derogations.length === 0
          ? { zones: [] }
          : this.api.get<{ zones: LowEmissionZone[] }>('/low-emission-zones'),
      ]);
      this.answer.set({ papers, vehicles, derogations, zones });
    } catch {
      this.answer.set(null);
    }
  }
}
