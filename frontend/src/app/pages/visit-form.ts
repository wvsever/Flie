import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import type { Worker } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { thousandths } from './appliance-form';
import {
  BOILER_VISITS,
  COOLING_VISITS,
  GAS_ORIGINS,
  type Appliance,
  type ApplianceVisit,
  type GasOrigin,
  type VisitKind,
} from './maintenance-rules';

export type VisitFields = Omit<
  ApplianceVisit,
  'id' | 'applianceId' | 'workerName' | 'reportedOn' | 'recordedAt'
>;
type Draft = Record<Exclude<keyof VisitFields, 'quantityGrams'> | 'quantity', string>;
/** Free lines every visit has, in the order shown. */
const LINES = [
  ['workerNumber', 40],
  ['companyNumber', 40],
  ['reference', 60],
  ['findings', 500],
  ['parts', 500],
] as const;

/** One act at an appliance (BC57, ADR 0116). What is not known may stay empty. */
@Component({
  selector: 'flie-visit-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="form" (submit)="submit($event)">
      <div class="form-row">
        <div class="field grow">
          <label class="field-label" for="visit-kind">{{ i18n.t('maintenance.visit.kind') }}</label>
          <select id="visit-kind" (change)="set('kind', $any($event.target).value)">
            @for (kind of kinds(); track kind) {
              <option [value]="kind" [selected]="kind === draft().kind">
                {{ kindName(kind) }}
              </option>
            }
          </select>
        </div>
        <div class="field grow">
          <label class="field-label" for="visit-day">{{
            i18n.t('maintenance.visit.doneOn')
          }}</label>
          <input
            id="visit-day"
            type="date"
            required
            [max]="today()"
            [value]="draft().doneOn"
            (input)="set('doneOn', $any($event.target).value)"
          />
        </div>
        @if (workers() !== null) {
          <div class="field grow">
            <label class="field-label" for="visit-worker">{{
              i18n.t('maintenance.visit.worker')
            }}</label>
            <select id="visit-worker" (change)="set('workerId', $any($event.target).value)">
              <option value="" [selected]="draft().workerId === ''">
                {{ i18n.t('maintenance.unknown') }}
              </option>
              @for (worker of active(); track worker.id) {
                <option [value]="worker.id" [selected]="worker.id === draft().workerId">
                  {{ worker.displayName }}
                </option>
              }
            </select>
          </div>
        }
      </div>
      @if (moved()) {
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="visit-refrigerant">{{
              i18n.t('maintenance.refrigerant')
            }}</label>
            <input
              id="visit-refrigerant"
              maxlength="30"
              spellcheck="false"
              [value]="draft().refrigerant"
              (input)="set('refrigerant', $any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" for="visit-quantity">{{
              i18n.t('maintenance.visit.quantity')
            }}</label>
            <input
              id="visit-quantity"
              inputmode="decimal"
              [value]="draft().quantity"
              (input)="set('quantity', $any($event.target).value)"
            />
          </div>
          @if (filled()) {
            <div class="field grow">
              <label class="field-label" for="visit-origin">{{
                i18n.t('maintenance.visit.gasOrigin')
              }}</label>
              <select id="visit-origin" (change)="set('gasOrigin', $any($event.target).value)">
                <option value="" [selected]="draft().gasOrigin === ''">
                  {{ i18n.t('maintenance.unknown') }}
                </option>
                @for (origin of origins; track origin) {
                  <option [value]="origin" [selected]="origin === draft().gasOrigin">
                    {{ originName(origin) }}
                  </option>
                }
              </select>
            </div>
          }
        </div>
        @if (explained()) {
          <div class="field">
            <label class="field-label" for="visit-reason">{{
              i18n.t('maintenance.visit.reason')
            }}</label>
            <input
              id="visit-reason"
              maxlength="200"
              [value]="draft().reason"
              (input)="set('reason', $any($event.target).value)"
            />
          </div>
        }
        @if (sourced()) {
          <div class="field">
            <label class="field-label" for="visit-source">{{
              i18n.t('maintenance.visit.gasSource')
            }}</label>
            <input
              id="visit-source"
              maxlength="200"
              [value]="draft().gasSource"
              (input)="set('gasSource', $any($event.target).value)"
            />
          </div>
        }
      }
      @for (line of lines; track line[0]) {
        <div class="field">
          <label class="field-label" [for]="'visit-' + line[0]">{{ lineName(line[0]) }}</label>
          <input
            [id]="'visit-' + line[0]"
            [attr.maxlength]="line[1]"
            [value]="draft()[line[0]]"
            (input)="set(line[0], $any($event.target).value)"
          />
        </div>
      }
      @if (wrong()) {
        <p class="notice notice-error" role="alert">{{ i18n.t('maintenance.number') }}</p>
      }
      <button type="submit" class="btn btn-primary" [disabled]="busy() || draft().doneOn === ''">
        {{ i18n.t('maintenance.visit.save') }}
      </button>
    </form>
  `,
})
export class VisitForm {
  protected readonly i18n = inject(I18n);
  readonly appliance = input.required<
    Pick<Appliance, 'kind' | 'refrigerant'> & {
      readonly visits: readonly Pick<ApplianceVisit, 'companyNumber'>[];
    }
  >();
  /** Null on the technician's own phone: the visit is then theirs. */
  readonly workers = input.required<readonly Worker[] | null>();
  /** The technician's own number as typed last, on their own phone. */
  readonly workerNumber = input('');
  readonly today = input.required<string>();
  readonly busy = input(false);
  readonly saved = output<VisitFields>();
  /** Something was typed: what is sent next is no longer the same request. */
  readonly changed = output();

  protected readonly origins = GAS_ORIGINS;
  protected readonly lines = LINES;
  protected readonly wrong = signal(false);
  protected readonly active = computed(() =>
    (this.workers() ?? []).filter((worker) => worker.active),
  );
  private readonly boiler = computed(() => this.appliance().kind === 'boiler');
  protected readonly kinds = computed(() => (this.boiler() ? BOILER_VISITS : COOLING_VISITS));
  /** Starts again when another visit was recorded, with the numbers of the last one. */
  protected readonly draft = linkedSignal<Draft>(() => {
    const { visits, refrigerant } = this.appliance();
    return {
      kind: this.kinds()[0] ?? 'full-service',
      doneOn: this.today(),
      workerId: '',
      workerNumber: this.workerNumber(),
      // The company's own number is the same each time; a technician's is not guessed.
      companyNumber: visits.find((visit) => visit.companyNumber !== null)?.companyNumber ?? '',
      reference: '',
      refrigerant: refrigerant ?? '',
      quantity: '',
      reason: '',
      gasOrigin: '',
      gasSource: '',
      findings: '',
      parts: '',
    };
  });
  protected readonly filled = computed(() =>
    ['installed', 'refrigerant-added'].includes(this.draft().kind),
  );
  protected readonly explained = computed(() =>
    ['refrigerant-added', 'refrigerant-recovered'].includes(this.draft().kind),
  );
  protected readonly moved = computed(
    () => this.filled() || this.explained() || this.draft().kind === 'taken-out',
  );
  protected readonly sourced = computed(
    () => this.filled() && ['recycled', 'reclaimed'].includes(this.draft().gasOrigin),
  );

  protected kindName(kind: VisitKind): string {
    return this.i18n.t(`maintenance.visit.kind.${kind}`);
  }

  protected originName(origin: GasOrigin): string {
    return this.i18n.t(`maintenance.visit.gasOrigin.${origin}`);
  }

  protected lineName(line: (typeof LINES)[number][0]): string {
    return this.i18n.t(`maintenance.visit.${line}`);
  }

  protected set(field: keyof Draft, value: string): void {
    this.changed.emit();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const text = (value: string, shown = true): string | null =>
      shown && value.trim() !== '' ? value.trim() : null;
    const quantityGrams = this.moved() ? thousandths(draft.quantity) : null;
    this.wrong.set(Number.isNaN(quantityGrams));
    if (this.wrong()) return;
    this.saved.emit({
      doneOn: draft.doneOn,
      kind: draft.kind as VisitKind,
      workerId: text(draft.workerId),
      workerNumber: text(draft.workerNumber),
      companyNumber: text(draft.companyNumber),
      reference: text(draft.reference),
      refrigerant: text(draft.refrigerant, this.moved()),
      quantityGrams,
      reason: text(draft.reason, this.explained()),
      gasOrigin: GAS_ORIGINS.find((origin) => this.filled() && origin === draft.gasOrigin) ?? null,
      gasSource: text(draft.gasSource, this.sourced()),
      findings: text(draft.findings),
      parts: text(draft.parts),
    });
  }
}
