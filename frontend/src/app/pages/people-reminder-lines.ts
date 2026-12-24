import type { I18n } from '../i18n/i18n.service';
import { firstSafeDay, type SickPayClaim } from './sick-pay-list-rules';
import { firstRequestDate, type DatedRequest } from './worker-request-rules';

export interface PeopleReminder {
  readonly text: string;
  readonly open: string;
  readonly link: string;
}

/** What the two lists answered; either is absent when it could not be read. */
interface Due {
  readonly certificates?: readonly Pick<SickPayClaim, 'firstDay' | 'kind'>[];
  readonly requests?: readonly DatedRequest[];
}

/** The Overview's lines (ADRs 0141 and 0156): numbers and days, never a person. */
export function peopleReminders(
  { certificates = [], requests = [] }: Due,
  i18n: I18n,
): readonly PeopleReminder[] {
  const lines: PeopleReminder[] = [];
  const safe = certificates.length === 0 ? null : firstSafeDay(certificates);
  if (safe !== null)
    lines.push({
      text: i18n.t('sickList.reminder', {
        count: certificates.length,
        date: i18n.formatLocalDate(safe),
      }),
      open: i18n.t('sickList.open'),
      link: '/plan/sick-pay-list',
    });
  if (requests.length > 0) {
    const first = firstRequestDate(requests);
    lines.push({
      text: i18n.t(first === null ? 'workerRequests.reminderNoDate' : 'workerRequests.reminder', {
        count: requests.length,
        date: first === null ? '' : i18n.formatLocalDate(first),
      }),
      open: i18n.t('workerRequests.open'),
      link: '/plan/worker-requests',
    });
  }
  return lines;
}
