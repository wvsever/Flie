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

/** Kept here, not with the models, so it loads with the site page only. */
const SITE_REGIONS: readonly SiteRegion[] = ['flanders', 'brussels', 'wallonia'];

/**
 * The site's region, for administrators (BC1, ADR 0025 second amendment). Regional rules read
 * it and stay unknown until it is recorded; the server checks the value.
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
        <div class="row-actions">
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="busy() || choice() === (site().region ?? '')"
          >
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
  /** The chosen region, '' for not recorded. */
  protected readonly choice = signal<SiteRegion | ''>('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  constructor() {
    effect(() => {
      this.choice.set(this.site().region ?? '');
    });
  }

  protected async save(): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const choice = this.choice();
      const site = await this.api.send<Worksite>('PATCH', `/worksites/${this.site().id}`, {
        region: choice === '' ? null : choice,
        version: this.site().version,
      });
      this.saved.emit(site);
      this.message.set({
        text: this.i18n.t(site.region === null ? 'region.cleared' : 'region.saved'),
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
