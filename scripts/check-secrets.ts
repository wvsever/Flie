/**
 * Secret and private-data guard (ticket A2). Scans files that git would
 * commit for credential formats, private keys and forbidden file types. It
 * complements, and does not replace, GitHub secret scanning and push
 * protection, which the repository owner should enable.
 *
 * Usage: node scripts/check-secrets.ts
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { repoFiles, repoRoot, report } from './lib.ts';

const FORBIDDEN_FILES: readonly RegExp[] = [
  /(^|\/)\.env(\.(?!example$)[^/]+)?$/,
  /(^|\/)\.dev\.vars(\.(?!example$)[^/]+)?$/,
  /\.(pem|key|p12|pfx|jks|keystore)$/i,
  /\.(sqlite3?|db)$/i,
  /(^|\/)(local-config|private-deployments)\//,
  /(^|\/)wrangler\.(?!example\.)[^/]*\.jsonc?$/, // filled-in deployment configs; backend/wrangler.jsonc is allowed below
];
const ALLOWED_FILES = new Set(['backend/wrangler.jsonc']);

const PATTERNS: readonly (readonly [string, RegExp])[] = [
  [
    'private key block',
    /-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED |PGP )?PRIVATE KEY( BLOCK)?-----/,
  ],
  ['AWS access key ID', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})\b/],
  ['Slack token', /\bxox[abposr]-[A-Za-z0-9-]{10,}\b/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['Stripe secret key', /\b[rs]k_live_[0-9A-Za-z]{20,}\b/],
  ['Anthropic or OpenAI API key', /\bsk-(?:ant-)?[A-Za-z0-9_-]{32,}\b/],
  ['JSON Web Token', /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/],
  ['credential in URL', /\b[a-z][a-z0-9+.-]*:\/\/[^/\s:@'"]+:[^/\s:@'"]{6,}@/i],
  [
    'hard-coded secret assignment',
    /\b(?:api[_-]?key|api[_-]?token|secret|password|passwd|client[_-]?secret|auth[_-]?token)\b["']?\s*[:=]\s*["'][^"'\s<>{}$]{12,}["']/i,
  ],
  [
    'Cloudflare account or zone ID assignment',
    /\b(?:account_id|zone_id)\b["']?\s*[:=]\s*["'][0-9a-f]{32}["']/i,
  ],
];

const BINARY = /\.(png|jpe?g|gif|webp|avif|ico|woff2?|ttf|pdf|zip|gz)$/i;
const problems: string[] = [];
const files = repoFiles().filter((file) => file !== 'package-lock.json');

for (const file of files) {
  if (!ALLOWED_FILES.has(file) && FORBIDDEN_FILES.some((pattern) => pattern.test(file))) {
    problems.push(`${file}: file type must not be committed`);
    continue;
  }
  if (BINARY.test(file)) continue;
  let text: string;
  try {
    text = readFileSync(join(repoRoot, file), 'utf8');
  } catch {
    continue; // deleted in the working tree
  }
  text.split('\n').forEach((line, index) => {
    if (line.includes('check-secrets: allow')) return;
    for (const [name, pattern] of PATTERNS) {
      if (pattern.test(line)) problems.push(`${file}:${index + 1}: possible ${name}`);
    }
  });
}

report('check-secrets', problems, `${files.length} files`);
