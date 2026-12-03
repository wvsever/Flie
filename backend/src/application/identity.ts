import { isLocale, isTimeZone, type CompanySettings } from '../domain/company';
import {
  canAccept,
  canRevoke,
  invitationStatus,
  type Invitation,
  type InvitationStatus,
} from '../domain/invitations';
import {
  AUTH_FLOW_LIFETIME_MS,
  INVITATION_LIFETIME_MS,
  SESSION_LIFETIME_MS,
  addMs,
  isExpired,
} from '../domain/lifetimes';
import {
  checkDeactivation,
  checkReactivation,
  checkRoleChange,
  SETUP_MEMBER_ID,
  validDisplayName,
  type Member,
} from '../domain/members';
import { hasPermission, isRole, type Permission, type Role } from '../domain/roles';
import type {
  Actor,
  Clock,
  CompanyPatch,
  IdentityStore,
  OidcProvider,
  Random,
  TokenHasher,
} from './identity-ports';
import { fail, ok, type Result } from './result';

export interface IdentityDeps {
  readonly store: IdentityStore;
  readonly clock: Clock;
  readonly random: Random;
  readonly hash: TokenHasher;
}

export interface IssuedSession {
  readonly token: string;
  readonly expiresAt: string;
}

export interface InvitationView {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
  readonly status: InvitationStatus;
  readonly expiresAt: string;
  readonly createdAt: string;
}

function authorize(actor: Actor | null, permission: Permission): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, permission)) return fail({ kind: 'forbidden' });
  return ok(actor);
}

export async function authenticate(
  deps: IdentityDeps,
  sessionToken: string | null,
): Promise<Actor | null> {
  if (sessionToken === null || sessionToken.length < 32 || sessionToken.length > 128) return null;
  return deps.store.findActor(await deps.hash(sessionToken), deps.clock.now());
}

async function issueSession(deps: IdentityDeps, userId: string): Promise<IssuedSession> {
  const token = deps.random.token();
  const now = deps.clock.now();
  const expiresAt = addMs(now, SESSION_LIFETIME_MS);
  await deps.store.createSession(await deps.hash(token), userId, now, expiresAt);
  return { token, expiresAt };
}

export async function signOut(deps: IdentityDeps, actor: Actor | null): Promise<void> {
  if (actor !== null) await deps.store.revokeSession(actor.sessionHash, deps.clock.now());
}

/** Local development only; the HTTP layer enforces the loopback and configuration gate. */
export async function developmentSignIn(
  deps: IdentityDeps,
  userId: string,
): Promise<Result<IssuedSession>> {
  const member = await deps.store.getMember(userId);
  if (member === null) return fail({ kind: 'not-found' });
  if (member.status !== 'active') return fail({ kind: 'forbidden' });
  return ok(await issueSession(deps, member.id));
}

/** Finds the adapter for a configured provider id; null when that provider is not offered. */
export type OidcProviders = (providerId: string) => OidcProvider | null;

export async function beginOidcSignIn(
  deps: IdentityDeps,
  providers: OidcProviders,
  providerId: string,
  redirectUri: string,
  invitationToken: string | null,
  /** A customer invitation the caller already found usable (BC18); never with a member's. */
  customerInvitationId: string | null = null,
): Promise<Result<URL>> {
  const oidc = providers(providerId);
  if (oidc === null) return fail({ kind: 'invalid', field: 'provider', reason: 'unknown' });
  if (invitationToken !== null && customerInvitationId !== null)
    return fail({ kind: 'invalid', field: 'invitationToken', reason: 'one-invitation' });
  let invitationId: string | null = null;
  if (invitationToken !== null) {
    const invitation = await deps.store.findInvitationByTokenHash(await deps.hash(invitationToken));
    if (invitation === null || !canAccept(invitation, deps.clock.now())) {
      return fail({ kind: 'conflict', reason: 'invitation-unusable' });
    }
    invitationId = invitation.id;
  }
  const state = deps.random.token();
  const nonce = deps.random.token();
  const codeVerifier = deps.random.token();
  await deps.store.saveAuthFlow({
    stateHash: await deps.hash(state),
    providerId,
    codeVerifier,
    nonce,
    invitationId,
    customerInvitationId,
    expiresAt: addMs(deps.clock.now(), AUTH_FLOW_LIFETIME_MS),
  });
  return ok(await oidc.authorizationUrl({ redirectUri, state, nonce, codeVerifier }));
}

/** The provider identity behind a valid callback, and the invitation its attempt carried. */
export interface VerifiedCallback {
  readonly issuer: string;
  readonly subject: string;
  readonly invitationId: string | null;
  /** The customer invitation the attempt carried (BC18). */
  readonly customerInvitationId: string | null;
}

/**
 * Validates a provider callback: the single-use state, the provider the attempt started with,
 * and the ID token (through the adapter). Shared by member sign-in and demo reviewer sign-in.
 */
