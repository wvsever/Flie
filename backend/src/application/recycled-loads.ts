/**
 * Recycled or reused material on site (BC104, ADR 0229), for administrators only. The office marks a
 * delivery, says which paper came with it and what it is used for, and closes a temporary layer once
 * it is gone. What a region asks is worked out in the browser, as advice; nothing is blocked. A
 * delivery that nobody marked is never named: sand and gravel from a quarry are outside these rules.
 */
import type { LocalDate } from '../domain/dates';
import type { MaterialUnit } from '../domain/materials';
import { isPurchaseId, isVersion } from '../domain/purchases';
import {
  answer,
  day,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  type Body,
  type Read,
} from '../domain/record-fields';
import type { SiteRegion } from '../domain/sites';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** It only bounds the listing. */
export const LOADS_LISTED = 500;

export interface RecycledFacts {
  readonly paper: 'delivery-note' | 'declaration' | null;
  readonly paperReference: string | null;
  readonly usedFor: 'access' | 'foundation' | 'fill' | 'raise' | 'other';
  readonly temporary: boolean;
  readonly place: string | null;
  readonly laidOn: LocalDate | null;
  readonly acceptanceOn: LocalDate | null;
  readonly outcome: 'removed' | 'reused' | null;
  readonly outcomeOn: LocalDate | null;
}

export interface RecycledLoad {
  /** The delivery's own id: a delivery has one mark. */
  readonly id: string;
  /** 0 for a delivery that is not marked yet. */
  readonly version: number;
  /** Null while it is not marked. */
  readonly facts: RecycledFacts | null;
  readonly supplierName: string;
  /** Two sites can share a label. */
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly region: SiteRegion | null;
  readonly deliveredOn: LocalDate;
  readonly noteNumber: string | null;
  /** Whether the delivery note was photographed. */
  readonly hasImage: boolean;
  /** What was delivered, without prices. */
  readonly items: readonly {
    readonly item: string;
    readonly quantityThousandths: number;
    readonly unit: MaterialUnit;
  }[];
}

export interface RecycledLoadStore {
  /** Marked deliveries that still count, by site and the latest first. */
  list(limit: number): Promise<RecycledLoad[]>;
  /** One recorded delivery, marked or not. */
  find(deliveryId: string): Promise<RecycledLoad | null>;
  /** Marks it at version 0, or changes the mark at its version; false when neither fits. */
  save(
    deliveryId: string,
    version: number,
    facts: RecycledFacts,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /** False when there was no mark. */
  remove(deliveryId: string, actorId: string, at: string): Promise<boolean>;
}
export interface RecycledLoadDeps extends SiteDeps {
  readonly recycledLoads: RecycledLoadStore;
}

export function readRecycledFacts(
  body: Body,
  deliveredOn: LocalDate,
  now: LocalDate,
): Read<RecycledFacts> {
  return reading(() => {
    const paper = oneOf(body, 'paper', ['delivery-note', 'declaration'] as const);
    const temporary = required('temporary', answer(body, 'temporary'));
    const laidOn = pastDay(body, 'laidOn', now);
    if (laidOn !== null && laidOn < deliveredOn) return refuse('laidOn', 'order');
    const outcome = oneOf(body, 'outcome', ['removed', 'reused'] as const);
    const outcomeOn = pastDay(body, 'outcomeOn', now);
    if (outcome !== null && !temporary) return refuse('outcome', 'not-allowed');
    if ((outcome === null) !== (outcomeOn === null))
      return refuse(outcome === null ? 'outcome' : 'outcomeOn', 'required');
    if (outcomeOn !== null && outcomeOn < (laidOn ?? deliveredOn))
      return refuse('outcomeOn', 'order');
    return {
      paper,
      paperReference: text(body, 'paperReference', 80),
      usedFor: required(
        'usedFor',
        oneOf(body, 'usedFor', ['access', 'foundation', 'fill', 'raise', 'other'] as const),
      ),
      temporary,
      place: text(body, 'place', 160),
      laidOn,
      acceptanceOn: day(body, 'acceptanceOn'),
      outcome,
      outcomeOn,
    };
  });
}

/** The marked deliveries, and first the one the office opened the page for, marked or not. */
export async function listRecycledLoads(
  deps: RecycledLoadDeps,
  actor: Actor | null,
  deliveryId: string | null,
): Promise<
  Result<{ readonly loads: readonly RecycledLoad[]; readonly chosen: RecycledLoad | null }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (deliveryId !== null && !isPurchaseId(deliveryId))
    return fail({ kind: 'invalid', field: 'delivery', reason: 'uuid' });
  const [loads, chosen] = await Promise.all([
    deps.recycledLoads.list(LOADS_LISTED),
    deliveryId === null ? null : deps.recycledLoads.find(deliveryId),
  ]);
  return ok({ loads, chosen });
}

export async function saveRecycledLoad(
  deps: RecycledLoadDeps,
  actor: Actor | null,
  deliveryId: string,
  raw: unknown,
): Promise<Result<{ readonly load: RecycledLoad }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const before = isPurchaseId(deliveryId) ? await deps.recycledLoads.find(deliveryId) : null;
  if (before === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (version !== 0 && !isVersion(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readRecycledFacts(body, before.deliveredOn, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const facts = read.fields;
  // The same request again, such as one whose answer was lost.
  if (before.facts !== null && JSON.stringify(before.facts) === JSON.stringify(facts))
    return ok({ load: before });
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.recycledLoads.save(deliveryId, version, facts, allowed.value.userId, at))
    ? ok({ load: { ...before, facts, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Takes the mark off a delivery; the delivery itself stays. */
export async function removeRecycledLoad(
  deps: RecycledLoadDeps,
  actor: Actor | null,
  deliveryId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return isPurchaseId(deliveryId) &&
    (await deps.recycledLoads.remove(deliveryId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
