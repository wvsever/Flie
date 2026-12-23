/**
 * The nightly reminder e-mail to the company's own mailbox (ADR 0052), for any kind of dated
 * record: site permits (BC16) and a vehicle's papers (BC45, ADR 0049 amendment of 7 December
 * 2026). One mailer: the installation's configured provider, the sender address it configured
 * as the only recipient, and a log that records each record and last day before it is sent, so
 * a repeated or concurrent run sends it once. A failed send is tried again with a new key on a
 * later night; a send a crashed run left pending is finished with its own key.
 */
import { mailboxOf } from '../domain/site-permit-mail';
import type { Clock, Random } from './identity-ports';
import type { MailFailure, MailSender } from './mail-ports';

/** At most this many e-mails a night, all kinds together, well inside a free mail plan. */
export const REMINDERS_PER_NIGHT = 20;

export type ReminderMailState = 'pending' | 'sent' | 'failed';

/** What the loop reads of a logged reminder. */
export interface LoggedReminder {
  readonly id: string;
  readonly sendKey: string;
  readonly state: ReminderMailState;
  readonly updatedAt: string;
}

export type ReminderOutcome =
  | { readonly ok: true; readonly provider: string; readonly messageId: string }
  | { readonly ok: false; readonly provider: string; readonly reason: MailFailure };

/** The log of one kind of record's reminders. */
export interface ReminderMailLog<T, R extends LoggedReminder> {
  /** The reminder of this record for its current last day, if any. */
  find(item: T): Promise<R | null>;
  /** Records a new pending reminder; false when one exists for that record and last day. */
  claim(item: T, id: string, sendKey: string, now: string): Promise<boolean>;
  /** Takes over a failed or pending reminder; false when another run changed it since read. */
  retry(before: R, sendKey: string, now: string): Promise<boolean>;
  /** Records the provider's answer. */
  finish(id: string, outcome: ReminderOutcome, now: string): Promise<void>;
}

export interface ReminderMailRun<T, R extends LoggedReminder> {
  readonly due: readonly T[];
  readonly log: ReminderMailLog<T, R>;
  readonly mail: MailSender;
  readonly clock: Clock;
  readonly random: Random;
  /** How many e-mails this run may still send or try. */
  readonly limit: number;
  /** Starts the provider's idempotency key, as `permit-reminder`. */
  readonly keyPrefix: string;
  /** The subject and plain text of one record's reminder. */
  readonly compose: (item: T) => Promise<{ readonly subject: string; readonly text: string }>;
}

/** Sends the due records' reminders to the company's own mailbox; counts only. */
export async function mailReminders<T, R extends LoggedReminder>(
  run: ReminderMailRun<T, R>,
): Promise<{ readonly sent: number; readonly failed: number }> {
  const { mail, log } = run;
  const to = mailboxOf(mail.from);
  let sent = 0;
  let failed = 0;
  for (const item of run.due) {
    if (sent + failed >= run.limit) break;
    const now = run.clock.now();
    const before = await log.find(item);
    if (before?.state === 'sent') continue;
    let id: string;
    let sendKey: string;
    if (before === null) {
      id = run.random.uuid();
      sendKey = run.random.uuid();
      // Another run claimed it first: that run sends it.
      if (!(await log.claim(item, id, sendKey, now))) continue;
    } else {
      id = before.id;
      // A pending send an earlier run did not finish keeps its key, so a provider that honours
      // it delivers once; a failed one gets a new key, since the provider kept the failure.
      sendKey = before.state === 'pending' ? before.sendKey : run.random.uuid();
      if (!(await log.retry(before, sendKey, now))) continue;
    }
    const { subject, text } = await run.compose(item);
    const result = await mail.send({
      from: mail.from,
      to,
      subject,
      text,
      attachments: [],
      idempotencyKey: `${run.keyPrefix}-${sendKey}`,
    });
    await log.finish(
      id,
      result.ok
        ? { ok: true, provider: mail.provider, messageId: result.messageId }
        : { ok: false, provider: mail.provider, reason: result.reason },
      run.clock.now(),
    );
    if (result.ok) sent += 1;
    else failed += 1;
  }
  return { sent, failed };
}
