import { describe, expect, it } from 'vitest';
import { isTimeZone } from '../../src/domain/company';
import {
  canAccept,
  canRevoke,
  invitationStatus,
  type Invitation,
} from '../../src/domain/invitations';
import {
  checkDeactivation,
  checkReactivation,
  checkRoleChange,
  type Member,
} from '../../src/domain/members';
import { ROLES, hasPermission, type Permission } from '../../src/domain/roles';

const admin: Member = { id: 'a', displayName: 'A', role: 'admin', status: 'active', version: 1 };
const worker: Member = {
  id: 'w',
  displayName: 'W',
  role: 'employee',
  status: 'active',
  version: 1,
};

describe('permissions', () => {
  const adminOnly: Permission[] = [
    'company:update',
    'members:list',
    'members:manage',
    'invitations:manage',
  ];

  it.each(adminOnly)('grants %s to administrators only', (permission) => {
    expect(ROLES.filter((role) => hasPermission(role, permission))).toEqual(['admin']);
  });

  it('lets every role read its own session', () => {
    expect(ROLES.every((role) => hasPermission(role, 'session:read'))).toBe(true);
  });
});

describe('member rules', () => {
  it('keeps at least one active administrator', () => {
    expect(checkRoleChange('other', admin, 'employee', 1)).toBe('last-admin');
    expect(checkDeactivation('other', admin, 1)).toBe('last-admin');
    expect(checkRoleChange('other', admin, 'employee', 2)).toBeNull();
    expect(checkDeactivation('other', admin, 2)).toBeNull();
  });

  it('stops administrators from locking themselves out', () => {
    expect(checkDeactivation('a', admin, 3)).toBe('self-deactivation');
    expect(checkRoleChange('a', admin, 'supervisor', 3)).toBe('self-demotion');
  });

  it('rejects no-op transitions', () => {
    expect(checkRoleChange('a', worker, 'employee', 1)).toBe('already-in-state');
    expect(checkReactivation(worker)).toBe('already-in-state');
    expect(checkDeactivation('a', { ...worker, status: 'deactivated' }, 1)).toBe(
      'already-in-state',
    );
  });

  it('allows promoting and deactivating ordinary members', () => {
    expect(checkRoleChange('a', worker, 'supervisor', 1)).toBeNull();
    expect(checkDeactivation('a', worker, 1)).toBeNull();
    expect(checkReactivation({ ...worker, status: 'deactivated' })).toBeNull();
  });
});

describe('invitation status', () => {
  const invitation: Invitation = {
    id: 'i',
    displayName: 'New Worker',
    role: 'employee',
    state: 'pending',
    expiresAt: '2026-06-08T00:00:00.000Z',
    createdAt: '2026-06-01T00:00:00.000Z',
  };

  it('is pending and usable before expiry', () => {
    expect(invitationStatus(invitation, '2026-06-07T23:59:59.999Z')).toBe('pending');
    expect(canAccept(invitation, '2026-06-07T23:59:59.999Z')).toBe(true);
  });

  it('expires exactly at the expiry instant', () => {
    expect(invitationStatus(invitation, '2026-06-08T00:00:00.000Z')).toBe('expired');
    expect(canAccept(invitation, '2026-06-08T00:00:00.000Z')).toBe(false);
    expect(canRevoke(invitation, '2026-06-08T00:00:00.000Z')).toBe(false);
  });

  it('cannot accept a revoked or accepted invitation', () => {
    expect(canAccept({ ...invitation, state: 'revoked' }, '2026-06-02T00:00:00Z')).toBe(false);
    expect(canAccept({ ...invitation, state: 'accepted' }, '2026-06-02T00:00:00Z')).toBe(false);
  });
});

describe('time zones', () => {
  it.each(['Europe/Brussels', 'UTC', 'America/New_York'])('accepts %s', (zone) => {
    expect(isTimeZone(zone)).toBe(true);
  });

  it.each(['Mars/Olympus', '', 'Europe/Brussels; DROP TABLE users', 42])('rejects %j', (zone) => {
    expect(isTimeZone(zone)).toBe(false);
  });
});
