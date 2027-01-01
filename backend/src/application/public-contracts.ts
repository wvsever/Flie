/**
 * A project's public works contract and its claims (BC25, ADR 0082), for administrators. The facts
 * are stored with a version and an audit event; no rule on the server reads them, nothing is
 * refused because a deadline passed and nothing is sent to an authority.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import {
  CLAIMS_PER_CONTRACT,
  decreeByItself,
  EVENTS_PER_CONTRACT,
  readClaimStatement,
  readPublicClaim,
  readPublicContract,
  readPublicEvent,
  sameClaim,
  sameEvent,
  sameLines,
  type ClaimLine,
  type PublicClaim,
  type PublicContract,
  type PublicEvent,
  type SiteEvent,
} from '../domain/public-contracts';
import { PHOTOS_PER_EVENT, readPhoto } from '../domain/attached-files';
import { subcontractorLevels } from '../domain/recognitions';
import { hasPermission } from '../domain/roles';
import type { SiteRegion, Worksite } from '../domain/sites';
import type { ChainStore } from './chain';
import {
  readAttached,
  removeAllAttached,
  removeAttached,
  storeAttached,
  type AttachedFileDeps,
  type FileOwner,
  type OpenedFile,
} from './attached-files';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { RecognitionStore } from './recognitions';
import { siteProjectTerm, type ProjectTermStore, type SiteProjectTerm } from './project-terms';
import { siteTerm, type PublicTermStore, type SitePublicTerm } from './public-terms';
import type { SiteStore } from './site-ports';

export interface PublicContractStore {
  contract(projectId: string): Promise<PublicContract | null>;
  /** Writes `value` over the version before it (none for version 1); false when that changed. */
  saveContract(value: PublicContract, actorId: string, at: string): Promise<boolean>;
  /** Removes a contract without claims or events; false when there was none to remove. */
  removeContract(projectId: string, actorId: string, at: string): Promise<boolean>;
  /** The project's claims, latest first. */
  claims(projectId: string): Promise<PublicClaim[]>;
  claim(id: string): Promise<PublicClaim | null>;
  /** As `saveContract`, for one claim. */
  saveClaim(value: PublicClaim, actorId: string, at: string): Promise<boolean>;
  removeClaim(id: string, actorId: string, at: string): Promise<boolean>;
  /** What happened on the contract, latest first (BC43). */
  events(projectId: string): Promise<PublicEvent[]>;
  event(id: string): Promise<PublicEvent | null>;
  /** As `saveContract`, for one event. */
  saveEvent(value: PublicEvent, actorId: string, at: string): Promise<boolean>;
  removeEvent(id: string, actorId: string, at: string): Promise<boolean>;
  /** The statement lines of every claim of the project, by claim and in their order. */
  statements(projectId: string): Promise<ReadonlyMap<string, readonly ClaimLine[]>>;
  /** Replaces a claim's lines and sets its amount, over the version before `claim.version`. */
  saveStatement(
    claim: PublicClaim,
    lines: readonly ClaimLine[],
    actorId: string,
    at: string,
  ): Promise<boolean>;
}

export interface PublicContractDeps {
  readonly contracts: PublicContractStore;
  readonly terms: Pick<PublicTermStore, 'facts'>;
  readonly privateTerms: Pick<ProjectTermStore, 'facts'>;
  readonly chain: Pick<ChainStore, 'list'>;
  readonly recognitions: Pick<RecognitionStore, 'ofChain'>;
  readonly choices: CompanyChoicesDeps['choices'];
  readonly store: Pick<SiteStore, 'getProject' | 'getWorksite' | 'worksiteIdsForUser'>;
  readonly clock: { now(): string };
  readonly companyTimeZone: () => Promise<string>;
}
/** With what the photos of an event need (ADR 0189). */
export type PublicEventDeps = PublicContractDeps & AttachedFileDeps;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const asBody = (raw: unknown): Readonly<Record<string, unknown>> =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw)
    ? (raw as Readonly<Record<string, unknown>>)
    : {};
const nowOf = (deps: PublicContractDeps): string => new Date(deps.clock.now()).toISOString();
const isVersion = (raw: unknown): raw is number =>
  typeof raw === 'number' && Number.isSafeInteger(raw) && raw >= 0;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** An administrator, and a project that exists. */
