import type { DateRange, LocalDate } from '../domain/dates';
import type { MessageKind } from '../domain/crew-messages';
import type { MaterialUnit } from '../domain/materials';
import type { DiaryContent } from '../domain/site-diary';

/** A stored diary entry, with its last author's name read on each request, never copied. */
export interface DiaryEntry extends DiaryContent {
  readonly id: string;
  readonly worksiteId: string;
  readonly date: LocalDate;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

export interface DiaryWrite extends DiaryContent {
  readonly worksiteId: string;
  readonly date: LocalDate;
  readonly actorUserId: string;
  readonly at: string;
}

/** A worker's name and, if engaged that day, their employer's, for the diary's crew lines. */
/** An engagement, by its worker and its employer's name. */
export interface DiaryEngagement extends DateRange {
  readonly workerId: string;
  readonly employerName: string;
}

export interface DiaryPerson {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
}

/** Material booked on one work order of the site, added up per item and unit. */
export interface DiaryMaterial {
  readonly workOrderId: string;
  readonly workOrderTitle: string;
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: MaterialUnit;
}

/** A shift at the site as it was last published for that day. */
export interface DiaryPlanned {
  readonly workerId: string;
  readonly workerName: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

/** A message sent to the site's crew for the day, with how many confirmed it and never who. */
export interface DiaryMessage {
  readonly kind: MessageKind;
  readonly text: string;
  readonly sentAt: string;
  readonly requiresConfirmation: boolean;
  readonly recipients: number;
  readonly confirmed: number;
}

/** Persistence for the site diary. Every write is audited in the same batch, never with its text. */
export interface SiteDiaryStore {
  get(worksiteId: string, date: LocalDate): Promise<DiaryEntry | null>;
  /** Inserts the first entry of a site's day; 'exists' when another request made it first. */
  create(entry: DiaryWrite, id: string): Promise<'created' | 'exists'>;
  /** Changes the entry if it is still at `version`; 'stale' otherwise. */
  update(entry: DiaryWrite, version: number): Promise<'updated' | 'stale'>;
  /** Material booked at the site from one instant to before another, without what was undone. */
  materials(worksiteId: string, from: string, before: string): Promise<DiaryMaterial[]>;
  /**
   * Who the last plan published for that day had at the site; the draft does not count. Null
   * when no plan for that day is kept.
   */
  planned(worksiteId: string, date: LocalDate): Promise<DiaryPlanned[] | null>;
  /** The messages for the site's crew of that day, in the language they were written in. */
  messages(worksiteId: string, date: LocalDate): Promise<DiaryMessage[]>;
  /** The entries of a site's days from `from` to `to`, both included, oldest first. */
  entriesBetween(worksiteId: string, from: LocalDate, to: LocalDate): Promise<DiaryEntry[]>;
  /** When, within those days, this user supervises the site as an engaged, active worker. */
  supervisedBetween(
    userId: string,
    worksiteId: string,
    from: LocalDate,
    to: LocalDate,
  ): Promise<DateRange[]>;
  /** The listed workers' employers within those days, the newest engagement first. */
  employersBetween(
    workerIds: readonly string[],
    from: LocalDate,
    to: LocalDate,
  ): Promise<DiaryEngagement[]>;
  /** The listed workers' names and their employers on a day. */
  people(workerIds: readonly string[], date: LocalDate): Promise<DiaryPerson[]>;
}
