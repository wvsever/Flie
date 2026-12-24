import type {
  OfficialAttendanceProvider,
  OfficialContextSource,
} from '../application/official-attendance-ports';
import { isLocalDate, type LocalDate } from '../domain/dates';
import { CIAO_SCOPE, type CiaoEnvironment } from '../integrations/ciao/ciao-contract';
import { CiaoProvider } from '../integrations/ciao/ciao-provider';
import { MockAttendanceProvider } from '../integrations/mock/mock-attendance-provider';
import { RszTokens, type RszKeyAlgorithm } from '../integrations/rsz/rsz-tokens';
import type { Env } from './env';

export const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

type ProviderEnv = Pick<
  Env,
  | 'OFFICIAL_ATTENDANCE_MOCK'
  | 'CIAO_ADAPTER'
  | 'CIAO_ENVIRONMENT'
  | 'CIAO_CLIENT_ID'
  | 'CIAO_PRIVATE_KEY'
  | 'CIAO_KEY_ALGORITHM'
>;

/** What the real CIaO adapter needs besides its configuration. */
export interface ProviderRuntime {
  /** The restricted identifier mapping; null where the installation has none. */
  readonly contexts: OfficialContextSource | null;
  readonly fetch: typeof fetch;
}

/**
 * The CIaO adapter, or null unless every part of its configuration is present: the flag, the
 * environment, the client id, the key and its algorithm, and a restricted mapping to read
 * national numbers from. No configuration in the repository sets any of them.
 */
export function ciaoAdapter(env: ProviderEnv, runtime: ProviderRuntime): CiaoProvider | null {
  const environment = env.CIAO_ENVIRONMENT;
  const algorithm = env.CIAO_KEY_ALGORITHM;
  if (
    env.CIAO_ADAPTER !== 'enabled' ||
    (environment !== 'simulation' && environment !== 'production') ||
    (algorithm !== 'RS256' && algorithm !== 'ES384') ||
    env.CIAO_CLIENT_ID === undefined ||
    env.CIAO_CLIENT_ID.trim() === '' ||
    env.CIAO_PRIVATE_KEY === undefined ||
    !env.CIAO_PRIVATE_KEY.includes('BEGIN PRIVATE KEY') ||
    runtime.contexts === null
  )
    return null;
  const tokens = new RszTokens(
    {
      clientId: env.CIAO_CLIENT_ID.trim(),
      privateKeyPem: env.CIAO_PRIVATE_KEY,
      algorithm: algorithm satisfies RszKeyAlgorithm,
      scope: CIAO_SCOPE,
    },
    runtime.fetch,
  );
  return new CiaoProvider({
    environment: environment satisfies CiaoEnvironment,
    accessToken: () => tokens.accessToken(),
    contexts: runtime.contexts,
    fetch: runtime.fetch,
  });
}

/**
 * The official attendance providers this installation has enabled (BE2, ADR 0017 and 0018).
 * None by default. The mock, behind its own flag and only on a loopback host, sends nothing
 * anywhere and replaces every real adapter. The CIaO adapter needs its own flag, credentials
 * and the restricted mapping (ADR 0019); no configuration in the repository sets them.
 */
export function officialProviders(
  env: ProviderEnv,
  hostname: string,
  runtime: ProviderRuntime = { contexts: null, fetch: (input, init) => fetch(input, init) },
): OfficialAttendanceProvider[] {
  if (env.OFFICIAL_ATTENDANCE_MOCK === 'enabled' && LOOPBACK_HOSTS.has(hostname))
    return [new MockAttendanceProvider('ciaw'), new MockAttendanceProvider('ciao')];
  const ciao = ciaoAdapter(env, runtime);
  return ciao === null ? [] : [ciao];
}

/**
 * The configured CIaO start for construction and ready-mixed concrete, or null while it is not
 * confirmed: the resolver then sends those sites to a person instead of guessing.
 */
export function ciaoStartDate(env: Pick<Env, 'CIAO_START_DATE'>): LocalDate | null {
  const value = env.CIAO_START_DATE;
  return isLocalDate(value) ? value : null;
}
