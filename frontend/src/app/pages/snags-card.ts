import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { MyDay } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { SiteSnags } from './site-snags';

/**
 * The snag lists of the sites the person is on today (BC19, ADR 0040), on Today. Each opens on
 * request, so Today reads no list nobody looks at; once opened, a list works offline. The list
 * is imported statically: a dynamic import or a defer block here moved code into the first
 * download, which is at its limit.
 */
@Component({
  selector: 'flie-snags-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SiteSnags],
  styles: [
    CARD_HEAD_STYLES,
    `
      .sites {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .opened {
        display: grid;
        gap: 1rem;
        margin-top: 1rem;
      }
    `,
  ],
  template: `
    @if (sites().length > 0) {
      <section class="card" aria-labelledby="snags-card-heading">
        <div class="card-head">
          <h2 id="snags-card-heading">{{ i18n.t('snags.cardTitle') }}</h2>
        </div>
        <p class="muted small">{{ i18n.t('snags.cardHint') }}</p>
        <ul class="sites">
          @for (site of sites(); track site.id) {
            <li>
              <button
                type="button"
                class="btn btn-secondary"
                [attr.aria-expanded]="opened().has(site.id)"
                (click)="toggle(site.id)"
              >
                @if (opened().has(site.id)) {
                  {{ i18n.t('snags.hide') }}
                } @else if (openOnly() && site.open === 0) {
                  {{ i18n.t('snags.record') }}
                } @else {
                  {{ i18n.t('snags.show') }}
                }
                · {{ site.label }}
                @if (openOnly() && site.open > 0) {
                  · {{ i18n.t('snags.openCount', { count: site.open }) }}
                }
              </button>
            </li>
          }
        </ul>
      </section>
      <div class="opened">
        @for (site of sites(); track site.id) {
          @if (opened().has(site.id)) {
            <flie-site-snags [siteId]="site.id" [siteLabel]="site.label" [heading]="true" />
          }
        }
      </div>
    }
  `,
})
export class SnagsCard {
  protected readonly i18n = inject(I18n);
  readonly day = input<MyDay | null>(null);
  /**
   * A worker's card (company choice on, decision of 6 December 2026): each site says how many
   * snags are open, from today's plan, and offers to record one where none is open.
   */
  readonly openOnly = input(false);

  protected readonly sites = computed(() => {
    const open = new Map(
      (this.day()?.openSnags ?? []).map((entry) => [entry.worksiteId, entry.count]),
    );
    const seen = new Map<string, { id: string; label: string; open: number }>();
    for (const assignment of this.day()?.assignments ?? [])
      seen.set(assignment.worksite.id, {
        id: assignment.worksite.id,
        label: assignment.worksite.label,
        open: open.get(assignment.worksite.id) ?? 0,
      });
    return [...seen.values()];
  });
  protected readonly opened = signal<ReadonlySet<string>>(new Set());

  protected toggle(siteId: string): void {
    this.opened.update((open) => {
      const next = new Set(open);
      if (next.has(siteId)) next.delete(siteId);
      else next.add(siteId);
      return next;
    });
  }
}
