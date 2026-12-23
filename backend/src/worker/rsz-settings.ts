import type { RszMode } from '../application/rsz-ports';
import type { RszKeyAlgorithm, RszTokenConfig } from '../integrations/rsz/rsz-tokens';

/** One RSZ service's settings as the installation wrote them. */
export interface RawRszSettings {
  readonly adapter: string | undefined;
  readonly environment: string | undefined;
  readonly clientId: string | undefined;
  readonly algorithm: string | undefined;
  readonly privateKey: string | undefined;
}

export interface RszSettings {
  readonly environment: Exclude<RszMode, 'mock'>;
  readonly token: Omit<RszTokenConfig, 'scope'>;
}

const isAlgorithm = (value: string | undefined): value is RszKeyAlgorithm =>
  value === 'RS256' || value === 'ES384';

/** Null unless every setting is present and readable, so a half-configured service stays off. */
export function rszSettings(raw: RawRszSettings): RszSettings | null {
  const { environment, algorithm } = raw;
  const clientId = raw.clientId?.trim() ?? '';
  const privateKeyPem = raw.privateKey ?? '';
  if (
    raw.adapter !== 'enabled' ||
    (environment !== 'simulation' && environment !== 'production') ||
    !isAlgorithm(algorithm) ||
    clientId === '' ||
    !privateKeyPem.includes('BEGIN PRIVATE KEY')
  )
    return null;
  return { environment, token: { clientId, privateKeyPem, algorithm } };
}
