import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { LowEmissionZone, VehicleView, ZoneException } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { planChecks, type PlannedVisit, type ZoneCheck } from '../shared/low-emission';
import { categoryKey, euroLabel, fuelKey, whyKey } from './low-emission-text';

/**
 * Low-emission zone warnings on the Plan page (BC21, ADR 0034). For each planned shift whose
 * worker holds a vehicle that day, at a site in a zone, the browser checks the vehicle against
 * the zone's rule version in force, as the company recorded it. A warning never blocks the plan:
 * the planner assigns another vehicle or keeps the plan with a reason, which the server keeps
 * with the rule version it answered. Shown only once the company has recorded a zone.
 */
@Component({
  selector: 'flie-plan-zones',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .warning {
      border-left: 4px solid var(--danger);
      padding: 0.5rem 0 0.5rem 0.75rem;
      display: grid;
      gap: 0.25rem;
    }
    .warning.kept {
      border-left-color: var(--border);
    }
    .warning p {
      margin: 0;
    }
    .warnings {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 0.75rem;
    }
    summary {
      cursor: pointer;
      min-height: 44px;
      display: flex;
      align-items: center;
    }
  `,
  template: `
    @if (zones().length > 0) {
      <section class="card" aria-labelledby="plan-zones-heading">
        <h2 id="plan-zones-heading">{{ i18n.t('planZones.title') }}</h2>
        <p class="muted small">{{ i18n.t('planZones.hint') }}</p>

        @if (message(); as message) {
          <p
            id="plan-zones-notice"
            tabindex="-1"
            class="notice"
            [class.notice-error]="message.error"
            [attr.role]="message.error ? 'alert' : 'status'"
          >
            {{ message.text }}
          </p>
        }

        @if (warnings().length === 0) {
          <p>{{ i18n.t('planZones.allClear') }}</p>
        } @else {
          <ul class="warnings">
            @for (check of warnings(); track check.key) {
              <li class="warning" [class.kept]="check.kept !== null">
                <p>
                  <strong>{{
                    i18n.t('planZones.notAllowed', {
                      vehicle: vehicleName(check),
                      zone: check.zone?.name ?? '',
                      site: check.worksiteLabel,
                      date: i18n.formatLocalDate(check.date),
                    })
                  }}</strong>
                </p>
                <p class="small">{{ reasonText(check) }}</p>
                <p class="small muted">
                  {{ i18n.t('planZones.who', { names: check.workerNames.join(', ') }) }} ·
                  @if (check.outcome.kind === 'not-allowed') {
                    <a
                      [href]="check.outcome.rule.sourceUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      >{{
                        i18n.t('planZones.source', { title: check.outcome.rule.sourceTitle })
                      }}</a
                    >
                  }
                </p>
                @if (check.kept; as kept) {
                  <p class="small">{{ i18n.t('planZones.kept', { reason: kept.reason }) }}</p>
                } @else if (keeping() === check.key) {
                  <form class="form" (submit)="$event.preventDefault(); keep(check)">
                    <div class="field">
                      <label class="field-label" [for]="'keep-' + check.key">{{
                        i18n.t('planZones.reason')
                      }}</label>
                      <input
                        [id]="'keep-' + check.key"
                        required
                        minlength="3"
                        maxlength="500"
                        autocomplete="off"
                        [value]="reason()"
                        (input)="reason.set($any($event.target).value)"
                      />
                    </div>
                    <div class="row-actions">
                      <button
                        type="submit"
                        class="btn btn-primary"
                        [disabled]="busy() || reason().trim().length < 3"
                      >
                        {{ i18n.t('planZones.keepSave') }}
                      </button>
                      <button type="button" class="btn btn-secondary" (click)="keeping.set(null)">
                        {{ i18n.t('common.cancel') }}
                      </button>
                    </div>
                  </form>
                } @else {
                  <div class="row-actions">
                    <a class="btn btn-secondary" routerLink="/vehicles">{{
                      i18n.t('planZones.otherVehicle')
                    }}</a>
                    <button type="button" class="btn btn-secondary" (click)="startKeeping(check)">
                      {{ i18n.t('planZones.keep') }}
                    </button>
                  </div>
                }
              </li>
            }
          </ul>
        }

        @if (notChecked().length > 0) {
          <details>
            <summary>{{ i18n.t('planZones.notChecked', { count: notChecked().length }) }}</summary>
            <ul>
              @for (check of notChecked(); track check.key) {
                <li class="small">
                  {{
                    i18n.t('planZones.notCheckedItem', {
                      vehicle: vehicleName(check),
                      site: check.worksiteLabel,
                      date: i18n.formatLocalDate(check.date),
                      why: whyText(check),
                    })
                  }}
                </li>
              }
            </ul>
          </details>
        }
      </section>
    }
  `,
})
export class PlanZones {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The week's planned shifts, as the Plan page shows them. */
  readonly shifts = input.required<readonly PlannedVisit[]>();
  readonly from = input.required<string>();
  readonly to = input.required<string>();

  protected readonly zones = signal<readonly LowEmissionZone[]>([]);
  private readonly vehicles = signal<readonly VehicleView[]>([]);
  private readonly exceptions = signal<readonly ZoneException[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** The warning whose "keep with a reason" form is open. */
  protected readonly keeping = signal<string | null>(null);
  protected readonly reason = signal('');

  private readonly checks = computed(() =>
    planChecks(this.shifts(), this.vehicles(), this.zones(), this.exceptions()),
  );
  protected readonly warnings = computed(() =>
    this.checks().filter((check) => check.outcome.kind === 'not-allowed'),
  );
  protected readonly notChecked = computed(() =>
    this.checks().filter((check) => check.outcome.kind === 'unknown'),
  );

  constructor() {
    effect(() => {
      void this.load(this.from(), this.to());
    });
  }

  private async load(from: string, to: string): Promise<void> {
    try {
      const { zones } = await this.api.get<{ zones: LowEmissionZone[] }>('/low-emission-zones');
      this.zones.set(zones);
      // A company that records no zone sees nothing and pays for no more reads.
      if (zones.length === 0) return;
      const [{ vehicles }, { exceptions }] = await Promise.all([
        this.api.get<{ vehicles: VehicleView[] }>('/vehicles'),
        this.api.get<{ exceptions: ZoneException[] }>(
          `/low-emission-exceptions?from=${from}&to=${to}`,
        ),
      ]);
      // Only the newest week's answer counts when someone moves between weeks quickly.
      if (from !== this.from()) return;
      this.vehicles.set(vehicles);
      this.exceptions.set(exceptions);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected vehicleName(check: ZoneCheck): string {
    return check.vehicle.plate === null
      ? check.vehicle.label
      : `${check.vehicle.label} (${check.vehicle.plate})`;
  }

  /** Why the rule keeps the vehicle out, in the planner's words. */
  protected reasonText(check: ZoneCheck): string {
    if (check.outcome.kind !== 'not-allowed') return '';
    const { rule, criterion } = check.outcome;
    const date = this.i18n.formatLocalDate(rule.effectiveFrom);
    const vehicle = check.vehicle;
    if (criterion.access === 'minimum' && criterion.minimumEuro !== null)
      return this.i18n.t('planZones.why.minimum', {
        date,
        euro: euroLabel(criterion.minimumEuro),
        actual: vehicle.euroStandard === null ? '' : euroLabel(vehicle.euroStandard),
      });
    return this.i18n.t('planZones.why.banned', {
      date,
      fuel: this.i18n.t(fuelKey(criterion.fuel)),
      category: vehicle.category === null ? '' : this.i18n.t(categoryKey(vehicle.category)),
    });
  }

  protected whyText(check: ZoneCheck): string {
    return check.outcome.kind === 'unknown'
      ? this.i18n.t(whyKey(check.outcome.why), { zone: check.zone?.name ?? '' })
      : '';
  }

  protected startKeeping(check: ZoneCheck): void {
    this.reason.set('');
    this.message.set(null);
    this.keeping.set(check.key);
  }

  protected async keep(check: ZoneCheck): Promise<void> {
    if (check.outcome.kind !== 'not-allowed') return;
    const restore = holdFocus(() => document.getElementById('plan-zones-notice'));
    this.busy.set(true);
    try {
      await this.api.send('POST', '/low-emission-exceptions', {
        id: crypto.randomUUID(),
        vehicleId: check.vehicle.id,
        worksiteId: check.worksiteId,
        date: check.date,
        ruleId: check.outcome.rule.id,
        reason: this.reason().trim(),
      });
      this.keeping.set(null);
      this.message.set({ text: this.i18n.t('planZones.keptDone'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load(this.from(), this.to());
    restore();
  }

  private fail(error: unknown): void {
    const key =
      error instanceof ApiError && error.reason === 'stale-rule'
        ? 'planZones.error.stale'
        : error instanceof ApiError && error.field === 'reason'
          ? 'planZones.error.reason'
          : error instanceof ApiError
            ? error.messageKey()
            : 'error.generic';
    this.message.set({ text: this.i18n.t(key), error: true });
  }
}
