/**
 * Letters about a traffic fine or parking on a company vehicle (BC60, ADR 0128), for
 * administrators only, while the company choice `vehicleLetters` is on. A letter can tie a worker
 * to an alleged offence, so each reading that returns a letter is audited, the reminder names no
 * person, and an audit event never says whom a letter is about. Some days after the answer the
 * link to the worker ends, and with it what Flie shows from the vehicle's assignments and trips.
 * While the choice is off nothing is listed, added or changed; the periods keep running. Flie
 * answers no letter, and never says who drove or who must pay.
 */
import type { LocalDate } from '../domain/dates';
import { localDateIn } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import {
  LETTERS_MAX,
  lettersCutoffDay,
  linkEndsOn,
  readLetter,
  sameLetter,
  type VehicleLetter,
} from '../domain/vehicle-letters';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';
import type { VehicleStore } from './vehicles';

/** Who had the vehicle on the day of the facts by Flie's own records: never "the driver". */
export interface LetterPeople {
  readonly letterId: string;
  readonly source: 'assignment' | 'trip';
  readonly workerId: string;
  readonly workerName: string;
}

export interface VehicleLetterStore {
  /** Latest facts first. */
  list(): Promise<VehicleLetter[]>;
  get(id: string): Promise<VehicleLetter | null>;
  /** From the vehicle's assignments and trips on the day of the facts, for these letters. */
  people(letterIds: readonly string[]): Promise<LetterPeople[]>;
  add(value: VehicleLetter, actorId: string): Promise<'added' | 'duplicate'>;
  /** Writes the next version; false when `value.version` is no longer the stored one. */
  update(value: VehicleLetter, actorId: string, at: string): Promise<boolean>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  /** Records that somebody read the letters; written before they are returned. */
  viewed(actorId: string, at: string, letters: number): Promise<void>;
  /**
   * The nightly work in one call to D1, as a run may make fewer than 50: deletes letters with
   * facts before `beforeDay`, with the audit events about them, and removes the link to the worker
   * where it ended before `today`, `days` after the answer.
   */
  sweep(at: {
    readonly now: string;
    readonly today: LocalDate;
    readonly beforeDay: LocalDate;
    readonly days: number;
    readonly limit: number;
  }): Promise<{ readonly links: number; readonly letters: number }>;
}

export interface VehicleLetterDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly letters: VehicleLetterStore;
  readonly vehicles: Pick<VehicleStore, 'getVehicle'>;
}

export interface VehicleLetterView extends VehicleLetter {
  /** The last day the worker's name stays; null while the letter is open. */
  readonly linkEndsOn: LocalDate | null;
  /** Empty once the link has ended. */
  readonly people: readonly Omit<LetterPeople, 'letterId'>[];
}

export interface VehicleLetters {
  /** Whether the company records these letters in Flie. */
  readonly enabled: boolean;
  readonly days: number;
  readonly years: number;
  readonly letters: readonly VehicleLetterView[];
}

/** What the Overview's reminder needs: no person, no reference. */
export type DueLetter = Pick<
  VehicleLetter,
  | 'id'
  | 'vehicleId'
  | 'factsOn'
  | 'sender'
  | 'holder'
  | 'sentOn'
  | 'receivedOn'
  | 'notifiedOn'
  | 'outcome'
>;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const PER_NIGHT = 100;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** The letters are about workers, so both permissions are asked; only administrators hold them. */
const allowed = (actor: Actor): boolean =>
  hasPermission(actor.role, 'sites:manage') && hasPermission(actor.role, 'workers:manage');

/** Whether the link to a worker has ended, also when the nightly run has not removed it yet. */
const ended = (letter: VehicleLetter, days: number, day: LocalDate): boolean => {
  const last = linkEndsOn(letter, days);
  return letter.linkEndedOn !== null || (last !== null && last < day);
};

export async function listLetters(
  deps: VehicleLetterDeps,
  actor: Actor | null,
): Promise<Result<VehicleLetters>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  const choices = await currentChoices(deps.choices);
  const { vehicleLetters: enabled, vehicleLetterDays: days, vehicleLetterYears: years } = choices;
  const stored = enabled ? await deps.letters.list() : [];
  if (stored.length === 0) return ok({ enabled, days, years, letters: [] });
  const day = await today(deps);
  const people = await deps.letters.people(
    stored.filter((letter) => !ended(letter, days, day)).map((letter) => letter.id),
  );
  await deps.letters.viewed(actor.userId, new Date(deps.clock.now()).toISOString(), stored.length);
  return ok({
    enabled,
    days,
    years,
    letters: stored.map((letter) => ({
      ...letter,
      workerId: ended(letter, days, day) ? null : letter.workerId,
      linkEndedOn: letter.linkEndedOn ?? (ended(letter, days, day) ? day : null),
      linkEndsOn: linkEndsOn(letter, days),
      people: people
        .filter((person) => person.letterId === letter.id)
        .map(({ source, workerId, workerName }) => ({ source, workerId, workerName })),
    })),
  });
}

