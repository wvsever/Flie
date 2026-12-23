import type { CatenaReader } from '../application/catena-ports';
import { CATENA_SCOPE } from '../integrations/catena/catena-contract';
import { CatenaProvider } from '../integrations/catena/catena-provider';
import { mockCatena } from '../integrations/mock/mock-catena';
import { RszTokens } from '../integrations/rsz/rsz-tokens';
import type { Env } from './env';
import { LOOPBACK_HOSTS } from './official-providers';
import { rszSettings } from './rsz-settings';

type CatenaEnv = Pick<
  Env,
  | 'OFFICIAL_ATTENDANCE_MOCK'
  | 'CATENA_ADAPTER'
  | 'CATENA_ENVIRONMENT'
  | 'CATENA_CLIENT_ID'
  | 'CATENA_KEY_ALGORITHM'
  | 'CATENA_PRIVATE_KEY'
>;

/**
 * RSZ's Catena, or null unless every setting is present (ADR 0043): the flag, the environment,
 * the client id, the key and its algorithm. No configuration in the repository sets them. The
 * mock of the other RSZ services, on a loopback host only, replaces it with invented answers.
 */
export function catenaReader(
  env: CatenaEnv,
  hostname: string,
  fetchImpl: typeof fetch = (input, init) => fetch(input, init),
): CatenaReader | null {
  if (env.OFFICIAL_ATTENDANCE_MOCK === 'enabled' && LOOPBACK_HOSTS.has(hostname))
    return mockCatena();
  const settings = rszSettings({
    adapter: env.CATENA_ADAPTER,
    environment: env.CATENA_ENVIRONMENT,
    clientId: env.CATENA_CLIENT_ID,
    algorithm: env.CATENA_KEY_ALGORITHM,
    privateKey: env.CATENA_PRIVATE_KEY,
  });
  if (settings === null) return null;
  const tokens = new RszTokens({ ...settings.token, scope: CATENA_SCOPE }, fetchImpl);
  return new CatenaProvider({
    environment: settings.environment,
    accessToken: () => tokens.accessToken(),
    fetch: fetchImpl,
  });
}
