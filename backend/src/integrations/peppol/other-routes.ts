/**
 * The two ways to hand over an invoice when the provider has no interface Flie can use
 * (ADR 0205): its e-mail address for incoming files, and the office's own hands.
 */
import type {
  DocumentAnswer,
  EInvoiceDocument,
  EInvoiceProvider,
  InboxAnswer,
  SendAnswer,
  StatusAnswer,
} from '../../application/e-invoice-ports';
import type { MailSender } from '../../application/mail-ports';

interface Named {
  readonly name: string;
  readonly label: string;
}

/** Nothing can be asked back, so the office says what became of a send. */
abstract class OneWay implements EInvoiceProvider {
  abstract readonly kind: 'mail' | 'hand';
  readonly name: string;
  readonly label: string;
  readonly test = false;
  readonly repeatSafe = false;
  readonly asks = false;
  readonly receives = false;

  constructor({ name, label }: Named) {
    this.name = name;
    this.label = label;
  }

  abstract send(document: EInvoiceDocument): Promise<SendAnswer>;
  status(): Promise<StatusAnswer> {
    return Promise.resolve({ ok: true, state: 'sent' });
  }
  inbox(): Promise<InboxAnswer> {
    return Promise.resolve({ ok: true, documents: [] });
  }
  document(): Promise<DocumentAnswer> {
    return Promise.resolve({ ok: false, reason: 'not-found' });
  }
  done(): Promise<void> {
    return Promise.resolve();
  }
}

/** Sends the file to the provider's own intake address, through the installation's mail provider. */
export class MailEInvoiceProvider extends OneWay {
  readonly kind = 'mail';

  constructor(
    named: Named,
    private readonly address: string,
    private readonly mail: MailSender,
  ) {
    super(named);
  }

  async send(document: EInvoiceDocument): Promise<SendAnswer> {
    const bytes = new TextEncoder().encode(document.xml);
    let binary = '';
    for (let start = 0; start < bytes.length; start += 0x8000)
      binary += String.fromCharCode(...bytes.subarray(start, start + 0x8000));
    const answer = await this.mail.send({
      from: this.mail.from,
      to: this.address,
      subject: document.number,
      text: document.number,
      attachments: [
        {
          filename: `${document.number.replace(/[^A-Za-z0-9._-]+/g, '-')}.xml`,
          contentType: 'application/xml',
          contentBase64: btoa(binary),
        },
      ],
      idempotencyKey: document.idempotencyKey,
    });
    return answer.ok ? { ok: true, reference: answer.messageId.slice(0, 200) } : answer;
  }
}

/** The office uploads the file on the provider's own website and says so. */
export class HandEInvoiceProvider extends OneWay {
  readonly kind = 'hand';

  send(document: EInvoiceDocument): Promise<SendAnswer> {
    return Promise.resolve({ ok: true, reference: `by-hand-${document.idempotencyKey}` });
  }
}
