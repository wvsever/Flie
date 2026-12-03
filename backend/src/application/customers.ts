/**
 * Customers who follow their own projects (BC18, ADR 0029): the office's records, invitations
 * and project access, and the customer's own sign-in and session. A customer is never a member:
 * staff use cases never see a customer session, and customer use cases take the customer from
 * the session only, never from a request body.
 */
import {
  accessHasEnded,
  accessRangeProblem,
  customerInvitationUsable,
  validCustomerEmail,
  validCustomerName,
  type Customer,
  type CustomerInvitation,
} from '../domain/customers';
import type { LocalDate } from '../domain/dates';
import { INVITATION_LIFETIME_MS, SESSION_LIFETIME_MS, addMs } from '../domain/lifetimes';
import { hasPermission } from '../domain/roles';
import type {
  CustomerAccessView,
  CustomerActor,
  CustomerPatch,
  CustomerProject,
  CustomerStore,
  CustomerView,
} from './customer-ports';
import {
  completeMemberSignIn,
  verifyOidcCallback,
  type IdentityDeps,
  type IssuedSession,
  type OidcProviders,
} from './identity';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface CustomerDeps extends IdentityDeps {
  readonly customers: CustomerStore;
  /** Today's local date in the company's time zone. */
  readonly today: () => Promise<LocalDate>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function authorize(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'customers:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

function asBody(raw: unknown): Record<string, unknown> {
  return typeof raw === 'object' && raw !== null && !Array.isArray(raw)
    ? (raw as Record<string, unknown>)
    : {};
}

function expectedVersionOf(body: Record<string, unknown>): number | null {
  const version = body['expectedVersion'];
  return Number.isSafeInteger(version) && (version as number) > 0 ? (version as number) : null;
}

const invalid = <T>(field: string, reason: string): Result<T> =>
  fail({ kind: 'invalid', field, reason });

async function viewOf(deps: CustomerDeps, id: string): Promise<Result<CustomerView>> {
  const view = await deps.customers.getCustomerView(id, deps.clock.now());
  return view === null ? fail({ kind: 'not-found' }) : ok(view);
}

// ---- The office's records ----------------------------------------------------------------

export async function listCustomers(
  deps: CustomerDeps,
  actor: Actor | null,
): Promise<Result<CustomerView[]>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  return ok(await deps.customers.listCustomers(deps.clock.now()));
}

/** Creates a customer under a client-chosen id; the same id and body again returns the same. */
export async function createCustomer(
  deps: CustomerDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<CustomerView>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id)) return invalid('id', 'uuid');
  if (!validCustomerName(body['displayName'])) return invalid('displayName', 'length');
  if (!validCustomerEmail(body['email'])) return invalid('email', 'format');
  const displayName = body['displayName'].trim();
  const email = body['email'].trim();

  const existing = await deps.customers.getCustomer(id);
  if (existing !== null) {
    return existing.displayName === displayName && existing.email === email
      ? viewOf(deps, id)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  const customer: Customer = {
    id,
    displayName,
    email,
    state: 'active',
    signedIn: false,
    erased: false,
    version: 1,
  };
  const created = await deps.customers.createCustomer(
    allowed.value.userId,
    customer,
    deps.clock.now(),
  );
  if (created === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return viewOf(deps, id);
}

export async function updateCustomer(
  deps: CustomerDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<CustomerView>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = expectedVersionOf(body);
  if (version === null) return invalid('expectedVersion', 'required');
  const patch: { -readonly [K in keyof CustomerPatch]: CustomerPatch[K] } = {};
  if (body['displayName'] !== undefined) {
    if (!validCustomerName(body['displayName'])) return invalid('displayName', 'length');
    patch.displayName = body['displayName'].trim();
  }
  if (body['email'] !== undefined) {
    if (!validCustomerEmail(body['email'])) return invalid('email', 'format');
    patch.email = body['email'].trim();
  }
  const target = await deps.customers.getCustomer(id);
  if (target === null) return fail({ kind: 'not-found' });
  if (target.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (target.state !== 'active') return fail({ kind: 'conflict', reason: 'customer-deactivated' });
  const changed = await deps.customers.updateCustomer(
    allowed.value.userId,
    id,
    patch,
    version,
    deps.clock.now(),
  );
  if (!changed) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return viewOf(deps, id);
}

/** Deactivates a customer and, in the same batch, revokes its sessions and pending invitations. */
export async function deactivateCustomer(
  deps: CustomerDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<CustomerView>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const version = expectedVersionOf(asBody(raw));
  if (version === null) return invalid('expectedVersion', 'required');
  const target = await deps.customers.getCustomer(id);
  if (target === null) return fail({ kind: 'not-found' });
  if (target.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (target.state !== 'active') return fail({ kind: 'conflict', reason: 'customer-deactivated' });
  const changed = await deps.customers.deactivateCustomer(
    allowed.value.userId,
    id,
    version,
    deps.clock.now(),
  );
  if (!changed) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return viewOf(deps, id);
}

// ---- Invitations -------------------------------------------------------------------------

export interface IssuedCustomerInvitation {
  readonly invitationId: string;
  /** Returned once; only its hash is stored. */
  readonly token: string;
  readonly expiresAt: string;
}

/** A new invitation link for an active customer; an earlier pending one stops working. */
export async function inviteCustomer(
  deps: CustomerDeps,
  actor: Actor | null,
  customerId: string,
): Promise<Result<IssuedCustomerInvitation>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const customer = await deps.customers.getCustomer(customerId);
  if (customer === null) return fail({ kind: 'not-found' });
  if (customer.state !== 'active')
    return fail({ kind: 'conflict', reason: 'customer-deactivated' });
  const now = deps.clock.now();
  const token = deps.random.token();
  const invitation: CustomerInvitation = {
    id: deps.random.uuid(),
    customerId,
    state: 'pending',
    expiresAt: addMs(now, INVITATION_LIFETIME_MS),
    createdAt: now,
  };
  await deps.customers.createCustomerInvitation(
    allowed.value.userId,
    invitation,
    await deps.hash(token),
  );
  return ok({ invitationId: invitation.id, token, expiresAt: invitation.expiresAt });
}

export async function revokeCustomerInvitation(
  deps: CustomerDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<null>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const invitation = await deps.customers.getCustomerInvitation(id);
  if (invitation === null) return fail({ kind: 'not-found' });
  if (!customerInvitationUsable(invitation, deps.clock.now()))
    return fail({ kind: 'conflict', reason: 'invitation-not-pending' });
  const revoked = await deps.customers.revokeCustomerInvitation(
    allowed.value.userId,
    id,
    deps.clock.now(),
  );
  return revoked ? ok(null) : fail({ kind: 'conflict', reason: 'invitation-not-pending' });
}

/** The usable invitation behind a link token, for an active customer; null otherwise. */
async function usableInvitation(
  deps: CustomerDeps,
  token: string,
): Promise<{ invitation: CustomerInvitation; customer: Customer } | null> {
  if (token.length < 32 || token.length > 128) return null;
  const invitation = await deps.customers.findCustomerInvitationByTokenHash(await deps.hash(token));
  if (invitation === null || !customerInvitationUsable(invitation, deps.clock.now())) return null;
  const customer = await deps.customers.getCustomer(invitation.customerId);
  if (customer === null || customer.state !== 'active') return null;
  return { invitation, customer };
}

/** Public preview of a customer invitation link: only the name it was made for and its expiry. */
export async function previewCustomerInvitation(
  deps: CustomerDeps,
  token: string,
): Promise<Result<{ displayName: string; expiresAt: string }>> {
  const usable = await usableInvitation(deps, token);
  if (usable === null) return fail({ kind: 'not-found' });
  return ok({ displayName: usable.customer.displayName, expiresAt: usable.invitation.expiresAt });
}

/** The invitation id a sign-in attempt may carry, or a conflict when the link is unusable. */
export async function customerInvitationForSignIn(
  deps: CustomerDeps,
  token: string,
): Promise<Result<string>> {
  const usable = await usableInvitation(deps, token);
  return usable === null
    ? fail({ kind: 'conflict', reason: 'invitation-unusable' })
    : ok(usable.invitation.id);
}

// ---- Project access ----------------------------------------------------------------------

/** Lets a customer see a project from a date, under a client-chosen id (idempotent). */
export async function grantProjectAccess(
  deps: CustomerDeps,
  actor: Actor | null,
  customerId: string,
  raw: unknown,
): Promise<Result<CustomerAccessView>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id)) return invalid('id', 'uuid');
  const projectId = body['projectId'];
  if (typeof projectId !== 'string' || !UUID.test(projectId)) return invalid('projectId', 'uuid');
  const startsOn = body['startsOn'];
  const endsOn = body['endsOn'] ?? null;
  const problem = accessRangeProblem(startsOn, endsOn);
  if (problem !== null) return invalid(problem, 'date');
  const range = { startsOn: startsOn as LocalDate, endsOn: endsOn as LocalDate | null };

  const customer = await deps.customers.getCustomer(customerId);
  if (customer === null) return fail({ kind: 'not-found' });
  const existing = await deps.customers.getAccess(id);
  if (existing !== null) {
    const same =
      existing.customerId === customerId &&
      existing.projectId === projectId &&
      existing.startsOn === range.startsOn &&
      existing.endsOn === range.endsOn;
    return same ? ok(existing) : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  if (customer.erased) return fail({ kind: 'conflict', reason: 'already-erased' });
  // Giving a deactivated customer access that runs today or later makes them active again: the
  // office's way back after access ended (ADR 0029 amendment). Access only in the past does not.
  const reactivate = customer.state !== 'active';
  if (reactivate && range.endsOn !== null && range.endsOn < (await deps.today()))
    return fail({ kind: 'conflict', reason: 'customer-deactivated' });
  const projectState = await deps.customers.getProjectState(projectId);
  if (projectState === null) return invalid('projectId', 'unknown');
  if (projectState !== 'active') return fail({ kind: 'conflict', reason: 'project-archived' });

  const created = await deps.customers.grantAccess(
    allowed.value.userId,
    { id, customerId, projectId, ...range, version: 1 },
    deps.clock.now(),
    reactivate,
  );
  if (created === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (created === 'customer-inactive')
    return fail({ kind: 'conflict', reason: 'customer-deactivated' });
  const stored = await deps.customers.getAccess(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(stored);
}

/** Sets or clears the last day a customer may see a project. */
export async function changeAccessEnd(
  deps: CustomerDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<CustomerAccessView>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = expectedVersionOf(body);
  if (version === null) return invalid('expectedVersion', 'required');
  if (!('endsOn' in body)) return invalid('endsOn', 'required');
  const endsOn = body['endsOn'];
  const access = await deps.customers.getAccess(id);
  if (access === null) return fail({ kind: 'not-found' });
  const problem = accessRangeProblem(access.startsOn, endsOn);
  if (problem !== null) return invalid('endsOn', 'date');
  if (access.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const changed = await deps.customers.changeAccessEnd(
    allowed.value.userId,
    id,
    endsOn as LocalDate | null,
    version,
    deps.clock.now(),
  );
  if (!changed) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const stored = await deps.customers.getAccess(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(stored);
}

// ---- Sign-in and the customer's own session ----------------------------------------------

export async function authenticateCustomer(
  deps: CustomerDeps,
  sessionToken: string | null,
): Promise<CustomerActor | null> {
  if (sessionToken === null || sessionToken.length < 32 || sessionToken.length > 128) return null;
  return deps.customers.findCustomerActor(await deps.hash(sessionToken), deps.clock.now());
}

async function issueCustomerSession(
  deps: CustomerDeps,
  customerId: string,
): Promise<IssuedSession> {
  const token = deps.random.token();
  const now = deps.clock.now();
  const expiresAt = addMs(now, SESSION_LIFETIME_MS);
  await deps.customers.createCustomerSession(await deps.hash(token), customerId, now, expiresAt);
  return { token, expiresAt };
}

export interface SignedIn {
  /** Which kind of session was issued: the app opens the staff app or the customer app. */
  readonly principal: 'member' | 'customer';
  readonly session: IssuedSession;
}

/**
 * Completes provider sign-in for members and customers alike. An attempt from a customer
 * invitation binds the identity to that customer; otherwise a member's identity signs in as a
 * member, a customer's as a customer, and an unknown one only with a member invitation. One
 * identity never belongs to both a member and a customer.
 */
export async function completeSignIn(
  deps: CustomerDeps,
  providers: OidcProviders,
  callbackUrl: URL,
  redirectUri: string,
): Promise<Result<SignedIn>> {
  const verified = await verifyOidcCallback(deps, providers, callbackUrl, redirectUri);
  if (!verified.ok) return verified;
  const identity = verified.value;
  const { issuer, subject } = identity;

  if (identity.customerInvitationId !== null) {
    const invitation = await deps.customers.getCustomerInvitation(identity.customerInvitationId);
    if (invitation === null) return fail({ kind: 'conflict', reason: 'invitation-unusable' });
    if ((await deps.store.findMemberByIdentity(issuer, subject)) !== null)
      return fail({ kind: 'conflict', reason: 'identity-in-use' });
    const holder = await deps.customers.findCustomerByIdentity(issuer, subject);
    if (holder !== null && holder.id !== invitation.customerId)
      return fail({ kind: 'conflict', reason: 'identity-in-use' });
    const customer = await deps.customers.acceptCustomerInvitation(
      invitation.id,
      issuer,
      subject,
      deps.clock.now(),
    );
    if (customer === null) return fail({ kind: 'conflict', reason: 'invitation-unusable' });
    return ok({ principal: 'customer', session: await issueCustomerSession(deps, customer.id) });
  }

  if ((await deps.store.findMemberByIdentity(issuer, subject)) === null) {
    const customer = await deps.customers.findCustomerByIdentity(issuer, subject);
    if (customer !== null) {
      if (identity.invitationId !== null)
        return fail({ kind: 'conflict', reason: 'identity-in-use' });
      if (customer.state !== 'active') return fail({ kind: 'forbidden' });
      return ok({ principal: 'customer', session: await issueCustomerSession(deps, customer.id) });
    }
  }
  const member = await completeMemberSignIn(deps, identity);
  return member.ok ? ok({ principal: 'member', session: member.value }) : member;
}

/** Local development only; the HTTP layer enforces the loopback and configuration gate. */
export async function developmentCustomerSignIn(
  deps: CustomerDeps,
  customerId: string,
): Promise<Result<IssuedSession>> {
  const customer = await deps.customers.getCustomer(customerId);
  if (customer === null) return fail({ kind: 'not-found' });
  if (customer.state !== 'active') return fail({ kind: 'forbidden' });
  return ok(await issueCustomerSession(deps, customer.id));
}

export async function customerSignOut(deps: CustomerDeps, customer: CustomerActor): Promise<void> {
  await deps.customers.revokeCustomerSession(customer.sessionHash, deps.clock.now());
}

/** The projects a signed-in customer may see today. */
export async function myProjects(
  deps: CustomerDeps,
  customer: CustomerActor | null,
): Promise<Result<CustomerProject[]>> {
  if (customer === null) return fail({ kind: 'unauthenticated' });
  return ok(await deps.customers.listVisibleProjects(customer.customerId, await deps.today()));
}

// ---- The nightly run ---------------------------------------------------------------------

/** Customers looked at per night; a larger backlog is worked through over several nights. */
export const CUSTOMERS_PER_NIGHT = 50;

/**
 * Deactivates every active customer whose access has ended (ADR 0029, "Ending access"): no
 * access covering today or later on an active project, after having had access or after the
 * grace period for a new customer. Each is a system action, audited without a member, with its
 * sessions and pending invitations revoked in the same batch. Safe to repeat.
 */
export async function deactivateCustomersWithoutAccess(
  deps: Pick<CustomerDeps, 'customers' | 'clock' | 'today'>,
  limit = CUSTOMERS_PER_NIGHT,
): Promise<number> {
  const today = await deps.today();
  const now = deps.clock.now();
  let deactivated = 0;
  for (const candidate of await deps.customers.customersWithoutAccess(today, limit)) {
    if (!accessHasEnded(candidate, today, now)) continue;
    if (await deps.customers.deactivateWithoutAccess(candidate.id, today, now)) deactivated += 1;
  }
  return deactivated;
}
