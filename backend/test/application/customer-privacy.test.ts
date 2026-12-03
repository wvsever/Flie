import { describe, expect, it } from 'vitest';
import type { CustomerStore } from '../../src/application/customer-ports';
import { deactivateCustomersWithoutAccess } from '../../src/application/customers';
import type { Actor } from '../../src/application/identity-ports';
import { eraseCustomer, exportCustomerData } from '../../src/application/privacy';
import type {
  CustomerErasureSubject,
  CustomerPrivacyStore,
} from '../../src/application/privacy-ports';
import type { AccessFact } from '../../src/domain/customers';

// The customer privacy use cases (BC18, ADR 0029 amendment) over in-memory ports: who may act,
// what is checked before the store is touched, and what the nightly run asks the store to do.

const ID = 'c0ffee00-0000-4000-8000-0000000000c1';
const NOW = '2026-12-03T02:00:00.000Z';
const clock = { now: () => NOW };
const admin: Actor = {
  userId: 'admin',
  role: 'admin',
  displayName: 'Admin (demo)',
  sessionHash: 'hash-admin',
};
const supervisor: Actor = { ...admin, userId: 'sup', role: 'supervisor' };

class FakePrivacy implements CustomerPrivacyStore {
  erased: string[] = [];
  exports: string[] = [];
  label: string | null = 'Former customer 1';
  constructor(public subject: CustomerErasureSubject | null) {}
  customerSubject(): Promise<CustomerErasureSubject | null> {
    return Promise.resolve(this.subject);
  }
  collectCustomer(): Promise<Record<string, Record<string, unknown>[]>> {
    return Promise.resolve({ customer: [{ id: ID }] });
  }
  recordCustomerExport(actorId: string, customerId: string): Promise<void> {
    this.exports.push(`${actorId}/${customerId}`);
    return Promise.resolve();
  }
  eraseCustomer(customerId: string): Promise<string | null> {
    this.erased.push(customerId);
    return Promise.resolve(this.label);
  }
}

const deactivated = (): CustomerErasureSubject => ({
  customerId: ID,
  displayName: 'Jo Customer (demo)',
  state: 'deactivated',
  erased: false,
});

describe('exporting a customer', () => {
  it('records each export, for administrators only', async () => {
    const store = new FakePrivacy(deactivated());
    const deps = { customerPrivacy: store, clock };
    expect(await exportCustomerData(deps, supervisor, ID)).toMatchObject({
      ok: false,
      failure: { kind: 'forbidden' },
    });
    expect(await exportCustomerData(deps, null, ID)).toMatchObject({
      failure: { kind: 'unauthenticated' },
    });
    const result = await exportCustomerData(deps, admin, ID);
    expect(result).toMatchObject({ ok: true, value: { subject: { customerId: ID } } });
    expect(store.exports).toEqual([`admin/${ID}`]);
  });

  it('answers not-found for an unknown customer without recording anything', async () => {
    const store = new FakePrivacy(null);
    expect(await exportCustomerData({ customerPrivacy: store, clock }, admin, ID)).toMatchObject({
      failure: { kind: 'not-found' },
    });
    expect(store.exports).toEqual([]);
  });
});

describe('erasing a customer', () => {
  it('checks state and the typed name before touching the store', async () => {
    const active = new FakePrivacy({ ...deactivated(), state: 'active' });
    expect(
      await eraseCustomer({ customerPrivacy: active, clock }, admin, ID, {
        confirmName: 'Jo Customer (demo)',
      }),
    ).toMatchObject({
      failure: { kind: 'conflict', reason: 'erasure-blocked', details: ['active-customer'] },
    });
    const erased = new FakePrivacy({ ...deactivated(), erased: true });
    expect(
      await eraseCustomer({ customerPrivacy: erased, clock }, admin, ID, { confirmName: 'x' }),
    ).toMatchObject({ failure: { reason: 'already-erased' } });
    const store = new FakePrivacy(deactivated());
    expect(
      await eraseCustomer({ customerPrivacy: store, clock }, admin, ID, { confirmName: 'Jo' }),
    ).toMatchObject({ failure: { kind: 'invalid', field: 'confirmName' } });
    expect(
      await eraseCustomer({ customerPrivacy: store, clock }, supervisor, ID, {
        confirmName: 'Jo Customer (demo)',
      }),
    ).toMatchObject({ failure: { kind: 'forbidden' } });
    expect([...active.erased, ...erased.erased, ...store.erased]).toEqual([]);
  });

  it('erases with the name typed in any case, and reports a change meanwhile as a conflict', async () => {
    const store = new FakePrivacy(deactivated());
    expect(
      await eraseCustomer({ customerPrivacy: store, clock }, admin, ID, {
        confirmName: ' jo customer (DEMO) ',
      }),
    ).toEqual({ ok: true, value: { customerLabel: 'Former customer 1' } });
    store.label = null;
    expect(
      await eraseCustomer({ customerPrivacy: store, clock }, admin, ID, {
        confirmName: 'Jo Customer (demo)',
      }),
    ).toMatchObject({ failure: { kind: 'conflict' } });
  });
});

describe('the nightly deactivation', () => {
  it('deactivates only the candidates whose access has ended, past the grace period', async () => {
    const ended: AccessFact = { startsOn: '2026-11-01', endsOn: '2026-12-01', projectActive: true };
    const candidates = [
      { id: 'ended', createdAt: NOW, access: [ended] },
      { id: 'new', createdAt: '2026-12-01T09:00:00.000Z', access: [] },
      { id: 'forgotten', createdAt: '2026-11-01T09:00:00.000Z', access: [] },
      { id: 'raced', createdAt: NOW, access: [ended] },
    ];
    const asked: string[] = [];
    const customers = {
      customersWithoutAccess: () => Promise.resolve(candidates),
      deactivateWithoutAccess: (id: string) => {
        asked.push(id);
        // A grant meanwhile: the store's own check refuses.
        return Promise.resolve(id !== 'raced');
      },
    } as unknown as CustomerStore;
    const count = await deactivateCustomersWithoutAccess({
      customers,
      clock,
      today: () => Promise.resolve('2026-12-03'),
    });
    expect(asked).toEqual(['ended', 'forgotten', 'raced']);
    expect(count).toBe(2);
  });
});
