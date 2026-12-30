import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Session } from '../session/session.service';
import { SiteSafetyRecords } from './site-safety-records';
import { SiteWasteRemovals } from './site-waste-removals';

const LOGS: readonly { readonly path: string; readonly label: MessageKey }[] = [
  { path: 'pollution', label: 'pollution.title' },
  { path: 'signs', label: 'signs.title' },
  { path: 'street', label: 'street.title' },
  { path: 'power', label: 'power.title' },
  { path: 'pumping', label: 'pumping.title' },
  { path: 'scaffold-inspections', label: 'scaffold.title' },
  { path: 'public-events', label: 'publicEvents.site.title' },
];

/**
 * A site's page without a signal (ADR 0175): the ways to what can still be recorded there. A log
 * shows only when this phone read it before, since the company decides which ones it keeps.
 */
@Component({
  selector: 'flie-site-offline',
  imports: [RouterLink, SiteSafetyRecords, SiteWasteRemovals],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `,
  template: `
    <header class="page-header">
      <h1>{{ site().label }}</h1>
      <p class="muted">{{ site().address || '—' }}</p>
    </header>
    <p class="notice small" data-offline>{{ i18n.t('sites.offlineSite') }}</p>
    <div class="links">
      <a class="btn btn-secondary" [routerLink]="['/sites', site().id, 'diary']">{{
        i18n.t('sites.diary')
      }}</a>
      @for (log of logs(); track log.path) {
        <a class="btn btn-secondary" [routerLink]="['/sites', site().id, log.path]">{{
          i18n.t(log.label)
        }}</a>
      }
    </div>
    @if (safety()) {
      <flie-site-safety-records
        [siteId]="site().id"
        [canManage]="session.isAdmin()"
        [siteActive]="site().state === 'active'"
      />
    }
    @if (waste()) {
      <flie-site-waste-removals
        [siteId]="site().id"
        [siteLabel]="site().label"
        [region]="site().region"
        [canManage]="session.isAdmin()"
        [siteActive]="site().state === 'active'"
      />
    }
  `,
})
export class SiteOffline implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly cache = inject(AccountCache);
  readonly site = input.required<Worksite>();
  protected readonly logs = signal<typeof LOGS>([]);
  protected readonly waste = signal(false);
  protected readonly safety = signal(false);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    const on = async (name: string): Promise<boolean> =>
      (await this.cache.get<{ enabled: boolean }>(name))?.enabled === true;
    const { id } = this.site();
    const shown = await Promise.all(LOGS.map(({ path }) => on(`site-log:${path}:${id}`)));
    this.logs.set(LOGS.filter((_, n) => shown[n]));
    this.waste.set(await on(`waste:${id}`));
    this.safety.set((await this.cache.get(`safety:${id}`)) !== undefined);
  }
}
