/**
 * Hours with a sector supplement a supervisor records for the crew from the site (BC35, ADR 0118
 * amendment of 29 December 2026), once the company chose it. The same total the office records, for
 * somebody planned at a site they supervised that day, today or up to six days back. Nothing recorded
 * is read back, and nobody records their own hours here.
 */
import type { LocalDate } from '../domain/dates';
import { isLocalDate } from '../domain/dates';
import { readSupplementHours, sameSupplementHours } from '../domain/pay-records';
import { isWritableDay } from '../domain/site-diary';
import { currentChoices } from './company-choices';
import type { CrewMessageStore } from './crew-message-ports';
import type { Actor } from './identity-ports';
import { takes, type PayRecordDeps } from './pay-records';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';
import { recorded, supervisedSite, type Recorded } from './site-reports';
import { today, type SiteDeps } from './sites';

export interface SiteSupplementDeps extends SiteDeps, Pick<PayRecordDeps, 'records' | 'choices'> {
  readonly store: SiteStore;
  readonly crewMessages: Pick<CrewMessageStore, 'crewOn'>;
}

export interface SiteSupplementForm {
  readonly siteLabel: string;
  readonly today: LocalDate;
  readonly specialWork: boolean;
  readonly shiftHours: boolean;
  readonly crew: readonly { readonly id: string; readonly displayName: string }[];
}

/** The kinds the company both records and lets supervisors enter. */
async function kinds(
  deps: SiteSupplementDeps,
): Promise<{ readonly paySpecialWork: boolean; readonly payShiftHours: boolean }> {
  const choices = await currentChoices(deps.choices);
  const on = choices.siteSupplementEntry;
  return {
    paySpecialWork: on && choices.paySpecialWork,
    payShiftHours: on && choices.payShiftHours,
  };
}

/** Who was planned at the site that day, without the supervisor who asks. */
async function crewIds(
  deps: SiteSupplementDeps,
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

export async function siteSupplementForm(
  deps: SiteSupplementDeps,
  actor: Actor | null,
  worksiteId: string,
  rawDay: string | null,
): Promise<Result<SiteSupplementForm>> {
  const now = await today(deps);
  const allowed = await supervisedSite(deps, actor, worksiteId, now);
  if (!allowed.ok) return allowed;
  const day = rawDay ?? now;
  if (!isLocalDate(day)) return fail({ kind: 'invalid', field: 'day', reason: 'date' });
  if (!isWritableDay(day, now))
    return fail({ kind: 'invalid', field: 'day', reason: 'diary-window' });
  const { paySpecialWork: specialWork, payShiftHours: shiftHours } = await kinds(deps);
  const ids =
    specialWork || shiftHours ? await crewIds(deps, allowed.value.actor, worksiteId, day) : [];
  const crew = ids.length === 0 ? [] : (await deps.store.crewRecords(ids)).workers;
  return ok({
    siteLabel: allowed.value.site.label,
    today: now,
    specialWork,
    shiftHours,
    crew: crew
      .map(({ id, displayName }) => ({ id, displayName }))
      .sort((a, b) => a.displayName.localeCompare(b.displayName)),
  });
}

/** Records one total. The browser chooses the id, so a repeated request records it once. */
export async function addSiteSupplementHours(
  deps: SiteSupplementDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Recorded> {
  const now = await today(deps);
  const allowed = await supervisedSite(deps, actor, worksiteId, now);
  if (!allowed.ok) return allowed;
  const read = readSupplementHours(raw);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const { value } = read;
  if (!takes(await kinds(deps), value.supplement))
    return fail({ kind: 'conflict', reason: 'switched-off' });
  if (!isWritableDay(value.date, now))
    return fail({ kind: 'invalid', field: 'date', reason: 'diary-window' });
  const { userId } = allowed.value.actor;
  const then = await deps.store.worksiteIdsForUser(userId, value.date, 'supervisor');
  if (!then.includes(worksiteId))
    return fail({ kind: 'invalid', field: 'date', reason: 'not-supervised' });
  if (allowed.value.site.state !== 'active')
    return fail({ kind: 'conflict', reason: 'site-archived' });
  const own = await deps.store.findWorkerByUser(userId);
  if (own?.id === value.workerId)
    return fail({ kind: 'invalid', field: 'workerId', reason: 'own-hours' });
  // Before anything stored is compared, so an id never tells about somebody else's crew.
  if (!(await crewIds(deps, allowed.value.actor, worksiteId, value.date)).includes(value.workerId))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'not-on-site' });
  const existing = await deps.records.getHours(value.id);
  if (existing !== null)
    return sameSupplementHours(existing, value)
      ? recorded(true)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const at = new Date(deps.clock.now()).toISOString();
  const added = await deps.records.addHours(value, userId, at, 'reported');
  if (added === 'added') return recorded(false);
  return fail({ kind: 'conflict', reason: added === 'taken' ? 'kind-taken' : 'mutation-reused' });
}
