import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import type { Actor } from '../../src/application/identity-ports';
import type { DeclarationSource } from '../../src/application/official-attendance-ports';
import {
  DISPATCH_LEASE_MS,
  reconcileSubmission,
  submitOfficialAttendance,
  type OfficialAttendanceDeps,
} from '../../src/application/official-attendance';
import type { OfficialActivity } from '../../src/domain/official-attendance';
import { MockAttendanceProvider } from '../../src/integrations/mock/mock-attendance-provider';
import { D1SiteStore } from '../../src/worker/adapters/d1-site-store';
import { D1SubmissionStore } from '../../src/worker/adapters/d1-submission-store';
import { officialProviders } from '../../src/worker/official-providers';
import { DEMO, call, resetDatabase, signIn } from '../support/api';

// BE2: ports, policy resolver and mock provider. Nothing is sent to RSZ; there is no real adapter.

const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const actor = (userId: string, role: Actor['role']): Actor => ({
  userId,
  role,
  displayName: 'Synthetic',
  sessionHash: 'x',
});
const worker = actor(DEMO.employee, 'employee');
const supervisor = actor(DEMO.supervisor, 'supervisor');
const admin = actor(DEMO.admin, 'admin');

let now = '2027-04-01T06:00:00.000Z';
let ciaw: MockAttendanceProvider;
let ciao: MockAttendanceProvider;

function deps(
  activity: OfficialActivity | null = 'construction',
  amount: number | null = 750_000,
  providers = [ciaw, ciao],
): OfficialAttendanceDeps {
  const declarations: DeclarationSource = {
    forSite: () =>
      Promise.resolve({
        activity,
        declarationReference: '1Y1SYNTHETXC0',
        amountExclVatEur: amount,
        subcontractingLevels: null,
      }),
  };
  return {
    submissions: new D1SubmissionStore(env.DB),
    providers,
    declarations,
    store: new D1SiteStore(env.DB),
    clock: { now: () => now },
    companyTimeZone: () => Promise.resolve('Europe/Brussels'),
    ciaoStartDate: '2027-04-01',
  };
}

const arrival = (id = crypto.randomUUID(), at = now) => ({
  id,
  workerId: ROBIN,
  worksiteId: HARBOUR,
  action: 'in',
  occurredAt: at,
});

async function rows(): Promise<number> {
  return (
    (await env.DB.prepare('SELECT count(*) AS n FROM official_submissions').first<{ n: number }>())
      ?.n ?? -1
  );
}

beforeEach(async () => {
  await resetDatabase();
  now = '2027-04-01T06:00:00.000Z';
  ciaw = new MockAttendanceProvider('ciaw');
  ciao = new MockAttendanceProvider('ciao');
});

describe('a CIaO arrival from the worker', () => {
  it('is stored, sent once under the lease and received with the receipt; a replay sends nothing', async () => {
    const body = arrival();
    const result = await submitOfficialAttendance(deps(), worker, body);
    expect(result.ok && result.value).toMatchObject({
      provider: 'ciao',
      state: 'received',
      attempts: 1,
      receiptReference: `MOCK-${body.id.slice(0, 8)}`,
    });
    const replay = await submitOfficialAttendance(deps(), worker, body);
    expect(replay.ok && replay.value.state).toBe('received');
    expect(ciao.sent).toHaveLength(1);
    expect(ciaw.sent).toHaveLength(0);
    // The same id with another action is refused.
    const reused = await submitOfficialAttendance(deps(), worker, { ...body, action: 'out' });
    expect(reused).toMatchObject({ ok: false, failure: { reason: 'mutation-reused' } });
  });

  it('may come only from the worker themself', async () => {
    for (const someone of [supervisor, admin]) {
      const result = await submitOfficialAttendance(deps(), someone, arrival());
      expect(result).toMatchObject({ ok: false, failure: { kind: 'forbidden' } });
    }
    expect(await rows()).toBe(0);
    expect(ciao.sent).toHaveLength(0);
  });

  it('is refused, never queued, once more than 10 minutes old, as after an offline tap', async () => {
    const tap = new Date(Date.parse(now) - 11 * 60_000).toISOString();
    const result = await submitOfficialAttendance(deps(), worker, arrival(undefined, tap));
    expect(result).toMatchObject({
      ok: false,
      failure: { field: 'occurredAt', reason: 'too-old' },
    });
    expect(await rows()).toBe(0);
    expect(ciao.sent).toHaveLength(0);
  });

  it('is rejected with the provider codes, and never shown as received', async () => {
    ciao.answer('reject');
    const result = await submitOfficialAttendance(deps(), worker, arrival());
    expect(result.ok && result.value).toMatchObject({
      state: 'rejected',
      receiptReference: null,
      problems: ['MOCK_REFUSED'],
    });
  });

  it('keeps an empty receipt as an unknown outcome', async () => {
    ciao.answer('empty-receipt');
    const result = await submitOfficialAttendance(deps(), worker, arrival());
    expect(result.ok && result.value).toMatchObject({
      state: 'outcome-unknown',
      receiptReference: null,
    });
  });
});

