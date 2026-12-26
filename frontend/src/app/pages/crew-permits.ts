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
import type { MyDay, SiteRegion } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { localToday } from '../shared/today';
import { GuidingTraffic } from './guiding-traffic';
import { onTheStreet } from './guiding-traffic-rules';
import { crewSignNotes, type CrewSignNote, type CrewSitePermit } from './site-permit-rules';
import { permitName } from './site-permits';

/** The longest condition shown on a permit's one line; the whole text is one tap away. */
const KEY_CONDITION_MAX = 80;

/**
 * The permits of the sites someone works on today, on Today (BC16, the ADR 0036 amendment of
 * 5 December 2026): each permit's kind, reference, days and conditions as the office recorded
 * them, so the crew knows the hours or signage it sets. The server sends only the sites the
 * person is assigned to today and only permits not ended yet. Hidden while there are none;
 * offline, the copy this phone saw last. It says it is not the permit, and it blocks nothing.
 */
@Component({
  selector: 'flie-crew-permits',
  imports: [GuidingTraffic],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      ul {
        display: grid;
        gap: 0.5rem;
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
      summary {
        min-height: 44px;
        padding-block: 0.625rem;
        cursor: pointer;
        overflow-wrap: anywhere;
      }
      details > p {
        margin-bottom: 0.5rem;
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
              <!-- One line per permit: kind, until when and its first condition; the rest on tap. -->
              <li>
                <details>
                  <summary>
                    <strong>{{ name(permit) }}</strong> ·
                    {{
                      i18n.t('crewPermits.until', { date: i18n.formatLocalDate(permit.validUntil) })
                    }}
                    @if (keyCondition(permit); as condition) {
                      · {{ condition }}
                    }
                  </summary>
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
                  @for (note of signs(permit); track note) {
                    <p class="small" data-signs>{{ i18n.t(note) }}</p>
                  }
                </details>
              </li>
            }
          </ul>
          @if (group.guiding) {
            <details data-guiding>
              <summary>{{ i18n.t('guiding.open') }}</summary>
              <flie-guiding-traffic [region]="group.region" />
            </details>
          }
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
  /** The company's choice to show the signal person's checklist (ADR 0167). */
  private readonly signalChecklist = signal(false);

  /** Permits by site, in the order of today's sites; a copy from another day drops ended ones. */
  protected readonly groups = computed(() => {
    const today = localToday(this.company.timeZone());
    const groups: {
      id: string;
      label: string;
      permits: CrewSitePermit[];
      region: SiteRegion | null;
      guiding: boolean;
    }[] = [];
    for (const assignment of this.day()?.assignments ?? []) {
      const site = assignment.worksite;
      if (groups.some((group) => group.id === site.id)) continue;
      const permits = this.permits().filter(
        (permit) => permit.worksiteId === site.id && permit.validUntil >= today,
      );
      if (permits.length > 0)
        groups.push({
          id: site.id,
          label: site.label,
          permits,
          region: permits[0]?.region ?? null,
          guiding: this.signalChecklist() && permits.some(onTheStreet),
        });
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

  /** The first line of the conditions, shortened: the hours or signage the crew must keep. */
  protected keyCondition(permit: CrewSitePermit): string | null {
    const first = permit.conditions
      ?.split('\n')
      .find((line) => line.trim() !== '')
      ?.trim();
    if (first === undefined) return null;
    return first.length > KEY_CONDITION_MAX ? `${first.slice(0, KEY_CONDITION_MAX - 1)}…` : first;
  }

  protected name(permit: CrewSitePermit): string {
    return permitName(this.i18n, permit);
  }

  /** The lines on signs for this permit's kind and region, until 31 May 2027. */
  protected signs(permit: CrewSitePermit): MessageKey[] {
    return crewSignNotes(permit, localToday(this.company.timeZone())).map(
      (note: CrewSignNote): MessageKey => `crewPermits.${note}`,
    );
  }

  private async load(): Promise<void> {
    try {
      const answer = await this.api.get<{
        permits: CrewSitePermit[];
        signalChecklist?: boolean;
      }>('/me/site-permits');
      this.signalChecklist.set(answer.signalChecklist ?? false);
      this.permits.set(answer.permits);
      await this.cache.put('sitePermits', answer.permits);
      await this.cache.put('signalChecklist', this.signalChecklist());
    } catch {
      this.signalChecklist.set((await this.cache.get<boolean>('signalChecklist')) ?? false);
      this.permits.set((await this.cache.get<CrewSitePermit[]>('sitePermits')) ?? []);
    }
  }
}
