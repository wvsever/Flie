import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  completeSignIn,
  createCustomer,
  customerInvitationForSignIn,
  deactivateCustomer,
  inviteCustomer,
  type CustomerDeps,
} from '../../src/application/customers';
import { beginOidcSignIn, createInvitation } from '../../src/application/identity';
import { completeReviewerSignIn } from '../../src/application/demo-reviewers';
import { DEFAULT_PROVIDER_ID } from '../../src/domain/sign-in-providers';
import { D1ReviewerStore } from '../../src/worker/adapters/d1-reviewer-store';
import { D1IdentityStore } from '../../src/worker/adapters/d1-identity-store';
import { customerDeps } from '../../src/worker/customer-auth';
import { sha256Hex, webRandom } from '../../src/worker/tokens';
import { DEMO, resetDatabase } from '../support/api';
import { SYNTHETIC_ISSUER, SYNTHETIC_REDIRECT, syntheticProvider } from '../support/synthetic-oidc';

beforeEach(resetDatabase);

function deps(): CustomerDeps {
  return customerDeps(env.DB, {
    store: new D1IdentityStore(env.DB),
    clock: { now: () => new Date().toISOString() },
    random: webRandom,
    hash: sha256Hex,
  });
}

const adminActor = {
  userId: DEMO.admin,
  displayName: 'Alex Admin (demo)',
  role: 'admin' as const,
  sessionHash: 'test',
};

async function newCustomer(displayName = 'Jo Homeowner (demo)'): Promise<string> {
  const id = crypto.randomUUID();
  const result = await createCustomer(deps(), adminActor, {
    id,
    displayName,
    email: 'jo@example.invalid',
  });
  if (!result.ok) throw new Error('create failed');
  return id;
}

async function customerToken(customerId: string): Promise<string> {
  const result = await inviteCustomer(deps(), adminActor, customerId);
  if (!result.ok) throw new Error('invite failed');
  return result.value.token;
}

type Idp = Awaited<ReturnType<typeof syntheticProvider>>;

/** Starts sign-in as the app does for a customer link, then completes it at the provider. */
async function signInWithCustomerLink(idp: Idp, token: string) {
  const usable = await customerInvitationForSignIn(deps(), token);
  if (!usable.ok) return usable;
  const begin = await beginOidcSignIn(
    deps(),
    idp.providers,
    DEFAULT_PROVIDER_ID,
    SYNTHETIC_REDIRECT,
    null,
    usable.value,
  );
  if (!begin.ok) return begin;
  return completeSignIn(deps(), idp.providers, idp.approve(begin.value), SYNTHETIC_REDIRECT);
}

async function signInPlain(idp: Idp, memberInvitationToken: string | null = null) {
  const begin = await beginOidcSignIn(
    deps(),
    idp.providers,
    DEFAULT_PROVIDER_ID,
    SYNTHETIC_REDIRECT,
    memberInvitationToken,
  );
  if (!begin.ok) throw new Error('begin failed');
  return completeSignIn(deps(), idp.providers, idp.approve(begin.value), SYNTHETIC_REDIRECT);
}

async function customerSessions(customerId: string): Promise<number> {
  const row = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM customer_sessions WHERE customer_id = ?',
  )
    .bind(customerId)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