describe('an unknown outcome', () => {
  it('after a timeout is never sent again, and only a lookup settles it', async () => {
    ciao.answer('time-out');
    const body = arrival();
    const timedOut = await submitOfficialAttendance(deps(), worker, body);
    expect(timedOut.ok && timedOut.value.state).toBe('outcome-unknown');
    // A replay of the same request reports it and sends nothing.
    const replay = await submitOfficialAttendance(deps(), worker, body);
    expect(replay.ok && replay.value.state).toBe('outcome-unknown');
    expect(ciao.sent).toHaveLength(1);

    // The lookup finds nothing: it stays unknown, for a person to reconcile.
    const notFound = await reconcileSubmission(deps(), admin, body.id);
    expect(notFound.ok && notFound.value.state).toBe('outcome-unknown');
    // The provider had stored it after all: the lookup settles it.
    ciao.storedAnyway(body.id, 'R-LATE-1');
    const found = await reconcileSubmission(deps(), admin, body.id);
    expect(found.ok && found.value).toMatchObject({
      state: 'received',
      receiptReference: 'R-LATE-1',
    });
    expect(ciao.sent).toHaveLength(1);
    expect(ciao.looked).toEqual([body.id, body.id]);
    expect(await reconcileSubmission(deps(), worker, body.id)).toMatchObject({
      ok: false,
      failure: { kind: 'forbidden' },
    });
  });

  it('after a transport error is the same as a timeout', async () => {
    ciao.answer('throw');
    const result = await submitOfficialAttendance(deps(), worker, arrival());
    expect(result.ok && result.value).toMatchObject({
      state: 'outcome-unknown',
      problems: ['provider-error'],
    });
  });

  it('after a crash with the lease held becomes unknown once the lease expires, without a resend', async () => {
    const body = arrival();
    const store = new D1SubmissionStore(env.DB);
    // As if the request stored and leased the submission, then died mid-send.
    await store.create({
      ...body,
      action: 'in',
      provider: 'ciao',
      declarationReference: '1Y1SYNTHETXC0',
      registrationDate: '2027-04-01',
      state: 'prepared',
      leaseUntil: null,
      attempts: 0,
      receiptReference: null,
      problems: [],
      createdBy: DEMO.employee,
      createdAt: now,
      updatedAt: now,
    });
    await store.lease(body.id, new Date(Date.parse(now) + DISPATCH_LEASE_MS).toISOString(), now);
    expect((await reconcileSubmission(deps(), admin, body.id)).ok).toBe(true);
    expect((await store.get(body.id))?.state).toBe('dispatching');
    now = new Date(Date.parse(now) + DISPATCH_LEASE_MS).toISOString();
    const expired = await reconcileSubmission(deps(), admin, body.id);
    expect(expired.ok && expired.value).toMatchObject({ state: 'outcome-unknown' });
    // A replay of the original request does not send it either.
    const replay = await submitOfficialAttendance(deps(), worker, body);
    expect(replay.ok && replay.value.state).toBe('outcome-unknown');
    expect(ciao.sent).toHaveLength(0);
  });
});

