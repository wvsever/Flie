/**
 * What a supervisor enters from the site (ADR 0200): an accident for the log (BC37, ADR 0112) and
 * damage or theft for the insurer's files (BC73, ADR 0139). Each is a company choice of its own.
 * A supervisor adds for a site they supervised that day, today or up to six days back, and reads
 * nothing back: both registers stay with the administrators, who complete what was entered.
 */
import { ACCIDENTS_MAX, readAccident, type Accident } from '../domain/accident-log';
import type { LocalDate } from '../domain/dates';
import { isLocalDate } from '../domain/dates';
import { isRecordId, readRegisterFields, REGISTERS } from '../domain/office-registers';
import { hasPermission } from '../domain/roles';
import type { Worksite } from '../domain/sites';
import { isWritableDay } from '../domain/site-diary';
import type { AccidentDeps } from './accident-log';
import { currentChoices } from './company-choices';
import type { CrewMessageStore } from './crew-message-ports';
import type { Actor } from './identity-ports';
import type { OfficeRegisterDeps, RegisterRecord } from './office-registers';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';
import { today } from './sites';

/** One line a supervisor entered: who and when, never whom or what it is about. */
export interface SiteReportLine {
  readonly id: string;
  readonly by: string;
  readonly at: string;
  /** Still for the office: an accident without a decision, or a file nobody changed or closed. */
  readonly open: boolean;
}
export interface SiteReportStore {
  /** Newest first; the facts are encrypted, so whether one is open is not known here. */
  accidents(): Promise<Omit<SiteReportLine, 'open'>[]>;
  damage(): Promise<SiteReportLine[]>;
}

export interface SiteReportDeps extends AccidentDeps, OfficeRegisterDeps {
  readonly reports: SiteReportStore;
  readonly crewMessages: Pick<CrewMessageStore, 'crewOn'>;
}

export interface SiteReportForm {
  readonly siteLabel: string;
  readonly today: LocalDate;
  readonly accident: boolean;
  readonly damage: boolean;
  readonly crew: readonly { readonly id: string; readonly displayName: string }[];
}

/** What the company lets supervisors enter; an accident only while it keeps the log and has its key. */
async function entries(
  deps: SiteReportDeps,
): Promise<{ readonly accident: boolean; readonly damage: boolean }> {
  const choices = await currentChoices(deps.choices);
  return {
    accident:
      choices.accidentLog && choices.siteAccidentEntry && (await deps.accidents.available()),
    damage: choices.siteDamageEntry,
  };
}

/** The site for one of its supervisors today; another site looks like an unknown one. */
export async function supervisedSite(
  deps: { readonly store: Pick<SiteStore, 'getWorksite' | 'worksiteIdsForUser'> },
  actor: Actor | null,
  worksiteId: string,
  day: LocalDate,
): Promise<Result<{ readonly actor: Actor; readonly site: Worksite }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'forbidden' });
  const site = isRecordId(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const supervised = await deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor');
  return supervised.includes(worksiteId) ? ok({ actor, site }) : fail({ kind: 'not-found' });
}

export async function siteReportForm(
  deps: SiteReportDeps,
  actor: Actor | null,
  worksiteId: string,
  rawDay: string | null,
): Promise<Result<SiteReportForm>> {
  const now = await today(deps);
  const allowed = await supervisedSite(deps, actor, worksiteId, now);
  if (!allowed.ok) return allowed;
  const day = rawDay ?? now;
  if (!isLocalDate(day)) return fail({ kind: 'invalid', field: 'day', reason: 'date' });
  if (!isWritableDay(day, now))
    return fail({ kind: 'invalid', field: 'day', reason: 'diary-window' });
  const on = await entries(deps);
  const ids = on.accident
    ? (await deps.crewMessages.crewOn(worksiteId, day)).map(({ workerId }) => workerId)
    : [];
  const crew = ids.length === 0 ? [] : (await deps.store.crewRecords(ids)).workers;
  return ok({
    siteLabel: allowed.value.site.label,
    today: now,
    ...on,
    crew: crew
      .map(({ id, displayName }) => ({ id, displayName }))
      .sort((a, b) => a.displayName.localeCompare(b.displayName)),
  });
}

export type Recorded = Result<{ readonly recorded: true; readonly replayed: boolean }>;
export const recorded = (replayed: boolean): Recorded => ok({ recorded: true, replayed });
const REUSED: Recorded = fail({ kind: 'conflict', reason: 'mutation-reused' });

