import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { ChainParty } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import {
  chainContractors,
  plannedSize,
  planRanges,
  type PlannedSize,
  type SiteShift,
} from './site-coordination-plan-rules';

/** The figures the office may take over into the form; null is not known from here. */
export interface CountedFacts {
  readonly startsOn: string | null;
  readonly workingDays: number | null;
  readonly peakWorkers: number | null;
  readonly manDays: number | null;
  readonly contractors: number | null;
}

/**
 * Counts a site's planned days, crew and man-days from the plan and its contractors from the
 * project's chain (BC23, ADR 0046 amendment of 23 December 2026), when an administrator asks.
 * Nothing is stored: the office takes the figures over into the form, corrects and saves them.
 */
@Component({
  selector: 'flie-site-coordination-plan',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row-actions">
      <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="count()">
        {{ i18n.t('coordination.count.button') }}
      </button>
    </div>
    <div role="status">
      @if (error(); as error) {
        <p class="notice notice-error small">{{ error }}</p>
      }
      @if (counted(); as counted) {
        <p class="small" data-count="plan">
          @if (counted.size; as size) {
            {{
              i18n.t('coordination.count.plan', {
                from: i18n.formatLocalDate(size.firstDay),
                to: i18n.formatLocalDate(size.lastDay),
                days: size.workingDays,
                peak: size.peakWorkers,
                manDays: size.manDays,
              })
            }}
          } @else {
            {{ i18n.t('coordination.count.noPlan', { date: i18n.formatLocalDate(counted.from) }) }}
          }
        </p>
        <p class="small" data-count="chain">
          {{
            counted.contractors === null
              ? i18n.t('coordination.count.noChain')
              : i18n.t('coordination.count.chain', { count: counted.contractors })
          }}
        </p>
        <p class="small muted">{{ i18n.t('coordination.count.hint') }}</p>
        @if (counted.size !== null || counted.contractors !== null) {
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" (click)="take()">
              {{ i18n.t('coordination.count.take') }}
            </button>
          </div>
        }
      }
    </div>
  `,
})
export class SiteCoordinationPlan {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly profile = inject(CompanyProfile);
  readonly siteId = input.required<string>();
  readonly projectId = input<string | null>(null);
  /** The expected first working day recorded; without one the count starts today. */
  readonly startsOn = input<string | null>(null);
  readonly taken = output<CountedFacts>();

  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly counted = signal<{
    readonly from: string;
    readonly size: PlannedSize | null;
    readonly contractors: number | null;
  } | null>(null);

  protected async count(): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    this.counted.set(null);
    const from = this.startsOn() ?? localToday(this.profile.timeZone());
    const projectId = this.projectId();
    try {
      const [plans, chain] = await Promise.all([
        Promise.all(
          planRanges(from).map((range) =>
            this.api.get<{ shifts: SiteShift[] }>(`/plan?from=${range.from}&to=${range.to}`),
          ),
        ),
        projectId === null
          ? { parties: [] }
          : this.api.get<{ parties: ChainParty[] }>(`/projects/${projectId}/chain`),
      ]);
      this.counted.set({
        from,
        size: plannedSize(
          plans.flatMap((plan) => plan.shifts),
          this.siteId(),
        ),
        contractors: chainContractors(chain.parties),
      });
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }

  protected take(): void {
    const counted = this.counted();
    if (counted === null) return;
    this.taken.emit({
      startsOn: counted.size?.firstDay ?? null,
      workingDays: counted.size?.workingDays ?? null,
      peakWorkers: counted.size?.peakWorkers ?? null,
      manDays: counted.size?.manDays ?? null,
      contractors: counted.contractors,
    });
  }
}
