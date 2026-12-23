/**
 * The first-aid card on the worker's phone (BC44, ADR 0065 amendment of 23 December 2026): who
 * gives first aid, where to reach them, where the first-aid box is, the prevention advisers'
 * contacts and where the work rules can be read. An administrator types it; the phone gets it with
 * GET /me/day while the company's choice is on. Information only: Flie does not check that it is
 * complete, and it replaces no notice the law asks to post.
 */
import { hasPermission } from '../domain/roles';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';

export const FIRST_AID_TEXT_MAX = 300;
export const FIRST_AID_PEOPLE_MAX = 20;

export const FIRST_AID_TEXTS = ['reach', 'boxPlace', 'prevention', 'workRulesPlace'] as const;
type FirstAidText = (typeof FIRST_AID_TEXTS)[number];

/** What the phone shows; a text nobody typed is empty. */
export interface FirstAidCardContent extends Readonly<Record<FirstAidText, string>> {
  /** The names of the people who give first aid, as they are now. */
  readonly people: readonly string[];
}

export interface FirstAidCard extends Readonly<Record<FirstAidText, string>> {
  /** Active workers only, in the order the administrator chose. */
  readonly people: readonly { readonly id: string; readonly name: string }[];
  /** 0 until an administrator first saves. */
  readonly version: number;
}

export interface FirstAidCardValues extends Readonly<Record<FirstAidText, string>> {
  readonly workerIds: readonly string[];
}

export interface FirstAidCardStore {
  /** Null until an administrator first saves. */
  get(): Promise<FirstAidCard | null>;
  /** How many of the ids are active workers that were not erased. */
  countActive(workerIds: readonly string[]): Promise<number>;
  /** Saves and audits; false when the expected version (0 for none) no longer matches. */
  save(
    values: FirstAidCardValues,
    expectedVersion: number,
    actorId: string,
    now: string,
  ): Promise<boolean>;
}

export interface FirstAidCardDeps {
  readonly card: FirstAidCardStore;
  readonly clock: Clock;
}

const EMPTY: FirstAidCard = {
  reach: '',
  boxPlace: '',
  prevention: '',
  workRulesPlace: '',
  people: [],
  version: 0,
};
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** The card for a phone, or null while it says nothing. */
export async function phoneFirstAidCard(
  store: Pick<FirstAidCardStore, 'get'>,
): Promise<FirstAidCardContent | null> {
  const card = await store.get();
  if (card === null) return null;
  if (card.people.length === 0 && FIRST_AID_TEXTS.every((field) => card[field] === '')) return null;
  const { reach, boxPlace, prevention, workRulesPlace } = card;
  return {
    people: card.people.map(({ name }) => name),
    reach,
    boxPlace,
    prevention,
    workRulesPlace,
  };
}

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function getFirstAidCard(
  deps: FirstAidCardDeps,
  actor: Actor | null,
): Promise<Result<FirstAidCard>> {
  const admin = administrator(actor);
  return admin.ok ? ok((await deps.card.get()) ?? EMPTY) : admin;
}

/** Saves against the version read; sending what is already stored changes nothing. */
export async function updateFirstAidCard(
  deps: FirstAidCardDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<FirstAidCard>> {
  const admin = administrator(actor);
  if (!admin.ok) return admin;
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const texts = {} as Record<FirstAidText, string>;
  for (const field of FIRST_AID_TEXTS) {
    const value = body[field];
    if (typeof value !== 'string') return fail({ kind: 'invalid', field, reason: 'required' });
    texts[field] = value.trim();
    if (texts[field].length > FIRST_AID_TEXT_MAX)
      return fail({ kind: 'invalid', field, reason: 'too-long' });
  }
  const ids: unknown = body['workerIds'];
  if (
    !Array.isArray(ids) ||
    ids.length > FIRST_AID_PEOPLE_MAX ||
    !ids.every((id): id is string => typeof id === 'string' && UUID.test(id)) ||
    new Set(ids).size !== ids.length
  )
    return fail({ kind: 'invalid', field: 'workerIds', reason: 'format' });
  const current = (await deps.card.get()) ?? EMPTY;
  if (
    FIRST_AID_TEXTS.every((field) => current[field] === texts[field]) &&
    current.people.length === ids.length &&
    current.people.every(({ id }, index) => id === ids[index])
  )
    return ok(current);
  if ((await deps.card.countActive(ids)) !== ids.length)
    return fail({ kind: 'invalid', field: 'workerIds', reason: 'unknown' });
  const saved = await deps.card.save(
    { ...texts, workerIds: ids },
    version,
    admin.value.userId,
    deps.clock.now(),
  );
  if (!saved) return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok((await deps.card.get()) ?? EMPTY);
}
