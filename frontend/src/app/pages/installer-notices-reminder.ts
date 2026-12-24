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
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { noticeGroups, type InstallerNotices } from './installer-notices-rules';

/** "November 2026" or "Quarter 4 of 2026", in the reader's language. */
export function periodLabel(i18n: I18n, period: string): string {
  const quarter = /^(\d{4})-Q(\d)$/.exec(period);
  if (quarter !== null)
    return i18n.t('notices.period.quarter', { quarter: quarter[2] ?? '', year: quarter[1] ?? '' });
  return new Intl.DateTimeFormat(`${i18n.language()}-BE`, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${period}-01T00:00:00Z`));
}

/**
 * The Overview's lines about installer notices (BC56, ADR 0122), for administrators: each month or
 * quarter that is over with a device not marked as sent. Never "late". Nothing shows while the
 * company has not switched it on; a failure leaves the lines out.
 */
@Component({
  selector: 'flie-installer-notices-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-installer-notices>
        <p>{{ i18n.t('notices.title') }}</p>
        <ul>
          @for (line of lines(); track line) {
            <li>{{ line }}</li>
          }
        </ul>
        <a routerLink="/installer-notices">{{ i18n.t('notices.openPage') }}</a>
      </div>
    }
  `,
})
export class InstallerNoticesReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly notices = signal<InstallerNotices | null>(null);
  protected readonly lines = computed(() =>
    noticeGroups(this.notices()?.devices ?? [], localToday(this.company.timeZone()))
      .filter((group) => group.ended && group.open > 0)
      .map((group) =>
        this.i18n.t(group.list === 'fluvius' ? 'notices.due.fluvius' : 'notices.due.veka', {
          period: periodLabel(this.i18n, group.period ?? ''),
          count: group.open,
        }),
      ),
  );

  ngOnInit(): void {
    void this.api
      .get<InstallerNotices>('/installer-notices')
      .then((notices) => {
        this.notices.set(notices);
      })
      .catch(() => undefined);
  }
}