describe('customer sign-in through the provider (BC18)', () => {
  it('accepts a customer invitation, binds the identity and issues a customer session', async () => {
    const idp = await syntheticProvider();
    idp.setSubject('customer-subject-1');
    const customerId = await newCustomer();
    const result = await signInWithCustomerLink(idp, await customerToken(customerId));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.principal).toBe('customer');
    const row = await env.DB.prepare('SELECT oidc_issuer, oidc_subject FROM customers WHERE id = ?')
      .bind(customerId)
      .first();
    expect(row).toEqual({ oidc_issuer: SYNTHETIC_ISSUER, oidc_subject: 'customer-subject-1' });
    // A customer session only: no member was created and no member session issued.
    const members = await env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE oidc_subject = ?')
      .bind('customer-subject-1')
      .first<{ n: number }>();
    expect(members?.n).toBe(0);
    expect(await customerSessions(customerId)).toBe(1);
    const stored = await env.DB.prepare(
      'SELECT COUNT(*) AS n FROM customer_sessions WHERE id_hash = ?',
    )
      .bind(result.value.session.token)
      .first<{ n: number }>();
    expect(stored?.n).toBe(0);
    const audit = await env.DB.prepare(
      "SELECT actor_user_id, metadata FROM audit_events WHERE action = 'customer-invitation.accepted'",
    ).first<{ actor_user_id: string | null; metadata: string }>();
    expect(audit?.actor_user_id).toBeNull();
    expect(JSON.parse(audit?.metadata ?? '{}')).toEqual({ customerId });
  });

  it('lets an invitation be used only once, and signs the customer in again without one', async () => {
    const idp = await syntheticProvider();
    idp.setSubject('customer-subject-2');
    const customerId = await newCustomer();
    const token = await customerToken(customerId);
    expect((await signInWithCustomerLink(idp, token)).ok).toBe(true);
    const reused = await signInWithCustomerLink(idp, token);
    expect(reused).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'invitation-unusable' },
    });

    const returning = await signInPlain(idp);
    expect(returning.ok && returning.value.principal).toBe('customer');
    expect(await customerSessions(customerId)).toBe(2);
  });

  it('refuses an invitation accepted between starting and finishing sign-in', async () => {
    const idp = await syntheticProvider();
    const customerId = await newCustomer();
    const token = await customerToken(customerId);
    const usable = await customerInvitationForSignIn(deps(), token);
    if (!usable.ok) throw new Error('unusable');
    const begins = [];
    for (let index = 0; index < 2; index += 1) {
      const begin = await beginOidcSignIn(
        deps(),
        idp.providers,
        DEFAULT_PROVIDER_ID,
        SYNTHETIC_REDIRECT,
        null,
        usable.value,
      );
      if (!begin.ok) throw new Error('begin failed');
      begins.push(begin.value);
    }
    idp.setSubject('first-device');
    const first = await completeSignIn(
      deps(),
      idp.providers,
      idp.approve(begins[0] as URL),
      SYNTHETIC_REDIRECT,
    );
    idp.setSubject('second-device');
    const second = await completeSignIn(
      deps(),
      idp.providers,
      idp.approve(begins[1] as URL),
      SYNTHETIC_REDIRECT,
    );
    expect(first.ok).toBe(true);
    expect(second).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'invitation-unusable' },
    });
  });

  it('refuses a customer invitation for an identity that already belongs to a member', async () => {
    const idp = await syntheticProvider();
    idp.setSubject('member-subject');
    const member = await createInvitation(deps(), adminActor, {
      displayName: 'Casey New (demo)',
      role: 'employee',
    });
    if (!member.ok) throw new Error('member invite failed');
    const asMember = await signInPlain(idp, member.value.token);
    expect(asMember.ok && asMember.value.principal).toBe('member');

    const customerId = await newCustomer();
    const result = await signInWithCustomerLink(idp, await customerToken(customerId));
    expect(result).toEqual({ ok: false, failure: { kind: 'conflict', reason: 'identity-in-use' } });
    const bound = await env.DB.prepare('SELECT oidc_issuer FROM customers WHERE id = ?')
      .bind(customerId)
      .first<{ oidc_issuer: string | null }>();
    expect(bound?.oidc_issuer).toBeNull();
  });

  it('refuses an identity of another customer, and a member invitation for a customer', async () => {
    const idp = await syntheticProvider();
    idp.setSubject('shared-subject');
    const first = await newCustomer('First (demo)');
    const second = await newCustomer('Second (demo)');
    expect((await signInWithCustomerLink(idp, await customerToken(first))).ok).toBe(true);
    const other = await signInWithCustomerLink(idp, await customerToken(second));
    expect(other).toEqual({ ok: false, failure: { kind: 'conflict', reason: 'identity-in-use' } });

    const member = await createInvitation(deps(), adminActor, {
      displayName: 'Casey New (demo)',
      role: 'admin',
    });
    if (!member.ok) throw new Error('member invite failed');
    const asMember = await signInPlain(idp, member.value.token);
    expect(asMember).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'identity-in-use' },
    });
    const users = await env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE oidc_subject = ?')
      .bind('shared-subject')
      .first<{ n: number }>();
    expect(users?.n).toBe(0);
  });

  it('refuses a deactivated customer at the provider callback', async () => {
    const idp = await syntheticProvider();
    idp.setSubject('soon-deactivated');
    const customerId = await newCustomer();
    expect((await signInWithCustomerLink(idp, await customerToken(customerId))).ok).toBe(true);
    const done = await deactivateCustomer(deps(), adminActor, customerId, { expectedVersion: 1 });
    expect(done.ok).toBe(true);
    expect(await signInPlain(idp)).toEqual({ ok: false, failure: { kind: 'forbidden' } });
  });

  it('refuses an unknown identity without an invitation, as before', async () => {
    const idp = await syntheticProvider();
    idp.setSubject('stranger');
    expect(await signInPlain(idp)).toEqual({ ok: false, failure: { kind: 'forbidden' } });
  });

  it('never lets a demo reviewer sign in with a customer invitation', async () => {
    const idp = await syntheticProvider();
    const customerId = await newCustomer();
    const usable = await customerInvitationForSignIn(deps(), await customerToken(customerId));
    if (!usable.ok) throw new Error('unusable');
    const begin = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      SYNTHETIC_REDIRECT,
      null,
      usable.value,
    );
    if (!begin.ok) throw new Error('begin failed');
    const reviewer = await completeReviewerSignIn(
      { ...deps(), reviewers: new D1ReviewerStore(env.DB) },
      idp.providers,
      idp.approve(begin.value),
      SYNTHETIC_REDIRECT,
    );
    expect(reviewer).toEqual({ ok: false, failure: { kind: 'forbidden' } });
  });

  it('refuses both kinds of invitation in one attempt', async () => {
    const idp = await syntheticProvider();
    const begin = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      SYNTHETIC_REDIRECT,
      'x'.repeat(43),
      crypto.randomUUID(),
    );
    expect(begin.ok).toBe(false);
  });
});
