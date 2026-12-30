import type { I18n } from '../i18n/i18n.service';
import { firstSafeDay, type SickPayClaim } from './sick-pay-list-rules';
import { asksForALook, type DatedContract } from './contract-kind-rules';
import { firstRequestDate, type DatedRequest } from './worker-request-rules';

export interface PeopleReminder {
  readonly text: string;
  readonly open: string;
  readonly link: string;
}

/** What the lists answered; each is absent when it could not be read. */
interface Due {
  readonly certificates?: readonly Pick<SickPayClaim, 'firstDay' | 'kind'>[];
  readonly requests?: readonly DatedRequest[];
  readonly contracts?: readonly DatedContract[];
  /** Days in the next weeks on which somebody reaches 15, 25, 30 or 35 years. */
  readonly service?: readonly string[];
}

/** The Overview's lines (ADRs 0141, 0156, 0240 and 0241): numbers and days, never a person. */
export function peopleReminders(
  { certificates = [], requests = [], contracts = [], service = [] }: Due,
  i18n: I18n,
  today: string,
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
  const first = firstRequestDate(requests);
  if (first !== null)
    lines.push({
      text: i18n.t('workerRequests.reminder', {
        count: requests.length,
        date: i18n.formatLocalDate(first),
      }),
      open: i18n.t('workerRequests.open'),
      link: '/plan/worker-requests',
    });
  const look = contracts.filter((contract) => asksForALook(contract, today)).length;
  if (look > 0)
    lines.push({
      text: i18n.t('tempContracts.reminder', { count: look }),
      open: i18n.t('tempContracts.open'),
      link: '/plan/temporary-contracts',
    });
  const next = service[0];
  if (next !== undefined)
    lines.push({
      text: i18n.t('longService.reminder', {
        count: service.length,
        date: i18n.formatLocalDate(next),
      }),
      open: i18n.t('longService.open'),
      link: '/plan/long-service',
    });
  return lines;
}
