/**
 * Read-only snag links per subcontractor (BC19 second slice, ADR 0037 amendment). Instead of a
 * subcontractor role, an administrator shares, for one site and one employer named on snags
 * there, a link that shows that employer's snags on that site: where, what is wrong, the state,
 * the dates and the photos. Nothing else: no other company's snags, no names of people, no work
 * order, hours, costs or street address, and no action.
 *
 * The link follows the read-only project link (ADR 0029) exactly: a 256-bit token returned once
 * and carried in the URL fragment, only its SHA-256 hash stored, an expiry of at most 90 days,
 * revocable at any time, openings counted, and one "not found" for every unusable link.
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
import { snagsForEmployer, type LinkedSnag } from '../domain/snag-links';
import type { Actor, Clock, Random, TokenHasher } from './identity-ports';
import type { ObjectStore, StoredObject } from './ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';
import type {
  SnagLinkEmployer,
  SnagLinkStore,
  SnagLinkWithSite,
  StoredSnagLink,
} from './snag-link-ports';
import type { SnagStore } from './snag-ports';

export interface SnagLinkDeps {
  readonly store: SiteStore;
  readonly snags: SnagStore;
  readonly snagLinks: SnagLinkStore;
  readonly objects: ObjectStore;
  readonly clock: Clock;
  readonly random: Random;
  readonly hash: TokenHasher;
  /** The company's IANA time zone; expiry dates are local dates there. */
  readonly companyTimeZone: () => Promise<string>;
  readonly companyName: () => Promise<string>;
}

/** A link as the office sees it. Never the token or its hash. */
export interface SnagLink {
  readonly id: string;
  readonly worksiteId: string;
  readonly employerId: string;
  readonly employerName: string;
  readonly label: string;
  readonly expiresOn: LocalDate;
  readonly state: ProjectLinkState;
  readonly createdAt: string;
  readonly createdByName: string;
  readonly revokedAt: string | null;
  readonly openCount: number;
  readonly lastOpenedAt: string | null;
}

/** What the office's section shows: the site's links and whom a new one can be for. */
export interface SiteSnagLinks {
  readonly links: readonly SnagLink[];
  readonly employers: readonly SnagLinkEmployer[];
}

export interface CreatedSnagLink {
  readonly link: SnagLink;
  /** Only on the first answer; a replayed request gets null, so the token is never shown twice. */
  readonly token: string | null;
}

/** What anyone holding a working link sees. */
export interface SnagLinkView {
  readonly companyName: string;
  readonly siteLabel: string;
  readonly employerName: string;
  readonly snags: readonly LinkedSnag[];
}

export interface SnagLinkPhoto {
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly object: StoredObject;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

async function companyToday(deps: SnagLinkDeps): Promise<LocalDate> {
  return localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
}

function linkJson(link: StoredSnagLink, today: LocalDate): SnagLink {
  return {
    id: link.id,
    worksiteId: link.worksiteId,
    employerId: link.employerId,
    employerName: link.employerName,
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

/**
 * Administrators only. Anyone else, supervisors and workers included, gets not-found, so the
 * staff routes reveal nothing about which sites or links exist.
 */
function authorize(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'not-found' });
  return ok(actor);
}

export async function listSnagLinks(
  deps: SnagLinkDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteSnagLinks>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const [links, employers, today] = await Promise.all([
    deps.snagLinks.listForSite(worksiteId),
    deps.snagLinks.employersWithSnags(worksiteId),
    companyToday(deps),
  ]);
  return ok({ links: links.map((link) => linkJson(link, today)), employers });
}

/**
 * Makes a link under a client-chosen id for an employer named on at least one of the site's
 * snags, expiring from today through today + 90 days. The same id and body again returns the
 * link without its token; a different body is a conflict.
 */
export async function createSnagLink(
  deps: SnagLinkDeps,
  actor: Actor | null,
  worksiteId: string,
  input: unknown,
): Promise<Result<CreatedSnagLink>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });

  const body = asBody(input);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const employerId = body['employerId'];
  if (typeof employerId !== 'string' || !UUID.test(employerId))
    return fail({ kind: 'invalid', field: 'employerId', reason: 'uuid' });
  const label = readLinkLabel(body['label']);
  if (!label.ok) return fail({ kind: 'invalid', field: 'label', reason: label.reason });
  const expiresOn = body['expiresOn'];
  const today = await companyToday(deps);

  const existing = await deps.snagLinks.get(id);
  if (existing !== null) {
    const same =
      existing.worksiteId === worksiteId &&
      existing.employerId === employerId &&
      existing.createdBy === allowed.value.userId &&
      existing.label === label.label &&
      existing.expiresOn === expiresOn;
    return same
      ? ok({ link: linkJson(existing, today), token: null })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  const problem = expiryProblem(expiresOn, today);
  if (problem !== null) return fail({ kind: 'invalid', field: 'expiresOn', reason: problem });
  // Only a company named on the site's snags; never the installation's own company.
  const employers = await deps.snagLinks.employersWithSnags(worksiteId);
  if (!employers.some((employer) => employer.id === employerId))
    return fail({ kind: 'invalid', field: 'employerId', reason: 'no-snags' });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });

  const token = deps.random.token();
  const result = await deps.snagLinks.create(
    allowed.value.userId,
    {
      id,
      worksiteId,
      employerId,
      label: label.label,
      expiresOn: expiresOn as LocalDate,
      createdAt: new Date(deps.clock.now()).toISOString(),
    },
    await deps.hash(token),
  );
  if (result === 'site-archived') return fail({ kind: 'conflict', reason: 'site-archived' });
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.snagLinks.get(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok({ link: linkJson(stored, today), token });
}

