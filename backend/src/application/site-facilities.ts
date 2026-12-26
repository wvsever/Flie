/**
 * The facilities card of a site (BC80, ADR 0149): for administrators how many of the crew are
 * planned together per day and who provides what; the site's supervisors read only the latter.
 * Nothing here holds a shift or an hour.
 */
import type { LocalDate } from '../domain/dates';
import {
  readFacilities,
  type FacilityAnswer,
  type FacilityFields,
} from '../domain/site-facilities';
import { UUID } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import type { JointCommitteeStore } from './joint-committees';
import type { PlanningStore } from './planning-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface SiteFacilities extends FacilityFields {
  readonly worksiteId: string;
  readonly version: number;
}
/** Who gives first aid on a planned site, for the ready-to-start check. */
export interface SiteFirstAid extends Pick<FacilityAnswer, 'by' | 'from'> {
  readonly worksiteId: string;
}

export interface SiteFacilitiesStore {
  get(worksiteId: string): Promise<SiteFacilities | null>;
  /** The card saved last on another site, to copy from. */
  previous(worksiteId: string): Promise<(SiteFacilities & { readonly siteLabel: string }) | null>;
  firstAid(worksiteIds: readonly string[]): Promise<SiteFirstAid[]>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(value: SiteFacilities, actorId: string, at: string): Promise<boolean>;
  remove(worksiteId: string, actorId: string, at: string): Promise<boolean>;
}

export interface SiteFacilitiesDeps extends SiteDeps {
  readonly facilities: SiteFacilitiesStore;
  readonly planning: Pick<PlanningStore, 'shiftsAtSites'>;
  readonly committees: Pick<JointCommitteeStore, 'list'>;
}

export interface FacilitiesPage {
  readonly siteLabel: string;
  readonly today: LocalDate;
  /** The committee of the manual staff today, as the company recorded it; null: not stated. */
  readonly committee: string | null;
  /** From today, the days with somebody planned in the draft and how many people. */
  readonly planned: readonly { readonly date: LocalDate; readonly workers: number }[];
  readonly card: SiteFacilities | null;
  readonly previous: (SiteFacilities & { readonly siteLabel: string }) | null;
}

export async function getFacilities(
  deps: SiteFacilitiesDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<FacilitiesPage>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const from = await today(deps);
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, from, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
    // The draft plan and other sites' cards are the office's.
    return ok({
      siteLabel: site.label,
      today: from,
      committee: null,
      planned: [],
      card: await deps.facilities.get(worksiteId),
      previous: null,
    });
  }
  const [shifts, committees, card, previous] = await Promise.all([
    deps.planning.shiftsAtSites([worksiteId], from),
    deps.committees.list(),
    deps.facilities.get(worksiteId),
    deps.facilities.previous(worksiteId),
  ]);
  const people = new Map<string, Set<string>>();
  for (const { date, workerId } of shifts)
    people.set(date, (people.get(date) ?? new Set()).add(workerId));
  return ok({
    siteLabel: site.label,
    today: from,
    committee:
      committees
        .filter(({ staffGroup, startsOn }) => staffGroup === 'manual' && startsOn <= from)
        .sort((a, b) => b.startsOn.localeCompare(a.startsOn))[0]?.committee ?? null,
    planned: [...people]
      .map(([date, workers]) => ({ date, workers: workers.size }))
      .sort((a, b) => a.date.localeCompare(b.date)),
    card,
    previous,
  });
}

/** Saves the card against the version read; version 0 records it for the first time. */
export async function saveFacilities(
  deps: SiteFacilitiesDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<{ readonly card: SiteFacilities }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readFacilities(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const card: SiteFacilities = { worksiteId, ...read.fields, version: version + 1 };
  const at = new Date(deps.clock.now()).toISOString();
  if (await deps.facilities.save(card, allowed.value.userId, at)) return ok({ card });
  // The same save sent again after a lost answer.
  const stored = await deps.facilities.get(worksiteId);
  return stored !== null && JSON.stringify(stored) === JSON.stringify(card)
    ? ok({ card: stored })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removeFacilities(
  deps: SiteFacilitiesDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(worksiteId) &&
    (await deps.facilities.remove(worksiteId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