export async function addSiteReport(
  deps: SiteReportDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Recorded> {
  const now = await today(deps);
  const allowed = await supervisedSite(deps, actor, worksiteId, now);
  if (!allowed.ok) return allowed;
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const { id, happenedOn } = body;
  if (!isRecordId(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const accident = body['kind'] === 'accident';
  const on = await entries(deps);
  if (!(accident ? on.accident : on.damage))
    return fail({ kind: 'conflict', reason: 'switched-off' });
  if (!isLocalDate(happenedOn))
    return fail({ kind: 'invalid', field: 'happenedOn', reason: 'date' });
  if (!isWritableDay(happenedOn, now))
    return fail({ kind: 'invalid', field: 'happenedOn', reason: 'diary-window' });
  const { userId } = allowed.value.actor;
  const { site } = allowed.value;
  const then = await deps.store.worksiteIdsForUser(userId, happenedOn, 'supervisor');
  if (!then.includes(worksiteId))
    return fail({ kind: 'invalid', field: 'happenedOn', reason: 'not-supervised' });
  if (site.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  return accident
    ? addAccident(deps, userId, site, id, { ...body, happenedOn }, now)
    : addDamage(deps, userId, site, id, body, now);
}

async function addAccident(
  deps: SiteReportDeps,
  userId: string,
  site: Worksite,
  id: string,
  body: Readonly<Record<string, unknown>> & { readonly happenedOn: LocalDate },
  now: LocalDate,
): Promise<Recorded> {
  const read = readAccident(
    {
      ...body,
      worksiteId: site.id,
      place: [site.label, site.address]
        .filter((part) => part !== '')
        .join(', ')
        .slice(0, 200),
      toldOn: now,
      commuting: false,
      // The rest is the office's to decide.
      handling: 'undecided',
      worsenedOn: null,
      declaredOn: null,
      insurerReference: null,
    },
    now,
  );
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields } = read;
  const existing = await deps.accidents.get(id);
  if (existing !== null)
    // The office may have completed it since, so only what it is about is compared.
    return existing.worksiteId === site.id &&
      existing.workerId === fields.workerId &&
      existing.happenedOn === fields.happenedOn
      ? recorded(true)
      : REUSED;
  const crew = await deps.crewMessages.crewOn(site.id, fields.happenedOn);
  if (!crew.some(({ workerId }) => workerId === fields.workerId))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'not-on-site' });
  if ((await deps.accidents.count()) >= ACCIDENTS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const line: Accident = {
    id,
    ...fields,
    version: 1,
    recordedAt: new Date(deps.clock.now()).toISOString(),
  };
  return (await deps.accidents.add(line, userId, 'accident.reported')) === 'added'
    ? recorded(false)
    : REUSED;
}

async function addDamage(
  deps: SiteReportDeps,
  userId: string,
  site: Worksite,
  id: string,
  body: Readonly<Record<string, unknown>>,
  now: LocalDate,
): Promise<Recorded> {
  const spec = REGISTERS.damageFiles;
  const { kind, happenedOn, happenedAt, place, description, toolId } = body;
  // Only what is seen on site: the policy, the insurer's days and the amounts are the office's.
  const read = readRegisterFields(
    spec,
    { kind, happenedOn, happenedAt, place, description, toolId, worksiteId: site.id },
    now,
  );
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields } = read;
  const same = (stored: RegisterRecord | null): Recorded =>
    stored?.['worksiteId'] === site.id &&
    stored['kind'] === fields['kind'] &&
    stored['happenedOn'] === fields['happenedOn']
      ? recorded(true)
      : REUSED;
  const existing = await deps.registers.get(spec, id);
  if (existing !== null) return same(existing);
  if (
    fields['toolId'] !== null &&
    !(await deps.registers.siteTools(site.id)).some((tool) => tool.id === fields['toolId'])
  )
    return fail({ kind: 'invalid', field: 'toolId', reason: 'unknown' });
  const at = new Date(deps.clock.now()).toISOString();
  const added = await deps.registers.add(
    spec,
    { ...fields, id, version: 1 },
    userId,
    at,
    'reported',
  );
  if (added === 'added') return recorded(false);
  if (added === 'full') return fail({ kind: 'conflict', reason: 'too-many-records' });
  return same(await deps.registers.get(spec, id));
}

/** For administrators: which lines came from a site, and which still wait for the office. */
export async function listSiteReports(
  deps: Pick<SiteReportDeps, 'accidents' | 'choices' | 'reports'>,
  actor: Actor | null,
): Promise<Result<{ readonly accidents: SiteReportLine[]; readonly damage: SiteReportLine[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage') || !hasPermission(actor.role, 'workers:manage'))
    return fail({ kind: 'forbidden' });
  const { accidentLog } = await currentChoices(deps.choices);
  const [accidents, damage] = await Promise.all([
    accidentLog ? deps.reports.accidents() : [],
    deps.reports.damage(),
  ]);
  // The lines are opened only to see which still wait; nothing of them is returned.
  const undecided = new Set(
    accidents.length === 0 || !(await deps.accidents.available())
      ? []
      : (await deps.accidents.list())
          .filter(({ handling }) => handling === 'undecided')
          .map(({ id }) => id),
  );
  return ok({
    accidents: accidents.map((line) => ({ ...line, open: undecided.has(line.id) })),
    damage,
  });
}
