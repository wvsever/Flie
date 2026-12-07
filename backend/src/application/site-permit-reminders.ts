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
import { composePermitReminder, mailboxOf } from '../domain/site-permit-mail';
import { DEFAULT_REMINDER_DAYS, remindersDue } from '../domain/site-permits';
import type { Clock, Random } from './identity-ports';
import type { MailSender } from './mail-ports';
import type { SiteStore } from './site-ports';
import type { SitePermitStore } from './site-permits';

/** At most this many e-mails a night, well inside a free mail plan; the rest go the next night. */
export const REMINDERS_PER_NIGHT = 20;

export interface PermitReminderDeps {
  readonly permits: SitePermitStore;
  readonly store: Pick<SiteStore, 'getWorksite'>;
  readonly clock: Clock;
  readonly random: Random;
  /** The configured mail provider; null when there is none, and always in a demo. */
  readonly mail: MailSender | null;
  readonly company: () => Promise<CompanySettings | null>;
}

export type PermitReminderRun =
  | { readonly run: 'off' | 'no-mail' }
  | { readonly run: 'done'; readonly due: number; readonly sent: number; readonly failed: number };

/** Counts only, so the log holds no permit or personal data. */
export async function sendPermitReminders(deps: PermitReminderDeps): Promise<PermitReminderRun> {
  const settings = await deps.permits.settings();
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
  const to = mailboxOf(mail.from);
  let sent = 0;
  let failed = 0;
  for (const permit of due) {
    if (sent + failed >= REMINDERS_PER_NIGHT) break;
    const before = await deps.permits.reminderFor(permit.id, permit.validUntil);
    if (before?.state === 'sent') continue;
    let id: string;
    let sendKey: string;
    if (before === null) {
      id = deps.random.uuid();
      sendKey = deps.random.uuid();
      const claimed = await deps.permits.claimReminder({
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
        createdAt: now,
        updatedAt: now,
      });
      // Another run claimed it first: that run sends it.
      if (!claimed) continue;
    } else {
      id = before.id;
      // A pending send an earlier run did not finish keeps its key, so a provider that honours
      // it delivers once; a failed one gets a new key, since the provider kept the failure.
      sendKey = before.state === 'pending' ? before.sendKey : deps.random.uuid();
      if (!(await deps.permits.retryReminder(before, sendKey, now))) continue;
    }
    const site = await deps.store.getWorksite(permit.worksiteId);
    const { subject, text } = composePermitReminder({
      language: mailLanguage(company?.locale),
      company: company?.displayName ?? 'Flie',
      site: site?.label ?? '—',
      kind: permit.kind,
      label: permit.label,
      reference: permit.reference,
      validFrom: permit.validFrom,
      validUntil: permit.validUntil,
    });
    const result = await mail.send({
      from: mail.from,
      to,
      subject,
      text,
      attachments: [],
      idempotencyKey: `permit-reminder-${sendKey}`,
    });
    await deps.permits.finishReminder(
      id,
      result.ok
        ? { ok: true, provider: mail.provider, messageId: result.messageId }
        : { ok: false, provider: mail.provider, reason: result.reason },
      deps.clock.now(),
    );
    if (result.ok) sent += 1;
    else failed += 1;
  }
  return { run: 'done', due: due.length, sent, failed };
}
