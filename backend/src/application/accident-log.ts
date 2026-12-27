/**
 * The log of accidents and first aid (BC37, ADR 0112), read by administrators only, while the company
 * choice `accidentLog` is on. It is health data: each reading that returns a line is audited, no
 * other route, dossier or message reads it (a supervisor can add to it: `site-reports.ts`), and an audit event never holds what was typed or whom
 * it is about. While the choice is off nothing is listed, added or changed; what was recorded stays
 * under its own number of years, and a line can still be removed. Flie declares nothing.
 */
import { ACCIDENTS_MAX, readAccident, sameAccident, type Accident } from '../domain/accident-log';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface AccidentStore {
  /** Whether the installation has the key that encrypts the lines (ADR 0201). */
  available(): Promise<boolean>;
  /** Latest accident first. Without the key this and the next three throw `MissingRecordKey`. */
  list(): Promise<Accident[]>;
  get(id: string): Promise<Accident | null>;
  count(): Promise<number>;
  /** `accident.reported`: a supervisor entered it from the site (ADR 0200). */
  add(
    value: Accident,
    actorId: string,
    action?: 'accident.added' | 'accident.reported',
  ): Promise<'added' | 'duplicate'>;
  /** Writes the next version; false when `value.version` is no longer the stored one. */
  update(value: Accident, actorId: string, at: string): Promise<boolean>;
  /** Needs no key. False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  /** Records that somebody read the log; written before the lines are returned. */
  viewed(actorId: string, at: string, lines: number): Promise<void>;
}

export interface AccidentDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly accidents: AccidentStore;
}

export interface AccidentLog {
  /** Whether the company keeps the log in Flie. */
  readonly enabled: boolean;
  /** Years a line is kept (Company choices). */
  readonly years: number;
  readonly accidents: readonly Accident[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** Accidents are about workers, so both permissions are asked; only administrators hold them. */
const allowed = (actor: Actor): boolean =>
  hasPermission(actor.role, 'sites:manage') && hasPermission(actor.role, 'workers:manage');

export async function listAccidents(
  deps: AccidentDeps,
  actor: Actor | null,
): Promise<Result<AccidentLog>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  const { accidentLog: enabled, accidentYears: years } = await currentChoices(deps.choices);
  const accidents = enabled ? await deps.accidents.list() : [];
  if (accidents.length > 0)
    await deps.accidents.viewed(
      actor.userId,
      new Date(deps.clock.now()).toISOString(),
      accidents.length,
    );
  return ok({ enabled, years, accidents });
}

/** Whether the worker and site a line names exist. */
async function unknownReference(
  deps: AccidentDeps,
  fields: { readonly workerId: string; readonly worksiteId: string | null },
): Promise<string | null> {
  const [crew, site] = await Promise.all([
    deps.store.crewRecords([fields.workerId]),
    fields.worksiteId === null ? undefined : deps.store.getWorksite(fields.worksiteId),
  ]);
  if (!crew.workers.some((worker) => worker.id === fields.workerId)) return 'workerId';
  return site === null ? 'worksiteId' : null;
}

/** Adds one line. The browser chooses the id, so a repeated request returns the same one. */
export async function addAccident(
  deps: AccidentDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly accident: Accident; readonly replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  if (!(await currentChoices(deps.choices)).accidentLog)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readAccident(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.accidents.get(id);
  if (existing !== null)
    return sameAccident(existing, read.fields)
      ? ok({ accident: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const unknown = await unknownReference(deps, read.fields);
  if (unknown !== null) return fail({ kind: 'invalid', field: unknown, reason: 'unknown' });
  if ((await deps.accidents.count()) >= ACCIDENTS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const accident: Accident = {
    id,
    ...read.fields,
    version: 1,
    recordedAt: new Date(deps.clock.now()).toISOString(),
  };
  return (await deps.accidents.add(accident, actor.userId)) === 'added'
    ? ok({ accident, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Replaces a line's fields against the version read; the same fields again change nothing. */
export async function updateAccident(
  deps: AccidentDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly accident: Accident }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  if (!(await currentChoices(deps.choices)).accidentLog)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  const existing = UUID.test(id) ? await deps.accidents.get(id) : null;
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readAccident(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (sameAccident(existing, read.fields)) return ok({ accident: existing });
  const unknown = await unknownReference(deps, read.fields);
  if (unknown !== null) return fail({ kind: 'invalid', field: unknown, reason: 'unknown' });
  const at = new Date(deps.clock.now()).toISOString();
  const next: Accident = { id, ...read.fields, version, recordedAt: existing.recordedAt };
  return (await deps.accidents.update(next, actor.userId, at))
    ? ok({ accident: { ...next, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes a line, also while the log is switched off; the audit keeps that it was there. */
export async function removeAccident(
  deps: AccidentDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.accidents.remove(id, actor.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
