/** Sending e-mail through a provider the installation configures (ADR 0028). */
export interface MailMessage {
  readonly from: string;
  readonly to: string;
  /** One address that gets a visible copy; without it only `to` gets the message. */
  readonly cc?: string | null;
  readonly subject: string;
  readonly text: string;
  readonly attachments: readonly {
    readonly filename: string;
    readonly contentType: string;
    readonly contentBase64: string;
  }[];
  /** The send's id: a provider that honours it sends a retried request once. */
  readonly idempotencyKey: string;
}

/** Why a provider did not send: the page words it, the record keeps it. */
export type MailFailure = 'unauthorized' | 'rejected' | 'rate-limited' | 'unavailable';

export type MailResult =
  | { readonly ok: true; readonly messageId: string }
  | { readonly ok: false; readonly reason: MailFailure };

export interface MailSender {
  readonly provider: string;
  readonly from: string;
  send(message: MailMessage): Promise<MailResult>;
}
