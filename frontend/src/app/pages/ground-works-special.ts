import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import type { SiteRegion } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import type { SpecialWorks } from '../shared/ground-works';
import { answersEndOn, confirmStartBy } from './ground-works-notes';

type DayField = Exclude<keyof SpecialWorks, 'nearPipeline' | 'nearGas'>;

/** The days of the royal decree's steps, in its order (arts. 4 and 5), with their labels. */
export const PIPELINE_DAYS: readonly { readonly field: DayField; readonly label: MessageKey }[] = [
  { field: 'operatorsNotifiedOn', label: 'groundWorks.pipeline.notifiedOn' },
  { field: 'operatorsAnsweredOn', label: 'groundWorks.pipeline.answeredOn' },
  { field: 'startConfirmedOn', label: 'groundWorks.pipeline.confirmedOn' },
  { field: 'findingsSignedOn', label: 'groundWorks.pipeline.findingsOn' },
];

/** Steps of the Flemish gas decree of 29 May 2026, chapter 8, for the crew and the office. */
const GAS_STEPS: readonly MessageKey[] = [
  'groundWorks.gas.plans',
  'groundWorks.gas.brief',
  'groundWorks.gas.trench',
  'groundWorks.gas.machines',
  'groundWorks.gas.mismatch',
  'groundWorks.gas.unknown',
  'groundWorks.gas.damage',
];

/**
 * The office's fields for works near a transport pipeline or a gas distribution pipe (BC27,
 * ADR 0090), part of the ground-works form. The dates worked out here are advice: saving is never
 * refused because of them, and Flie contacts no operator and no reporting point.
 */
@Component({
  selector: 'flie-ground-special-fields',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="choice">
      <input
        type="checkbox"
        [checked]="value().nearPipeline"
        (change)="set('nearPipeline', $any($event.target).checked)"
      />
      {{ i18n.t('groundWorks.pipeline.near') }}
    </label>
    @if (value().nearPipeline) {
      <p class="small muted">{{ i18n.t('groundWorks.pipeline.hint') }}</p>
      @for (day of days; track day.field) {
        <div class="field">
          <label class="field-label" [for]="'gw-' + day.field">{{ i18n.t(day.label) }}</label>
          <input
            [id]="'gw-' + day.field"
            type="date"
            [max]="today()"
            [value]="value()[day.field] ?? ''"
            (input)="setDay(day.field, $any($event.target).value)"
          />
        </div>
      }
      @if (answersEnd(); as date) {
        <p class="notice small" role="note">
          {{ i18n.t('groundWorks.pipeline.answersEnd', { date: i18n.formatLocalDate(date) }) }}
        </p>
      }
      @if (confirmBy(); as date) {
        <p class="notice small" role="note">
          {{ i18n.t('groundWorks.pipeline.confirmBy', { date: i18n.formatLocalDate(date) }) }}
        </p>
      }
      <p class="small muted">{{ i18n.t('groundWorks.pipeline.count') }}</p>
    }
    @if (gasOffered()) {
      <label class="choice">
        <input
          type="checkbox"
          [checked]="value().nearGas"
          (change)="set('nearGas', $any($event.target).checked)"
        />
        {{ i18n.t('groundWorks.gas.near') }}
      </label>
    }
  `,
})
export class GroundSpecialFields {
  protected readonly i18n = inject(I18n);
  protected readonly days = PIPELINE_DAYS;
  // An input and an output, not `model()`: that adds Angular's two-way binding to the first download.
  readonly value = input.required<SpecialWorks>();
  readonly valueChange = output<SpecialWorks>();
  readonly today = input.required<string>();
  readonly plannedOn = input.required<string>();
  readonly region = input<SiteRegion | null>(null);

  /** The gas decree is Flemish: not offered elsewhere, unless it was ticked before. */
  protected readonly gasOffered = computed(
    () => this.region() === 'flanders' || this.region() === null || this.value().nearGas,
  );
  /** While not every operator has answered: the day their fifteen working days end. */
  protected readonly answersEnd = computed(() => {
    const { operatorsNotifiedOn, operatorsAnsweredOn } = this.value();
    return operatorsNotifiedOn === null || operatorsAnsweredOn !== null
      ? null
      : answersEndOn(operatorsNotifiedOn);
  });
  /** While the start is not confirmed: the last day to confirm it by phone. */
  protected readonly confirmBy = computed(() =>
    this.value().startConfirmedOn === null ? confirmStartBy(this.plannedOn()) : null,
  );

  protected set(field: 'nearPipeline' | 'nearGas', on: boolean): void {
    this.valueChange.emit({ ...this.value(), [field]: on });
  }

  protected setDay(field: DayField, day: string): void {
    this.valueChange.emit({ ...this.value(), [field]: day === '' ? null : day });
  }
}

/**
 * What applies on site near a transport pipeline or a gas pipe (BC27, ADR 0090), for everyone who
 * may open the order's page, the assigned worker included, and only where the office ticked it.
 * Text to read, with its source: nothing to tick, nothing recorded.
 */
@Component({
  selector: 'flie-ground-special-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (works().nearPipeline) {
      <section class="card" aria-labelledby="gw-pipeline-heading">
        <h2 id="gw-pipeline-heading">{{ i18n.t('groundWorks.pipeline.title') }}</h2>
        <p>{{ i18n.t('groundWorks.pipeline.onSite') }}</p>
        <p class="small muted">{{ i18n.t('groundWorks.pipeline.source') }}</p>
      </section>
    }
    @if (works().nearGas) {
      <section class="card" aria-labelledby="gw-gas-heading">
        <h2 id="gw-gas-heading">{{ i18n.t('groundWorks.gas.title') }}</h2>
        <ul>
          @for (step of steps; track step) {
            <li>{{ i18n.t(step) }}</li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('groundWorks.gas.source') }}</p>
      </section>
    }
  `,
})
export class GroundSpecialSteps {
  protected readonly i18n = inject(I18n);
  protected readonly steps = GAS_STEPS;
  readonly works = input.required<SpecialWorks>();
}
