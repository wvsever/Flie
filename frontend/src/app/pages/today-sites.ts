import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import type { MyDay } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { Icon } from '../shared/icon';
import { CARD_HEAD_STYLES } from '../shared/card-styles';

/**
 * The sites someone is planned on today, with their addresses and whether they supervise
 * there. A worker with one crew site sees it in the working-time card instead, and the
 * working-time card explains an account without a worker record, so this card stays away for
 * both.
 */
@Component({
  selector: 'flie-today-sites',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      .sites {
        display: grid;
        gap: 0.75rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .sites > li + li {
        padding-top: 0.75rem;
        border-top: 1px solid var(--border);
      }
      .sites p {
        margin: 0;
      }
      .site-label {
        font-size: 1.0625rem;
        font-weight: 700;
      }
      /* Several sites: the name and its role on one line each, so the list stays short. */
      .site-label .badge {
        margin-left: 0.25rem;
        vertical-align: 0.125rem;
      }
      .compact {
        gap: 0.5rem;
      }
      .compact > li + li {
        padding-top: 0.5rem;
      }
    `,
  ],
  template: `
    @if (day(); as day) {
      @if (shown()) {
        <section class="card" aria-labelledby="site-heading">
          <div class="card-head">
            <span class="card-icon"><flie-icon name="sites" /></span>
            <h2 id="site-heading">
              {{
                day.assignments.length > 1 ? i18n.t('today.sitesTitle') : i18n.t('today.siteTitle')
              }}
            </h2>
          </div>
          @if (day.assignments.length > 0) {
            <ul class="sites" [class.compact]="day.assignments.length > 1">
              @for (assignment of day.assignments; track assignment.assignmentId) {
                <li>
                  <p class="site-label">
                    {{ assignment.worksite.label }}
                    @if (assignment.siteRole === 'supervisor') {
                      <span class="badge">{{ i18n.t('today.supervising') }}</span>
                    }
                  </p>
                  @if (assignment.worksite.address) {
                    <p class="muted">{{ assignment.worksite.address }}</p>
                  }
                </li>
              }
            </ul>
          } @else {
            <p>{{ i18n.t('today.noSite') }}</p>
          }
        </section>
      }
    }
  `,
})
export class TodaySites {
  protected readonly i18n = inject(I18n);
  readonly day = input<MyDay | null>(null);

  /** One site, as crew: the working-time card already names it, so no separate card. */
  protected readonly shown = computed(() => {
    const day = this.day();
    if (day === null || day.worker === null) return false;
    return !(day.assignments.length === 1 && day.assignments[0]?.siteRole === 'crew');
  });
}
