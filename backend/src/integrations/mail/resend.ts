/**
 * Resend adapter (ADR 0028): POST https://api.resend.com/emails with the key as a bearer token.
 * Resend refuses a request without a User-Agent, and keeps an Idempotency-Key for 24 hours, so a
 * retried send is delivered once. Only the installation's configuration enables it.
 */
import type {
  MailFailure,
  MailMessage,
  MailResult,
  MailSender,
} from '../../application/mail-ports';

export const RESEND_ENDPOINT = 'https://api.resend.com/emails';

type Fetch = (input: string, init: RequestInit) => Promise<Response>;

export class ResendSender implements MailSender {
  readonly provider = 'resend';

  constructor(
    readonly from: string,
    private readonly apiKey: string,
    private readonly fetchImpl: Fetch,
  ) {}

  async send(message: MailMessage): Promise<MailResult> {
    let response: Response;
    try {
      response = await this.fetchImpl(RESEND_ENDPOINT, {
        method: 'POST',
        headers: {
          authorization: `Bearer ${this.apiKey}`,
          'content-type': 'application/json',
          'user-agent': 'flie/1.0',
          'idempotency-key': message.idempotencyKey,
        },
        body: JSON.stringify({
          from: message.from,
          to: [message.to],
          ...(message.cc ? { cc: [message.cc] } : {}),
          subject: message.subject,
          text: message.text,
          attachments: message.attachments.map((attachment) => ({
            filename: attachment.filename,
            content: attachment.contentBase64,
            content_type: attachment.contentType,
          })),
        }),
      });
    } catch {
      return { ok: false, reason: 'unavailable' };
    }
    if (response.ok) {
      const body = (await response.json().catch(() => ({}))) as { id?: unknown };
      return typeof body.id === 'string'
        ? { ok: true, messageId: body.id }
        : { ok: false, reason: 'unavailable' };
    }
    return { ok: false, reason: failure(response.status) };
  }
}

function failure(status: number): MailFailure {
  if (status === 401 || status === 403) return 'unauthorized';
  if (status === 429) return 'rate-limited';
  // The same id is still being sent, or went before with other details: it may be on its way.
  if (status === 409 || status >= 500) return 'unavailable';
  return 'rejected';
}
