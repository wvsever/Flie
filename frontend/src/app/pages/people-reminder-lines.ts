import type { I18n } from '../i18n/i18n.service';
import { firstSafeDay, type SickPayClaim } from './sick-pay-list-rules';
import { asksForALook, type DatedContract } from './contract-kind-rules';
import { TELL_FUND_DAYS } from './closure-rules';
import { shiftDays } from '../shared/today';
import { firstRequestDate, type DatedRequest } from './worker-request-rules';

export interface PeopleReminder {
  readonly text: string;
  readonly open: string;
  readonly link: string;
  readonly query?: Readonly<Record<string, string>>;
}

/** What the lists answered; each is absent when it could not be read. */
interface Due {
  readonly certificates?: readonly Pick<SickPayClaim, 'firstDay' | 'kind'>[];
  readonly requests?: readonly DatedRequest[];
  readonly contracts?: readonly DatedContract[];
  /** Days in the next weeks on which somebody reaches 15, 25, 30 or 35 years. */
  readonly service?: readonly string[];
  /** First days of building holidays whose six-week day is near. */
  readonly closures?: readonly string[];
}

/** The Overview's lines (ADRs 0141, 0156 and 0239 to 0241): numbers and days, never a person. */
export function peopleReminders(
  { certificates = [], requests = [], contracts = [], service = [], closures = [] }: Due,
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
  const closed = closures[0];
  if (closed !== undefined)
    lines.push({
      text: i18n.t('closureDays.reminder', {
        from: i18n.formatLocalDate(closed),
        date: i18n.formatLocalDate(shiftDays(closed, -TELL_FUND_DAYS)),
      }),
      open: i18n.t('closureDays.show'),
      link: '/plan/closure-days',
      query: { year: closed.slice(0, 4) },
    });
  return lines;
}
