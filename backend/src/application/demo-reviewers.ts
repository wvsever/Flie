/**
 * Authenticated shared demo (DEMO-AUTH, ADR 0016 amendment). A reviewer signs in with a real
 * identity provider and is never a company member. They then select one of the demo company's
 * active synthetic members, whose current role and assignments come from D1, and every
 * business rule applies to that member exactly as for a real one. The HTTP layer enforces that
 * these use cases run only on an authenticated demo installation.
 */
import { DEMO_SESSION_LIFETIME_MS, addMs } from '../domain/lifetimes';
import type { Role } from '../domain/roles';
import {
  verifyOidcCallback,
  type IdentityDeps,
  type IssuedSession,
  type OidcProviders,
} from './identity';
import type { ReviewerSession, ReviewerStore } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface ReviewerDeps extends IdentityDeps {
  readonly reviewers: ReviewerStore;
}

export interface Persona {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
}

export interface PersonaSelection {
  readonly persona: Persona;
  readonly personaVersion: number;
}

/** Conflict reason when a request was made for a persona the session no longer acts as. */
export const PERSONA_CHANGED = 'persona-changed';

export async function authenticateReviewer(
  deps: ReviewerDeps,
  sessionToken: string | null,
): Promise<ReviewerSession | null> {
  if (sessionToken === null || sessionToken.length < 32 || sessionToken.length > 128) return null;
  return deps.reviewers.findReviewerSession(await deps.hash(sessionToken), deps.clock.now());
}

async function issueReviewerSession(
  deps: ReviewerDeps,
  identityHash: string,
): Promise<IssuedSession> {
  const now = deps.clock.now();
  const reviewerId = await deps.reviewers.reviewerFor(identityHash, deps.random.uuid(), now);
  const token = deps.random.token();
  const expiresAt = addMs(now, DEMO_SESSION_LIFETIME_MS);
  await deps.reviewers.createReviewerSession(await deps.hash(token), reviewerId, now, expiresAt);
  return { token, expiresAt };
}

/**
 * Completes provider sign-in for a reviewer. Any valid identity from a configured provider is
 * accepted, without an invitation, and only a hash of its issuer and subject is kept. An
 * attempt that carried an invitation is refused: a demo has no invitations.
 */
export async function completeReviewerSignIn(
  deps: ReviewerDeps,
  providers: OidcProviders,
  callbackUrl: URL,
  redirectUri: string,
): Promise<Result<IssuedSession>> {
  const verified = await verifyOidcCallback(deps, providers, callbackUrl, redirectUri);
  if (!verified.ok) return verified;
  const { issuer, subject, invitationId, customerInvitationId } = verified.value;
  if (invitationId !== null || customerInvitationId !== null) return fail({ kind: 'forbidden' });
  // A NUL cannot occur in a URL or a subject, so the pair cannot be confused with another.
  return ok(await issueReviewerSession(deps, await deps.hash(`${issuer}\u0000${subject}`)));
}

/**
 * Local development only: a fresh reviewer without a provider, so the persona flow can be
 * tried and tested on a loopback host. The HTTP layer enforces the loopback and flag gate.
 */
export async function developmentReviewerSignIn(deps: ReviewerDeps): Promise<IssuedSession> {
  return issueReviewerSession(deps, await deps.hash(`development\u0000${deps.random.uuid()}`));
}

/** The active synthetic members a reviewer may act as, in the order they were added. */
export async function listPersonas(
  deps: ReviewerDeps,
  reviewer: ReviewerSession | null,
): Promise<Result<readonly Persona[]>> {
  if (reviewer === null) return fail({ kind: 'unauthenticated' });
  const members = await deps.store.listMembers('joined');
  return ok(
    members
      .filter((member) => member.status === 'active' && member.erased !== true)
      .map(({ id, displayName, role }) => ({ id, displayName, role })),
  );
}

/**
 * Makes the reviewer's session act as an active synthetic member. Only the member id comes
 * from the request; the role is read from D1. `expectedVersion` is the persona version the tab
 * last saw, so a stale tab cannot switch over another tab's newer choice unnoticed.
 */
export async function selectPersona(
  deps: ReviewerDeps,
  reviewer: ReviewerSession | null,
  body: unknown,
): Promise<Result<PersonaSelection>> {
  if (reviewer === null) return fail({ kind: 'unauthenticated' });
  const input = (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>;
  const userId = input['userId'];
  const expectedVersion = input['expectedVersion'];
  if (typeof userId !== 'string' || userId.length === 0 || userId.length > 64)
    return fail({ kind: 'invalid', field: 'userId', reason: 'required' });
  if (
    typeof expectedVersion !== 'number' ||
    !Number.isSafeInteger(expectedVersion) ||
    expectedVersion < 0
  )
    return fail({ kind: 'invalid', field: 'expectedVersion', reason: 'required' });

  const member = await deps.store.getMember(userId);
  if (member === null || member.erased === true) return fail({ kind: 'not-found' });
  if (member.status !== 'active') return fail({ kind: 'forbidden' });

  const version = await deps.reviewers.selectPersona(
    reviewer.sessionHash,
    member.id,
    expectedVersion,
    deps.clock.now(),
  );
  if (version === null) return fail({ kind: 'conflict', reason: PERSONA_CHANGED });
  return ok({
    persona: { id: member.id, displayName: member.displayName, role: member.role },
    personaVersion: version,
  });
}

export async function signOutReviewer(
  deps: ReviewerDeps,
  reviewer: ReviewerSession | null,
): Promise<void> {
  if (reviewer !== null)
    await deps.reviewers.revokeReviewerSession(reviewer.sessionHash, deps.clock.now());
}
