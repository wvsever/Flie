/**
 * Read-only project links (BC18 slice 2, ADR 0029). An administrator shares a link for a small
 * job instead of inviting a customer to an account. The link shows the project's visits exactly
 * as a customer with an account sees them, minus flags, and the photos the office shared
 * (slice 3), and allows no action.
 *
 * The 256-bit token is returned once when the link is made and travels in the URL fragment;
 * only its SHA-256 hash is stored. Anyone holding a working link may open it, so the public
 * view takes nothing from a session and answers the same "not found" for an unknown, revoked or
 * expired token and for an archived project.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import {
  expiryProblem,
  linkState,
  plausibleLinkToken,
  readLinkLabel,
  type ProjectLinkState,
} from '../domain/project-links';
import { hasPermission } from '../domain/roles';
import { customerVisits, type VisitWindow } from '../domain/visits';
import type { Actor, Clock, Random, TokenHasher } from './identity-ports';
import type { PhotoStore } from './photo-ports';
import type { ObjectStore } from './ports';
import type { LinkWithProject, ProjectLinkStore, StoredProjectLink } from './project-link-ports';
import { fail, ok, type Result } from './result';
import {
  SHARED_PHOTO_LIMIT,
  sharedPhotoBytes,
  sharedPhotoView,
  type CustomerPhoto,
  type SharedPhotoBytes,
} from './shared-photos';
import type { SiteStore } from './site-ports';
import type { VisitSlot, VisitStore } from './visits-ports';

export interface ProjectLinkDeps {
  readonly store: SiteStore;
  readonly links: ProjectLinkStore;
  readonly visits: VisitStore;
  /** Shared progress photos (BC18 slice 3) and their bytes. */
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  readonly clock: Clock;
  readonly random: Random;
  readonly hash: TokenHasher;
  /** The company's IANA time zone; expiry dates are local dates there. */
  readonly companyTimeZone: () => Promise<string>;
  readonly companyName: () => Promise<string>;
}

/** A link as the office sees it. Never the token or its hash. */
export interface ProjectLink {
  readonly id: string;
  readonly projectId: string;
  readonly label: string;
  readonly expiresOn: LocalDate;
  readonly state: ProjectLinkState;
  readonly createdAt: string;
  readonly createdByName: string;
  readonly revokedAt: string | null;
  readonly openCount: number;
  readonly lastOpenedAt: string | null;
}

export interface CreatedProjectLink {
  readonly link: ProjectLink;
  /** Only on the first answer; a replayed request gets null, so the token is never shown twice. */
  readonly token: string | null;
}

/** A visit as the link shows it: what a customer sees, without flags. */
export interface LinkVisit {
  readonly id: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly window: VisitWindow;
  readonly state: 'confirmed' | 'done' | 'cancelled';
  readonly prepareNote: string | null;
  readonly movedFrom: VisitSlot | null;
}

export interface LinkView {
  readonly projectLabel: string;
  readonly companyName: string;
  readonly visits: readonly LinkVisit[];
  /** The photos the office shared with the project's customers, newest first. */
  readonly photos: readonly CustomerPhoto[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

async function companyToday(deps: ProjectLinkDeps): Promise<LocalDate> {
  return localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
}

function linkJson(link: StoredProjectLink, today: LocalDate): ProjectLink {
  return {
    id: link.id,
    projectId: link.projectId,
    label: link.label,
    expiresOn: link.expiresOn,
    state: linkState(link, today),
    createdAt: link.createdAt,
    createdByName: link.createdByName,
    revokedAt: link.revokedAt,
    openCount: link.openCount,
    lastOpenedAt: link.lastOpenedAt,
  };
}

/** Administrators only: links can be read by anyone who holds them, so only they share them. */
function authorize(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'customers:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

export async function listProjectLinks(
  deps: ProjectLinkDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<ProjectLink[]>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  const today = await companyToday(deps);
  return ok((await deps.links.listForProject(projectId)).map((link) => linkJson(link, today)));
}

/**
 * Makes a link under a client-chosen id, expiring from today through today + 90 days. The same
 * id and body again returns the link without its token; a different body is a conflict.
 */
export async function createProjectLink(
  deps: ProjectLinkDeps,
  actor: Actor | null,
  projectId: string,
  input: unknown,
): Promise<Result<CreatedProjectLink>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });

