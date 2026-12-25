/**
 * Exchanging structured invoices with the company's own Peppol provider (BC38, ADR 0184 for what
 * goes out, ADR 0185 for what comes in). The port
 * names no provider: an adapter translates it, and the installation's configuration picks one.
 */
import type { FileParties, IssuedFacts } from '../domain/e-invoice-file';

/** Why a call gave no result. The first two are a refusal; after the others nobody knows. */
export type SendFailure =
  'rejected' | 'unknown-receiver' | 'unauthorized' | 'rate-limited' | 'unavailable';

export interface EInvoiceDocument extends FileParties {
  /** The send's id: a provider that honours it takes a repeated request once. */
  readonly idempotencyKey: string;
  readonly kind: IssuedFacts['kind'];
  readonly xml: string;
}

export type SendAnswer =
  | { readonly ok: true; readonly reference: string }
  | { readonly ok: false; readonly reason: SendFailure };

export type StatusAnswer =
  | { readonly ok: true; readonly state: 'sent' | 'delivered' | 'refused' }
  | { readonly ok: false; readonly reason: SendFailure };

/** A document waiting at the provider. */
export interface InboxDocument {
  readonly reference: string;
  /** The sender's company number as the provider states it, or null. */
  readonly sender: string | null;
  readonly receivedOn: string;
}

/** Why the provider's inbox could not be read. */
export type InboxFailure = 'unauthorized' | 'rate-limited' | 'unavailable';

export type InboxAnswer =
  | { readonly ok: true; readonly documents: readonly InboxDocument[] }
  | { readonly ok: false; readonly reason: InboxFailure };

export type DocumentAnswer =
  | { readonly ok: true; readonly xml: string }
  | { readonly ok: false; readonly reason: InboxFailure | 'not-found' };

export interface EInvoiceProvider {
  readonly name: string;
  send(document: EInvoiceDocument): Promise<SendAnswer>;
  /** What became of a document the provider took. */
  status(reference: string): Promise<StatusAnswer>;
  /** What suppliers sent to the company, newest first. */
  inbox(): Promise<InboxAnswer>;
  document(reference: string): Promise<DocumentAnswer>;
}

export type SendState = 'unconfirmed' | 'sent' | 'delivered' | 'refused';

export interface InvoiceSend {
  readonly id: string;
  readonly invoiceId: string;
  readonly provider: string;
  readonly state: SendState;
  readonly failure: SendFailure | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** A send with what a repeated call needs. */
export interface StoredSend extends InvoiceSend {
  readonly providerReference: string | null;
  readonly xml: string;
}

export interface InvoiceSendStore {
  /** The issued document's facts, or null for a draft or none. */
  issued(invoiceId: string): Promise<IssuedFacts | null>;
  /** Newest first. */
  list(invoiceId: string): Promise<InvoiceSend[]>;
  get(id: string): Promise<StoredSend | null>;
  /** 'taken' when the invoice already has a send that was not refused. */
  add(value: StoredSend, actorId: string): Promise<'added' | 'taken'>;
  /** Writes an answer over the state it was asked in; false when another answer came first. */
  answer(value: StoredSend, was: SendState, actorId: string): Promise<boolean>;
}

export interface ReceiptStore {
  /** Which of these references of the provider were recorded or set aside. */
  handled(provider: string, references: readonly string[]): Promise<ReadonlySet<string>>;
  /** Marks one as set aside; an earlier mark stays. */
  setAside(provider: string, reference: string, at: string): Promise<void>;
}
