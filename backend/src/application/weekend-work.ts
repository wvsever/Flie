/**
 * Notices of weekend and public-holiday work (BC22, ADR 0044 amendment of 23 December 2026).
 * Administrators record and remove them, each with an audit event. Nothing reads them to refuse a
 * shift, a publication or a time record, and Flie sends no letter.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import { readWeekendNotice, sameNotice, type WeekendNotice } from '../domain/weekend-work';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface StoredNotice extends WeekendNotice {
  readonly siteLabel: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
}

export interface WeekendNoticeStore {
  /** The letters naming a day from `from` to `to`, with every day of each, the latest first. */
  between(from: LocalDate, to: LocalDate): Promise<StoredNotice[]>;
  get(id: string): Promise<StoredNotice | null>;
  /** 'duplicate' when the id exists. Writes the letter's days and its audit event together. */
  add(notice: WeekendNotice, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface WeekendNoticeDeps extends SiteDeps {
  readonly weekendNotices: WeekendNoticeStore;
}

/** The most days one list covers: the year before and two months ahead, and some room. */
export const NOTICE_LIST_DAYS = 500;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listNotices(
  deps: WeekendNoticeDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
): Promise<Result<{ notices: StoredNotice[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from || to >= addDays(from, NOTICE_LIST_DAYS))
    return fail({ kind: 'invalid', field: 'to', reason: 'range' });
  return ok({ notices: await deps.weekendNotices.between(from, to) });
}

/** Records a letter. The browser chooses the id, so a repeated request returns the same one. */
export async function addNotice(
  deps: WeekendNoticeDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ notice: StoredNotice; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readWeekendNotice(input, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const { notice } = read;
  const existing = await deps.weekendNotices.get(notice.id);
  if (existing !== null)
    return sameNotice(existing, notice)
      ? ok({ notice: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.store.getWorksite(notice.worksiteId)) === null)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  const now = new Date(deps.clock.now()).toISOString();
  const added = await deps.weekendNotices.add(notice, allowed.value.userId, now);
  const stored = added === 'added' ? await deps.weekendNotices.get(notice.id) : null;
  return stored === null
    ? fail({ kind: 'conflict', reason: 'mutation-reused' })
    : ok({ notice: stored, replayed: false });
}

/** Removes a letter recorded by mistake; a corrected one is a new record. */
export async function removeNotice(
  deps: WeekendNoticeDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.weekendNotices.remove(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
