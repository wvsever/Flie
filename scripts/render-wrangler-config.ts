/**
 * Writes private-deployments/wrangler.jsonc from the committed template by
 * replacing the placeholders of one environment with values from environment
 * variables. The output directory is git-ignored; nothing is committed.
 *
 * Usage: D1_DATABASE_ID=... R2_BUCKET_NAME=... OIDC_ISSUER=... OIDC_CLIENT_ID=... node scripts/render-wrangler-config.ts staging|production
 *
 * For several sign-in providers, set OIDC_PROVIDERS to a JSON array of
 * { id, name, issuer, clientId } instead of OIDC_ISSUER and OIDC_CLIENT_ID.
 *
 * The demo target (ADR 0016) has no R2 bucket. DEMO_SIGN_IN chooses how reviewers sign in:
 * "reviewer" (the default) renders the authenticated shared demo and requires OIDC_PROVIDERS,
 * a JSON list of the Google and Microsoft clients; "one-click" renders the anonymous public
 * demo and refuses any provider. A missing list fails here instead of deploying an anonymous
 * demo. KV_NAMESPACE_ID, when set, binds the Workers KV namespace that holds the demo
 * company's photos; without it that binding is left out.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { repoRoot } from './lib.ts';

const target = process.argv[2];
if (target !== 'staging' && target !== 'production' && target !== 'demo') {
  console.error('Usage: node scripts/render-wrangler-config.ts staging|production|demo');
  process.exit(2);
}

const databaseId = process.env['D1_DATABASE_ID'] ?? '';
const bucket = process.env['R2_BUCKET_NAME'] ?? '';
if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(databaseId)) {
  console.error('D1_DATABASE_ID must be the UUID of the D1 database.');
  process.exit(2);
}
if (target !== 'demo' && !/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(bucket)) {
  console.error('R2_BUCKET_NAME must be a valid R2 bucket name.');
  process.exit(2);
}

const providers = (process.env['OIDC_PROVIDERS'] ?? '').trim();
let issuer = process.env['OIDC_ISSUER'] ?? '';
let clientId = process.env['OIDC_CLIENT_ID'] ?? '';
const demoSignIn = (process.env['DEMO_SIGN_IN'] ?? '').trim() || 'reviewer';
let demoMode = '';

/** The Worker validates each entry; here only make sure the list is readable JSON. */
function readableProviderList(): boolean {
  let parsed: unknown;
  try {
    parsed = JSON.parse(providers);
  } catch {
    parsed = null;
  }
  return Array.isArray(parsed) && parsed.length > 0;
}

if (target === 'demo') {
  if (issuer !== '' || clientId !== '') {
    console.error(
      'A demo names its providers in OIDC_PROVIDERS only; unset OIDC_ISSUER and OIDC_CLIENT_ID.',
    );
    process.exit(2);
  }
  if (demoSignIn === 'reviewer') {
    if (!readableProviderList()) {
      console.error(
        'An authenticated demo needs OIDC_PROVIDERS: a JSON array of { id, name, issuer, clientId }, ' +
          'such as Google and Microsoft. Set DEMO_SIGN_IN=one-click only for the anonymous demo.',
      );
      process.exit(2);
    }
    demoMode = 'authenticated-demo';
  } else if (demoSignIn === 'one-click') {
    if (providers !== '') {
      console.error('A one-click demo has no sign-in provider; unset OIDC_PROVIDERS.');
      process.exit(2);
    }
    demoMode = 'public-demo';
  } else {
    console.error('DEMO_SIGN_IN must be reviewer or one-click.');
    process.exit(2);
  }
} else if (providers !== '') {
  if (!readableProviderList()) {
    console.error('OIDC_PROVIDERS must be a JSON array of { id, name, issuer, clientId }.');
    process.exit(2);
  }
  // The list replaces the single-provider variables.
  issuer = '';
  clientId = '';
} else {
  if (!/^https:\/\/[^\s"]+$/.test(issuer)) {
    console.error('OIDC_ISSUER must be the https URL of the identity provider.');
    process.exit(2);
  }
  if (!/^[^\s"<>]{1,200}$/.test(clientId)) {
    console.error(
      'OIDC_CLIENT_ID must be the client identifier registered with the identity provider.',
    );
    process.exit(2);
  }
}

const kvNamespaceId = (process.env['KV_NAMESPACE_ID'] ?? '').trim();
if (kvNamespaceId !== '' && (target !== 'demo' || !/^[0-9a-f]{32}$/.test(kvNamespaceId))) {
  console.error('KV_NAMESPACE_ID is only for the demo target and must be a 32-character hex ID.');
  process.exit(2);
}

// The CI reviewer is opt-in through trusted deployment configuration, never a provider
// fallback. GitHub supplies both the human-readable repository and its immutable ID.
const ciRepository =
  target === 'demo' && demoSignIn === 'reviewer' && process.env['DEMO_CI_ACCESS'] !== 'off'
    ? (process.env['DEMO_CI_REPOSITORY'] ?? '').trim()
    : '';
const ciRepositoryId = ciRepository === '' ? '' : (process.env['DEMO_CI_REPOSITORY_ID'] ?? '').trim();
if (
  ciRepository !== '' &&
  (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(ciRepository) ||
    !/^[0-9]+$/.test(ciRepositoryId))
) {
  console.error('Demo CI access needs a valid repository name and numeric repository ID.');
  process.exit(2);
}

const releaseSha = target === 'demo' ? (process.env['DEMO_RELEASE_SHA'] ?? '').trim() : '';
if (releaseSha !== '' && !/^[0-9a-f]{40}$/.test(releaseSha)) {
  console.error('DEMO_RELEASE_SHA must be a full Git commit SHA.');
  process.exit(2);
}

let template = readFileSync(join(repoRoot, 'infrastructure', 'wrangler.example.jsonc'), 'utf8');
if (kvNamespaceId === '')
  template = template
    .split('\n')
    .filter((line) => !line.includes('<demo-kv-namespace-id>'))
    .join('\n');
const rendered = template
  .replaceAll(`<${target}-d1-database-id>`, databaseId)
  .replaceAll('<demo-kv-namespace-id>', kvNamespaceId)
  .replaceAll(`<${target}-private-bucket>`, bucket)
  .replaceAll(`<${target}-oidc-issuer-url>`, issuer)
  .replaceAll(`<${target}-oidc-client-id>`, clientId)
  .replaceAll('<demo-mode>', demoMode)
  .replaceAll('<demo-ci-repository>', ciRepository)
  .replaceAll('<demo-ci-repository-id>', ciRepositoryId)
  .replaceAll('<demo-release-sha>', releaseSha)
  // The value sits inside a JSON string, so escape it as one.
  .replaceAll(`<${target}-oidc-providers>`, JSON.stringify(providers).slice(1, -1));
if (rendered.includes(`<${target}-`)) {
  console.error(`A placeholder for ${target} was left unfilled.`);
  process.exit(2);
}

const outputDir = join(repoRoot, 'private-deployments');
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'wrangler.jsonc'), rendered);
console.log(`Wrote private-deployments/wrangler.jsonc for ${target}.`);
