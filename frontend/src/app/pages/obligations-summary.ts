import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import type { ComplianceOverview } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { installationLines, siteOwn } from './compliance-summary';

/**
 * Today's obligations in one line per site, a section of the Overview on Today for supervisors
 * and administrators: how many are
 * required and how many are not decided yet. What is not decided for every site alike, such as a
 * rule the project has not validated, is said once above the sites with its next step, and is not
 * counted per site (ADR 0025 amendment of 4 December 2026). The reasons, next steps and evidence
 * are on the Obligations page, which Today links to, so Today stays on one screen. A count is
 * never a compliance badge.
 */
@Component({
  selector: 'flie-obligations-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    h3 {
      margin: 0 0 0.375rem;
      font-size: 0.9375rem;
    }
    .installation {
      margin: 0 0 0.375rem;
    }
    ul {
      display: grid;
      gap: 0.25rem;
      margin: 0;
      padding: 0;
      list-style: none;
      font-size: 0.9375rem;
    }
  `,
  template: `
    @if (sites(); as sites) {
      <section aria-labelledby="obligations-today-heading">
        <h3 id="obligations-today-heading">{{ i18n.t('compliance.todayTitle') }}</h3>
        @for (line of wide(); track line) {
          <p class="small installation">{{ line }}</p>
        }
        <ul>
          @for (site of sites; track site.id) {
            <li>
              {{ site.label }} · <span class="muted">{{ site.counts }}</span>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('compliance.noSites') }}</li>
          }
        </ul>
      </section>
    }
  `,
})
export class ObligationsSummary implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly overview = signal<ComplianceOverview | null>(null);

  protected readonly sites = computed(() => {
    const overview = this.overview();
    if (overview === null) return null;
    const collator = new Intl.Collator(this.i18n.locale());
    return [...overview.sites]
      .sort((a, b) => collator.compare(a.worksiteLabel, b.worksiteLabel))
      .map((site) => ({
        id: site.worksiteId,
        label: site.worksiteLabel,
        counts: this.i18n.t('compliance.counts', {
          required: site.evaluations.filter((row) => row.state === 'required').length,
          unknown: siteOwn(site.evaluations).filter((row) => row.state === 'unknown').length,
        }),
      }));
  });

  /** The installation-wide unknowns, one sentence each with what to do next. */
  protected readonly wide = computed(() => {
    const overview = this.overview();
    if (overview === null) return [];
    return installationLines(overview.sites).map((line) =>
      this.i18n.t('compliance.installationLine', {
        obligations: line.obligations
          .map((id) => this.i18n.t(`compliance.obligation.${id}` as MessageKey))
          .join(', '),
        next:
          line.nextAction === null
            ? ''
            : this.i18n.t(`compliance.action.${line.nextAction}` as MessageKey),
      }),
    );
  });

  ngOnInit(): void {
    void this.load();
  }

  /** Reads today's evaluation again; the Overview calls this when it refreshes. */
  async load(): Promise<void> {
    try {
      this.overview.set(await this.api.get<ComplianceOverview>('/compliance'));
    } catch {
      // Offline or refused: the card stays hidden; the Obligations page says why.
    }
  }
}
