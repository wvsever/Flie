import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { SiteRegion, Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { regionKey } from './compliance-summary';
import { A1_COUNTRIES } from './dossier-rules';

/** Kept here, not with the models, so it loads with the site page only. */
const SITE_REGIONS: readonly SiteRegion[] = ['flanders', 'brussels', 'wallonia'];
const BELGIUM = 'BE';

/**
 * Where the site is, for administrators: its country (BC28, ADR 0048), Belgium unless recorded
 * otherwise, and for a site in Belgium its region (BC1, ADR 0025 second amendment). Regional
 * rules read the region and stay unknown until it is recorded; the ready-to-start check reads
 * the country. A site outside Belgium has no region. The server checks both values.
 */
@Component({
  selector: 'flie-site-region',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="region-heading">
      <h2 id="region-heading">{{ i18n.t('region.title') }}</h2>
      <p class="muted small">{{ i18n.t('region.hint') }}</p>
      <form class="form" (submit)="$event.preventDefault(); save()">
        <div class="field">
          <label class="field-label" for="site-country">{{ i18n.t('region.country') }}</label>
          <select id="site-country" (change)="pickCountry($any($event.target).value)">
            @for (code of countries(); track code) {
              <option [value]="code" [selected]="country() === code">
                {{ countryName(code) }}
              </option>
            }
          </select>
        </div>
        @if (country() === belgium) {
          <div class="field">
            <label class="field-label" for="site-region">{{ i18n.t('region.label') }}</label>
            <select id="site-region" (change)="choice.set($any($event.target).value)">
              <option value="" [selected]="choice() === ''">{{ i18n.t('region.unknown') }}</option>
              @for (region of regions; track region) {
                <option [value]="region" [selected]="choice() === region">
                  {{ i18n.t(regionKey(region)) }}
                </option>
              }
            </select>
          </div>
        } @else {
          <p class="muted small">{{ i18n.t('region.abroad') }}</p>
        }
        <div class="row-actions">
          <button type="submit" class="btn btn-primary" [disabled]="busy() || unchanged()">
            {{ i18n.t('region.save') }}
          </button>
        </div>
      </form>
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
    </section>
  `,
})
export class SiteRegionCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly site = input.required<Worksite>();
  readonly saved = output<Worksite>();
  protected readonly regions = SITE_REGIONS;
  protected readonly regionKey = regionKey;
  protected readonly belgium = BELGIUM;
  /** The chosen region, '' for not recorded. */
  protected readonly choice = signal<SiteRegion | ''>('');
  protected readonly country = signal(BELGIUM);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  constructor() {
    effect(() => {
      this.choice.set(this.site().region ?? '');
      this.country.set(this.site().country);
    });
  }

  /** Belgium first, then the other countries by name in the current language. */
  protected countries(): readonly string[] {
    const others = A1_COUNTRIES.filter((code) => code !== BELGIUM);
    const names = new Map(others.map((code) => [code, this.countryName(code)]));
    return [
      BELGIUM,
      ...[...others].sort((a, b) => (names.get(a) ?? a).localeCompare(names.get(b) ?? b)),
    ];
  }

  protected countryName(code: string): string {
    return new Intl.DisplayNames([this.i18n.locale()], { type: 'region' }).of(code) ?? code;
  }

  protected pickCountry(code: string): void {
    this.country.set(code);
    if (code !== BELGIUM) this.choice.set('');
  }

  protected unchanged(): boolean {
    return this.country() === this.site().country && this.choice() === (this.site().region ?? '');
  }

  protected async save(): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const choice = this.choice();
      const country = this.country();
      const site = await this.api.send<Worksite>('PATCH', `/worksites/${this.site().id}`, {
        ...(country === this.site().country ? {} : { country }),
        region: country !== BELGIUM || choice === '' ? null : choice,
        version: this.site().version,
      });
      this.saved.emit(site);
      this.message.set({
        text: this.i18n.t(
          site.country !== BELGIUM
            ? 'region.savedAbroad'
            : site.region === null
              ? 'region.cleared'
              : 'region.saved',
        ),
        error: false,
      });
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
