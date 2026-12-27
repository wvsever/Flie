/**
 * Exchanging structured invoices with the company's own Peppol provider (BC38, ADR 0184 for what
 * goes out, ADR 0185 for what comes in, ADR 0205 for the providers). The port names no provider: an
 * adapter translates it, and the company's administrator picks one.
 */
import type { FileParties, IssuedFacts } from '../domain/e-invoice-file';

/** Why a call gave no result. The first two are a refusal; after the others nobody knows. */
export type SendFailure =
  'rejected' | 'unknown-receiver' | 'unauthorized' | 'rate-limited' | 'unavailable';

export interface EInvoiceDocument extends FileParties {
  /** The invoice's own number. */
  readonly number: string;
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
  /** Null when the provider does not say. */
  readonly receivedOn: string | null;
}

/** Why the provider's inbox could not be read. */
export type InboxFailure = 'unauthorized' | 'rate-limited' | 'unavailable';

export type InboxAnswer =
  | { readonly ok: true; readonly documents: readonly InboxDocument[] }
  | { readonly ok: false; readonly reason: InboxFailure };

export type DocumentAnswer =
  | { readonly ok: true; readonly xml: string }
  | { readonly ok: false; readonly reason: InboxFailure | 'not-found' | 'too-large' };

/** An interface, an address for incoming files, the office's own hands, or the test stand-in. */
export type ProviderKind = 'api' | 'mail' | 'hand' | 'mock';

export interface EInvoiceProvider {
  /** How its sends and documents are recorded: one name per provider, environment and account. */
  readonly name: string;
  /** What people read. */
  readonly label: string;
  readonly kind: ProviderKind;
  /** Its test environment: a send there leaves the real one still to do. */
  readonly test: boolean;
  /** It takes a repeated request once, so an unanswered send can be offered again. */
  readonly repeatSafe: boolean;
  /** It can say what became of a document. */
  readonly asks: boolean;
  /** Its inbox can be read. */
  readonly receives: boolean;
  send(document: EInvoiceDocument): Promise<SendAnswer>;
  /** What became of a document the provider took. */
  status(reference: string): Promise<StatusAnswer>;
  /** What suppliers sent to the company, newest first. */
  inbox(): Promise<InboxAnswer>;
  document(reference: string): Promise<DocumentAnswer>;
  /** Tells it that the office dealt with a document, where that makes room for newer ones. */
  done(reference: string): Promise<void>;
}

export type SendState = 'unconfirmed' | 'sent' | 'delivered' | 'refused';

/**
 * What the office can do about a send. `retry`: offer the same file again. `ask`: ask the provider.
 * `check`: look at the provider and say whether it went. `return`: say that it never arrived.
 */
export type NextStep = 'retry' | 'ask' | 'check' | 'return';

export interface SendRecord {
  readonly id: string;
  readonly invoiceId: string;
  readonly provider: string;
  /** It went to a provider's test environment. */
  readonly test: boolean;
  readonly state: SendState;
  readonly failure: SendFailure | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** A send as the page shows it. */
export interface InvoiceSend extends SendRecord {
  readonly next: NextStep | null;
}

export interface ListedSend extends SendRecord {
  readonly providerReference: string | null;
}

/** A send with what a repeated call needs. */
export interface StoredSend extends ListedSend {
  readonly xml: string;
}

export interface InvoiceSendStore {
  /** The issued document's facts, or null for a draft or none. */
  issued(invoiceId: string): Promise<IssuedFacts | null>;
  /** Newest first. */
  list(invoiceId: string): Promise<ListedSend[]>;
  get(id: string): Promise<StoredSend | null>;
  /** 'taken' when the invoice already has a send of the same sort, real or test, that was not refused. */
  add(value: StoredSend, actorId: string): Promise<'added' | 'taken'>;
  /** Writes an answer over the state it was asked in; false when another answer came first. */
  answer(value: StoredSend, was: SendState, actorId: string): Promise<boolean>;
}

export interface ReceiptStore {
  /** Which of these references of the provider were recorded or set aside. */
  handled(provider: string, references: readonly string[]): Promise<ReadonlySet<string>>;
  /** Marks one as set aside; an earlier mark stays. */
  setAside(provider: string, reference: string, at: string): Promise<void>;
  /** Remembers when the office last saw what waits at the connected provider. */
  looked(provider: string, at: string): Promise<void>;
}
