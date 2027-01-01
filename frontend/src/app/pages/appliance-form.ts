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
import type { Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import {
  APPLIANCE_KINDS,
  FUELS,
  GAS_GROUPS,
  type Appliance,
  type ApplianceKind,
} from './maintenance-rules';

/** What is sent for an appliance; a fact that is not known is null. */
export type ApplianceFields = Omit<Appliance, 'id' | 'version' | 'visits'>;
const TEXTS = [
  'kind',
  'worksiteId',
  'label',
  'identifier',
  'buildYear',
  'fuel',
  'power',
  'refrigerant',
  'gasGroup',
  'charge',
  'co2e',
  'sealed',
  'residential',
  'leakDetection',
  'marketProof',
  'endedOn',
] as const;
type Draft = Record<(typeof TEXTS)[number], string>;

/** A typed amount in thousandths: '' is not known (null), anything else that is no number NaN. */
export function thousandths(text: string): number | null {
  const value = text.trim().replace(',', '.');
  if (value === '') return null;
  return /^\d{1,7}(\.\d{1,3})?$/.test(value) && Number(value) > 0
    ? Math.round(Number(value) * 1000)
    : NaN;
}
const typed = (value: number | null, locale: string): string =>
  value === null
    ? ''
    : (value / 1000).toLocaleString(locale, { useGrouping: false, maximumFractionDigits: 3 });
const answer = (value: boolean | null): string => (value === null ? '' : value ? 'yes' : 'no');
const asBoolean = (value: string): boolean | null => (value === '' ? null : value === 'yes');

/**
 * The facts of an appliance in service (BC57, ADR 0116), typed from its plate. Only a name and a
 * site are asked for; what is left empty stays not known.
 */
@Component({
  selector: 'flie-appliance-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="form" (submit)="submit($event)">
      <div class="form-row">
        <div class="field grow">
          <label class="field-label" for="appliance-kind">{{ i18n.t('maintenance.kind') }}</label>
          <select id="appliance-kind" (change)="set('kind', $any($event.target).value)">
            @for (kind of kinds; track kind) {
              <option [value]="kind" [selected]="kind === draft().kind">
                {{ word('kind', kind) }}
              </option>
            }
          </select>
        </div>
        <div class="field grow">
          <label class="field-label" for="appliance-label">{{ i18n.t('maintenance.label') }}</label>
          <input
            id="appliance-label"
            required
            maxlength="80"
            aria-describedby="appliance-label-hint"
            [value]="draft().label"
            (input)="set('label', $any($event.target).value)"
          />
          <span id="appliance-label-hint" class="muted small">{{
            i18n.t('maintenance.labelHint')
          }}</span>
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="appliance-site">{{ i18n.t('maintenance.site') }}</label>
        <select
          id="appliance-site"
          required
          aria-describedby="appliance-site-hint"
          (change)="set('worksiteId', $any($event.target).value)"
        >
          <option value="" [selected]="draft().worksiteId === ''">
            {{ i18n.t('maintenance.chooseSite') }}
          </option>
          @for (site of choosable(); track site.id) {
            <option [value]="site.id" [selected]="site.id === draft().worksiteId">
              {{ site.label }}
            </option>
          }
        </select>
        <span id="appliance-site-hint" class="muted small">{{
          i18n.t('maintenance.siteHint')
        }}</span>
      </div>
      <p class="muted small">{{ i18n.t('maintenance.emptyHint') }}</p>
      @if (draft().kind === 'boiler') {
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="appliance-fuel">{{ i18n.t('maintenance.fuel') }}</label>
            <select id="appliance-fuel" (change)="set('fuel', $any($event.target).value)">
              <option value="" [selected]="draft().fuel === ''">
                {{ i18n.t('maintenance.unknown') }}
              </option>
              @for (fuel of fuels; track fuel) {
                <option [value]="fuel" [selected]="fuel === draft().fuel">
                  {{ word('fuel', fuel) }}
                </option>
              }
            </select>
          </div>
          <div class="field grow">
            <label class="field-label" for="appliance-power">{{
              i18n.t('maintenance.power')
            }}</label>
            <input
              id="appliance-power"
              inputmode="decimal"
              [value]="draft().power"
              (input)="set('power', $any($event.target).value)"
            />
          </div>
        </div>
      } @else {
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="appliance-gas-group">{{
              i18n.t('maintenance.gasGroup')
            }}</label>
            <select id="appliance-gas-group" (change)="set('gasGroup', $any($event.target).value)">
              <option value="" [selected]="draft().gasGroup === ''">
                {{ i18n.t('maintenance.unknown') }}
              </option>
              @for (group of gasGroups; track group) {
                <option [value]="group" [selected]="group === draft().gasGroup">
                  {{ word('gasGroup', group) }}
                </option>
              }
            </select>
          </div>
          <div class="field grow">
            <label class="field-label" for="appliance-refrigerant">{{
              i18n.t('maintenance.refrigerant')
            }}</label>
            <input
              id="appliance-refrigerant"
              maxlength="30"
              spellcheck="false"
              [value]="draft().refrigerant"
              (input)="set('refrigerant', $any($event.target).value)"
            />
          </div>
        </div>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="appliance-charge">{{
              i18n.t('maintenance.charge')
            }}</label>
            <input
              id="appliance-charge"
              inputmode="decimal"
              [value]="draft().charge"
              (input)="set('charge', $any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" for="appliance-co2e">{{ i18n.t('maintenance.co2e') }}</label>
            <input
              id="appliance-co2e"
              inputmode="decimal"
              [value]="draft().co2e"
              (input)="set('co2e', $any($event.target).value)"
            />
          </div>
        </div>
        <div class="form-row">
          @for (field of answers; track field) {
            <div class="field grow">
              <label class="field-label" [for]="'appliance-' + field">{{
                answerLabel(field)
              }}</label>
              <select [id]="'appliance-' + field" (change)="set(field, $any($event.target).value)">
                <option value="" [selected]="draft()[field] === ''">
                  {{ i18n.t('maintenance.unknown') }}
                </option>
                <option value="yes" [selected]="draft()[field] === 'yes'">
                  {{ i18n.t('maintenance.yes') }}
                </option>
                <option value="no" [selected]="draft()[field] === 'no'">
                  {{ i18n.t('maintenance.no') }}
                </option>
              </select>
            </div>
          }
        </div>
        <div class="field">
          <label class="field-label" for="appliance-market-proof">{{
            i18n.t('maintenance.marketProof')
          }}</label>
          <input
            id="appliance-market-proof"
            maxlength="120"
            aria-describedby="appliance-market-proof-hint"
            [value]="draft().marketProof"
            (input)="set('marketProof', $any($event.target).value)"
          />
          <span id="appliance-market-proof-hint" class="muted small">{{
            i18n.t('maintenance.marketProofHint')
          }}</span>
        </div>
      }
      <div class="form-row">
        <div class="field grow">
          <label class="field-label" for="appliance-identifier">{{
            i18n.t('maintenance.identifier')
          }}</label>
          <input
            id="appliance-identifier"
            maxlength="40"
            spellcheck="false"
            [value]="draft().identifier"
            (input)="set('identifier', $any($event.target).value)"
          />
        </div>
        <div class="field grow">
          <label class="field-label" for="appliance-year">{{
            i18n.t('maintenance.buildYear')
          }}</label>
          <input
            id="appliance-year"
            type="number"
            min="1900"
            [max]="nextYear()"
            [value]="draft().buildYear"
            (input)="set('buildYear', $any($event.target).value)"
          />
        </div>
        @if (appliance() !== null) {
          <div class="field grow">
            <label class="field-label" for="appliance-ended">{{
              i18n.t('maintenance.endedOn')
            }}</label>
            <input
              id="appliance-ended"
              type="date"
              [max]="today()"
              [value]="draft().endedOn"
              (input)="set('endedOn', $any($event.target).value)"
            />
          </div>
        }
      </div>
      @if (wrong()) {
        <p class="notice notice-error" role="alert">{{ i18n.t('maintenance.number') }}</p>
      }
      <button
        type="submit"
        class="btn btn-primary"
        [disabled]="busy() || draft().label.trim() === '' || draft().worksiteId === ''"
      >
        {{ i18n.t(appliance() === null ? 'maintenance.add' : 'maintenance.save') }}
      </button>
    </form>
  `,
})
export class ApplianceForm {
  protected readonly i18n = inject(I18n);
  /** Null for a new appliance. */
  readonly appliance = input<Appliance | null>(null);
  readonly sites = input.required<readonly Worksite[]>();
  readonly today = input.required<string>();
  readonly busy = input(false);
  readonly saved = output<ApplianceFields>();
  /** Something was typed: what is sent next is no longer the same request. */
  readonly changed = output();

  protected readonly kinds = APPLIANCE_KINDS;
  protected readonly fuels = FUELS;
  protected readonly gasGroups = GAS_GROUPS;
  protected readonly answers = ['sealed', 'residential', 'leakDetection'] as const;
  protected readonly wrong = signal(false);
  protected readonly nextYear = computed(() => Number(this.today().slice(0, 4)) + 1);
  protected readonly choosable = computed(() =>
    this.sites().filter(
      (site) => site.state === 'active' || site.id === this.appliance()?.worksiteId,
    ),
  );
  protected readonly draft = linkedSignal<Draft>(() => {
    const one = this.appliance();
    const locale = this.i18n.locale();
    return {
      kind: one?.kind ?? 'boiler',
      worksiteId: one?.worksiteId ?? '',
      label: one?.label ?? '',
      identifier: one?.identifier ?? '',
      buildYear: String(one?.buildYear ?? ''),
      fuel: one?.fuel ?? '',
      power: typed(one?.powerWatts ?? null, locale),
      refrigerant: one?.refrigerant ?? '',
      gasGroup: one?.gasGroup ?? '',
      charge: typed(one?.chargeGrams ?? null, locale),
      co2e: typed(one?.co2eKg ?? null, locale),
      sealed: answer(one?.sealed ?? null),
      residential: answer(one?.residential ?? null),
      leakDetection: answer(one?.leakDetection ?? null),
      marketProof: one?.marketProof ?? '',
      endedOn: one?.endedOn ?? '',
    };
  });

  protected word(group: 'kind' | 'fuel' | 'gasGroup', code: string): string {
    return this.i18n.t(`maintenance.${group}.${code}` as MessageKey);
  }

  protected answerLabel(field: 'sealed' | 'residential' | 'leakDetection'): string {
    return this.i18n.t(`maintenance.${field}`);
  }

  /** Clears a new appliance's form after it was added. */
  reset(): void {
    this.draft.update((draft) => ({
      ...(Object.fromEntries(TEXTS.map((field) => [field, ''])) as Draft),
      kind: draft.kind,
    }));
  }

  protected set(field: keyof Draft, value: string): void {
    this.changed.emit();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const boiler = draft.kind === 'boiler';
    const text = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    const only = <T>(allowed: boolean, value: T | null): T | null => (allowed ? value : null);
    const powerWatts = only(boiler, thousandths(draft.power));
    const chargeGrams = only(!boiler, thousandths(draft.charge));
    const co2eKg = only(!boiler, thousandths(draft.co2e));
    const wrong = [powerWatts, chargeGrams, co2eKg].some((value) => Number.isNaN(value));
    this.wrong.set(wrong);
    if (wrong) return;
    this.saved.emit({
      worksiteId: draft.worksiteId,
      kind: draft.kind as ApplianceKind,
      label: draft.label.trim(),
      identifier: text(draft.identifier),
      buildYear: draft.buildYear === '' ? null : Number(draft.buildYear),
      fuel: only(boiler, FUELS.find((fuel) => fuel === draft.fuel) ?? null),
      powerWatts,
      refrigerant: only(!boiler, text(draft.refrigerant)),
      gasGroup: only(!boiler, GAS_GROUPS.find((group) => group === draft.gasGroup) ?? null),
      chargeGrams,
      co2eKg,
      sealed: only(!boiler, asBoolean(draft.sealed)),
      residential: only(!boiler, asBoolean(draft.residential)),
      leakDetection: only(!boiler, asBoolean(draft.leakDetection)),
      marketProof: only(!boiler, text(draft.marketProof)),
      endedOn: text(draft.endedOn),
    });
  }
}
