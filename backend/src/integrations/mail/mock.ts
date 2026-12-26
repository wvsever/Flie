import type { MailMessage, MailResult, MailSender } from '../../application/mail-ports';

/**
 * A provider that sends nothing (ADR 0028), for local development and tests only. An address
 * ending in "@refuse.example.invalid" is refused and one ending in "@silent.example.invalid" gets
 * no answer, so both failures can be tried.
 */
export class MockMailSender implements MailSender {
  readonly provider = 'mock';
  readonly sent: MailMessage[] = [];

  constructor(readonly from: string) {}

  send(message: MailMessage): Promise<MailResult> {
    if (message.to.endsWith('@refuse.example.invalid'))
      return Promise.resolve({ ok: false, reason: 'rejected' });
    if (message.to.endsWith('@silent.example.invalid'))
      return Promise.resolve({ ok: false, reason: 'unavailable' });
    this.sent.push(message);
    return Promise.resolve({ ok: true, messageId: `mock-${message.idempotencyKey}` });
  }
}