describe('what decides whether anything is sent', () => {
  it('sends nothing when the works are below the threshold, exempt or not known', async () => {
    const cases: [OfficialActivity | null, number | null, string][] = [
      ['construction', 499_999, 'official-none-below-threshold'],
      ['other', 750_000, 'official-none-activity-not-covered'],
      [null, 750_000, 'official-review-activity-unknown'],
      ['construction', null, 'official-review-declaration-unknown'],
    ];
    for (const [activity, amount, reason] of cases) {
      const result = await submitOfficialAttendance(deps(activity, amount), worker, arrival());
      expect(result, reason).toMatchObject({ ok: false, failure: { kind: 'conflict', reason } });
    }
    expect(await rows()).toBe(0);
    expect([...ciaw.sent, ...ciao.sent]).toHaveLength(0);
  });

  it('refuses when the provider is not enabled, which is the default', async () => {
    expect(officialProviders({}, 'localhost')).toEqual([]);
    expect(officialProviders({ OFFICIAL_ATTENDANCE_MOCK: 'yes' }, 'localhost')).toEqual([]);
    // Never on a deployed host, even with the flag set.
    expect(
      officialProviders({ OFFICIAL_ATTENDANCE_MOCK: 'enabled' }, 'flie.example.invalid'),
    ).toEqual([]);
    expect(officialProviders({ OFFICIAL_ATTENDANCE_MOCK: 'enabled' }, 'localhost')).toHaveLength(2);
    const result = await submitOfficialAttendance(
      deps('construction', 750_000, []),
      worker,
      arrival(),
    );
    expect(result).toMatchObject({
      ok: false,
      failure: { kind: 'unavailable', reason: 'official-provider-not-enabled' },
    });
    expect(await rows()).toBe(0);
  });

  it('sends a CIAW presence before the configured CIaO start from an administrator, for today only', async () => {
    now = '2027-03-31T05:00:00.000Z';
    const presence = {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      worksiteId: HARBOUR,
      action: 'presence',
      occurredAt: now,
    };
    expect(await submitOfficialAttendance(deps(), worker, presence)).toMatchObject({
      ok: false,
      failure: { kind: 'forbidden' },
    });
    expect(await submitOfficialAttendance(deps(), supervisor, presence)).toMatchObject({
      ok: false,
      failure: { kind: 'forbidden' },
    });
    const sent = await submitOfficialAttendance(deps(), admin, presence);
    expect(sent.ok && sent.value).toMatchObject({ provider: 'ciaw', state: 'received' });
    const yesterday = await submitOfficialAttendance(deps(), admin, {
      ...presence,
      id: crypto.randomUUID(),
      occurredAt: '2027-03-29T22:30:00.000Z',
    });
    expect(yesterday).toMatchObject({ ok: false, failure: { reason: 'date-not-allowed' } });
    // An arrival is not a CIAW registration.
    const wrong = await submitOfficialAttendance(deps(), admin, {
      ...presence,
      id: crypto.randomUUID(),
      action: 'in',
    });
    expect(wrong).toMatchObject({
      ok: false,
      failure: { field: 'action', reason: 'not-for-provider' },
    });
    expect(ciaw.sent).toHaveLength(1);
  });
});

describe('internal time stays separate', () => {
  it('an internal start creates no official submission, with every provider disabled', async () => {
    const cookie = await signIn(DEMO.employee);
    const recorded = await call('/api/v1/me/time-events', {
      method: 'POST',
      cookie,
      body: {
        id: crypto.randomUUID(),
        type: 'start',
        occurredAt: new Date(Date.now() - 60_000).toISOString(),
        worksiteId: HARBOUR,
      },
    });
    expect(recorded.status).toBe(201);
    expect(await rows()).toBe(0);
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'official-submission'",
      ).first('n'),
    ).toBe(0);
  });
});
