/**
 * The temporary electricity connection of a site (BC112, ADR 0247), a company choice that is off by
 * default, on the rules the site's other logs share (`site-logs.ts`). The office keeps the cards; the
 * site's supervisors read them. Flie asks no network operator, books no check, sends no claim and
 * holds no work.
 */
import { readSitePower, type SitePowerCard } from '../domain/site-power';
import type { Actor } from './identity-ports';
import { ok, type Result } from './result';
import {
  logPage,
  type LogPage,
  type LogStore,
  type ShownRecord,
  type SiteLog,
  type SiteLogDeps,
} from './site-logs';

export const sitePowerLog = (store: LogStore<SitePowerCard>): SiteLog<SitePowerCard> => ({
  choice: 'sitePower',
  store,
  read: readSitePower,
  officeOnly: true,
});

export interface SitePowerPage extends LogPage {
  readonly cards: readonly ShownRecord<SitePowerCard>[];
}
export async function readSitePowerPage(
  deps: SiteLogDeps,
  store: LogStore<SitePowerCard>,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SitePowerPage>> {
  const found = await logPage(deps, 'sitePower', actor, worksiteId);
  if (!found.ok) return found;
  const { page } = found.value;
  return ok({ ...page, cards: page.enabled ? await store.list(worksiteId) : [] });
}