export async function verifyOidcCallback(
  deps: IdentityDeps,
  providers: OidcProviders,
  callbackUrl: URL,
  redirectUri: string,
): Promise<Result<VerifiedCallback>> {
  const state = callbackUrl.searchParams.get('state');
  if (state === null || state.length > 128)
    return fail({ kind: 'invalid', field: 'state', reason: 'missing' });
  const flow = await deps.store.takeAuthFlow(await deps.hash(state));
  if (flow === null || isExpired(flow.expiresAt, deps.clock.now())) {
    return fail({ kind: 'conflict', reason: 'sign-in-expired' });
  }
  // Complete only with the provider the attempt started with, never one named by the callback.
  const oidc = providers(flow.providerId);
  if (oidc === null) return fail({ kind: 'conflict', reason: 'sign-in-expired' });

  try {
    const identity = await oidc.completeSignIn({
      callbackUrl,
      redirectUri,
      state,
      nonce: flow.nonce,
      codeVerifier: flow.codeVerifier,
    });
    return ok({
      ...identity,
      invitationId: flow.invitationId,
      customerInvitationId: flow.customerInvitationId,
    });
  } catch {
    return fail({ kind: 'unauthenticated' });
  }
}

export async function completeOidcSignIn(
  deps: IdentityDeps,
  providers: OidcProviders,
  callbackUrl: URL,
  redirectUri: string,
): Promise<Result<IssuedSession>> {
  const verified = await verifyOidcCallback(deps, providers, callbackUrl, redirectUri);
  if (!verified.ok) return verified;
  return completeMemberSignIn(deps, verified.value);
}

/**
 * Signs a verified identity in as a member: a returning member, or one accepting a member
 * invitation. An attempt that carried a customer invitation is never a member's.
 */
export async function completeMemberSignIn(
  deps: IdentityDeps,
  identity: VerifiedCallback,
): Promise<Result<IssuedSession>> {
  if (identity.customerInvitationId !== null) return fail({ kind: 'forbidden' });
  const existing = await deps.store.findMemberByIdentity(identity.issuer, identity.subject);
  if (existing !== null) {
    if (existing.status !== 'active') return fail({ kind: 'forbidden' });
    return ok(await issueSession(deps, existing.id));
  }
  if (identity.invitationId === null) return fail({ kind: 'forbidden' });

  const member = await deps.store.acceptInvitation(
    identity.invitationId,
    identity.issuer,
    identity.subject,
    deps.random.uuid(),
    deps.clock.now(),
  );
  if (member === null) return fail({ kind: 'conflict', reason: 'invitation-unusable' });
  return ok(await issueSession(deps, member.id));
}

// ---- Members -------------------------------------------------------------

export async function listMembers(
  deps: IdentityDeps,
  actor: Actor | null,
): Promise<Result<Member[]>> {
  const allowed = authorize(actor, 'members:list');
  if (!allowed.ok) return allowed;
  return ok(await deps.store.listMembers());
}

export async function changeMemberRole(
  deps: IdentityDeps,
  actor: Actor | null,
  memberId: string,
  body: unknown,
): Promise<Result<Member>> {
  const allowed = authorize(actor, 'members:manage');
  if (!allowed.ok) return allowed;
  const input = body as { role?: unknown; version?: unknown } | null;
  if (!isRole(input?.role)) return fail({ kind: 'invalid', field: 'role', reason: 'unknown-role' });
  if (!Number.isSafeInteger(input.version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });

  const target = await deps.store.getMember(memberId);
  if (target === null) return fail({ kind: 'not-found' });
  if (target.erased === true) return fail({ kind: 'conflict', reason: 'erased' });
  if (target.id === SETUP_MEMBER_ID) return fail({ kind: 'conflict', reason: 'setup-record' });
  if (target.version !== input.version)
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const violation = checkRoleChange(
    allowed.value.userId,
    target,
    input.role,
    await deps.store.countActiveAdmins(),
  );
  if (violation !== null) return fail({ kind: 'conflict', reason: violation });

  const changed = await deps.store.changeRole(
    allowed.value.userId,
    memberId,
    input.role,
    target.version,
    deps.clock.now(),
  );
  if (!changed) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return ok({ ...target, role: input.role, version: target.version + 1 });
}

export async function setMemberActive(
  deps: IdentityDeps,
  actor: Actor | null,
  memberId: string,
  active: boolean,
  body: unknown,
): Promise<Result<Member>> {
  const allowed = authorize(actor, 'members:manage');
  if (!allowed.ok) return allowed;
  const version = (body as { version?: unknown } | null)?.version;
  if (!Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });

  const target = await deps.store.getMember(memberId);
  if (target === null) return fail({ kind: 'not-found' });
  if (target.erased === true) return fail({ kind: 'conflict', reason: 'erased' });
  if (target.id === SETUP_MEMBER_ID) return fail({ kind: 'conflict', reason: 'setup-record' });
  if (target.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const violation = active
    ? checkReactivation(target)
    : checkDeactivation(allowed.value.userId, target, await deps.store.countActiveAdmins());
  if (violation !== null) return fail({ kind: 'conflict', reason: violation });

  const status = active ? 'active' : 'deactivated';
  const changed = await deps.store.setStatus(
    allowed.value.userId,
    memberId,
    status,
    target.version,
    deps.clock.now(),
  );
  if (!changed) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return ok({ ...target, status, version: target.version + 1 });
}

