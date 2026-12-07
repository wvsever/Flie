/**
 * GitHub Actions token exchange for the synthetic hosted demo only. The demo entry registers
 * this adapter; the ordinary Worker and Node host do not bundle or register it.
 */
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey, type JWTPayload } from 'jose';
import type { ReviewerDeps } from '../application/demo-reviewers';
import type { IssuedSession } from '../application/identity';
import { addMs } from '../domain/lifetimes';
import type { Env } from './env';

const ISSUER = 'https://token.actions.githubusercontent.com';
const AUDIENCE = 'flie-demo-reviewer';
const keys = createRemoteJWKSet(new URL(`${ISSUER}/.well-known/jwks`));
const SESSION_MS = 15 * 60 * 1000;

export function githubReviewerId(
  claims: JWTPayload,
  repository: string,
  repositoryId: string,
): string | null {
  // New GitHub repositories use immutable subject claims (owner and repository IDs).
  // The repository ID is pinned independently; the owner ID is signed by GitHub.
  const [owner, name] = repository.split('/');
  const ownerId = claims['repository_owner_id'];
  const immutableSubject =
    owner && name && typeof ownerId === 'string' && /^[0-9]+$/.test(ownerId)
      ? `repo:${owner}@${ownerId}/${name}@${repositoryId}:environment:demo`
      : null;
  if (
    claims['repository'] !== repository ||
    claims['repository_id'] !== repositoryId ||
    claims['ref'] !== 'refs/heads/main' ||
    claims['environment'] !== 'demo' ||
    (claims.sub !== `repo:${repository}:environment:demo` && claims.sub !== immutableSubject) ||
    claims.aud !== AUDIENCE
  )
    return null;
  const workflow = claims['workflow_ref'];
  const event = claims['event_name'];
  const refresh = workflow === `${repository}/.github/workflows/demo-refresh.yml@refs/heads/main`;
  const manual = workflow === `${repository}/.github/workflows/deploy.yml@refs/heads/main`;
  if (!(
    (refresh &&
      (event === 'workflow_run' || event === 'schedule' || event === 'workflow_dispatch')) ||
    (manual && event === 'workflow_dispatch')
  ))
    return null;
  return typeof claims.jti === 'string' && claims.jti.length > 0 && claims.jti.length <= 200
    ? claims.jti
    : null;
}

export async function exchangeGithubReviewer(
  env: Env,
  request: Request,
  deps: ReviewerDeps,
  getKey: JWTVerifyGetKey = keys,
): Promise<IssuedSession | null> {
  const repository = env.DEMO_CI_REPOSITORY;
  const repositoryId = env.DEMO_CI_REPOSITORY_ID;
  if (!repository || !repositoryId) return null;
  const authorization = request.headers.get('authorization') ?? '';
  const token = /^Bearer ([A-Za-z0-9._-]{1,12000})$/.exec(authorization)?.[1];
  if (token === undefined) return null;
  let jti: string | null;
  try {
    const { payload } = await jwtVerify(token, getKey, {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: ['RS256'],
      requiredClaims: ['sub', 'jti', 'iat', 'exp'],
      maxTokenAge: '5m',
      clockTolerance: 5,
    });
    jti = githubReviewerId(payload, repository, repositoryId);
  } catch {
    // Never log a bearer token, JWT claims, or verification errors containing credentials.
    return null;
  }
  if (jti === null) return null;

  // The token's unique ID is claimed atomically. Store only its hash, never the token.
  // A replay, even during concurrent requests, cannot issue another session.
  const now = deps.clock.now();
  const id = deps.random.uuid();
  const identityHash = await deps.hash(`github-actions\u0000${jti}`);
  const inserted = await env.DB.prepare(
    'INSERT INTO demo_reviewers (id, identity_hash, created_at) VALUES (?, ?, ?) ON CONFLICT (identity_hash) DO NOTHING RETURNING id',
  )
    .bind(id, identityHash, now)
    .first<{ id: string }>();
  if (inserted === null) return null;
  const sessionToken = deps.random.token();
  const expiresAt = addMs(now, SESSION_MS);
  await deps.reviewers.createReviewerSession(await deps.hash(sessionToken), id, now, expiresAt);
  return { token: sessionToken, expiresAt };
}
