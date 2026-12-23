/** What the reading adapters for RSZ's REST services share (Catena, BillRetainment). */
export type RszMode = 'mock' | 'simulation' | 'production';

/** Why nothing could be read. `code` is the last part of RSZ's problem type, never its text. */
export type RszFailure =
  | { readonly kind: 'refused'; readonly code: string }
  | {
      readonly kind: 'unavailable';
      readonly note: 'no-token' | 'timeout' | 'transport-error' | 'server-error';
    }
  | { readonly kind: 'unreadable' };

export type RszAnswer<T> = { readonly kind: 'read'; readonly value: T } | RszFailure;
