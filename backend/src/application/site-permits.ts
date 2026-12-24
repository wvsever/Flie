/**
 * Municipal and road-authority permits per site (BC16, ADR 0036). Administrators record, extend
 * and remove them; a supervisor reads the permits of the sites they supervise; the crew of a site
 * reads a narrower view of its permits on Today, for the sites they are assigned to that day.
 * Recorded by hand: no copies of documents, nothing requested from an authority, and no rule
 * reads them. The reminder and the plan's gaps are worked out in the browser. Every change is
 * audited without the reference, the authority or the conditions.
 */
import {
  DEFAULT_REMINDER_DAYS,
  PERMITS_PER_SITE,
  changeAction,
  crewPermits,
  readReminderDays,
  readSitePermit,
  type CrewSitePermit,
  type SitePermit,
  type SitePermitKind,
} from '../domain/site-permits';
import type { LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { SiteRegion } from '../domain/sites';
import type { MailFailure } from './mail-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { getWorksite, listWorksites, myDay, type SiteDeps } from './sites';

export interface SitePermitSettings {
  readonly reminderDays: number;
  /** Whether the nightly run e-mails the company's mailbox (ADR 0052); off by default. */
  readonly emailReminders: boolean;
  /**
   * Whether the same nightly run also e-mails it before a vehicle paper ends (BC45, ADR 0049
   * amendment of 7 December 2026); off by default.
   */
  readonly vehiclePaperEmailReminders: boolean;
  /** 0 until an administrator first saves the setting. */
  readonly version: number;
}

export type PermitReminderState = 'pending' | 'sent' | 'failed';

/** One permit's e-mailed reminder for one last day (ADR 0052): no address and no permit text. */
export interface PermitReminderRecord {
  readonly id: string;
  readonly permitId: string;
  readonly worksiteId: string;
  readonly kind: SitePermitKind;
  readonly validUntil: LocalDate;
  /** The send's id, given to the provider as its idempotency key. */
  readonly sendKey: string;
  readonly state: PermitReminderState;
  readonly failure: MailFailure | null;
  readonly provider: string | null;
  readonly providerMessageId: string | null;
  readonly attempts: number;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface SitePermitStore {
  /** Permits of these sites, or of every active site; by site, then last day. */
  list(worksiteIds: readonly string[] | 'active'): Promise<SitePermit[]>;
  get(id: string): Promise<SitePermit | null>;
  countForSite(worksiteId: string): Promise<number>;
  /** 'duplicate' when the id exists. */
  create(actorId: string, permit: SitePermit, now: string): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  update(
    actorId: string,
    permit: SitePermit,
    action: 'site-permit.extended' | 'site-permit.changed',
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** False when the stored version no longer matches. */
  remove(
    actorId: string,
    permit: SitePermit,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  settings(): Promise<SitePermitSettings | null>;
  /** False when the stored version no longer matches. */
  saveSettings(
    actorId: string,
    settings: Omit<SitePermitSettings, 'version'>,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** The e-mailed reminders of permits that still exist, newest first. */
  reminders(limit: number): Promise<PermitReminderRecord[]>;
  reminderFor(permitId: string, validUntil: LocalDate): Promise<PermitReminderRecord | null>;
  /** Records a new pending reminder; false when one exists for that permit and last day. */
  claimReminder(record: PermitReminderRecord): Promise<boolean>;
  /**
   * Takes over a reminder an earlier night left failed or pending, with a new send key for a
   * failed one; false when another run changed it since `before` was read.
   */
  retryReminder(before: PermitReminderRecord, sendKey: string, now: string): Promise<boolean>;
  /** Records the provider's answer. */
  finishReminder(
    id: string,
    outcome:
      | { readonly ok: true; readonly provider: string; readonly messageId: string }
      | { readonly ok: false; readonly provider: string; readonly reason: MailFailure },
    now: string,
  ): Promise<void>;
}

export interface SitePermitDeps extends SiteDeps {
  readonly permits: SitePermitStore;
}

/**
 * Whether reminders can leave by e-mail (ADR 0052): a provider is configured, none is, or the
 * installation is a demo, which never sends.
 */
export type PermitMailState = 'configured' | 'not-configured' | 'demo';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const versionOf = (body: Body): number | null => {
  const version = body['version'];
  return typeof version === 'number' && Number.isSafeInteger(version) ? version : null;
};

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

async function settingsOrDefault(deps: SitePermitDeps): Promise<SitePermitSettings> {
  return (
    (await deps.permits.settings()) ?? {
      reminderDays: DEFAULT_REMINDER_DAYS,
      emailReminders: false,
      vehiclePaperEmailReminders: false,
      version: 0,
    }
  );
}

/**
 * The permits an actor may read, with the company's reminder setting. An administrator reads
 * every active site's permits; a supervisor those of the sites they supervise today; a worker
 * none (403). With `worksiteId`, one site's permits, archived or not; a site the actor may not
 * see answers 404 like an unknown one.
 */
export async function listSitePermits(
  deps: SitePermitDeps,
  actor: Actor | null,
  worksiteId: string | null,
): Promise<Result<{ readonly permits: SitePermit[]; readonly reminderDays: number }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  let scope: readonly string[] | 'active';
  if (worksiteId !== null) {
    if (!UUID.test(worksiteId))
      return fail({ kind: 'invalid', field: 'worksiteId', reason: 'uuid' });
    const site = await getWorksite(deps, actor, worksiteId);
    if (!site.ok) return site;
    scope = [site.value.id];
  } else if (hasPermission(actor.role, 'sites:manage')) {
    scope = 'active';
  } else {
    const visible = await listWorksites(deps, actor);
    if (!visible.ok) return visible;
    scope = visible.value.filter((site) => site.state === 'active').map((site) => site.id);
  }
  const [permits, settings] = await Promise.all([
    Array.isArray(scope) && scope.length === 0 ? [] : deps.permits.list(scope),
    settingsOrDefault(deps),
  ]);
  return ok({ permits, reminderDays: settings.reminderDays });
}

/** With the site's recorded region, from which the phone picks the line on signs (ADR 0036). */
export type CrewPermitView = CrewSitePermit & { readonly region: SiteRegion | null };

/**
 * The permits of the sites the signed-in member is assigned to today, as the crew reads them on
 * Today (ADR 0036 amendment of 5 December 2026): kind, reference, dates and conditions of each
 * permit not ended yet, never who issued it or the office's own dates. Any role reads only its
 * own day's sites, from the session; with `worksiteId`, one of those sites, and any other site,
 * known or not, answers 404. Reading changes nothing.
 */
export async function listMySitePermits(
  deps: SitePermitDeps,
  actor: Actor | null,
  worksiteId: string | null,
): Promise<Result<{ readonly date: string; readonly permits: CrewPermitView[] }>> {
  if (worksiteId !== null && !UUID.test(worksiteId))
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'uuid' });
  const day = await myDay(deps, actor);
  if (!day.ok) return day;
  const sites = [...new Set(day.value.assignments.map((assignment) => assignment.worksite.id))];
  if (worksiteId !== null && !sites.includes(worksiteId)) return fail({ kind: 'not-found' });
  const scope = worksiteId === null ? sites : [worksiteId];
  if (scope.length === 0) return ok({ date: day.value.date, permits: [] });
  const [permits, worksites] = await Promise.all([
    deps.permits.list(scope),
    deps.store.listWorksites(scope),
  ]);
  const regions = new Map(worksites.map((site) => [site.id, site.region ?? null]));
  return ok({
    date: day.value.date,
    permits: crewPermits(permits, day.value.date).map((permit) => ({
      ...permit,
      region: regions.get(permit.worksiteId) ?? null,
    })),
  });
}

/** Records a permit; the id is chosen by the browser, so the same request again returns it. */
export async function addSitePermit(
  deps: SitePermitDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly permit: SitePermit; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const worksiteId = body['worksiteId'];
  if (typeof worksiteId !== 'string')
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'required' });
  const read = readSitePermit(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });

  const existing = await deps.permits.get(id);
  if (existing !== null)
    return existing.worksiteId === worksiteId && existing.kind === read.fields.kind
      ? ok({ permit: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  // Unknown sites answer 404, so an id reveals nothing.
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (site.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  if ((await deps.permits.countForSite(worksiteId)) >= PERMITS_PER_SITE)
    return fail({ kind: 'conflict', reason: 'too-many-permits' });

  const permit: SitePermit = { id, worksiteId, ...read.fields, version: 1 };
  if ((await deps.permits.create(allowed.value.userId, permit, deps.clock.now())) === 'duplicate')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ permit, replayed: false });
}

