/**
 * Customers who follow their own projects (BC18, ADR 0029). A customer is a separate kind of
 * principal, never a member: no role, no member list, no time records. Access comes from an
 * accepted invitation that binds the provider's issuer and subject; the email address is the
 * office's contact data and is never used to sign in.
 */
import { isLocalDate, type LocalDate } from './dates';
import { isExpired } from './lifetimes';

export type CustomerState = 'active' | 'deactivated';

export interface Customer {
  readonly id: string;
  readonly displayName: string;
  readonly email: string;
  readonly state: CustomerState;
  /** True once an invitation was accepted and a provider identity is bound. */
  readonly signedIn: boolean;
  readonly version: number;
}

export type CustomerInvitationState = 'pending' | 'accepted' | 'revoked';

export interface CustomerInvitation {
  readonly id: string;
  readonly customerId: string;
  readonly state: CustomerInvitationState;
  readonly expiresAt: string;
  readonly createdAt: string;
}

/** Which project a customer may see, from and until local dates, both inclusive. */
export interface CustomerProjectAccess {
  readonly id: string;
  readonly customerId: string;
  readonly projectId: string;
  readonly startsOn: LocalDate;
  /** Null: until the office ends it or the project is archived. */
  readonly endsOn: LocalDate | null;
  readonly version: number;
}

export const CUSTOMER_NAME_MAX = 120;
export const CUSTOMER_EMAIL_MIN = 3;
export const CUSTOMER_EMAIL_MAX = 254;

/** A display name of 1 to 120 characters after trimming. */
export function validCustomerName(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length >= 1 && trimmed.length <= CUSTOMER_NAME_MAX;
}

/**
 * A contact address of 3 to 254 characters after trimming, with an @ and no spaces or control
 * characters. Deliberately loose: the office writes to it, Flie never sends to or signs in with it.
 */
export function validCustomerEmail(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return (
    trimmed.length >= CUSTOMER_EMAIL_MIN &&
    trimmed.length <= CUSTOMER_EMAIL_MAX &&
    trimmed.includes('@') &&
    !/\s/.test(trimmed) &&
    !hasControlCharacter(trimmed)
  );
}

function hasControlCharacter(text: string): boolean {
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code < 32 || code === 127) return true;
  }
  return false;
}

/** Expiry is derived at read time, as for members' invitations. */
export function customerInvitationUsable(invitation: CustomerInvitation, now: string): boolean {
  return invitation.state === 'pending' && !isExpired(invitation.expiresAt, now);
}

/** Why an access range is refused, or null when it is valid. */
export function accessRangeProblem(startsOn: unknown, endsOn: unknown): string | null {
  if (!isLocalDate(startsOn)) return 'startsOn';
  if (endsOn !== null && !isLocalDate(endsOn)) return 'endsOn';
  if (endsOn !== null && endsOn < startsOn) return 'endsOn';
  return null;
}

/** Whether an access row covers a local date. */
export function accessCovers(
  access: Pick<CustomerProjectAccess, 'startsOn' | 'endsOn'>,
  today: LocalDate,
): boolean {
  return access.startsOn <= today && (access.endsOn === null || access.endsOn >= today);
}
