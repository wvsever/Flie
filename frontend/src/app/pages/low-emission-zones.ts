import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type {
  EuroStandard,
  Fuel,
  LezRegion,
  LowEmissionZone,
  N1Class,
  N2Mass,
  VehicleCategory,
  Worksite,
  ZoneAccess,
  ZoneRule,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import {
  EURO_STANDARDS,
  FUELS,
  N1_CLASSES,
  N2_MASSES,
  REGIONS,
  VEHICLE_CATEGORIES,
} from '../shared/low-emission';
import { localToday } from '../shared/today';
import {
  categoryKey,
  criterionText,
  euroLabel,
  fuelKey,
  n1ClassLabel,
  regionKey,
} from './low-emission-text';

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'zone-in-use': 'zones.error.inUse',
  'zone-archived': 'zones.error.archived',
  'criteria:overlapping-criteria': 'zones.error.overlapping',
  'sourceUrl:https': 'zones.error.url',
  'sourceTitle:length': 'zones.error.title',
  'sourceCheckedOn:in-the-future': 'zones.error.checkedOn',
  'criteria.minimumEuro:minimum-with-access': 'zones.error.minimum',
  'criteria.access:access-for-kind': 'zones.error.accessForKind',
  'criteria.hybridMaxCo2:range': 'zones.error.hybrid',
  'dayPassesPerYear:range': 'zones.error.passes',
  'name:length': 'zones.error.name',
};

interface CriterionDraft {
  readonly fuel: Fuel;
  readonly categories: readonly VehicleCategory[];
  readonly access: ZoneAccess;
  readonly minimumEuro: EuroStandard;
  /** Used only when the criterion is for vans (N1) alone; all three means no split. */
  readonly n1Classes: readonly N1Class[];
  /** Used only for N2 lorries alone; both means no split. */
  readonly n2Masses: readonly N2Mass[];
  /** Used only for N3 lorries alone: the criterion is about mobile cranes. */
  readonly crane: boolean;
  /** The highest CO2 in g/km for a criterion about hybrids; empty for one about every vehicle. */
  readonly hybridMaxCo2: string;
}

interface VersionDraft {
  readonly effectiveFrom: string;
  readonly sourceTitle: string;
  readonly sourceUrl: string;
  readonly sourceCheckedOn: string;
  readonly criteria: readonly CriterionDraft[];
  /** Day passes per vehicle and year as read in the source; empty when not recorded. */
  readonly dayPassesPerYear: string;
}

const newCriterion = (): CriterionDraft => ({
  fuel: 'diesel',
  categories: ['m1', 'n1'],
  access: 'minimum',
  minimumEuro: 'euro-6',
  n1Classes: N1_CLASSES,
  n2Masses: N2_MASSES,
  crane: false,
  hybridMaxCo2: '',
});

/** Whether a criterion is for vans alone, so it may name weight classes. */
const vansOnly = (criterion: CriterionDraft): boolean =>
  criterion.categories.length === 1 && criterion.categories[0] === 'n1';

const only = (criterion: CriterionDraft, category: VehicleCategory): boolean =>
  criterion.categories.length === 1 && criterion.categories[0] === category;
const forCranes = (criterion: CriterionDraft): boolean => only(criterion, 'n3') && criterion.crane;

const ACCESS: readonly ZoneAccess[] = ['allowed', 'banned', 'minimum'];
/** For mobile cranes: they may enter, may not, or only with a derogation. */
const CRANE_ACCESS: readonly ZoneAccess[] = ['allowed', 'banned', 'derogation'];
const accessKey = (access: ZoneAccess): MessageKey => `zones.access.${access}`;

/**
 * Low-emission zones for administrators (BC21, ADR 0035). Flie ships no zone rule: the company
 * records each zone and, from the city's published source, versions of its criteria from a day.
 * Versions are never changed; a correction is a new version from the same day. Which site lies
 * in which zone is chosen on the site's page. A section of the Vehicles page, so it adds no
 * route to the first download.
 */
