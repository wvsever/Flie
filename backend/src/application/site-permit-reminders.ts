/**
 * Permit expiry reminders by e-mail (BC16, ADR 0052). Once a night, when an administrator turned
 * them on and the installation configured a mail provider, each permit whose last day comes
 * within the company's reminder period, with no later permit of the same kind recorded, is
 * e-mailed once to the company's own mailbox: the sender address the installation configured
 * (ADR 0028). Each permit and last day is recorded before it is sent, so a repeated run sends it
 * once; a failed send is tried again on a later night while the permit has not ended. Advice
 * only: the e-mail repeats what the office recorded and decides nothing.
 */
import type { CompanySettings } from '../domain/company';
import { localDateIn } from '../domain/dates';
import { mailLanguage } from '../domain/signature-mail';
import { composePermitReminder } from '../domain/site-permit-mail';
import { DEFAULT_REMINDER_DAYS, remindersDue, type SitePermit } from '../domain/site-permits';
import type { Clock, Random } from './identity-ports';
import type { MailSender } from './mail-ports';
import { mailReminders, REMINDERS_PER_NIGHT } from './reminder-mail';
import type { SiteStore } from './site-ports';
import type { PermitReminderRecord, SitePermitSettings, SitePermitStore } from './site-permits';

/** At most this many e-mails a night, all kinds together; the rest go the next night. */
export { REMINDERS_PER_NIGHT };

export interface PermitReminderDeps {
  readonly permits: SitePermitStore;
  /** Settings already read in the same run; read from the store when left out. */
  readonly settings?: () => Promise<SitePermitSettings | null>;
  readonly store: Pick<SiteStore, 'getWorksite'>;
  readonly clock: Clock;
  readonly random: Random;
  /** The configured mail provider; null when there is none, and always in a demo. */
  readonly mail: MailSender | null;
  readonly company: () => Promise<CompanySettings | null>;
  /** How many e-mails this run may send; the nightly number unless less is left. */
  readonly limit?: number;
}

export type PermitReminderRun =
  | { readonly run: 'off' | 'no-mail' }
  | { readonly run: 'done'; readonly due: number; readonly sent: number; readonly failed: number };

/** Counts only, so the log holds no permit or personal data. */
export async function sendPermitReminders(deps: PermitReminderDeps): Promise<PermitReminderRun> {
  const settings = await (deps.settings?.() ?? deps.permits.settings());
  if (settings === null || !settings.emailReminders) return { run: 'off' };
  const mail = deps.mail;
  if (mail === null) return { run: 'no-mail' };
  const company = await deps.company();
  const now = deps.clock.now();
  const today = localDateIn(new Date(now), company?.timezone ?? 'Europe/Brussels');
  const due = remindersDue(
    await deps.permits.list('active'),
    today,
    settings.reminderDays > 0 ? settings.reminderDays : DEFAULT_REMINDER_DAYS,
  );
  const { sent, failed } = await mailReminders<SitePermit, PermitReminderRecord>({
    due,
    mail,
    clock: deps.clock,
    random: deps.random,
    limit: deps.limit ?? REMINDERS_PER_NIGHT,
    keyPrefix: 'permit-reminder',
    log: {
      find: (permit) => deps.permits.reminderFor(permit.id, permit.validUntil),
      claim: (permit, id, sendKey, at) =>
        deps.permits.claimReminder({
          id,
          permitId: permit.id,
          worksiteId: permit.worksiteId,
          kind: permit.kind,
          validUntil: permit.validUntil,
          sendKey,
          state: 'pending',
          failure: null,
          provider: null,
          providerMessageId: null,
          attempts: 1,
          createdAt: at,
          updatedAt: at,
        }),
      retry: (before, sendKey, at) => deps.permits.retryReminder(before, sendKey, at),
      finish: (id, outcome, at) => deps.permits.finishReminder(id, outcome, at),
    },
    compose: async (permit) => {
      const site = await deps.store.getWorksite(permit.worksiteId);
      return composePermitReminder({
        language: mailLanguage(company?.locale),
        company: company?.displayName ?? 'Flie',
        site: site?.label ?? '—',
        kind: permit.kind,
        label: permit.label,
        reference: permit.reference,
        validFrom: permit.validFrom,
        validUntil: permit.validUntil,
      });
    },
  });
  return { run: 'done', due: due.length, sent, failed };
}
