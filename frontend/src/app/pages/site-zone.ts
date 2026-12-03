import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { LowEmissionZone, Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';

/**
 * The low-emission zone a site lies in, for administrators (BC21, ADR 0035). Vehicles planned
 * for the site are checked against the zone's rules on the Plan page; a site with no zone is
 * not checked.
 */
@Component({
  selector: 'flie-site-zone',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="site-zone-heading">
      <h2 id="site-zone-heading">{{ i18n.t('siteZone.title') }}</h2>
      <p class="muted small">{{ i18n.t('siteZone.hint') }}</p>
      <form class="form" (submit)="$event.preventDefault(); save()">
        <div class="field">
          <label class="field-label" for="site-zone">{{ i18n.t('siteZone.label') }}</label>
          <select
            id="site-zone"
            [disabled]="!loaded()"
            (change)="choice.set($any($event.target).value)"
          >
            <option value="" [selected]="choice() === ''">{{ i18n.t('siteZone.none') }}</option>
            @for (zone of choices(); track zone.id) {
              <option [value]="zone.id" [selected]="choice() === zone.id">{{ zone.name }}</option>
            }
          </select>
        </div>
        <div class="row-actions">
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="busy() || !loaded() || choice() === current()"
          >
            {{ i18n.t('siteZone.save') }}
          </button>
          <a routerLink="/vehicles">{{ i18n.t('siteZone.manage') }}</a>
        </div>
      </form>
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
    </section>
  `,
})
export class SiteZoneCard implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly site = input.required<Worksite>();
  private readonly zones = signal<readonly LowEmissionZone[]>([]);
  protected readonly loaded = signal(false);
  /** The zone the site lies in, '' for none. */
  protected readonly current = signal('');
  protected readonly choice = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** Active zones, and the site's own zone even when it was archived since. */
  protected readonly choices = computed(() =>
    this.zones().filter((zone) => zone.state === 'active' || zone.id === this.current()),
  );

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const { zones } = await this.api.get<{ zones: LowEmissionZone[] }>('/low-emission-zones');
      const siteId = this.site().id;
      const current = zones.find((zone) => zone.worksiteIds.includes(siteId))?.id ?? '';
      this.zones.set(zones);
      this.current.set(current);
      this.choice.set(current);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async save(): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const zoneId = this.choice() === '' ? null : this.choice();
      await this.api.send('PUT', `/worksites/${this.site().id}/low-emission-zone`, { zoneId });
      this.current.set(zoneId ?? '');
      this.message.set({
        text: this.i18n.t(zoneId === null ? 'siteZone.cleared' : 'siteZone.saved'),
        error: false,
      });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(
        error instanceof ApiError && error.reason === 'zone-archived'
          ? 'zones.error.archived'
          : error instanceof ApiError
            ? error.messageKey()
            : 'error.generic',
      ),
      error: true,
    });
  }
}
