import type { LocalDate } from '../domain/dates';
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

/** Persistence for the site diary. Every write is audited in the same batch, never with its text. */
export interface SiteDiaryStore {
  get(worksiteId: string, date: LocalDate): Promise<DiaryEntry | null>;
  /** Inserts the first entry of a site's day; 'exists' when another request made it first. */
  create(entry: DiaryWrite, id: string): Promise<'created' | 'exists'>;
  /** Changes the entry if it is still at `version`; 'stale' otherwise. */
  update(entry: DiaryWrite, version: number): Promise<'updated' | 'stale'>;
  /** Material booked at the site from one instant to before another, without what was undone. */
  materials(worksiteId: string, from: string, before: string): Promise<DiaryMaterial[]>;
  /** The listed workers' names and their employers on a day. */
  people(workerIds: readonly string[], date: LocalDate): Promise<DiaryPerson[]>;
}
