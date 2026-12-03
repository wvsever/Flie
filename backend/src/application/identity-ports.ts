import type { CompanySettings, Locale } from '../domain/company';
import type { Invitation } from '../domain/invitations';
import type { Member, MemberStatus } from '../domain/members';
import type { Role } from '../domain/roles';

/** The authenticated member behind a request, resolved on the server only. */
export interface Actor {
  readonly userId: string;
  readonly displayName: string;
  readonly role: Role;
  readonly sessionHash: string;
}

export interface AuditEntry {
  readonly action: string;
  readonly resourceType: string;
  readonly resourceId: string;
  readonly metadata?: Readonly<Record<string, string | number | boolean | null>>;
}

export interface AuthFlow {
  readonly stateHash: string;
  /** The configured provider this attempt started with. */
  readonly providerId: string;
  readonly codeVerifier: string;
  readonly nonce: string;
  readonly invitationId: string | null;
  /** A customer invitation this attempt accepts (BC18); never set together with `invitationId`. */
  readonly customerInvitationId: string | null;
  readonly expiresAt: string;
}

export interface CompanyPatch {
  readonly displayName?: string;
  readonly locale?: Locale;
  readonly timezone?: string;
}

/**
 * Persistence for identity. Every mutation that changes access writes its
 * audit entry atomically with the change. Methods taking `expectedVersion`
 * return false when the record changed concurrently or no longer matches.
 */
export interface IdentityStore {
  findActor(sessionHash: string, now: string): Promise<Actor | null>;
  createSession(sessionHash: string, userId: string, now: string, expiresAt: string): Promise<void>;
  revokeSession(sessionHash: string, now: string): Promise<void>;

  getMember(id: string): Promise<Member | null>;
  findMemberByIdentity(issuer: string, subject: string): Promise<Member | null>;
  /** By name, or in the order people were added ('joined', for the demo and development sign-in list). */
  listMembers(order?: 'name' | 'joined'): Promise<Member[]>;
  countActiveAdmins(): Promise<number>;
  changeRole(
    actorId: string,
    id: string,
    role: Role,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** Deactivation also revokes every session of the member. */
  setStatus(
    actorId: string,
    id: string,
    status: MemberStatus,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** Creates the member and marks the invitation accepted, only if it is still pending and unexpired. */
  acceptInvitation(
    invitationId: string,
    issuer: string,
    subject: string,
    userId: string,
    now: string,
  ): Promise<Member | null>;

  createInvitation(actorId: string, invitation: Invitation, tokenHash: string): Promise<void>;
  listInvitations(): Promise<Invitation[]>;
  findInvitationByTokenHash(tokenHash: string): Promise<Invitation | null>;
  getInvitation(id: string): Promise<Invitation | null>;
  revokeInvitation(actorId: string, id: string, now: string): Promise<boolean>;

  saveAuthFlow(flow: AuthFlow): Promise<void>;
  /** Removes and returns the flow, so a state value can be used only once. */
  takeAuthFlow(stateHash: string): Promise<AuthFlow | null>;

  getCompany(): Promise<CompanySettings | null>;
  updateCompany(
    actorId: string,
    patch: CompanyPatch,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

/** Standards-based OIDC sign-in, implemented by an adapter around an audited library. */
export interface OidcProvider {
  authorizationUrl(input: {
    readonly redirectUri: string;
    readonly state: string;
    readonly nonce: string;
    readonly codeVerifier: string;
  }): Promise<URL>;
  /** Validates the callback and ID token (issuer, audience, expiry, nonce) and returns the identity. */
  completeSignIn(input: {
    readonly callbackUrl: URL;
    readonly redirectUri: string;
    readonly state: string;
    readonly nonce: string;
    readonly codeVerifier: string;
  }): Promise<{ readonly issuer: string; readonly subject: string }>;
}

export interface Clock {
  now(): string;
}

export interface Random {
  /** 256 random bits, base64url-encoded. */
  token(): string;
  uuid(): string;
}

/** One-way hash for bearer tokens (session cookies, invitation links, OIDC state). */
export type TokenHasher = (token: string) => Promise<string>;

/**
 * A reviewer's session on an authenticated shared demo (ADR 0016 amendment). The reviewer is
 * never a company member; `persona` is the synthetic member they act as, resolved from D1 on
 * every request, and null before they choose one or once that member is no longer active.
 */
export interface ReviewerSession {
  readonly reviewerId: string;
  readonly sessionHash: string;
  /** Raised on every persona selection; a request made for an earlier one is refused. */
  readonly personaVersion: number;
  readonly persona: Actor | null;
}

/** Persistence for demo reviewers. Stores a hash of the provider identity, never claims. */
export interface ReviewerStore {
  findReviewerSession(sessionHash: string, now: string): Promise<ReviewerSession | null>;
  /** The reviewer with this identity hash, created with `newId` on first sign-in. */
  reviewerFor(identityHash: string, newId: string, now: string): Promise<string>;
  createReviewerSession(
    sessionHash: string,
    reviewerId: string,
    now: string,
    expiresAt: string,
  ): Promise<void>;
  /**
   * Sets the persona when the session is live and still at `expectedVersion`; returns the new
   * version, or null when another tab changed it first or the session ended.
   */
  selectPersona(
    sessionHash: string,
    userId: string,
    expectedVersion: number,
    now: string,
  ): Promise<number | null>;
  revokeReviewerSession(sessionHash: string, now: string): Promise<void>;
}