@Component({
  selector: 'flie-low-emission-zones',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .zone {
      border-top: 1px solid var(--border);
      padding-top: 0.75rem;
      margin-top: 0.75rem;
    }
    .criterion {
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0.75rem;
      margin: 0;
    }
    .criterion legend {
      font-weight: 600;
      padding: 0 0.25rem;
    }
    .checks {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 1rem;
    }
    .checks label {
      display: flex;
      gap: 0.375rem;
      align-items: center;
      min-height: 44px;
    }
    .versions {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 0.75rem;
    }
    .versions ul {
      margin: 0.25rem 0 0;
      padding-left: 1.25rem;
    }
    summary {
      cursor: pointer;
      min-height: 44px;
      display: flex;
      align-items: center;
      font-weight: 600;
    }
  `,
  template: `
    <section class="card" id="zones" aria-labelledby="zones-heading">
      <h2 id="zones-heading">{{ i18n.t('zones.title') }}</h2>
      <p class="muted">{{ i18n.t('zones.hint') }}</p>

      @if (message(); as message) {
        <p
          id="zones-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }

      <div class="zone" aria-labelledby="new-zone-heading" role="group">
        <h3 id="new-zone-heading">{{ i18n.t('zones.add') }}</h3>
        <form class="form" (submit)="$event.preventDefault(); create()">
          <div class="field">
            <label class="field-label" for="zone-name">{{ i18n.t('zones.name') }}</label>
            <input
              id="zone-name"
              required
              maxlength="80"
              autocomplete="off"
              [value]="name()"
              (input)="name.set($any($event.target).value)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="zone-region">{{ i18n.t('zones.region') }}</label>
            <select id="zone-region" (change)="region.set($any($event.target).value)">
              <option value="" [selected]="region() === ''">
                {{ i18n.t('zones.regionUnknown') }}
              </option>
              @for (option of regions; track option) {
                <option [value]="option" [selected]="region() === option">
                  {{ i18n.t(regionKey(option)) }}
                </option>
              }
            </select>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="busy() || name().trim() === ''">
            {{ i18n.t('zones.addButton') }}
          </button>
        </form>
      </div>

      @for (zone of zones(); track zone.id) {
        <div class="zone" role="group" [attr.aria-labelledby]="'zone-' + zone.id">
          <div class="row">
            <div class="row-main">
              <h3 [id]="'zone-' + zone.id">
                {{ zone.name }}
                @if (zone.state === 'archived') {
                  <span class="badge" data-status="deactivated">{{
                    i18n.t('zones.archived')
                  }}</span>
                }
              </h3>
              <p class="muted small">
                {{
                  zone.worksiteIds.length === 0
                    ? i18n.t('zones.noSites')
                    : i18n.t('zones.sites', { sites: siteNames(zone) })
                }}
              </p>
              <p class="muted small">
                {{
                  zone.region === null
                    ? i18n.t('zones.noRegion')
                    : i18n.t('zones.regionIs', { region: i18n.t(regionKey(zone.region)) })
                }}
              </p>
            </div>
            <div class="row-actions">
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="
                  (zone.state === 'active' ? i18n.t('common.archive') : i18n.t('common.restore')) +
                  ': ' +
                  zone.name
                "
                (click)="setState(zone)"
              >
                {{ zone.state === 'active' ? i18n.t('common.archive') : i18n.t('common.restore') }}
              </button>
            </div>
          </div>

          @if (zone.state === 'active') {
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" [for]="'region-' + zone.id">{{
                  i18n.t('zones.region')
                }}</label>
                <select
                  [id]="'region-' + zone.id"
                  [disabled]="busy()"
                  (change)="setRegion(zone, $any($event.target).value)"
                >
                  <option value="" [selected]="zone.region === null">
                    {{ i18n.t('zones.regionUnknown') }}
                  </option>
                  @for (option of regions; track option) {
                    <option [value]="option" [selected]="zone.region === option">
                      {{ i18n.t(regionKey(option)) }}
                    </option>
                  }
                </select>
              </div>
            </div>
          }

          <h4>{{ i18n.t('zones.versions') }}</h4>
          <ol class="versions">
            @for (rule of newestFirst(zone.rules); track rule.id) {
              <li>
                <strong>{{
                  i18n.t('zones.from', { date: i18n.formatLocalDate(rule.effectiveFrom) })
                }}</strong>
                ·
                <a [href]="rule.sourceUrl" target="_blank" rel="noopener noreferrer">{{
                  i18n.t('zones.source', {
                    title: rule.sourceTitle,
                    date: i18n.formatLocalDate(rule.sourceCheckedOn),
                  })
                }}</a>
                <ul>
                  @for (criterion of rule.criteria; track $index) {
                    <li>{{ criterionText(i18n, criterion) }}</li>
                  }
                  <li>
                    {{
                      rule.dayPassesPerYear === null
                        ? i18n.t('zones.passesUnknown')
                        : i18n.t('zones.passesPerYear', { count: rule.dayPassesPerYear })
                    }}
                  </li>
                </ul>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('zones.noVersions') }}</li>
            }
          </ol>

          @if (zone.state === 'active') {
            <details [open]="openZone() === zone.id" (toggle)="toggled(zone.id, $event)">
              <summary>{{ i18n.t('zones.addVersion') }}</summary>
              @if (openZone() === zone.id) {
                <form class="form" (submit)="$event.preventDefault(); addVersion(zone)">
                  <p class="muted small">{{ i18n.t('zones.addVersionHint') }}</p>
                  <div class="form-row">
                    <div class="field">
                      <label class="field-label" for="rule-from">{{
                        i18n.t('zones.effectiveFrom')
                      }}</label>
                      <input
                        id="rule-from"
                        type="date"
                        required
                        [value]="draft().effectiveFrom"
                        (input)="edit({ effectiveFrom: $any($event.target).value })"
                      />
                    </div>
                    <div class="field">
                      <label class="field-label" for="rule-checked">{{
                        i18n.t('zones.sourceCheckedOn')
                      }}</label>
                      <input
                        id="rule-checked"
                        type="date"
                        required
                        [max]="today"
                        [value]="draft().sourceCheckedOn"
                        (input)="edit({ sourceCheckedOn: $any($event.target).value })"
                      />
                    </div>
                  </div>
                  <div class="field">
                    <label class="field-label" for="rule-title">{{
                      i18n.t('zones.sourceTitle')
                    }}</label>
                    <input
                      id="rule-title"
                      required
                      minlength="3"
                      maxlength="200"
                      [value]="draft().sourceTitle"
                      (input)="edit({ sourceTitle: $any($event.target).value })"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" for="rule-url">{{
                      i18n.t('zones.sourceUrl')
                    }}</label>
                    <input
                      id="rule-url"
                      type="url"
                      required
                      maxlength="500"
                      placeholder="https://"
                      [value]="draft().sourceUrl"
                      (input)="edit({ sourceUrl: $any($event.target).value })"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" for="rule-passes">{{
                      i18n.t('zones.dayPasses')
                    }}</label>
                    <input
                      id="rule-passes"
                      type="number"
                      inputmode="numeric"
                      min="0"
                      max="366"
                      step="1"
                      aria-describedby="rule-passes-hint"
                      [value]="draft().dayPassesPerYear"
                      (input)="edit({ dayPassesPerYear: $any($event.target).value })"
                    />
                    <p id="rule-passes-hint" class="muted small">
                      {{ i18n.t('zones.dayPassesHint') }}
                    </p>
                  </div>

                  <h5>{{ i18n.t('zones.criteria') }}</h5>
                  @for (criterion of draft().criteria; track $index; let n = $index) {
                    <fieldset class="criterion">
                      <legend>{{ i18n.t('zones.criterion', { n: n + 1 }) }}</legend>
                      <div class="form-row">
                        <div class="field grow">
                          <label class="field-label" [for]="'crit-fuel-' + n">{{
                            i18n.t('emissions.fuel')
                          }}</label>
                          <select
                            [id]="'crit-fuel-' + n"
                            (change)="editCriterion(n, { fuel: $any($event.target).value })"
                          >
                            @for (option of fuels; track option) {
                              <option [value]="option" [selected]="criterion.fuel === option">
                                {{ i18n.t(fuelKey(option)) }}
                              </option>
                            }
                          </select>
                        </div>
                        <div class="field grow">
                          <label class="field-label" [for]="'crit-access-' + n">{{
                            i18n.t('zones.access')
                          }}</label>
                          <select
                            [id]="'crit-access-' + n"
                            (change)="editCriterion(n, { access: $any($event.target).value })"
                          >
                            @for (option of accessFor(criterion); track option) {
                              <option [value]="option" [selected]="criterion.access === option">
                                {{ i18n.t(accessKey(option)) }}
                              </option>
                            }
                          </select>
                        </div>
                        @if (criterion.access === 'minimum') {
                          <div class="field grow">
                            <label class="field-label" [for]="'crit-euro-' + n">{{
                              i18n.t('zones.minimum')
                            }}</label>
                            <select
                              [id]="'crit-euro-' + n"
                              (change)="
                                editCriterion(n, { minimumEuro: $any($event.target).value })
                              "
                            >
                              @for (option of euros; track option) {
                                <option
                                  [value]="option"
                                  [selected]="criterion.minimumEuro === option"
                                >
                                  {{ euroLabel(option) }}
                                </option>
                              }
                            </select>
                          </div>
                        }
                      </div>
                      <div
                        class="checks"
                        role="group"
                        [attr.aria-label]="i18n.t('zones.categories')"
                      >
                        @for (option of categories; track option) {
                          <label>
                            <input
                              type="checkbox"
                              [checked]="criterion.categories.includes(option)"
                              (change)="toggleCategory(n, option, $any($event.target).checked)"
                            />
                            {{ i18n.t(categoryKey(option)) }}
                          </label>
                        }
                      </div>
                      @if (vansOnly(criterion)) {
                        <div
                          class="checks"
                          role="group"
                          [attr.aria-label]="i18n.t('zones.n1Classes')"
                        >
                          @for (option of classes; track option) {
                            <label>
                              <input
                                type="checkbox"
                                [checked]="criterion.n1Classes.includes(option)"
                                (change)="toggleClass(n, option, $any($event.target).checked)"
                              />
                              {{
                                i18n.t('emissions.n1ClassOption', { n1Class: n1ClassLabel(option) })
                              }}
                            </label>
                          }
                        </div>
                      }
                      @if (only(criterion, 'n2')) {
                        <div
                          class="checks"
                          role="group"
                          [attr.aria-label]="i18n.t('emissions.n2Mass')"
                        >
                          @for (option of masses; track option) {
                            <label>
                              <input
                                type="checkbox"
                                [checked]="criterion.n2Masses.includes(option)"
                                (change)="toggleMass(n, option, $any($event.target).checked)"
                              />
                              {{ i18n.t(massKey(option)) }}
                            </label>
                          }
                        </div>
                      }
                      @if (only(criterion, 'n3')) {
                        <div class="checks">
                          <label>
                            <input
                              type="checkbox"
                              [checked]="criterion.crane"
                              (change)="setCrane(n, $any($event.target).checked)"
                            />
                            {{ i18n.t('zones.onlyCranes') }}
                          </label>
                        </div>
                      }
                      @if (!forCranes(criterion)) {
                        <div class="field">
                          <label class="field-label" [for]="'crit-co2-' + n">{{
                            i18n.t('zones.hybridMaxCo2')
                          }}</label>
                          <input
                            [id]="'crit-co2-' + n"
                            type="number"
                            inputmode="numeric"
                            min="0"
                            max="999"
                            step="1"
                            [value]="criterion.hybridMaxCo2"
                            (input)="editCriterion(n, { hybridMaxCo2: $any($event.target).value })"
                          />
                        </div>
                      }
                      @if (draft().criteria.length > 1) {
                        <button
                          type="button"
                          class="btn btn-secondary"
                          (click)="removeCriterion(n)"
                        >
                          {{ i18n.t('zones.removeCriterion', { n: n + 1 }) }}
                        </button>
                      }
                    </fieldset>
                  }
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="draft().criteria.length >= 40"
                      (click)="addCriterion()"
                    >
                      {{ i18n.t('zones.addCriterion') }}
                    </button>
                    <button type="submit" class="btn btn-primary" [disabled]="busy() || !canSave()">
                      {{ i18n.t('zones.saveVersion') }}
                    </button>
                  </div>
                </form>
              }
            </details>
          }
        </div>
      } @empty {
        <p class="muted">{{ i18n.t('zones.none') }}</p>
      }
    </section>
  `,
})
export class LowEmissionZones implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly today = localToday(this.company.timeZone());
  protected readonly fuels = FUELS;
  protected readonly categories = VEHICLE_CATEGORIES;
  protected readonly euros = EURO_STANDARDS;
  protected readonly classes = N1_CLASSES;
  protected readonly regions = REGIONS;
  protected readonly accessFor = (criterion: CriterionDraft): readonly ZoneAccess[] =>
    forCranes(criterion) ? CRANE_ACCESS : ACCESS;
  protected readonly regionKey = regionKey;
  protected readonly n1ClassLabel = n1ClassLabel;
  protected readonly vansOnly = vansOnly;
  protected readonly only = only;
  protected readonly forCranes = forCranes;
  protected readonly masses = N2_MASSES;
  protected readonly massKey = (mass: N2Mass): MessageKey => `emissions.n2Mass.${mass}`;
  protected readonly fuelKey = fuelKey;
  protected readonly categoryKey = categoryKey;
  protected readonly accessKey = accessKey;
  protected readonly euroLabel = euroLabel;
  protected readonly criterionText = criterionText;

  protected readonly zones = signal<readonly LowEmissionZone[]>([]);
  private readonly sites = signal<ReadonlyMap<string, string>>(new Map());
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly name = signal('');
  protected readonly region = signal<LezRegion | ''>('');
  /** The zone whose "add a version" form is open; one at a time. */
  protected readonly openZone = signal<string | null>(null);
  protected readonly draft = signal<VersionDraft>(this.emptyDraft());
  protected readonly canSave = computed(() => {
    const draft = this.draft();
    return (
      draft.effectiveFrom !== '' &&
      draft.sourceCheckedOn !== '' &&
      draft.sourceTitle.trim().length >= 3 &&
      draft.sourceUrl.trim().startsWith('https://') &&
      draft.criteria.every(
        (criterion) =>
          criterion.categories.length > 0 &&
          (!vansOnly(criterion) || criterion.n1Classes.length > 0) &&
          (!only(criterion, 'n2') || criterion.n2Masses.length > 0) &&
          /^\d{0,3}$/.test(criterion.hybridMaxCo2),
      ) &&
      (draft.dayPassesPerYear === '' || /^\d{1,3}$/.test(draft.dayPassesPerYear))
    );
  });

  ngOnInit(): void {
    void this.load();
  }

  private emptyDraft(): VersionDraft {
    return {
      effectiveFrom: this.today,
      sourceTitle: '',
      sourceUrl: '',
      sourceCheckedOn: this.today,
      criteria: [newCriterion()],
      dayPassesPerYear: '',
    };
  }

  private async load(): Promise<void> {
    try {
      const [{ zones }, { worksites }] = await Promise.all([
        this.api.get<{ zones: LowEmissionZone[] }>('/low-emission-zones'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
      ]);
      this.zones.set(zones);
      this.sites.set(new Map(worksites.map((site) => [site.id, site.label])));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected siteNames(zone: LowEmissionZone): string {
    return zone.worksiteIds
      .map((id) => this.sites().get(id) ?? '')
      .filter((label) => label !== '')
      .sort((a, b) => a.localeCompare(b, this.i18n.locale()))
      .join(', ');
  }

  protected newestFirst(rules: readonly ZoneRule[]): ZoneRule[] {
    return [...rules].sort(
      (a, b) =>
        b.effectiveFrom.localeCompare(a.effectiveFrom) || b.recordedAt.localeCompare(a.recordedAt),
    );
  }

  protected toggled(zoneId: string, event: Event): void {
    const open = (event.target as HTMLDetailsElement).open;
    if (open && this.openZone() !== zoneId) {
      this.openZone.set(zoneId);
      this.draft.set(this.emptyDraft());
    } else if (!open && this.openZone() === zoneId) {
      this.openZone.set(null);
    }
  }

  protected edit(patch: Partial<VersionDraft>): void {
    this.draft.update((draft) => ({ ...draft, ...patch }));
  }

  protected editCriterion(index: number, patch: Partial<CriterionDraft>): void {
    this.draft.update((draft) => ({
      ...draft,
      criteria: draft.criteria.map((criterion, n) =>
        n === index ? { ...criterion, ...patch } : criterion,
      ),
    }));
  }

  protected toggleCategory(index: number, category: VehicleCategory, checked: boolean): void {
    const current = this.draft().criteria[index]?.categories ?? [];
    this.editCriterion(index, {
      categories: VEHICLE_CATEGORIES.filter((c) =>
        c === category ? checked : current.includes(c),
      ),
    });
    // Another category makes it a criterion for every vehicle again.
    this.setCrane(index, false);
  }

  protected toggleClass(index: number, n1Class: N1Class, checked: boolean): void {
    const current = this.draft().criteria[index]?.n1Classes ?? [];
    this.editCriterion(index, {
      n1Classes: N1_CLASSES.filter((c) => (c === n1Class ? checked : current.includes(c))),
    });
  }

  protected toggleMass(index: number, mass: N2Mass, checked: boolean): void {
    const current = this.draft().criteria[index]?.n2Masses ?? [];
    this.editCriterion(index, {
      n2Masses: N2_MASSES.filter((m) => (m === mass ? checked : current.includes(m))),
    });
  }

  /** Cranes have no Euro minimum and only they a derogation, so the choice moves along. */
  protected setCrane(index: number, crane: boolean): void {
    const access = this.draft().criteria[index]?.access ?? 'minimum';
    const kept = (crane ? CRANE_ACCESS : ACCESS).includes(access);
    this.editCriterion(index, {
      crane,
      access: kept ? access : crane ? 'derogation' : 'minimum',
    });
  }

  protected addCriterion(): void {
    this.draft.update((draft) => ({ ...draft, criteria: [...draft.criteria, newCriterion()] }));
  }

  protected removeCriterion(index: number): void {
    this.draft.update((draft) => ({
      ...draft,
      criteria: draft.criteria.filter((_, n) => n !== index),
    }));
  }

  protected async create(): Promise<void> {
    await this.run('zones.added', async () => {
      await this.api.send('POST', '/low-emission-zones', {
        name: this.name().trim(),
        region: this.region() === '' ? null : this.region(),
      });
      this.name.set('');
      this.region.set('');
    });
  }

  protected async addVersion(zone: LowEmissionZone): Promise<void> {
    const draft = this.draft();
    await this.run('zones.versionAdded', async () => {
      await this.api.send('POST', `/low-emission-zones/${zone.id}/rules`, {
        effectiveFrom: draft.effectiveFrom,
        sourceTitle: draft.sourceTitle.trim(),
        sourceUrl: draft.sourceUrl.trim(),
        sourceCheckedOn: draft.sourceCheckedOn,
        criteria: draft.criteria.map((criterion) => ({
          fuel: criterion.fuel,
          categories: criterion.categories,
          access: criterion.access,
          minimumEuro: criterion.access === 'minimum' ? criterion.minimumEuro : null,
          // Every class is the same as none named.
          ...(vansOnly(criterion) && criterion.n1Classes.length < N1_CLASSES.length
            ? { n1Classes: criterion.n1Classes }
            : {}),
          ...(only(criterion, 'n2') && criterion.n2Masses.length < N2_MASSES.length
            ? { n2Masses: criterion.n2Masses }
            : {}),
          ...(forCranes(criterion)
            ? { kind: 'mobile-crane' }
            : criterion.hybridMaxCo2 === ''
              ? {}
              : { hybridMaxCo2: Number(criterion.hybridMaxCo2) }),
        })),
        dayPassesPerYear: draft.dayPassesPerYear === '' ? null : Number(draft.dayPassesPerYear),
      });
      this.openZone.set(null);
      this.draft.set(this.emptyDraft());
    });
  }

  protected async setRegion(zone: LowEmissionZone, value: string): Promise<void> {
    await this.run('zones.regionSaved', () =>
      this.api.send('PATCH', `/low-emission-zones/${zone.id}`, {
        region: value === '' ? null : value,
        version: zone.version,
      }),
    );
  }

  protected async setState(zone: LowEmissionZone): Promise<void> {
    await this.run(zone.state === 'active' ? 'zones.archivedDone' : 'zones.restored', () =>
      this.api.send('PATCH', `/low-emission-zones/${zone.id}`, {
        state: zone.state === 'active' ? 'archived' : 'active',
        version: zone.version,
      }),
    );
  }

  private async run(done: MessageKey, action: () => Promise<unknown>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('zones-notice'));
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      this.message.set({ text: this.i18n.t(done), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown): void {
    const refusal =
      error instanceof ApiError
        ? (REFUSALS[`${error.field ?? ''}:${error.reason ?? ''}`] ?? REFUSALS[error.reason ?? ''])
        : undefined;
    this.message.set({
      text: this.i18n.t(
        refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
      ),
      error: true,
    });
  }
}