/** Letters the office still has to do something about, for the Overview: vehicle and days only. */
export async function dueLetters(
  deps: VehicleLetterDeps,
  actor: Actor | null,
): Promise<Result<readonly DueLetter[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  if (!(await currentChoices(deps.choices)).vehicleLetters) return ok([]);
  const stored = await deps.letters.list();
  return ok(
    stored
      .filter(
        ({ outcome, closedOn }) =>
          outcome === 'open' || (outcome === 'contested' && closedOn === null),
      )
      .map(
        ({ id, vehicleId, factsOn, sender, holder, sentOn, receivedOn, notifiedOn, outcome }) => ({
          id,
          vehicleId,
          factsOn,
          sender,
          holder,
          sentOn,
          receivedOn,
          notifiedOn,
          outcome,
        }),
      ),
  );
}

/** Whether the vehicle and worker a letter names exist. */
async function unknownReference(
  deps: VehicleLetterDeps,
  fields: { readonly vehicleId: string; readonly workerId: string | null },
): Promise<string | null> {
  const [vehicle, crew] = await Promise.all([
    deps.vehicles.getVehicle(fields.vehicleId),
    fields.workerId === null ? null : deps.store.crewRecords([fields.workerId]),
  ]);
  if (vehicle === null) return 'vehicleId';
  return crew === null || crew.workers.some((worker) => worker.id === fields.workerId)
    ? null
    : 'workerId';
}

/** Adds one letter. The browser chooses the id, so a repeated request returns the same one. */
export async function addLetter(
  deps: VehicleLetterDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly letter: VehicleLetter; readonly replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  const choices = await currentChoices(deps.choices);
  if (!choices.vehicleLetters) return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const day = await today(deps);
  const read = readLetter(body, day);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.letters.get(id);
  if (existing !== null)
    return sameLetter(existing, read.fields)
      ? ok({ letter: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  // Such a letter would be deleted the next night.
  if (read.fields.factsOn < lettersCutoffDay(day, choices.vehicleLetterYears))
    return fail({ kind: 'invalid', field: 'factsOn', reason: 'past-period' });
  const unknown = await unknownReference(deps, read.fields);
  if (unknown !== null) return fail({ kind: 'invalid', field: unknown, reason: 'unknown' });
  if ((await deps.letters.list()).length >= LETTERS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const letter: VehicleLetter = {
    id,
    ...read.fields,
    linkEndedOn: null,
    version: 1,
    recordedAt: new Date(deps.clock.now()).toISOString(),
  };
  return (await deps.letters.add(letter, actor.userId)) === 'added'
    ? ok({ letter, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Replaces a letter's fields against the version read; the same fields again change nothing. */
export async function updateLetter(
  deps: VehicleLetterDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly letter: VehicleLetter }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  const choices = await currentChoices(deps.choices);
  if (!choices.vehicleLetters) return fail({ kind: 'conflict', reason: 'switched-off' });
  const existing = UUID.test(id) ? await deps.letters.get(id) : null;
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const day = await today(deps);
  const read = readLetter(body, day);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (sameLetter(existing, read.fields)) return ok({ letter: existing });
  if (read.fields.factsOn < lettersCutoffDay(day, choices.vehicleLetterYears))
    return fail({ kind: 'invalid', field: 'factsOn', reason: 'past-period' });
  // Once the link to a worker has ended it is not made again for the same letter.
  if (read.fields.workerId !== null && ended(existing, choices.vehicleLetterDays, day))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'link-ended' });
  const unknown = await unknownReference(deps, read.fields);
  if (unknown !== null) return fail({ kind: 'invalid', field: unknown, reason: 'unknown' });
  const at = new Date(deps.clock.now()).toISOString();
  const next: VehicleLetter = {
    ...existing,
    ...read.fields,
    // Also when the nightly run had not reached the letter yet.
    linkEndedOn:
      existing.linkEndedOn ?? (ended(existing, choices.vehicleLetterDays, day) ? day : null),
    version,
  };
  return (await deps.letters.update(next, actor.userId, at))
    ? ok({ letter: { ...next, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes a letter, also while the choice is off; the audit keeps that it was there. */
export async function removeLetter(
  deps: VehicleLetterDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!allowed(actor)) return fail({ kind: 'forbidden' });
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.letters.remove(id, actor.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Nightly, also while the choice is off: ends links to workers and deletes old letters. */
export async function vehicleLetterMaintenance(
  deps: Pick<VehicleLetterDeps, 'letters' | 'companyTimeZone'> & {
    readonly choices: Pick<CompanyChoicesDeps['choices'], 'get'>;
  },
  now: string,
): Promise<{ links: number; letters: number }> {
  const { vehicleLetterDays: days, vehicleLetterYears } = await currentChoices(deps.choices);
  const day = localDateIn(new Date(now), await deps.companyTimeZone());
  return deps.letters.sweep({
    now,
    today: day,
    beforeDay: lettersCutoffDay(day, vehicleLetterYears),
    days,
    limit: PER_NIGHT,
  });
}
