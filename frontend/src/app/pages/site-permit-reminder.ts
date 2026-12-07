import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { endingSoon, type SitePermitAnswer } from './site-permit-rules';
import { permitName } from './site-permits';

/** Reminders listed by name; the rest are counted. */
const LISTED = 5;

/**
 * The reminder about site permits (BC16, ADR 0036), on the Overview for administrators and on
 * Sites for supervisors, whose list the server limits to their own sites: permits whose
 * last day is within the company's reminder period, with no later permit of the same kind
 * recorded, each linked to its site. Shown only when there is something to say; a failure leaves
 * it out, since the rest of the Overview does not depend on it. The nightly e-mail, when an
 * administrator turned it on, follows the same rule on the server (ADR 0052).
 */
@Component({
  selector: 'flie-site-permit-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (reminder(); as reminder) {
      @if (reminder.items.length > 0) {
        <div class="notice" role="status">
          <p>
            {{
              i18n.t('sitePermits.reminder', {
                days: reminder.days,
                count: reminder.items.length,
              })
            }}
          </p>
          <ul>
            @for (item of reminder.items.slice(0, listed); track item.id) {
              <li>
                {{ item.text }}
                <a [routerLink]="['/sites', item.siteId]">{{ i18n.t('sitePermits.openSite') }}</a>
              </li>
            }
          </ul>
        </div>
      }
    }
  `,
})
export class SitePermitReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly listed = LISTED;
  private readonly answer = signal<{
    permits: SitePermitAnswer;
    sites: readonly Worksite[];
  } | null>(null);
  protected readonly reminder = computed(() => {
    const answer = this.answer();
    if (answer === null) return null;
    const { permits, reminderDays } = answer.permits;
    const labels = new Map(answer.sites.map((site) => [site.id, site.label]));
    const items = endingSoon(permits, localToday(this.company.timeZone()), reminderDays).map(
      (permit) => ({
        id: permit.id,
        siteId: permit.worksiteId,
        text: this.i18n.t('sitePermits.reminderItem', {
          name: permitName(this.i18n, permit),
          site: labels.get(permit.worksiteId) ?? '—',
          date: this.i18n.formatLocalDate(permit.validUntil),
        }),
      }),
    );
    return { days: reminderDays, items };
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [permits, sites] = await Promise.all([
        this.api.get<SitePermitAnswer>('/site-permits'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
      ]);
      this.answer.set({ permits, sites: sites.worksites });
    } catch {
      this.answer.set(null);
    }
  }
}
