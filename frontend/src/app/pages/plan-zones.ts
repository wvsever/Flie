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
import type { DayPass, LowEmissionZone, VehicleView, ZoneException } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { planChecks, type PlannedVisit, type ZoneCheck } from '../shared/low-emission';
import { categoryKey, estimateText, euroLabel, fuelKey, whyKey } from './low-emission-text';

/**
 * Low-emission zone warnings on the Plan page (BC21, ADR 0035). For each planned shift whose
 * worker holds a vehicle that day, at a site in a zone, the browser checks the vehicle against
 * the zone's rule version in force, as the company recorded it. A warning never blocks the plan:
 * the planner assigns another vehicle, records a day pass the company bought, or keeps the plan
 * with a reason, which the server keeps with the rule version it answered. A warning that rests
 * on a standard estimated from the first registration date says so (ADR 0035 amendment of
 * 5 December 2026). A pass recorded by mistake is withdrawn, with an optional reason; the warning
 * then shows again (ADR 0035 implementation note of 5 December 2026). Shown only once the company
 * has recorded a zone.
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
              <li class="warning" [class.kept]="check.kept !== null || check.dayPass !== null">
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
                @if (check.outcome.kind === 'not-allowed' && check.outcome.estimate !== null) {
                  <p class="small">{{ i18n.t('planZones.readCertificate') }}</p>
                }
                @if (check.passes; as passes) {
                  <p class="small muted">{{ passesText(check.zone?.name ?? '', passes) }}</p>
                }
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
                @if (check.dayPass; as dayPass) {
                  <p class="small">
                    {{
                      dayPass.reference === null
                        ? i18n.t('planZones.dayPass')
                        : i18n.t('planZones.dayPassRef', { reference: dayPass.reference })
                    }}
                  </p>
                  @if (withdrawing() === dayPass.id) {
                    <form class="form" (submit)="$event.preventDefault(); withdrawPass(dayPass)">
                      <p class="muted small">{{ i18n.t('planZones.withdrawHint') }}</p>
                      <div class="field">
                        <label class="field-label" [for]="'withdraw-' + dayPass.id">{{
                          i18n.t('planZones.withdrawReason')
                        }}</label>
                        <input
                          [id]="'withdraw-' + dayPass.id"
                          maxlength="200"
                          autocomplete="off"
                          [value]="withdrawReason()"
                          (input)="withdrawReason.set($any($event.target).value)"
                        />
                      </div>
                      <div class="row-actions">
                        <button type="submit" class="btn btn-primary" [disabled]="busy()">
                          {{ i18n.t('planZones.withdrawSave') }}
                        </button>
                        <button
                          type="button"
                          class="btn btn-secondary"
                          (click)="withdrawing.set(null)"
                        >
                          {{ i18n.t('common.cancel') }}
                        </button>
                      </div>
                    </form>
                  } @else {
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        (click)="startWithdrawing(dayPass)"
                      >
                        {{ i18n.t('planZones.withdraw') }}
                      </button>
                    </div>
                  }
                } @else if (check.kept; as kept) {
                  <p class="small">{{ i18n.t('planZones.kept', { reason: kept.reason }) }}</p>
                } @else if (passing() === check.key) {
                  <form class="form" (submit)="$event.preventDefault(); recordPass(check)">
                    <p class="muted small">{{ i18n.t('planZones.dayPassHint') }}</p>
                    <div class="field">
                      <label class="field-label" [for]="'pass-' + check.key">{{
                        i18n.t('planZones.dayPassReference')
                      }}</label>
                      <input
                        [id]="'pass-' + check.key"
                        maxlength="100"
                        autocomplete="off"
                        [value]="reference()"
                        (input)="reference.set($any($event.target).value)"
                      />
                    </div>
                    <div class="row-actions">
                      <button type="submit" class="btn btn-primary" [disabled]="busy()">
                        {{ i18n.t('planZones.dayPassSave') }}
                      </button>
                      <button type="button" class="btn btn-secondary" (click)="passing.set(null)">
                        {{ i18n.t('common.cancel') }}
                      </button>
                    </div>
                  </form>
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
                    <button type="button" class="btn btn-secondary" (click)="startPassing(check)">
                      {{ i18n.t('planZones.recordDayPass') }}
                    </button>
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
  private readonly dayPasses = signal<readonly DayPass[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** The warning whose "keep with a reason" form is open. */
  protected readonly keeping = signal<string | null>(null);
  protected readonly reason = signal('');
  /** The warning whose "record a day pass" form is open. */
  protected readonly passing = signal<string | null>(null);
  protected readonly reference = signal('');
  /** The day pass whose "withdraw" form is open. */
  protected readonly withdrawing = signal<string | null>(null);
  protected readonly withdrawReason = signal('');

  private readonly checks = computed(() =>
    planChecks(this.shifts(), this.vehicles(), this.zones(), this.exceptions(), this.dayPasses()),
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
      // Day passes of the whole calendar year (or two, across New Year), for the yearly count.
      const [{ vehicles }, { exceptions }, { dayPasses }] = await Promise.all([
        this.api.get<{ vehicles: VehicleView[] }>('/vehicles'),
        this.api.get<{ exceptions: ZoneException[] }>(
          `/low-emission-exceptions?from=${from}&to=${to}`,
        ),
        this.api.get<{ dayPasses: DayPass[] }>(
          `/low-emission-day-passes?from=${from.slice(0, 4)}-01-01&to=${to.slice(0, 4)}-12-31`,
        ),
      ]);
      // Only the newest week's answer counts when someone moves between weeks quickly.
      if (from !== this.from()) return;
      this.vehicles.set(vehicles);
      this.exceptions.set(exceptions);
      this.dayPasses.set(dayPasses);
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
    const { estimate } = check.outcome;
    const date = this.i18n.formatLocalDate(rule.effectiveFrom);
    const vehicle = check.vehicle;
    if (criterion.access === 'minimum' && criterion.minimumEuro !== null)
      return this.i18n.t('planZones.why.minimum', {
        date,
        euro: euroLabel(criterion.minimumEuro),
        actual:
          estimate !== null
            ? estimateText(this.i18n, estimate)
            : vehicle.euroStandard === null
              ? ''
              : euroLabel(vehicle.euroStandard),
      });
    return this.i18n.t('planZones.why.banned', {
      date,
      fuel: this.i18n.t(fuelKey(criterion.fuel)),
      category: vehicle.category === null ? '' : this.i18n.t(categoryKey(vehicle.category)),
    });
  }

  protected whyText(check: ZoneCheck): string {
    if (check.outcome.kind !== 'unknown') return '';
    const estimate = check.outcome.estimate;
    return this.i18n.t(whyKey(check.outcome.why), {
      zone: check.zone?.name ?? '',
      estimate: estimate === undefined ? '' : estimateText(this.i18n, estimate),
    });
  }

  /**
   * "2 day passes recorded this year in Zone; the source allows 12", or with the limit unknown.
   * Counts only the passes recorded in Flie; the authority counts per number plate.
   */
  protected passesText(
    zone: string,
    passes: { readonly used: number; readonly limit: number | null },
  ): string {
    if (passes.limit === null)
      return this.i18n.t('planZones.passesUnknown', { count: passes.used, zone });
    return this.i18n.t(
      passes.used >= passes.limit ? 'planZones.passesReached' : 'planZones.passes',
      { count: passes.used, limit: passes.limit, zone },
    );
  }

  protected startKeeping(check: ZoneCheck): void {
    this.reason.set('');
    this.message.set(null);
    this.passing.set(null);
    this.withdrawing.set(null);
    this.keeping.set(check.key);
  }

  protected startPassing(check: ZoneCheck): void {
    this.reference.set('');
    this.message.set(null);
    this.keeping.set(null);
    this.withdrawing.set(null);
    this.passing.set(check.key);
  }

  protected startWithdrawing(dayPass: DayPass): void {
    this.withdrawReason.set('');
    this.message.set(null);
    this.keeping.set(null);
    this.passing.set(null);
    this.withdrawing.set(dayPass.id);
  }

  /**
   * Withdraws a pass recorded by mistake, with an optional reason. It no longer counts in the
   * year and the warning shows again; the server keeps it for the audit trail.
   */
  protected async withdrawPass(dayPass: DayPass): Promise<void> {
    const restore = holdFocus(() => document.getElementById('plan-zones-notice'));
    this.busy.set(true);
    try {
      const reason = this.withdrawReason().trim();
      await this.api.send('PATCH', `/low-emission-day-passes/${dayPass.id}`, {
        withdrawn: true,
        reason: reason === '' ? null : reason,
      });
      this.withdrawing.set(null);
      this.message.set({ text: this.i18n.t('planZones.withdrawDone'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load(this.from(), this.to());
    restore();
  }

  /** Records a day pass the company bought; never refused for the yearly number. */
  protected async recordPass(check: ZoneCheck): Promise<void> {
    if (check.zone === null) return;
    const restore = holdFocus(() => document.getElementById('plan-zones-notice'));
    this.busy.set(true);
    try {
      const reference = this.reference().trim();
      await this.api.send('POST', '/low-emission-day-passes', {
        id: crypto.randomUUID(),
        vehicleId: check.vehicle.id,
        zoneId: check.zone.id,
        date: check.date,
        reference: reference === '' ? null : reference,
      });
      this.passing.set(null);
      this.message.set({ text: this.i18n.t('planZones.dayPassDone'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load(this.from(), this.to());
    restore();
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
        : error instanceof ApiError && error.reason === 'day-pass-exists'
          ? 'planZones.error.dayPassExists'
          : error instanceof ApiError && error.reason === 'withdrawn'
            ? 'planZones.error.withdrawn'
            : error instanceof ApiError && error.field === 'reference'
              ? 'planZones.error.reference'
              : error instanceof ApiError && error.field === 'reason'
                ? this.withdrawing() === null
                  ? 'planZones.error.reason'
                  : 'planZones.error.withdrawReason'
                : error instanceof ApiError
                  ? error.messageKey()
                  : 'error.generic';
    this.message.set({ text: this.i18n.t(key), error: true });
  }
}
