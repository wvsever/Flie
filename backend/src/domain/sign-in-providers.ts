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
  /**
   * How the provider asks people to prove who they are, when the sign-in page should say so in
   * its own words instead of the provider's name: `email-code` for a one-time code sent by email.
   * The provider sends the code; Flie only receives the verified identity, as for any provider.
   */
  readonly kind?: SignInProviderKind;
}

export const SIGN_IN_PROVIDER_KINDS = ['email-code'] as const;
export type SignInProviderKind = (typeof SIGN_IN_PROVIDER_KINDS)[number];

function isProviderKind(value: unknown): value is SignInProviderKind {
  return SIGN_IN_PROVIDER_KINDS.some((kind) => kind === value);
}

export interface SignInProviderSettings {
  /** JSON array of `{ id, name, issuer, clientId, tenantIssuer?, kind? }`. Takes precedence. */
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

/**
 * Why configuration offers no provider, for the operator log. It names the setting and the
 * rule that failed, never a value: the secrets may be in the text that could not be read.
 */
export type SignInProviderProblem =
  | 'secrets-not-json'
  | 'secrets-not-object'
  | 'secret-not-string'
  | 'providers-not-json'
  | 'providers-not-list'
  | 'providers-count'
  | 'provider-not-object'
  | 'provider-id'
  | 'provider-name'
  | 'provider-issuer'
  | 'provider-client-id'
  | 'provider-tenant-issuer'
  | 'provider-kind';

export interface SignInProviderReading {
  readonly providers: readonly SignInProviderConfig[];
  /** Set when providers were configured but none could be offered. */
  readonly problem: SignInProviderProblem | null;
  /** Index of the list entry the problem is in, when it is about one entry. */
  readonly entry?: number;
  /** Secret keys with no provider of that id: a likely typing mistake, worth a warning only. */
  readonly unmatchedSecretIds: readonly string[];
}

type Secrets =
  | { readonly ok: true; readonly secrets: ReadonlyMap<string, string> }
  | { readonly ok: false; readonly problem: SignInProviderProblem };

function readSecrets(secretsJson: string | undefined): Secrets {
  if (isBlank(secretsJson)) return { ok: true, secrets: new Map() };
  let parsed: unknown;
  try {
    parsed = JSON.parse(secretsJson);
  } catch {
    return { ok: false, problem: 'secrets-not-json' };
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed))
    return { ok: false, problem: 'secrets-not-object' };
  const secrets = new Map<string, string>();
  for (const [id, secret] of Object.entries(parsed)) {
    if (typeof secret !== 'string') return { ok: false, problem: 'secret-not-string' };
    secrets.set(id, secret);
  }
  return { ok: true, secrets };
}

function refused(problem: SignInProviderProblem, entry?: number): SignInProviderReading {
  return {
    providers: [],
    problem,
    ...(entry === undefined ? {} : { entry }),
    unmatchedSecretIds: [],
  };
}

function readList(
  providersJson: string,
  secrets: ReadonlyMap<string, string>,
): SignInProviderReading {
  let parsed: unknown;
  try {
    parsed = JSON.parse(providersJson);
  } catch {
    return refused('providers-not-json');
  }
  if (!Array.isArray(parsed)) return refused('providers-not-list');
  if (parsed.length === 0 || parsed.length > MAX_SIGN_IN_PROVIDERS)
    return refused('providers-count');
  const providers: SignInProviderConfig[] = [];
  const ids = new Set<string>();
  const issuers = new Set<string>();
  for (const [index, entry] of (parsed as unknown[]).entries()) {
    if (typeof entry !== 'object' || entry === null) return refused('provider-not-object', index);
    const { id, name, issuer, clientId, tenantIssuer, kind } = entry as Record<string, unknown>;
    if (typeof id !== 'string' || !ID_PATTERN.test(id) || ids.has(id))
      return refused('provider-id', index);
    if (typeof name !== 'string' || name.trim() === '' || name.length > 40)
      return refused('provider-name', index);
    if (typeof issuer !== 'string' || !isHttpsUrl(issuer) || issuers.has(issuer))
      return refused('provider-issuer', index);
    if (typeof clientId !== 'string' || clientId.trim() === '' || clientId.length > 200)
      return refused('provider-client-id', index);
    if (tenantIssuer !== undefined && typeof tenantIssuer !== 'boolean')
      return refused('provider-tenant-issuer', index);
    if (kind !== undefined && !isProviderKind(kind)) return refused('provider-kind', index);
    ids.add(id);
    issuers.add(issuer);
    providers.push({
      id,
      name: name.trim(),
      issuer,
      clientId,
      clientSecret: secrets.get(id),
      ...(tenantIssuer === true ? { tenantIssuer: true } : {}),
      ...(kind === undefined ? {} : { kind }),
    });
  }
  return {
    providers,
    problem: null,
    unmatchedSecretIds: [...secrets.keys()].filter((id) => !ids.has(id)).slice(0, 8),
  };
}

/** Reads the providers and, when configuration offers none or looks mistyped, says why. */
export function readSignInProviders(settings: SignInProviderSettings): SignInProviderReading {
  if (!isBlank(settings.providersJson)) {
    const secrets = readSecrets(settings.secretsJson);
    return secrets.ok
      ? readList(settings.providersJson, secrets.secrets)
      : refused(secrets.problem);
  }
  if (isBlank(settings.issuer) || isBlank(settings.clientId))
    return { providers: [], problem: null, unmatchedSecretIds: [] };
  return {
    providers: [
      {
        id: DEFAULT_PROVIDER_ID,
        name: null,
        issuer: settings.issuer,
        clientId: settings.clientId,
        clientSecret: settings.clientSecret,
      },
    ],
    problem: null,
    unmatchedSecretIds: [],
  };
}

export function parseSignInProviders(
  settings: SignInProviderSettings,
): readonly SignInProviderConfig[] {
  return readSignInProviders(settings).providers;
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
