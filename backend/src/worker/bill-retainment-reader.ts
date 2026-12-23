import type { BillRetainmentReader } from '../application/bill-retainment-ports';
import { BILLRETAINMENT_SCOPE } from '../integrations/billretainment/billretainment-contract';
import { BillRetainmentProvider } from '../integrations/billretainment/billretainment-provider';
import { mockBillRetainment } from '../integrations/mock/mock-billretainment';
import { RszTokens } from '../integrations/rsz/rsz-tokens';
import type { Env } from './env';
import { LOOPBACK_HOSTS } from './official-providers';
import { rszSettings } from './rsz-settings';

type BillRetainmentEnv = Pick<
  Env,
  | 'OFFICIAL_ATTENDANCE_MOCK'
  | 'BILLRETAINMENT_ADAPTER'
  | 'BILLRETAINMENT_ENVIRONMENT'
  | 'BILLRETAINMENT_CLIENT_ID'
  | 'BILLRETAINMENT_KEY_ALGORITHM'
  | 'BILLRETAINMENT_PRIVATE_KEY'
>;

/**
 * RSZ's BillRetainment, or null unless every setting is present (ADR 0081). No configuration in
 * the repository sets them. The mock of the other RSZ services, on a loopback host only, replaces
 * it with invented answers.
 */
export function billRetainmentReader(
  env: BillRetainmentEnv,
  hostname: string,
  fetchImpl: typeof fetch = (input, init) => fetch(input, init),
): BillRetainmentReader | null {
  if (env.OFFICIAL_ATTENDANCE_MOCK === 'enabled' && LOOPBACK_HOSTS.has(hostname))
    return mockBillRetainment();
  const settings = rszSettings({
    adapter: env.BILLRETAINMENT_ADAPTER,
    environment: env.BILLRETAINMENT_ENVIRONMENT,
    clientId: env.BILLRETAINMENT_CLIENT_ID,
    algorithm: env.BILLRETAINMENT_KEY_ALGORITHM,
    privateKey: env.BILLRETAINMENT_PRIVATE_KEY,
  });
  if (settings === null) return null;
  const tokens = new RszTokens({ ...settings.token, scope: BILLRETAINMENT_SCOPE }, fetchImpl);
  return new BillRetainmentProvider({
    environment: settings.environment,
    accessToken: () => tokens.accessToken(),
    fetch: fetchImpl,
  });
}
