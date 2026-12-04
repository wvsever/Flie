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
import { actionKey } from './compliance-people';
import { personDuties } from './compliance-summary';
import { CARD_HEAD_STYLES } from '../shared/card-styles';

/**
 * The signed-in person's own duties on site today (BC1, ADR 0025 fourth amendment): what the
 * recorded rules ask of them personally at each site they are assigned to. Only their own; the
 * server reads nothing from the request but the session. What is not known yet is the office's
 * to settle, said once on the Obligations page with its next step, so a person is never asked
 * about it every day; a site with nothing to do is left out, and the card with it when no site
 * asks anything (amendment of 4 December 2026).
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
      .source {
        margin: 0.875rem 0 0;
        font-size: 0.8125rem;
      }
    `,
  ],
  template: `
    @if (duties() !== null) {
      @if (sites().length > 0) {
        <section class="card" aria-labelledby="my-duties-heading">
          <div class="card-head">
            <span class="card-icon"><flie-icon name="duties" /></span>
            <h2 id="my-duties-heading">{{ i18n.t('myDuties.title') }}</h2>
          </div>
          @for (site of sites(); track site.worksiteId) {
            <div class="site">
              @if (sites().length > 1) {
                <p class="site-label">{{ site.worksiteLabel }}</p>
              }
              <ul class="actions">
                @for (action of site.actions; track action) {
                  <li>{{ i18n.t(actionKey(action, 'myDuties')) }}</li>
                }
              </ul>
              @if (site.realTime) {
                <p class="small">{{ i18n.t('myDuties.realTime') }}</p>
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

  /** Each site where the person has something to do, worded once per answer. */
  protected readonly sites = computed(() =>
    (this.duties()?.sites ?? []).flatMap((site) => {
      const actions = personDuties(site.evaluations).actions;
      return actions.length === 0
        ? []
        : [
            {
              worksiteId: site.worksiteId,
              worksiteLabel: site.worksiteLabel,
              actions,
              realTime: site.evaluations.some(
                (row) => row.state === 'required' && row.timing === 'in-real-time',
              ),
            },
          ];
    }),
  );

  protected readonly actionKey = actionKey;
}
