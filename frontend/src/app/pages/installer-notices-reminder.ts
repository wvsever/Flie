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
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';
import {
  isDue,
  noticeGroups,
  type InstallerNotices,
  type NoticeList,
} from './installer-notices-rules';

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

const DUE_KEYS: Readonly<Record<NoticeList, MessageKey | null>> = {
  fluvius: 'notices.due.fluvius',
  veka: 'notices.due.veka',
  sibelga: 'notices.due.sibelga',
  // The customer declares there, so the office is not reminded.
  wallonia: null,
};

/**
 * The Overview's lines about installer notices (BC56, ADR 0122), for administrators: each month or
 * quarter that is over with a device not marked as sent, and each Brussels job not yet told. Never "late". Nothing shows while the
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
      .filter(isDue)
      .flatMap((group) => {
        const key = DUE_KEYS[group.list];
        if (key === null) return [];
        const period =
          group.period === null
            ? this.i18n.t('notices.period.none')
            : periodLabel(this.i18n, group.period);
        return [this.i18n.t(key, { period, count: group.open })];
      }),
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