/** Ends a link at once. Revoking a revoked link returns it unchanged. */
export async function revokeSnagLink(
  deps: SnagLinkDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<SnagLink>> {
  const allowed = authorize(actor);
  if (!allowed.ok) return allowed;
  const link = UUID.test(id) ? await deps.snagLinks.get(id) : null;
  if (link === null) return fail({ kind: 'not-found' });
  if (link.revokedAt === null)
    await deps.snagLinks.revoke(allowed.value.userId, id, new Date(deps.clock.now()).toISOString());
  const stored = await deps.snagLinks.get(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok(linkJson(stored, await companyToday(deps)));
}

/**
 * The public view behind a link token: the company's name, the site's label, the employer's name
 * and that employer's snags on that site. Not-found for an unknown, revoked or expired token and
 * for an archived site, all alike. Each successful view is counted.
 */
export async function viewSnagLink(
  deps: SnagLinkDeps,
  input: unknown,
): Promise<Result<SnagLinkView>> {
  const found = await usableLink(deps, input);
  if (!found.ok) return found;
  const link = found.value;
  const snags = snagsForEmployer(await deps.snags.listForSite(link.worksiteId), link.employerId);
  await deps.snagLinks.recordOpening(link.id, new Date(deps.clock.now()).toISOString());
  return ok({
    companyName: await deps.companyName(),
    siteLabel: link.siteLabel,
    employerName: link.employerName,
    snags,
  });
}

/**
 * The bytes of one photo of a snag the link shows. The token travels in the request body, never
 * in a URL, and is checked exactly as for the view on every request, so a revoked or expired link
 * stops serving photos at once. A photo of another company's snag, of another site or not stored
 * answers the same not-found. Not counted as an opening.
 */
export async function readSnagLinkPhoto(
  deps: SnagLinkDeps,
  input: unknown,
  photoId: string,
): Promise<Result<SnagLinkPhoto>> {
  const found = await usableLink(deps, input);
  if (!found.ok) return found;
  const link = found.value;
  const photo = UUID.test(photoId) ? await deps.snags.getPhoto(photoId) : null;
  if (photo?.state !== 'stored') return fail({ kind: 'not-found' });
  const snag = await deps.snags.get(photo.snagId);
  if (snag?.worksiteId !== link.worksiteId || snag.responsibleEmployerId !== link.employerId)
    return fail({ kind: 'not-found' });
  const object = await deps.objects.get(photo.objectKey);
  return object === null
    ? fail({ kind: 'not-found' })
    : ok({ contentType: photo.contentType, sizeBytes: photo.sizeBytes, object });
}

/**
 * The link behind a token in a request body, while it works: not-found for an unknown, revoked
 * or expired token and for an archived site, all alike.
 */
async function usableLink(deps: SnagLinkDeps, input: unknown): Promise<Result<SnagLinkWithSite>> {
  const token = asBody(input)['token'];
  if (typeof token !== 'string')
    return fail({ kind: 'invalid', field: 'token', reason: 'required' });
  if (!plausibleLinkToken(token)) return fail({ kind: 'not-found' });
  const link = await deps.snagLinks.findByTokenHash(await deps.hash(token));
  if (link === null || link.siteState !== 'active') return fail({ kind: 'not-found' });
  if (linkState(link, await companyToday(deps)) !== 'active') return fail({ kind: 'not-found' });
  return ok(link);
}
