import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import type { VehicleView, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import type { Tool } from './office-rules';

export interface ToolPlace {
  readonly worksiteId: string | null;
  readonly vehicleId: string | null;
  readonly placedOn: string | null;
  readonly recordedAt: string;
}

/**
 * Where a tool was before (BC72, ADR 0138), read when it is opened and again after a change. Sites
 * and vehicles only: it names no person and does not say who moved it.
 */
@Component({
  selector: 'flie-tool-places',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details (toggle)="open.set($any($event.target).open)">
      <summary [attr.aria-label]="i18n.t('tools.places.one', { name: tool().name })">
        {{ i18n.t('tools.places') }}
      </summary>
      @if (!open()) {
        <!-- Read once it is opened. -->
      } @else if (failed()) {
        <p class="small" role="alert">{{ i18n.t('error.generic') }}</p>
      } @else {
        <ol class="small" data-tool-places>
          @for (line of lines(); track $index) {
            <li>{{ line }}</li>
          }
        </ol>
        <p class="small muted">{{ i18n.t('tools.places.hint') }}</p>
      }
    </details>
  `,
})
export class ToolPlaces {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly tool = input.required<Tool>();
  readonly sites = input.required<readonly Worksite[]>();
  readonly vehicles = input.required<readonly VehicleView[]>();
  protected readonly open = signal(false);
  protected readonly failed = signal(false);
  private readonly places = signal<readonly ToolPlace[]>([]);

  protected readonly lines = computed(() =>
    this.places().map(({ worksiteId, vehicleId, placedOn, recordedAt }) => {
      const place =
        this.sites().find((site) => site.id === worksiteId)?.label ??
        this.vehicles().find((vehicle) => vehicle.id === vehicleId)?.label ??
        this.i18n.t('tools.noPlace');
      // Without a typed day the moment it was entered is all there is, and it says so.
      return placedOn === null
        ? this.i18n.t('tools.places.recorded', {
            place,
            date: this.i18n.formatLocalDate(
              localToday(this.company.timeZone(), new Date(recordedAt)),
            ),
          })
        : this.i18n.t('tools.places.since', { place, date: this.i18n.formatLocalDate(placedOn) });
    }),
  );

  constructor() {
    effect(() => {
      const { id, version } = this.tool();
      if (this.open() && version > 0) void this.load(id);
    });
  }

  private async load(id: string): Promise<void> {
    try {
      this.places.set((await this.api.get<{ places: ToolPlace[] }>(`/tools/${id}/places`)).places);
      this.failed.set(false);
    } catch {
      this.failed.set(true);
    }
  }
}