// ---- Invitations ---------------------------------------------------------

function toView(invitation: Invitation, now: string): InvitationView {
  return {
    id: invitation.id,
    displayName: invitation.displayName,
    role: invitation.role,
    status: invitationStatus(invitation, now),
    expiresAt: invitation.expiresAt,
    createdAt: invitation.createdAt,
  };
}

export async function createInvitation(
  deps: IdentityDeps,
  actor: Actor | null,
  body: unknown,
): Promise<Result<{ invitation: InvitationView; token: string }>> {
  const allowed = authorize(actor, 'invitations:manage');
  if (!allowed.ok) return allowed;
  const input = body as { displayName?: unknown; role?: unknown } | null;
  if (!validDisplayName(input?.displayName))
    return fail({ kind: 'invalid', field: 'displayName', reason: 'length' });
  if (!isRole(input.role)) return fail({ kind: 'invalid', field: 'role', reason: 'unknown-role' });

  const now = deps.clock.now();
  const token = deps.random.token();
  const invitation = {
    id: deps.random.uuid(),
    displayName: input.displayName.trim(),
    role: input.role,
    state: 'pending' as const,
    expiresAt: addMs(now, INVITATION_LIFETIME_MS),
    createdAt: now,
  };
  await deps.store.createInvitation(allowed.value.userId, invitation, await deps.hash(token));
  return ok({ invitation: toView(invitation, now), token });
}

export async function listInvitations(
  deps: IdentityDeps,
  actor: Actor | null,
): Promise<Result<InvitationView[]>> {
  const allowed = authorize(actor, 'invitations:manage');
  if (!allowed.ok) return allowed;
  const now = deps.clock.now();
  return ok((await deps.store.listInvitations()).map((invitation) => toView(invitation, now)));
}

export async function revokeInvitation(
  deps: IdentityDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<null>> {
  const allowed = authorize(actor, 'invitations:manage');
  if (!allowed.ok) return allowed;
  const invitation = await deps.store.getInvitation(id);
  if (invitation === null) return fail({ kind: 'not-found' });
  if (!canRevoke(invitation, deps.clock.now()))
    return fail({ kind: 'conflict', reason: 'invitation-not-pending' });
  const revoked = await deps.store.revokeInvitation(allowed.value.userId, id, deps.clock.now());
  return revoked ? ok(null) : fail({ kind: 'conflict', reason: 'invitation-not-pending' });
}

/** Public preview of an invitation link: only what the invitee needs to recognise it. */
export async function previewInvitation(
  deps: IdentityDeps,
  token: string,
): Promise<Result<{ displayName: string; role: Role; status: InvitationStatus }>> {
  if (token.length < 32 || token.length > 128) return fail({ kind: 'not-found' });
  const invitation = await deps.store.findInvitationByTokenHash(await deps.hash(token));
  if (invitation === null) return fail({ kind: 'not-found' });
  return ok({
    displayName: invitation.displayName,
    role: invitation.role,
    status: invitationStatus(invitation, deps.clock.now()),
  });
}

// ---- Company settings ----------------------------------------------------

export async function getCompany(deps: IdentityDeps): Promise<Result<CompanySettings>> {
  const company = await deps.store.getCompany();
  return company === null
    ? fail({ kind: 'unavailable', reason: 'company-not-configured' })
    : ok(company);
}

export async function updateCompany(
  deps: IdentityDeps,
  actor: Actor | null,
  body: unknown,
): Promise<Result<CompanySettings>> {
  const allowed = authorize(actor, 'company:update');
  if (!allowed.ok) return allowed;
  const input = (body ?? {}) as Record<string, unknown>;
  const version = input['version'];
  if (!Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });

  const patch: { -readonly [K in keyof CompanyPatch]: CompanyPatch[K] } = {};
  if (input['displayName'] !== undefined) {
    if (!validDisplayName(input['displayName']))
      return fail({ kind: 'invalid', field: 'displayName', reason: 'length' });
    patch.displayName = input['displayName'].trim();
  }
  if (input['locale'] !== undefined) {
    if (!isLocale(input['locale']))
      return fail({ kind: 'invalid', field: 'locale', reason: 'unsupported' });
    patch.locale = input['locale'];
  }
  if (input['timezone'] !== undefined) {
    if (!isTimeZone(input['timezone']))
      return fail({ kind: 'invalid', field: 'timezone', reason: 'unknown-zone' });
    patch.timezone = input['timezone'];
  }

  const updated = await deps.store.updateCompany(
    allowed.value.userId,
    patch,
    version as number,
    deps.clock.now(),
  );
  if (!updated) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return getCompany(deps);
}
