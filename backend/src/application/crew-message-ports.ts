import type { LocalDate } from '../domain/dates';
import type { MessageContent, MessageLanguage } from '../domain/crew-messages';

/** A person asked to read a message, with their confirmation once Flie received it. */
export interface MessageRecipient {
  readonly workerId: string;
  readonly workerName: string;
  /** False for a worker without a login: the sender tells them in person. */
  readonly canRead: boolean;
  readonly confirmedAt: string | null;
  readonly confirmedLanguage: MessageLanguage | null;
}

/** A stored message with its site's label and sender's name, filled in on read. */
export interface CrewMessage extends MessageContent {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly sentBy: string;
  readonly senderName: string;
  readonly sentAt: string;
  readonly recipients: readonly MessageRecipient[];
}

export interface NewCrewMessage extends MessageContent {
  readonly id: string;
  readonly worksiteId: string;
  readonly date: LocalDate;
  readonly sentBy: string;
  readonly sentAt: string;
  readonly recipientWorkerIds: readonly string[];
}

/** A worker on a site's crew on a day: assigned, active and engaged then. */
export interface CrewMember {
  readonly workerId: string;
  readonly userId: string | null;
}

/**
 * A crew member's employer on a day, for the sender's art. 31 note (BC26, ADR 0047 amendment of
 * 7 December 2026). The same people `crewOn` returns, each with the engagement in force then.
 */
export interface CrewEmployer extends CrewMember {
  readonly employerId: string;
  readonly employerName: string;
  readonly ownCompany: boolean;
  readonly temporaryAgency: boolean;
}

/** Persistence for crew messages. Every send and confirmation is audited in the same batch. */
export interface CrewMessageStore {
  get(id: string): Promise<CrewMessage | null>;
  /** A site's messages dated from `fromDate`, up to `toDate` if given, newest first, at most 200. */
  listForSite(worksiteId: string, fromDate: LocalDate, toDate?: LocalDate): Promise<CrewMessage[]>;
  /** The messages a worker received, dated from `fromDate`, newest first, at most 200. */
  listForWorker(workerId: string, fromDate: LocalDate): Promise<CrewMessage[]>;
  /** How many messages a site has on a day. */
  countForSiteDay(worksiteId: string, date: LocalDate): Promise<number>;
  /** The site's crew on a day, the same people Today counts as on the site. */
  crewOn(worksiteId: string, date: LocalDate): Promise<CrewMember[]>;
  /** The same crew with each member's employer that day. */
  crewEmployersOn(worksiteId: string, date: LocalDate): Promise<CrewEmployer[]>;
  /** Inserts the message, its versions and recipients; 'duplicate-id' when the id exists. */
  create(message: NewCrewMessage): Promise<'created' | 'duplicate-id'>;
  /**
   * Records a recipient's confirmation if they have none yet; 'already' when one exists, which
   * is then left unchanged.
   */
  confirm(
    messageId: string,
    workerId: string,
    actorUserId: string,
    language: MessageLanguage,
    at: string,
  ): Promise<'confirmed' | 'already'>;
}