/** Corrects or extends a permit against the version read; a later last day is an extension. */
export async function updateSitePermit(
  deps: SitePermitDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<SitePermit>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.permits.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  // A permit stays on its site and keeps its kind; another kind is another permit.
  if (body['worksiteId'] !== undefined && body['worksiteId'] !== current.worksiteId)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'not-allowed' });
  if (body['kind'] !== undefined && body['kind'] !== current.kind)
    return fail({ kind: 'invalid', field: 'kind', reason: 'not-allowed' });
  const read = readSitePermit(body, current);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const permit: SitePermit = { ...current, ...read.fields, version: current.version + 1 };
  const action = changeAction(current, read.fields);
  if (!(await deps.permits.update(allowed.value.userId, permit, action, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(permit);
}

/** Removes a permit recorded by mistake or no longer wanted; the audit trail keeps that it was. */
export async function removeSitePermit(
  deps: SitePermitDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.permits.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const version = versionOf(asBody(raw));
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (!(await deps.permits.remove(allowed.value.userId, current, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ removed: true });
}

/** The reminder settings, for administrators, with whether e-mail can leave at all. */
export async function getSitePermitSettings(
  deps: SitePermitDeps,
  actor: Actor | null,
  mail: PermitMailState,
): Promise<Result<SitePermitSettings & { readonly mail: PermitMailState }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return ok({ ...(await settingsOrDefault(deps)), mail });
}

/**
 * Changes how many days before a permit's last day the office is reminded, and whether the
 * nightly run also e-mails the company's mailbox (ADR 0052) before a permit or a vehicle paper
 * ends (ADR 0049 amendment). A field left out keeps its value.
 */
export async function updateSitePermitSettings(
  deps: SitePermitDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<SitePermitSettings>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (
    body['reminderDays'] === undefined &&
    body['emailReminders'] === undefined &&
    body['vehiclePaperEmailReminders'] === undefined
  )
    return fail({ kind: 'invalid', field: 'reminderDays', reason: 'required' });
  const current = await settingsOrDefault(deps);
  const reminderDays =
    body['reminderDays'] === undefined
      ? current.reminderDays
      : readReminderDays(body['reminderDays']);
  if (reminderDays === null)
    return fail({ kind: 'invalid', field: 'reminderDays', reason: 'range' });
  const emailReminders =
    body['emailReminders'] === undefined ? current.emailReminders : body['emailReminders'];
  if (typeof emailReminders !== 'boolean')
    return fail({ kind: 'invalid', field: 'emailReminders', reason: 'boolean' });
  const vehiclePaperEmailReminders =
    body['vehiclePaperEmailReminders'] === undefined
      ? current.vehiclePaperEmailReminders
      : body['vehiclePaperEmailReminders'];
  if (typeof vehiclePaperEmailReminders !== 'boolean')
    return fail({ kind: 'invalid', field: 'vehiclePaperEmailReminders', reason: 'boolean' });
  if (
    !(await deps.permits.saveSettings(
      allowed.value.userId,
      { reminderDays, emailReminders, vehiclePaperEmailReminders },
      version,
      deps.clock.now(),
    ))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ reminderDays, emailReminders, vehiclePaperEmailReminders, version: version + 1 });
}

/** The newest e-mailed reminders, for administrators (ADR 0052). */
export const REMINDERS_LISTED = 100;

export async function listPermitReminders(
  deps: SitePermitDeps,
  actor: Actor | null,
): Promise<Result<{ readonly reminders: PermitReminderRecord[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return ok({ reminders: await deps.permits.reminders(REMINDERS_LISTED) });
}
