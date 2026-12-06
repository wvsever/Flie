import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import type { MyDay } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { localToday } from '../shared/today';
import type { CrewSitePermit } from './site-permit-rules';
import { permitName } from './site-permits';

/**
 * The permits of the sites someone works on today, on Today (BC16, the ADR 0036 amendment of
 * 5 December 2026): each permit's kind, reference, days and conditions as the office recorded
 * them, so the crew knows the hours or signage it sets. The server sends only the sites the
 * person is assigned to today and only permits not ended yet. Hidden while there are none;
 * offline, the copy this phone saw last. It says it is not the permit, and it blocks nothing.
 */
@Component({
  selector: 'flie-crew-permits',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      ul {
        display: grid;
        gap: 0.75rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      p {
        margin: 0;
      }
      .conditions {
        white-space: pre-line;
      }
    `,
  ],
  template: `
    @if (groups().length > 0) {
      <section class="card" aria-labelledby="crew-permits-heading">
        <div class="card-head">
          <h2 id="crew-permits-heading">{{ i18n.t('crewPermits.title') }}</h2>
        </div>
        @for (group of groups(); track group.id) {
          @if (several()) {
            <h3 class="small">{{ group.label }}</h3>
          }
          <ul>
            @for (permit of group.permits; track permit.id) {
              <li>
                <p>
                  <strong>{{ name(permit) }}</strong>
                </p>
                <p class="small muted">
                  {{
                    i18n.t('common.fromTo', {
                      from: i18n.formatLocalDate(permit.validFrom),
                      to: i18n.formatLocalDate(permit.validUntil),
                    })
                  }}
                  @if (permit.reference !== null) {
                    · {{ i18n.t('sitePermits.referenceShown', { reference: permit.reference }) }}
                  }
                </p>
                @if (permit.conditions !== null) {
                  <p class="conditions">{{ permit.conditions }}</p>
                }
              </li>
            }
          </ul>
        }
        <p class="small muted">{{ i18n.t('crewPermits.notThePermit') }}</p>
        @if (planning()) {
          <p class="small muted">{{ i18n.t('crewPermits.note') }}</p>
        }
      </section>
    }
  `,
})
export class CrewPermits implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  readonly day = input<MyDay | null>(null);
  private readonly permits = signal<readonly CrewSitePermit[]>([]);

  /** Permits by site, in the order of today's sites; a copy from another day drops ended ones. */
  protected readonly groups = computed(() => {
    const today = localToday(this.company.timeZone());
    const groups: { id: string; label: string; permits: CrewSitePermit[] }[] = [];
    for (const assignment of this.day()?.assignments ?? []) {
      const site = assignment.worksite;
      if (groups.some((group) => group.id === site.id)) continue;
      const permits = this.permits().filter(
        (permit) => permit.worksiteId === site.id && permit.validUntil >= today,
      );
      if (permits.length > 0) groups.push({ id: site.id, label: site.label, permits });
    }
    return groups;
  });

  /** Someone on several sites today reads under which site each permit belongs. */
  protected readonly several = computed(
    () => new Set(this.day()?.assignments.map((assignment) => assignment.worksite.id)).size > 1,
  );

  /**
   * The note on keeping a planning permit on site goes only with a permit of another kind, which
   * may be one; the listed kinds are municipal permits for the road, whose rules were not read.
   */
  protected readonly planning = computed(() =>
    this.groups().some((group) => group.permits.some((permit) => permit.kind === 'other')),
  );

  ngOnInit(): void {
    if ((this.day()?.assignments.length ?? 0) > 0) void this.load();
  }

  protected name(permit: CrewSitePermit): string {
    return permitName(this.i18n, permit);
  }

  private async load(): Promise<void> {
    try {
      const answer = await this.api.get<{ permits: CrewSitePermit[] }>('/me/site-permits');
      this.permits.set(answer.permits);
      await this.cache.put('sitePermits', answer.permits);
    } catch {
      this.permits.set((await this.cache.get<CrewSitePermit[]>('sitePermits')) ?? []);
    }
  }
}
