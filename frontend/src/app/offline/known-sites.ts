import type { Worksite } from '../api/models';
import type { AccountCache } from './account-cache';

const NAME = 'sites';

/** The sites this phone read last, so a site's page opens without a signal (ADR 0175). */
export const keepSites = (cache: AccountCache, sites: readonly Worksite[]): Promise<void> =>
  cache.put(NAME, sites);

export const knownSites = async (cache: AccountCache): Promise<readonly Worksite[]> =>
  (await cache.get<readonly Worksite[]>(NAME)) ?? [];

/** One site as just read, beside those already kept. */
export async function keepSite(cache: AccountCache, site: Worksite): Promise<void> {
  await keepSites(cache, [...(await knownSites(cache)).filter(({ id }) => id !== site.id), site]);
}
