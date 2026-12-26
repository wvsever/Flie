import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';

interface MissingRound {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly lastOn: string | null;
}

/** Sites named one by one; the others are counted. */
const SITES_NAMED = 5;

/**
 * The Overview's line per site where no round along the road signs is recorded for today yet (BC87,
 * ADR 0151), for administrators and the site's supervisors. The server picks the sites. Nothing is
 * filled in, and a failure leaves the lines out.
 */
@Component({
  selector: 'flie-sign-round-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ul {
      margin-block-end: 0.75rem;
    }
  `,
  template: `
    @if (sites().length > 0) {
      <ul class="notice rows" data-sign-rounds>
        @for (site of sites().slice(0, named); track site.worksiteId) {
          <li>
            <a [routerLink]="['/sites', site.worksiteId, 'signs']">{{ text(site) }}</a>
          </li>
        }
        @if (sites().length > named) {
          <li>{{ i18n.t('signs.missingMore', { count: sites().length - named }) }}</li>
        }
      </ul>
    }
  `,
})
export class SignRoundReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly named = SITES_NAMED;
  protected readonly sites = signal<readonly MissingRound[]>([]);

  protected text({ siteLabel, lastOn }: MissingRound): string {
    return lastOn === null
      ? this.i18n.t('signs.missingFirst', { site: siteLabel })
      : this.i18n.t('signs.missing', { site: siteLabel, day: this.i18n.formatLocalDate(lastOn) });
  }

  ngOnInit(): void {
    this.api.get<{ sites: readonly MissingRound[] }>('/missing-sign-rounds').then(
      ({ sites }) => {
        this.sites.set(sites);
      },
      () => undefined,
    );
  }
}
