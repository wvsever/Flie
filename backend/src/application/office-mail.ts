/**
 * The weekly e-mail about the office's own dates (BC67, ADR 0137), through the permit reminders'
 * mailer (ADR 0052), to the company's own mailbox. Only while the company choice `officeMail` is
 * on and a mail provider is configured. The nightly run sends it on the first night of a week that
 * something asks for a look, and not again that week.
 */
import type { CompanySettings } from '../domain/company';
import { localDateIn, type LocalDate } from '../domain/dates';
import {
  composeOfficeMail,
  officeTotal,
  paperworkCounts,
  type OfficeCounts,
} from '../domain/office-mail';
import { mailLanguage } from '../domain/signature-mail';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Clock, Random } from './identity-ports';
import type { MailSender } from './mail-ports';
import { openPaperwork, type PaperworkFound, type PaperworkSources } from './open-paperwork';
import { mailReminders, type LoggedReminder, type ReminderMailLog } from './reminder-mail';

export interface OfficeMailOpen {
  readonly before: LoggedReminder | null;
  readonly counts: OfficeCounts;
  readonly paperwork: PaperworkFound;
}

/** The log, by the Monday of the week. */
export interface OfficeMailLog extends ReminderMailLog<LocalDate, LoggedReminder> {
  /** The week's e-mail, when there is one, and what asks for a look today, in one read. */
  open(week: LocalDate, today: LocalDate): Promise<OfficeMailOpen>;
}

export interface OfficeMailDeps {
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
  readonly paperworkSources: PaperworkSources;
  readonly log: OfficeMailLog;
  readonly mail: MailSender | null;
  readonly company: () => Promise<CompanySettings | null>;
  readonly clock: Clock;
  readonly random: Random;
  /** How many e-mails this run may still send. */
  readonly limit: number;
}

export type OfficeMailRun =
  | { readonly run: 'off' | 'no-mail' | 'sent-this-week' | 'nothing-due' }
  | { readonly run: 'done'; readonly sent: number; readonly failed: number };

/** The Monday of the week a day lies in. */
export function weekStart(day: LocalDate): LocalDate {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  return date.toISOString().slice(0, 10);
}

/** Counts only, so the log names nothing. */
export async function sendOfficeMail(deps: OfficeMailDeps): Promise<OfficeMailRun> {
  const choices = await currentChoices(deps.choices);
  if (!choices.officeMail) return { run: 'off' };
  const { mail } = deps;
  if (mail === null) return { run: 'no-mail' };
  const company = await deps.company();
  const today = localDateIn(new Date(deps.clock.now()), company?.timezone ?? 'Europe/Brussels');
  const week = weekStart(today);
  const { before, paperwork, counts: dates } = await deps.log.open(week, today);
  if (before?.state === 'sent') return { run: 'sent-this-week' };
  const counts = {
    ...dates,
    ...paperworkCounts(await openPaperwork(paperwork, choices, deps.paperworkSources)),
  };
  if (officeTotal(counts) === 0) return { run: 'nothing-due' };
  const result = await mailReminders({
    due: [week],
    // Read above already: the nightly run counts its database calls.
    log: Object.assign(Object.create(deps.log) as OfficeMailLog, {
      find: () => Promise.resolve(before),
    }),
    mail,
    clock: deps.clock,
    random: deps.random,
    limit: deps.limit,
    keyPrefix: 'office-mail',
    compose: () =>
      Promise.resolve(
        composeOfficeMail(mailLanguage(company?.locale), company?.displayName ?? 'Flie', counts),
      ),
  });
  return { run: 'done', ...result };
}