  const body = asBody(input);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const label = readLinkLabel(body['label']);
  if (!label.ok) return fail({ kind: 'invalid', field: 'label', reason: label.reason });
  const expiresOn = body['expiresOn'];
  const today = await companyToday(deps);

  const existing = await deps.links.get(id);
  if (existing !== null) {
    const same =
      existing.projectId === projectId &&
      existing.createdBy === allowed.value.userId &&
      existing.label === label.label &&
      existing.expiresOn === expiresOn;
    return same
      ? ok({ link: linkJson(existing, today), token: null })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  const problem = expiryProblem(expiresOn, today);
  if (problem !== null) return fail({ kind: 'invalid', field: 'expiresOn', reason: problem });
  if (project.state === 'archived') return fail({ kind: 'conflict', reason: 'project-archived' });

  const token = deps.random.token();
  const result = await deps.links.create(
    allowed.value.userId,
    {
      id,
      projectId,
      label: label.label,
      expiresOn: expiresOn as LocalDate,
      createdAt: new Date(deps.clock.now()).toISOString(),
    },
    await deps.hash(token),
  );
  if (result === 'project-archived') return fail({ kind: 'conflict', reason: 'project-archived' });
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.links.get(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok({ link: linkJson(stored, today), token });
}

/** Ends a link at once. Revoking a revoked link returns it unchanged. */
export async function revokeProjectLink(
  deps: ProjectLinkDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<ProjectLink>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const link = UUID.test(id) ? await deps.links.get(id) : null;
  if (link === null) return fail({ kind: 'not-found' });
  if (link.revokedAt === null)
    await deps.links.revoke(allowed.value.userId, id, new Date(deps.clock.now()).toISOString());
  const stored = await deps.links.get(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok(linkJson(stored, await companyToday(deps)));
}

/**
 * The public view behind a link token: the company's name, the project's label, its visits as a
 * customer sees them, without flags, and the photos the office shared. Not-found for an unknown, revoked or expired token and
 * for an archived project, all alike. Each successful view is counted.
 */
export async function viewProjectLink(
  deps: ProjectLinkDeps,
  input: unknown,
): Promise<Result<LinkView>> {
  const found = await usableLink(deps, input);
  if (!found.ok) return found;
  const { link, today } = found.value;

  const visits = customerVisits(await deps.visits.listForProject(link.projectId), today).map(
    (visit): LinkVisit => ({
      id: visit.id,
      siteLabel: visit.siteLabel,
      date: visit.date,
      window: visit.window,
      // customerVisits() keeps only these three states.
      state: visit.state as LinkVisit['state'],
      prepareNote: visit.prepareNote,
      movedFrom: visit.movedFrom,
    }),
  );
  const photos = (await deps.photos.listShared(link.projectId, SHARED_PHOTO_LIMIT)).map(
    sharedPhotoView,
  );
  await deps.links.recordOpening(link.id, new Date(deps.clock.now()).toISOString());
  return ok({
    projectLabel: link.projectLabel,
    companyName: await deps.companyName(),
    visits,
    photos,
  });
}

/**
 * The bytes of one photo shared with the link's project. The token travels in the request body,
 * never in a URL, and is checked exactly as for the view on every request, so a revoked or
 * expired link stops serving photos at once. Not counted as an opening.
 */
export async function readLinkPhoto(
  deps: ProjectLinkDeps,
  input: unknown,
  photoId: string,
): Promise<Result<SharedPhotoBytes>> {
  const found = await usableLink(deps, input);
  if (!found.ok) return found;
  return sharedPhotoBytes(deps, found.value.link.projectId, photoId);
}

/**
 * The link behind a token in a request body, while it works: not-found for an unknown, revoked
 * or expired token and for an archived project, all alike.
 */
async function usableLink(
  deps: ProjectLinkDeps,
  input: unknown,
): Promise<Result<{ link: LinkWithProject; today: LocalDate }>> {
  const token = asBody(input)['token'];
  if (typeof token !== 'string')
    return fail({ kind: 'invalid', field: 'token', reason: 'required' });
  if (!plausibleLinkToken(token)) return fail({ kind: 'not-found' });
  const link = await deps.links.findByTokenHash(await deps.hash(token));
  const today = await companyToday(deps);
  if (link === null || link.projectState !== 'active' || linkState(link, today) !== 'active')
    return fail({ kind: 'not-found' });
  return ok({ link, today });
}
