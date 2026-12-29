/**
 * What a supervisor records about the crew from the site (BC35): hours with a supplement (ADR 0118)
 * and daily travel (ADR 0077), each a company choice of its own. Always for somebody planned at a
 * site they supervised that day, today or up to six days back, and never for themselves.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import { isWritableDay } from '../domain/site-diary';
import type { CrewMessageStore } from './crew-message-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';
import { supervisedSite } from './site-reports';
import { today, type SiteDeps } from './sites';

/** Which record a supervisor made from the site, and who, from the audit. */
export interface FromSite {
  readonly id: string;
  readonly by: string;
}

export interface CrewEntryDeps extends SiteDeps {
  readonly store: SiteStore;
  readonly crewMessages: Pick<CrewMessageStore, 'crewOn'>;
}

export interface CrewEntryForm {
  readonly siteLabel: string;
  readonly today: LocalDate;
  readonly crew: readonly { readonly id: string; readonly displayName: string }[];
}

/** Who was planned at the site that day, without the supervisor who asks. */
async function crewIds(
  deps: CrewEntryDeps,
  actor: Actor,
  worksiteId: string,
  day: LocalDate,
): Promise<string[]> {
  const [crew, own] = await Promise.all([
    deps.crewMessages.crewOn(worksiteId, day),
    deps.store.findWorkerByUser(actor.userId),
  ]);
  return crew.map(({ workerId }) => workerId).filter((id) => id !== own?.id);
}

/** The site and the crew of a day; `extra` says what the company switched on, and `on` whether that is anything. */
export async function crewEntryForm<T>(
  deps: CrewEntryDeps,
  actor: Actor | null,
  worksiteId: string,
  rawDay: string | null,
  switched: () => Promise<{ readonly on: boolean; readonly extra: T }>,
): Promise<Result<CrewEntryForm & T>> {
  const now = await today(deps);
  const allowed = await supervisedSite(deps, actor, worksiteId, now);
  if (!allowed.ok) return allowed;
  const day = rawDay ?? now;
  if (!isLocalDate(day)) return fail({ kind: 'invalid', field: 'day', reason: 'date' });
  if (!isWritableDay(day, now))
    return fail({ kind: 'invalid', field: 'day', reason: 'diary-window' });
  const { on, extra } = await switched();
  const ids = on ? await crewIds(deps, allowed.value.actor, worksiteId, day) : [];
  const crew = ids.length === 0 ? [] : (await deps.store.crewRecords(ids)).workers;
  return ok({
    siteLabel: allowed.value.site.label,
    today: now,
    ...extra,
    crew: crew
      .map(({ id, displayName }) => ({ id, displayName }))
      .sort((a, b) => a.displayName.localeCompare(b.displayName)),
  });
}

/** The value a supervisor may record; `read` parses it and refuses what is switched off. */
export async function crewEntry<T extends { readonly workerId: string; readonly date: LocalDate }>(
  deps: CrewEntryDeps,
  actor: Actor | null,
  worksiteId: string,
  own: 'own-hours' | 'own-travel',
  read: () => Promise<Result<T>>,
): Promise<Result<{ readonly value: T; readonly userId: string; readonly at: string }>> {
  const now = await today(deps);
  const allowed = await supervisedSite(deps, actor, worksiteId, now);
  if (!allowed.ok) return allowed;
  const parsed = await read();
  if (!parsed.ok) return parsed;
  const { value } = parsed;
  if (!isWritableDay(value.date, now))
    return fail({ kind: 'invalid', field: 'date', reason: 'diary-window' });
  const { userId } = allowed.value.actor;
  const then = await deps.store.worksiteIdsForUser(userId, value.date, 'supervisor');
  if (!then.includes(worksiteId))
    return fail({ kind: 'invalid', field: 'date', reason: 'not-supervised' });
  if (allowed.value.site.state !== 'active')
    return fail({ kind: 'conflict', reason: 'site-archived' });
  if ((await deps.store.findWorkerByUser(userId))?.id === value.workerId)
    return fail({ kind: 'invalid', field: 'workerId', reason: own });
  // Before anything stored is compared, so an id never tells about somebody else's crew.
  if (!(await crewIds(deps, allowed.value.actor, worksiteId, value.date)).includes(value.workerId))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'not-on-site' });
  return ok({ value, userId, at: new Date(deps.clock.now()).toISOString() });
}
