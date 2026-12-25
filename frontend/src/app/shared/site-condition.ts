/**
 * The street and the neighbours before and after the work (BC54, ADR 0127): what the server
 * returns, this phone's waiting records on top of it, and the lines per region. Pure functions.
 */
import type { SiteRegion } from '../api/models';
import type { OutboxAction } from '../offline/outbox';
import { shiftDays } from './today';

export type RoundKind = 'before' | 'after';

export interface ConditionPhoto {
  readonly id: string;
  readonly contentType: string;
  readonly takenAt: string | null;
  readonly receivedAt: string;
}

export interface ConditionPlace {
  readonly id: string;
  readonly place: string;
  readonly remark: string | null;
  readonly interior: boolean;
  readonly recordedByName: string;
  readonly photos: readonly ConditionPhoto[];
}

export interface ConditionRound {
  readonly id: string;
  readonly kind: RoundKind;
  readonly takenOn: string;
  readonly remarks: string | null;
  readonly invitedOn: string | null;
  readonly otherPresent: boolean | null;
  readonly signedOn: string | null;
  readonly recordedByName: string;
  readonly version: number;
  readonly places: readonly ConditionPlace[];
}

export type AccessAnswer = 'agreed' | 'refused';

export interface AccessNotice {
  readonly id: string;
  readonly address: string;
  readonly purpose: string;
  readonly fromOn: string;
  readonly untilOn: string;
  readonly area: string | null;
  readonly protection: string | null;
  readonly sentOn: string | null;
  readonly answer: AccessAnswer | null;
  readonly answeredOn: string | null;
  readonly restoredOn: string | null;
  readonly version: number;
}

export interface SiteCondition {
  readonly enabled: boolean;
  readonly years: number;
  readonly interiors: boolean;
  readonly siteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
  /** The site's first planned day, to administrators only. */
  readonly firstOn: string | null;
  readonly rounds: readonly ConditionRound[];
  readonly access: readonly AccessNotice[];
}

export interface ShownPlace extends ConditionPlace {
  readonly waiting: boolean;
}
export interface ShownRound extends Omit<ConditionRound, 'places'> {
  readonly waiting: boolean;
  readonly places: readonly ShownPlace[];
}

export const PLACE_MAX = 120;
export const REMARK_MAX = 300;
export const REMARKS_MAX = 500;

export const conditionPath = (siteId: string): string => `/worksites/${siteId}/condition`;
export const roundsPath = (siteId: string): string => `/worksites/${siteId}/condition-rounds`;
export const placesPath = (roundId: string): string => `/condition-rounds/${roundId}/places`;
export const photoUrl = (placeId: string, photoId: string): string =>
  `/api/v1/condition-places/${placeId}/photos/${photoId}`;

const PLACES = /^\/condition-rounds\/([^/]+)\/places$/;

const text = (value: unknown): string => (typeof value === 'string' ? value : '');

/** Whether an outbox action adds a round to this site, or a place to one of the rounds given. */
export function isConditionAction(
  action: Pick<OutboxAction, 'path'>,
  siteId: string,
  roundIds: ReadonlySet<string>,
): boolean {
  return action.path === roundsPath(siteId) || roundIds.has(PLACES.exec(action.path)?.[1] ?? '');
}

/**
 * The server's rounds with those recorded on this phone and not in that answer yet. `pending`
 * tells which still wait to be sent; one the server confirmed since shows without that mark.
 */
export function withQueued(
  siteId: string,
  rounds: readonly ConditionRound[],
  actions: readonly OutboxAction[],
  recordedByName: string,
): ShownRound[] {
  const shown = new Map<string, ShownRound>(
    rounds.map((round) => [
      round.id,
      {
        ...round,
        waiting: false,
        places: round.places.map((place) => ({ ...place, waiting: false })),
      },
    ]),
  );
  for (const action of actions) {
    const waiting = action.state === 'pending';
    if (action.path === roundsPath(siteId)) {
      if (shown.has(action.id)) continue;
      shown.set(action.id, {
        id: action.id,
        kind: action.body['kind'] === 'after' ? 'after' : 'before',
        takenOn: text(action.body['takenOn']),
        remarks: text(action.body['remarks']) || null,
        invitedOn: null,
        otherPresent: null,
        signedOn: null,
        recordedByName,
        version: 1,
        waiting,
        places: [],
      });
      continue;
    }
    const round = shown.get(PLACES.exec(action.path)?.[1] ?? '');
    if (round === undefined || round.places.some((place) => place.id === action.id)) continue;
    shown.set(round.id, {
      ...round,
      places: [
        ...round.places,
        {
          id: action.id,
          place: text(action.body['place']),
          remark: text(action.body['remark']) || null,
          interior: action.body['interior'] === true,
          recordedByName,
          photos: [],
          waiting,
        },
      ],
    });
  }
  return [...shown.values()].sort((a, b) => a.takenOn.localeCompare(b.takenOn));
}

const placeKey = (place: string): string => place.trim().toLocaleLowerCase();

export interface PlacePair {
  readonly place: string;
  readonly before: ConditionPlace | null;
  readonly after: ConditionPlace | null;
}

/**
 * The last round before the work beside the last one after it, place by place under the same
 * words. Empty until both exist. It puts photos side by side and says nothing about a cause.
 */
export function sideBySide(rounds: readonly ConditionRound[]): PlacePair[] {
  const last = (kind: RoundKind): ConditionRound | undefined =>
    rounds.filter((round) => round.kind === kind).at(-1);
  const before = last('before');
  const after = last('after');
  if (before === undefined || after === undefined) return [];
  const find = (round: ConditionRound, key: string): ConditionPlace | null =>
    round.places.find((place) => placeKey(place.place) === key) ?? null;
  const keys = new Map(
    [...before.places, ...after.places].map((place) => [placeKey(place.place), place.place]),
  );
  return [...keys].map(([key, place]) => ({
    place,
    before: find(before, key),
    after: find(after, key),
  }));
}

/** Decree of 30 April 2009, art. 31: at the latest seven days before the works start. */
export const WALLOON_JOINT_RECORD_DAYS = 7;

export interface RoadLine {
  readonly region: SiteRegion;
  /** The last day the text gives, where it gives one and the first planned day is known. */
  readonly dueBy: string | null;
}

/** What the region's road-works text says about the state of the place; null without a region. */
export function roadLine(region: SiteRegion | null, firstOn: string | null): RoadLine | null {
  if (region === null) return null;
  return {
    region,
    dueBy:
      region === 'wallonia' && firstOn !== null
        ? shiftDays(firstOn, -WALLOON_JOINT_RECORD_DAYS)
        : null,
  };
}

const EXTENSION: Readonly<Record<string, string>> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
};

/** A file name for a photo in the download: the day, the place in plain letters, and a number. */
export function photoFileName(
  round: Pick<ConditionRound, 'takenOn'>,
  place: Pick<ConditionPlace, 'place'>,
  index: number,
  photo: Pick<ConditionPhoto, 'contentType'>,
): string {
  const plain = place.place
    .normalize('NFD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60);
  const number = String(index + 1).padStart(3, '0');
  return `${round.takenOn}_${number}_${plain === '' ? 'photo' : plain}.${EXTENSION[photo.contentType] ?? 'img'}`;
}
