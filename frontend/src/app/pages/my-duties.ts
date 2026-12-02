import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import type { MyComplianceDuties } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { Icon } from '../shared/icon';
import { actionKey, obligationKey } from './compliance-people';
import { personDuties, type PersonDuties } from './compliance-summary';
import { CARD_HEAD_STYLES } from '../shared/card-styles';

/**
 * The signed-in person's own duties on site today (BC1, ADR 0025 fourth amendment): what the
 * recorded rules ask of them personally at each site they are assigned to, and what is not
 * known yet. Only their own; the server reads nothing from the request but the session.
 */
@Component({
  selector: 'flie-my-duties',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [
    CARD_HEAD_STYLES,
    `
      .site + .site {
        margin-top: 0.875rem;
        padding-top: 0.875rem;
        border-top: 1px solid var(--border);
      }
      .site p {
        margin: 0;
      }
      .site-label {
        margin-bottom: 0.375rem !important;
        font-weight: 700;
      }
      .actions {
        display: grid;
        gap: 0.375rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .actions li {
        position: relative;
        padding-left: 1.25rem;
      }
      .actions li::before {
        content: '';
        position: absolute;
        left: 0.25rem;
        top: 0.6em;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
      }
      .unknown {
        margin-top: 0.5rem !important;
        padding: 0.5rem 0.75rem;
        border-left: 3px solid var(--warn);
        border-radius: 4px;
        background: var(--warn-soft);
      }
      .source {
        margin: 0.875rem 0 0;
        font-size: 0.8125rem;
      }
    `,
  ],
  template: `
    @if (duties(); as d) {
      @if (sites().length > 0) {
        <section class="card" aria-labelledby="my-duties-heading">
          <div class="card-head">
            <span class="card-icon"><flie-icon name="duties" /></span>
            <h2 id="my-duties-heading">{{ i18n.t('myDuties.title') }}</h2>
          </div>
          @for (site of sites(); track site.worksiteId) {
            <div class="site">
              @if (d.sites.length > 1) {
                <p class="site-label">{{ site.worksiteLabel }}</p>
              }
              @if (site.mine; as mine) {
                @if (mine.actions.length > 0) {
                  <ul class="actions">
                    @for (action of mine.actions; track action) {
                      <li>{{ i18n.t(actionKey(action, 'myDuties')) }}</li>
                    }
                  </ul>
                  @if (site.realTime) {
                    <p class="small">{{ i18n.t('myDuties.realTime') }}</p>
                  }
                }
                @if (mine.unknown.length > 0) {
                  <p class="small unknown">
                    {{
                      i18n.t('myDuties.unknown', {
                        obligations: unknownNames(mine),
                      })
                    }}
                  </p>
                }
                @if (mine.actions.length === 0 && mine.unknown.length === 0) {
                  <p class="small">{{ i18n.t('myDuties.none') }}</p>
                }
              }
            </div>
          }
          <p class="muted source">{{ i18n.t('myDuties.notAdvice') }}</p>
        </section>
      }
    } @else if (offline()) {
      <p class="small muted">{{ i18n.t('myDuties.offline') }}</p>
    }
  `,
})
export class MyDuties implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly duties = signal<MyComplianceDuties | null>(null);
  protected readonly offline = signal(false);

  ngOnInit(): void {
    void this.load();
  }

  /** Today's duties change with the facts, so a stale copy is never shown offline. */
  async load(): Promise<void> {
    try {
      this.duties.set(await this.api.get<MyComplianceDuties>('/me/compliance'));
      this.offline.set(false);
    } catch {
      this.offline.set(true);
    }
  }

  /** Each site with what the page says about it, worded once per answer. */
  protected readonly sites = computed(() =>
    (this.duties()?.sites ?? []).map((site) => ({
      worksiteId: site.worksiteId,
      worksiteLabel: site.worksiteLabel,
      mine: personDuties(site.evaluations),
      realTime: site.evaluations.some(
        (row) => row.state === 'required' && row.timing === 'in-real-time',
      ),
    })),
  );

  protected readonly actionKey = actionKey;

  protected unknownNames(duties: PersonDuties): string {
    return duties.unknown.map((id) => this.i18n.t(obligationKey(id))).join(', ');
  }
}
