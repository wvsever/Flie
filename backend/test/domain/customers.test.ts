import { describe, expect, it } from 'vitest';
import {
  accessCovers,
  accessRangeProblem,
  customerInvitationUsable,
  validCustomerEmail,
  validCustomerName,
  type CustomerInvitation,
} from '../../src/domain/customers';
import { hasPermission, ROLES } from '../../src/domain/roles';

describe('customer records (BC18)', () => {
  it('accepts names of 1 to 120 characters after trimming', () => {
    expect(validCustomerName('Jo Example (demo)')).toBe(true);
    expect(validCustomerName(`  ${'a'.repeat(120)}  `)).toBe(true);
    expect(validCustomerName('a'.repeat(121))).toBe(false);
    expect(validCustomerName('   ')).toBe(false);
    expect(validCustomerName(42)).toBe(false);
  });

  it('accepts a loose contact address with an @ and no spaces or control characters', () => {
    expect(validCustomerEmail('jo@example.invalid')).toBe(true);
    expect(validCustomerEmail('  jo@example.invalid  ')).toBe(true);
    expect(validCustomerEmail('a@b')).toBe(true);
    expect(validCustomerEmail('@')).toBe(false);
    expect(validCustomerEmail('jo.example.invalid')).toBe(false);
    expect(validCustomerEmail('jo @example.invalid')).toBe(false);
    expect(validCustomerEmail('jo@example.invalid\u0000')).toBe(false);
    expect(validCustomerEmail(`${'a'.repeat(250)}@b.cd`)).toBe(false);
    expect(validCustomerEmail(null)).toBe(false);
  });

  it('lets only administrators manage customers', () => {
    expect(ROLES.filter((role) => hasPermission(role, 'customers:manage'))).toEqual(['admin']);
  });
});

describe('customer invitations', () => {
  const invitation: CustomerInvitation = {
    id: '00000000-0000-4000-8000-000000000001',
    customerId: '00000000-0000-4000-8000-000000000002',
    state: 'pending',
    expiresAt: '2026-12-10T10:00:00.000Z',
    createdAt: '2026-12-03T10:00:00.000Z',
  };

  it('is usable while pending and before it expires', () => {
    expect(customerInvitationUsable(invitation, '2026-12-10T09:59:59.999Z')).toBe(true);
    expect(customerInvitationUsable(invitation, '2026-12-10T10:00:00.000Z')).toBe(false);
  });

  it('is not usable once accepted or revoked', () => {
    const now = '2026-12-04T10:00:00.000Z';
    expect(customerInvitationUsable({ ...invitation, state: 'accepted' }, now)).toBe(false);
    expect(customerInvitationUsable({ ...invitation, state: 'revoked' }, now)).toBe(false);
  });
});

describe('project access dates', () => {
  it('covers the start and end days inclusive, and any later day when open-ended', () => {
    const range = { startsOn: '2026-12-01', endsOn: '2026-12-31' };
    expect(accessCovers(range, '2026-11-30')).toBe(false);
    expect(accessCovers(range, '2026-12-01')).toBe(true);
    expect(accessCovers(range, '2026-12-31')).toBe(true);
    expect(accessCovers(range, '2027-01-01')).toBe(false);
    expect(accessCovers({ startsOn: '2026-12-01', endsOn: null }, '2030-01-01')).toBe(true);
  });

  it('refuses invalid dates and an end before the start', () => {
    expect(accessRangeProblem('2026-12-01', null)).toBeNull();
    expect(accessRangeProblem('2026-12-01', '2026-12-01')).toBeNull();
    expect(accessRangeProblem('2026-12-01', '2026-11-30')).toBe('endsOn');
    expect(accessRangeProblem('2026-02-30', null)).toBe('startsOn');
    expect(accessRangeProblem(undefined, null)).toBe('startsOn');
    expect(accessRangeProblem('2026-12-01', '31/12/2026')).toBe('endsOn');
  });
});
