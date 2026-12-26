/**
 * How one Peppol provider's interface is spoken to, written as data (ADR 0205). A preset or the
 * administrator's own description fills it in; `http-provider.ts` is the only code that acts on it.
 *
 * Texts may hold `{name}` placeholders. Everywhere: the connection's own values that are not
 * secret, such as `{account}`. When sending: `{id}` (the send's id), `{sender}` and `{receiver}`
 * (company numbers), `{number}`, `{resource}`, `{documentType}`, `{xml}` and `{xmlBase64}`. In calls
 * about a document: `{reference}`, and `{1}`, `{2}` for its parts between colons. Secrets can be
 * named only under `auth`.
 */
export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH';

export type Json =
  string | number | boolean | null | readonly Json[] | { readonly [k: string]: Json };

export type Body =
  | { readonly form: 'xml'; readonly contentType?: string }
  | { readonly form: 'json'; readonly value: Json }
  | {
      readonly form: 'multipart';
      /** The part that holds the document. */
      readonly file: string;
      readonly fields?: Readonly<Record<string, string | readonly string[]>>;
    };

export interface Call {
  readonly method: Method;
  /** After the base address. */
  readonly path: string;
  readonly query?: Readonly<Record<string, string>>;
  readonly headers?: Readonly<Record<string, string>>;
  readonly body?: Body;
}

export type Auth =
  | { readonly kind: 'headers'; readonly headers: Readonly<Record<string, string>> }
  | { readonly kind: 'basic'; readonly user: string; readonly password: string }
  | {
      /** Asks for a token first, then sends it as a bearer token. */
      readonly kind: 'token';
      /** A whole address, or a path after the base address. */
      readonly url: string;
      readonly form: 'json' | 'urlencoded';
      readonly fields: Readonly<Record<string, string>>;
      /** Where the answer holds the token. */
      readonly token: string;
    };

export interface SendStep {
  readonly call: Call;
  /** Where a credit note goes, when that is another call. */
  readonly creditNoteCall?: Call;
  /** The part of a path that differs between the two kinds of document: `{resource}`. */
  readonly resources?: { readonly invoice: string; readonly 'credit-note': string };
  /** What names the document later, with `{answer.field}` or `{answer}` for the answer itself. */
  readonly reference: string;
  /** An answer that says the same request came before; the document counts as taken. */
  readonly taken?: { readonly status: number; readonly reference: string };
  /** Words in a refusal's body that say more than its status. */
  readonly unknownReceiver?: readonly string[];
  /** Words in a refusal's body that mean nobody knows whether it went. */
  readonly uncertain?: readonly string[];
  /** A field of a good answer that can still say no. */
  readonly refused?: Condition;
  /** A second call that really sends what the first one stored; it may name `{reference}`. */
  readonly then?: Call;
}

export interface Condition {
  readonly field: string;
  readonly values: readonly string[];
}

export interface StatusStep {
  readonly call: Call;
  readonly field: string;
  readonly delivered: readonly string[];
  readonly refused: readonly string[];
}

export interface InboxList {
  readonly call: Call;
  /** Where the answer holds the list; empty when the answer is the list. */
  readonly items: string;
  /** With `{item.field}`. */
  readonly reference: string;
  readonly sender?: string;
  readonly date?: string;
  /** Only documents whose field contains one of these words, in any case. */
  readonly only?: { readonly field: string; readonly words: readonly string[] };
  /** Not those whose field contains one of these. */
  readonly except?: { readonly field: string; readonly words: readonly string[] };
}

export interface InboxStep {
  readonly lists: readonly InboxList[];
  readonly document: {
    readonly call: Call;
    /**
     * Where the document is: the answer itself, a field with its text, a field with its text in
     * base64, or a field with a temporary link to it.
     */
    readonly in: 'body' | 'field' | 'base64' | 'link';
    readonly field?: string;
  };
  /** Tells the provider that the office dealt with a document, so that newer ones come up. */
  readonly done?: Call;
}

export interface Recipe {
  readonly auth: Auth;
  /** Sent with every call. */
  readonly headers?: Readonly<Record<string, string>>;
  readonly send: SendStep;
  /** The provider promises to take a repeated request once. */
  readonly repeatSafe: boolean;
  readonly status?: StatusStep;
  readonly inbox?: InboxStep;
}

/** What an administrator fills in; the texts stand in the page's catalogue. */
export type FieldName =
  | 'account'
  | 'apiKey'
  | 'apiSecret'
  | 'user'
  | 'password'
  | 'email'
  | 'clientId'
  | 'vendorKey'
  | 'appSecret';

export interface Field {
  readonly name: FieldName;
  readonly secret: boolean;
}

export interface Preset {
  readonly id: string;
  readonly label: string;
  /** The provider's own description of its interface. */
  readonly docs: string;
  readonly hosts: { readonly production: string; readonly test: string };
  readonly fields: readonly Field[];
  readonly recipe: Recipe;
  /** What the office should know before choosing it; worded in the page's catalogue. */
  readonly note?: 'own-use' | 'partner-key' | 'peppol-only' | 'unread' | 'send-only';
}
