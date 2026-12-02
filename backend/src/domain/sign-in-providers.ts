/**
 * The OIDC providers an installation offers on its sign-in page. A company
 * may configure one provider with the three single variables, or several with
 * a JSON list. Configuration that cannot be read offers no provider at all,
 * so a typing mistake never widens who can sign in.
 */
export interface SignInProviderConfig {
  /** Stable key used in the API and stored with a sign-in attempt. */
  readonly id: string;
  /** Shown on the sign-in button; null for a single unnamed provider. */
  readonly name: string | null;
  readonly issuer: string;
  readonly clientId: string;
  readonly clientSecret?: string | undefined;
  /**
   * A multi-tenant provider such as Microsoft Entra ID's `common` endpoint, whose discovered
   * issuer names a `{tenantid}` placeholder: each ID token's issuer must then equal that
   * template filled with the token's own `tid`. Only from the JSON list, never implied.
   */
  readonly tenantIssuer?: boolean;
}

export interface SignInProviderSettings {
  /** JSON array of `{ id, name, issuer, clientId }`. Takes precedence when set. */
  readonly providersJson?: string | undefined;
  /** JSON object mapping a provider id to its client secret. */
  readonly secretsJson?: string | undefined;
  readonly issuer?: string | undefined;
  readonly clientId?: string | undefined;
  readonly clientSecret?: string | undefined;
}

export const DEFAULT_PROVIDER_ID = 'default';
export const MAX_SIGN_IN_PROVIDERS = 8;

const ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,31}$/;

function isBlank(value: string | undefined): value is undefined | '' {
  return value === undefined || value.trim() === '';
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

function readSecrets(secretsJson: string | undefined): ReadonlyMap<string, string> | null {
  if (isBlank(secretsJson)) return new Map();
  let parsed: unknown;
  try {
    parsed = JSON.parse(secretsJson);
  } catch {
    return null;
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return null;
  const secrets = new Map<string, string>();
  for (const [id, secret] of Object.entries(parsed)) {
    if (typeof secret !== 'string') return null;
    secrets.set(id, secret);
  }
  return secrets;
}

function readList(
  providersJson: string,
  secrets: ReadonlyMap<string, string>,
): readonly SignInProviderConfig[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(providersJson);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed) || parsed.length === 0 || parsed.length > MAX_SIGN_IN_PROVIDERS)
    return [];
  const providers: SignInProviderConfig[] = [];
  const ids = new Set<string>();
  const issuers = new Set<string>();
  for (const entry of parsed as unknown[]) {
    if (typeof entry !== 'object' || entry === null) return [];
    const { id, name, issuer, clientId, tenantIssuer } = entry as Record<string, unknown>;
    if (typeof id !== 'string' || !ID_PATTERN.test(id) || ids.has(id)) return [];
    if (typeof name !== 'string' || name.trim() === '' || name.length > 40) return [];
    if (typeof issuer !== 'string' || !isHttpsUrl(issuer) || issuers.has(issuer)) return [];
    if (typeof clientId !== 'string' || clientId.trim() === '' || clientId.length > 200) return [];
    if (tenantIssuer !== undefined && typeof tenantIssuer !== 'boolean') return [];
    ids.add(id);
    issuers.add(issuer);
    providers.push({
      id,
      name: name.trim(),
      issuer,
      clientId,
      clientSecret: secrets.get(id),
      ...(tenantIssuer === true ? { tenantIssuer: true } : {}),
    });
  }
  return providers;
}

export function parseSignInProviders(
  settings: SignInProviderSettings,
): readonly SignInProviderConfig[] {
  if (!isBlank(settings.providersJson)) {
    const secrets = readSecrets(settings.secretsJson);
    return secrets === null ? [] : readList(settings.providersJson, secrets);
  }
  if (isBlank(settings.issuer) || isBlank(settings.clientId)) return [];
  return [
    {
      id: DEFAULT_PROVIDER_ID,
      name: null,
      issuer: settings.issuer,
      clientId: settings.clientId,
      clientSecret: settings.clientSecret,
    },
  ];
}

/** A provider whose own sign-in button the app may show, under that provider's brand rules. */
export type ProviderBrand = 'google' | 'microsoft';

/**
 * The brand of a provider, from its issuer only, never from its configured name: Google's
 * single issuer, or Microsoft Entra ID's login host (any tenant or the multi-tenant endpoints).
 * Any other issuer has no brand and gets the app's own button.
 */
export function providerBrand(issuer: string): ProviderBrand | null {
  let url: URL;
  try {
    url = new URL(issuer);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  if (url.host === 'accounts.google.com' && (url.pathname === '/' || url.pathname === ''))
    return 'google';
  if (url.host === 'login.microsoftonline.com') return 'microsoft';
  return null;
}
