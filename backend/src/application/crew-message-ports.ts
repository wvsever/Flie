import type { Locale } from '../domain/company';
import type { CrewMessageDraft, CrewMessageKind, CrewMessageText } from '../domain/crew-messages';

/** A message as its readers see it, without who else it went to. */
export interface CrewMessageView {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
  readonly kind: CrewMessageKind;
  readonly originalLanguage: Locale;
  /** The original first, then the other versions by language. */
  readonly texts: readonly CrewMessageText[];
  readonly askConfirmation: boolean;
  readonly sentByName: string;
  readonly sentAt: string;
}

export interface CrewMessageRecipient {
  readonly workerId: string;
  readonly workerName: string;
  /** False for a worker without a sign-in: Flie cannot show them the message. */
  readonly hasSignIn: boolean;
  readonly confirmedAt: string | null;
}

/** A site's message for its sender and the site's other managers: who confirmed. */
export interface SiteCrewMessage extends CrewMessageView {
  readonly recipients: readonly CrewMessageRecipient[];
}

/** A worker's own message: only their own confirmation. */
export interface MyCrewMessage extends CrewMessageView {
  readonly confirmedAt: string | null;
}

/** A stored message as a repeated request is compared with. */
export type StoredCrewMessage = CrewMessageDraft & {
  readonly worksiteId: string;
  readonly sentBy: string;
  /** How many workers it went to. */
  readonly recipients: number;
};

export interface RecipientState {
  readonly askConfirmation: boolean;
  readonly confirmedAt: string | null;
  readonly confirmationId: string | null;
}

/** Persistence for crew messages. Each method is one D1 call or one batch. */
export interface CrewMessageStore {
  get(id: string): Promise<StoredCrewMessage | null>;
  /**
   * Inserts the message, its texts, its recipients and an audit event in one batch;
   * 'duplicate-id' when the id exists.
   */
  create(
    message: CrewMessageDraft & { readonly worksiteId: string },
    recipientWorkerIds: readonly string[],
    sentBy: string,
    sentAt: string,
  ): Promise<'created' | 'duplicate-id'>;
  /** The site's messages dated on or after `from`, newest day first, at most 50. */
  listForSite(worksiteId: string, from: string): Promise<SiteCrewMessage[]>;
  /** The worker's messages dated between the days, newest day first, at most 30. */
  listForWorker(workerId: string, from: string, to: string): Promise<MyCrewMessage[]>;
  recipient(messageId: string, workerId: string): Promise<RecipientState | null>;
  /** Whether a confirmation id is already used, by any recipient. */
  confirmationUsed(confirmationId: string): Promise<boolean>;
  /** Records the confirmation unless one is already recorded; false when nothing changed. */
  confirm(
    messageId: string,
    workerId: string,
    confirmationId: string,
    at: string,
  ): Promise<boolean>;
}