async function allowedFor(
  deps: PublicContractDeps,
  actor: Actor | null,
  projectId: unknown,
): Promise<Result<{ actorId: string; projectId: string }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (
    typeof projectId !== 'string' ||
    !UUID.test(projectId) ||
    (await deps.store.getProject(projectId)) === null
  )
    return fail({ kind: 'not-found' });
  return ok({ actorId: allowed.value.userId, projectId });
}

export async function getPublicContract(
  deps: PublicContractDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ contract: PublicContract | null; claims: PublicClaim[] }>> {
  const allowed = await allowedFor(deps, actor, projectId);
  if (!allowed.ok) return allowed;
  const contract = await deps.contracts.contract(projectId);
  return ok({ contract, claims: contract === null ? [] : await deps.contracts.claims(projectId) });
}

/** A subcontractor on the project, and whether its dossier holds a recognition today (BC31). */
export interface SiteSubcontractor {
  readonly name: string;
  /** 1 for a direct subcontractor of the main contractor; null when that is not recorded. */
  readonly level: number | null;
  readonly recognition: 'recorded' | 'ended' | 'not-recorded';
}

/**
 * What a site's supervisor may read: the days and the subcontractors' names, never an amount, a
 * company number, a reference or the guarantee.
 */
export interface SitePublicContract {
  /** Without the estimate: `decree` says only whether the royal decree applies by itself. */
  readonly contract:
    | (Pick<
        PublicContract,
        | 'authority'
        | 'category'
        | 'processingDays'
        | 'warrantyMonths'
        | 'completedOn'
        | 'provisionalOn'
        | 'finalOn'
        | 'verificationDays'
      > & { readonly decree: 'yes' | 'no' | 'unknown' })
    | null;
  readonly claims: readonly Omit<PublicClaim, 'id' | 'projectId' | 'amountCents' | 'version'>[];
  /** The contract's term and stops (BC97 and BC117); null while the office typed none. */
  readonly term: SitePublicTerm | null;
  /** The term of a contract with a private customer (BC97); null beside a public works contract. */
  readonly privateTerm: SiteProjectTerm | null;
  readonly subcontractors: readonly SiteSubcontractor[];
  /** Whether the company lets the site record events (BC43). */
  readonly recordsEvents: boolean;
}

interface SiteScope {
  readonly site: Worksite;
  readonly today: LocalDate;
  readonly actorId: string;
}

/** Administrators and the site's supervisors today; another site is "not found". */
async function siteFor(
  deps: PublicContractDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteScope>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const today = localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, today, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  return ok({ site, today, actorId: actor.userId });
}

const siteEvent = (event: PublicEvent): SiteEvent => ({
  id: event.id,
  kind: event.kind,
  occurredOn: event.occurredOn,
  occurredAt: event.occurredAt,
  description: event.description,
  effect: event.effect,
  answerBy: event.answerBy,
  sentOn: event.sentOn,
});

