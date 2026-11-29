/**
 * Writes private-deployments/wrangler.jsonc from the committed template by
 * replacing the placeholders of one environment with values from environment
 * variables. The output directory is git-ignored; nothing is committed.
 *
 * Usage: D1_DATABASE_ID=... R2_BUCKET_NAME=... OIDC_ISSUER=... OIDC_CLIENT_ID=... node scripts/render-wrangler-config.ts staging|production
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { repoRoot } from './lib.ts';

const target = process.argv[2];
if (target !== 'staging' && target !== 'production') {
  console.error('Usage: node scripts/render-wrangler-config.ts staging|production');
  process.exit(2);
}

const databaseId = process.env['D1_DATABASE_ID'] ?? '';
const bucket = process.env['R2_BUCKET_NAME'] ?? '';
if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(databaseId)) {
  console.error('D1_DATABASE_ID must be the UUID of the D1 database.');
  process.exit(2);
}
if (!/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(bucket)) {
  console.error('R2_BUCKET_NAME must be a valid R2 bucket name.');
  process.exit(2);
}

const issuer = process.env['OIDC_ISSUER'] ?? '';
const clientId = process.env['OIDC_CLIENT_ID'] ?? '';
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

const template = readFileSync(join(repoRoot, 'infrastructure', 'wrangler.example.jsonc'), 'utf8');
const rendered = template
  .replaceAll(`<${target}-d1-database-id>`, databaseId)
  .replaceAll(`<${target}-private-bucket>`, bucket)
  .replaceAll(`<${target}-oidc-issuer-url>`, issuer)
  .replaceAll(`<${target}-oidc-client-id>`, clientId);
if (rendered.includes(`<${target}-`)) {
  console.error(`A placeholder for ${target} was left unfilled.`);
  process.exit(2);
}

const outputDir = join(repoRoot, 'private-deployments');
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'wrangler.jsonc'), rendered);
console.log(`Wrote private-deployments/wrangler.jsonc for ${target}.`);
