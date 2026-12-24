/**
 * Handing structured invoices to the company's own Peppol provider (BC38, ADR 0184). The port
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

export interface EInvoiceProvider {
  readonly name: string;
  send(document: EInvoiceDocument): Promise<SendAnswer>;
  /** What became of a document the provider took. */
  status(reference: string): Promise<StatusAnswer>;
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