/** For administrators and the site's supervisors today; another site is "not found". */
export async function getSitePublicContract(
  deps: PublicContractDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SitePublicContract>> {
  const scope = await siteFor(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const { site, today } = scope.value;
  const contract = site.projectId === null ? null : await deps.contracts.contract(site.projectId);
  if (contract === null)
    return ok({
      contract: null,
      claims: [],
      term: null,
      privateTerm:
        site.projectId === null
          ? null
          : siteProjectTerm(await deps.privateTerms.facts(site.projectId)),
      subcontractors: [],
      recordsEvents: false,
    });
  const {
    authority,
    category,
    processingDays,
    warrantyMonths,
    completedOn,
    provisionalOn,
    finalOn,
    verificationDays,
    buyer,
  } = contract;
  return ok({
    contract: {
      authority,
      category,
      processingDays,
      warrantyMonths,
      completedOn,
      provisionalOn,
      finalOn,
      verificationDays,
      buyer,
      decree: decreeByItself(contract),
    },
    claims: (await deps.contracts.claims(contract.projectId)).map(
      ({ label, receivedOn, recordOn, invoiceOn, suspendedDays, paidOn, slowNoticeOn }) => ({
        label,
        receivedOn,
        recordOn,
        invoiceOn,
        suspendedDays,
        paidOn,
        slowNoticeOn,
      }),
    ),
    term: siteTerm(await deps.terms.facts(contract.projectId)),
    privateTerm: null,
    subcontractors: await siteSubcontractors(deps, contract.projectId, today),
    recordsEvents: (await currentChoices(deps.choices)).publicSiteEvents,
  });
}

async function siteSubcontractors(
  deps: PublicContractDeps,
  projectId: string,
  today: string,
): Promise<SiteSubcontractor[]> {
  const [parties, recorded] = await Promise.all([
    deps.chain.list(projectId),
    deps.recognitions.ofChain(projectId),
  ]);
  return subcontractorLevels(parties).map(({ id, name, level }) => {
    const own = recorded.filter((one) => one.partyId === id);
    const holds = own.some((one) => one.validUntil === null || one.validUntil >= today);
    return {
      name,
      level,
      recognition: holds ? 'recorded' : own.length > 0 ? 'ended' : 'not-recorded',
    };
  });
}

/** Marks a project as a public contract (version 0) or changes its terms (the version read). */
export async function savePublicContract(
  deps: PublicContractDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ contract: PublicContract }>> {
  const allowed = await allowedFor(deps, actor, projectId);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!isVersion(body['version']))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readPublicContract(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const contract = { projectId, ...read.fields, version: body['version'] + 1 };
  return (await deps.contracts.saveContract(contract, allowed.value.actorId, nowOf(deps)))
    ? ok({ contract })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Undoes the marking; refused while claims or events are recorded, so none is lost with it. */
export async function removePublicContract(
  deps: PublicContractDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ removed: true }>> {
  const allowed = await allowedFor(deps, actor, projectId);
  if (!allowed.ok) return allowed;
  if ((await deps.contracts.contract(projectId)) === null) return fail({ kind: 'not-found' });
  return (await deps.contracts.removeContract(projectId, allowed.value.actorId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'conflict', reason: 'has-claims' });
}

/** Records a claim (version 0) or changes it. The browser chooses the id; a repeat answers alike. */
export async function savePublicClaim(
  deps: PublicContractDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ claim: PublicClaim }>> {
  const body = asBody(raw);
  const allowed = await allowedFor(deps, actor, body['projectId']);
  if (!allowed.ok) return allowed;
  if (!UUID.test(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const { projectId, actorId } = allowed.value;
  if (!isVersion(body['version']))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readPublicClaim(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const claim: PublicClaim = { id, projectId, ...read.fields, version: body['version'] + 1 };
  const stored = await deps.contracts.claim(id);
  if (stored !== null && stored.projectId !== projectId) return fail({ kind: 'not-found' });
  if (stored?.version === claim.version && sameClaim(stored, claim)) return ok({ claim: stored });
  if ((stored?.version ?? 0) !== body['version'])
    return fail({ kind: 'conflict', reason: 'stale-version' });
  if (stored === null) {
    if ((await deps.contracts.contract(projectId)) === null)
      return fail({ kind: 'conflict', reason: 'no-public-contract' });
    if ((await deps.contracts.claims(projectId)).length >= CLAIMS_PER_CONTRACT)
      return fail({ kind: 'conflict', reason: 'too-many-claims' });
  }
  return (await deps.contracts.saveClaim(claim, actorId, nowOf(deps)))
    ? ok({ claim })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removePublicClaim(
  deps: PublicContractDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.contracts.removeClaim(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Every claim's detailed statement (art. 95, § 1; ADR 0094), for the project's administrators. */
export async function getClaimStatements(
  deps: PublicContractDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ statements: { claimId: string; lines: readonly ClaimLine[] }[] }>> {
  const allowed = await allowedFor(deps, actor, projectId);
  if (!allowed.ok) return allowed;
  const statements = await deps.contracts.statements(projectId);
  return ok({ statements: [...statements].map(([claimId, lines]) => ({ claimId, lines })) });
}

/**
 * Replaces a claim's statement and sets the claim's amount to what it adds up to in the browser.
 * It holds what the office typed or copied; no price or quantity is checked against the quotation.
 */
export async function saveClaimStatement(
  deps: PublicContractDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ claim: PublicClaim; lines: readonly ClaimLine[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const stored = UUID.test(id) ? await deps.contracts.claim(id) : null;
  if (stored === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const { version } = body;
  if (!isVersion(version)) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readClaimStatement(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { amountCents, lines } = read.fields;
  if (stored.version === version + 1 && stored.amountCents === amountCents) {
    const current = (await deps.contracts.statements(stored.projectId)).get(id) ?? [];
    if (sameLines(current, lines)) return ok({ claim: stored, lines });
  }
  if (stored.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const claim = { ...stored, amountCents, version: version + 1 };
  return (await deps.contracts.saveStatement(claim, lines, allowed.value.userId, nowOf(deps)))
    ? ok({ claim, lines })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** The ids of an event's stored photos, oldest first. */
interface WithPhotos {
  readonly photos: readonly string[];
}
async function photosOf(
  deps: PublicEventDeps,
  projectId: string,
): Promise<(eventId: string) => string[]> {
  const photos = await deps.attached.eventPhotos(projectId);
  return (eventId) => photos.filter((photo) => photo.eventId === eventId).map(({ id }) => id);
}

/** What happened on a public contract, for administrators (BC43, ADR 0097). */
export async function getPublicEvents(
  deps: PublicEventDeps,
  actor: Actor | null,
  projectId: string,
): Promise<
  Result<{
    readonly events: readonly (PublicEvent & WithPhotos)[];
    /** Whether the installation has the key photos are sealed with. */
    readonly photosReady: boolean;
  }>
> {
  const allowed = await allowedFor(deps, actor, projectId);
  if (!allowed.ok) return allowed;
  const [events, photos] = await Promise.all([
    deps.contracts.events(projectId),
    photosOf(deps, projectId),
  ]);
  return ok({
    events: events.map((event) => ({ ...event, photos: photos(event.id) })),
    photosReady: deps.sealer !== null,
  });
}

/** Records an event (version 0) or changes it. The browser chooses the id; a repeat answers alike. */
export async function savePublicEvent(
  deps: PublicContractDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ event: PublicEvent }>> {
  const body = asBody(raw);
  const allowed = await allowedFor(deps, actor, body['projectId']);
  if (!allowed.ok) return allowed;
  if (!UUID.test(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const { projectId, actorId } = allowed.value;
  if (!isVersion(body['version']))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const today = localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
  const read = readPublicEvent(body, today);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = await deps.contracts.event(id);
  const event: PublicEvent = {
    id,
    projectId,
    ...read.fields,
    // Where it was recorded stays as it was; the office cannot set it.
    worksiteId: stored?.worksiteId ?? null,
    siteLabel: stored?.siteLabel ?? null,
    version: body['version'] + 1,
  };
  if (stored !== null && stored.projectId !== projectId) return fail({ kind: 'not-found' });
  if (stored?.version === event.version && sameEvent(stored, event)) return ok({ event: stored });
  if ((stored?.version ?? 0) !== body['version'])
    return fail({ kind: 'conflict', reason: 'stale-version' });
  if (stored === null) {
    if ((await deps.contracts.contract(projectId)) === null)
      return fail({ kind: 'conflict', reason: 'no-public-contract' });
    if ((await deps.contracts.events(projectId)).length >= EVENTS_PER_CONTRACT)
      return fail({ kind: 'conflict', reason: 'too-many-events' });
  }
  return (await deps.contracts.saveEvent(event, actorId, nowOf(deps)))
    ? ok({ event })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export interface SitePublicEvents {
  /** The company choice; nothing is read while it is off. */
  readonly enabled: boolean;
  readonly siteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
  readonly country: string;
  readonly today: LocalDate;
  /** Whether the royal decree applies by itself; null when the site has no public contract. */
  readonly decree: 'yes' | 'no' | 'unknown' | null;
  /** What was recorded from this site, latest first; never what the office added elsewhere. */
  readonly events: readonly (SiteEvent & WithPhotos)[];
  /** Whether a photo can be added: the installation has the key they are sealed with. */
  readonly photosReady: boolean;
}

/** The page of a site's supervisors and administrators; the phone keeps it for later. */
export async function getSitePublicEvents(
  deps: PublicEventDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SitePublicEvents>> {
  const scope = await siteFor(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const { site, today } = scope.value;
  const enabled = (await currentChoices(deps.choices)).publicSiteEvents;
  const contract =
    enabled && site.projectId !== null ? await deps.contracts.contract(site.projectId) : null;
  const photos = contract === null ? null : await photosOf(deps, contract.projectId);
  return ok({
    enabled,
    siteLabel: site.label,
    address: site.address,
    region: site.region,
    country: site.country,
    today,
    decree: contract === null ? null : decreeByItself(contract),
    events:
      contract === null
        ? []
        : (await deps.contracts.events(contract.projectId))
            .filter((event) => event.worksiteId === worksiteId)
            .map((event) => ({ ...siteEvent(event), photos: photos?.(event.id) ?? [] })),
    photosReady: deps.sealer !== null,
  });
}

/**
 * Records an event from the site, through the phone's outbox (BC43): a company choice, off by
 * default. The supervisor adds only; the office changes it and records what it sent. The phone
 * chooses the id, so a repeat answers with what is stored, also after the office changed it.
 */
export async function recordSiteEvent(
  deps: PublicContractDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<{ readonly event: SiteEvent; readonly replayed: boolean }>> {
  const scope = await siteFor(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const { site, today, actorId } = scope.value;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const replay = (stored: PublicEvent): Result<{ event: SiteEvent; replayed: boolean }> =>
    stored.worksiteId === worksiteId
      ? ok({ event: siteEvent(stored), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.contracts.event(id);
  if (stored !== null) return replay(stored);
  if (!(await currentChoices(deps.choices)).publicSiteEvents)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });
  const { projectId } = site;
  if (projectId === null || (await deps.contracts.contract(projectId)) === null)
    return fail({ kind: 'conflict', reason: 'no-public-contract' });
  // What the office sent is the office's to record.
  const read = readPublicEvent({ ...body, sentOn: null, figuresSentOn: null }, today);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if ((await deps.contracts.events(projectId)).length >= EVENTS_PER_CONTRACT)
    return fail({ kind: 'conflict', reason: 'too-many-events' });
  const event: PublicEvent = {
    id,
    projectId,
    ...read.fields,
    worksiteId,
    siteLabel: site.label,
    version: 1,
  };
  if (await deps.contracts.saveEvent(event, actorId, nowOf(deps)))
    return ok({ event: siteEvent(event), replayed: false });
  const raced = await deps.contracts.event(id);
  return raced === null ? fail({ kind: 'conflict', reason: 'stale-version' }) : replay(raced);
}

/** Removes an event with its photos, objects first. */
export async function removePublicEvent(
  deps: PublicEventDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { userId } = allowed.value;
  const event = UUID.test(id) ? await deps.contracts.event(id) : null;
  if (event === null) return fail({ kind: 'not-found' });
  await removeAllAttached(deps, ownerOf(event), userId);
  return (await deps.contracts.removeEvent(id, userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

// ---- Photos with an event (ADR 0189) -----------------------------------------------

const ownerOf = ({ id, projectId }: PublicEvent): FileOwner => ({
  kind: 'public-event',
  id,
  projectId,
});

/**
 * An event whose photos the actor may see: every event for an administrator, and for a supervisor
 * those recorded on a site they supervise today, while the company lets the site record events.
 */
async function eventFor(
  deps: PublicEventDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ event: PublicEvent; actorId: string }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const event = UUID.test(id) ? await deps.contracts.event(id) : null;
  if (event === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const site = await siteFor(deps, actor, event.worksiteId ?? '');
    if (!site.ok) return site;
    if (!(await currentChoices(deps.choices)).publicSiteEvents) return fail({ kind: 'not-found' });
  }
  return ok({ event, actorId: actor.userId });
}

/** Adds a photo to an event; the same photo sent again answers alike. */
export async function addEventPhoto(
  deps: PublicEventDeps,
  actor: Actor | null,
  eventId: string,
  upload: {
    readonly photoId: string;
    readonly declaredType: string | null;
    readonly bytes: Uint8Array;
  },
): Promise<Result<{ readonly id: string; readonly replayed: boolean }>> {
  const found = await eventFor(deps, actor, eventId);
  if (!found.ok) return found;
  const read = readPhoto(upload.bytes, upload.declaredType);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { event, actorId } = found.value;
  const file = { id: upload.photoId, bytes: upload.bytes, contentType: read.fields };
  const stored = await storeAttached(deps, ownerOf(event), actorId, file, PHOTOS_PER_EVENT);
  return stored.ok ? ok({ id: upload.photoId, replayed: stored.value.replayed }) : stored;
}

export async function openEventPhoto(
  deps: PublicEventDeps,
  actor: Actor | null,
  eventId: string,
  photoId: string,
): Promise<Result<OpenedFile>> {
  const found = await eventFor(deps, actor, eventId);
  return found.ok ? readAttached(deps, ownerOf(found.value.event), photoId) : found;
}

/** For administrators: the site adds only, as with the events themselves. */
export async function removeEventPhoto(
  deps: PublicEventDeps,
  actor: Actor | null,
  eventId: string,
  photoId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const found = await eventFor(deps, actor, eventId);
  return found.ok
    ? removeAttached(deps, ownerOf(found.value.event), photoId, found.value.actorId)
    : found;
}
