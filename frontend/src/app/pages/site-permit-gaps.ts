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
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import {
  permitGaps,
  type PermitGap,
  type PermitShift,
  type SitePermit,
  type SitePermitAnswer,
} from './site-permit-rules';
import { permitName } from './site-permits';

/**
 * On the Plan page (BC16, ADR 0035): shifts of the week on screen planned on a site after a
 * permit recorded for it ended, with no later permit of the same kind recorded. Worked out in
 * the browser from the plan and the permits; shown only when there is such a shift. A site with
 * no permit recorded gives nothing, since Flie does not decide whether one is needed.
 */
@Component({
  selector: 'flie-site-permit-gaps',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .items {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.5rem;
    }
  `,
  template: `
    @if (gaps().length > 0) {
      <section class="card" aria-labelledby="permit-gaps-heading">
        <h2 id="permit-gaps-heading">{{ i18n.t('sitePermits.gapsTitle') }}</h2>
        <ul class="items">
          @for (gap of gaps(); track gap.worksiteId + gap.kind + (gap.label ?? '') + gap.endedOn) {
            <li class="small">
              <span class="badge" data-status="expired">{{ i18n.t('ready.gap') }}</span>
              {{ text(gap) }}
              <a [routerLink]="['/sites', gap.worksiteId]">{{ i18n.t('sitePermits.openSite') }}</a>
            </li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('sitePermits.gapsHint') }}</p>
      </section>
    }
  `,
})
export class SitePermitGaps implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The shifts of the week on screen. */
  readonly shifts = input.required<readonly PermitShift[]>();
  private readonly permits = signal<readonly SitePermit[]>([]);
  protected readonly gaps = computed(() => permitGaps(this.permits(), this.shifts()));

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.permits.set((await this.api.get<SitePermitAnswer>('/site-permits')).permits);
    } catch {
      // Unknown: the plan works without it, and the site page shows the permits.
      this.permits.set([]);
    }
  }

  protected text(gap: PermitGap): string {
    const name = permitName(this.i18n, gap);
    const dates = new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
      gap.dates.map((date) => this.i18n.formatLocalDate(date)),
    );
    return this.i18n.t('sitePermits.gap', {
      site: gap.worksiteLabel,
      name,
      date: this.i18n.formatLocalDate(gap.endedOn),
      dates,
    });
  }
}
