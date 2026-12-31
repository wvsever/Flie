/**
 * Beside a street permit of a site: the letter to the neighbours (BC103, ADR 0245) and the signs that
 * keep parking places free (BC123, ADR 0246). Two company choices, both off by default, on the rules
 * the site's other logs share (`site-logs.ts`): administrators see every site, a supervisor the sites
 * they supervise today, anyone else not-found. The letter is the office's; supervisors read and
 * record the signs. What a record says and its photo are encrypted. Flie sends no letter, reports no
 * number plate and blocks nothing.
 */
import type { CompanyChoices } from '../domain/company-choices';
import type { LocalDate } from '../domain/dates';
import { UUID } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import type { SitePermit } from '../domain/site-permits';
import type { OpenPower } from '../domain/site-power';
import type { SiteRegion } from '../domain/sites';
import {
  readNeighbourLetter,
  readParkingSigns,
  type NeighbourLetter,
  type ParkingSigns,
} from '../domain/street-records';
import { currentChoices } from './company-choices';
import type { Actor } from './identity-ports';
import type { PlanningStore } from './planning-ports';
import { administrator } from './records';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, type FileSealer } from './sealed-records';
import {
  logPage,
  removeFromLog,
  withPhotos,
  type LogPage,
  type LogStore,
  type PhotoFiles,
  type ShownRecord,
  type SiteLog,
  type SiteLogDeps,
  type WithPhotos,
} from './site-logs';
import type { SitePermitStore } from './site-permits';
import { today } from './sites';

/** Records of one kind on several sites. */
type StreetStore<F> = LogStore<F> & {
  listFor(worksiteIds: readonly string[]): Promise<ShownRecord<F>[]>;
};
export interface StreetStores {
  readonly letters: StreetStore<NeighbourLetter>;
  readonly parking: StreetStore<ParkingSigns>;
  /** A record of either kind, to remove it. */
  readonly any: Pick<LogStore<object>, 'links' | 'remove'>;
  ids(worksiteId: string): Promise<string[]>;
  /** Null where the installation has no key: then nothing is stored or read. */
  readonly files: FileSealer | null;
}
export interface StreetDeps extends SiteLogDeps {
  readonly street: StreetStores;
  readonly permits: Pick<SitePermitStore, 'list' | 'get'>;
  readonly planning: Pick<PlanningStore, 'shiftsAtSites'>;
  readonly power: OpenPowerReader;
}
/** Site power the Overview may ask about (BC112). */
export interface OpenPowerReader {
  open(today: LocalDate): Promise<OpenPower[]>;
}

export interface StreetLogs {
  readonly letter: SiteLog<NeighbourLetter>;
  readonly parking: SiteLog<ParkingSigns> & {
    readonly photos: 'street';
    readonly files: PhotoFiles;
  };
}
export function streetLogs(deps: StreetDeps): StreetLogs {
  const locked = deps.street.files === null;
  const ofSite = async (permitId: string, worksiteId: string): Promise<string | null> =>
    (await deps.permits.get(permitId))?.worksiteId === worksiteId ? null : 'permitId';
  return {
    letter: {
      choice: 'neighbourLetters',
      locked,
      officeOnly: true,
      store: deps.street.letters,
      read: readNeighbourLetter,
      check: async ({ permitId, workerId }, worksiteId) => {
        const wrong = await ofSite(permitId, worksiteId);
        if (wrong !== null || workerId === null) return wrong;
        const { workers } = await deps.store.crewRecords([workerId]);
        return workers.some(({ id, erased }) => id === workerId && !erased) ? null : 'workerId';
      },
    },
    parking: {
      choice: 'parkingSigns',
      locked,
      store: deps.street.parking,
      read: readParkingSigns,
      check: ({ permitId }, worksiteId) => ofSite(permitId, worksiteId),
      photos: 'street',
      files: { sealer: deps.street.files },
    },
  };
}

/** What removing a record of either kind needs. */
export const anyStreet = (
  deps: StreetDeps,
): { readonly photos: 'street'; readonly store: StreetStores['any'] } => ({
  photos: 'street',
  store: deps.street.any,
});

type StreetPermit = Pick<
  SitePermit,
  'id' | 'kind' | 'label' | 'reference' | 'validFrom' | 'validUntil'
> & {
  /** The first day anyone is planned on the site within the permit's days, in the draft plan. */
  readonly plannedOn: LocalDate | null;
};
export interface StreetPage extends LogPage {
  /** Whether the reader makes letters: the office, while the choice is on. */
  readonly letterOn: boolean;
  readonly parkingOn: boolean;
  /** Days both are kept after the permit's last day (Company choices). */
  readonly keptDays: number;
  readonly permits: readonly StreetPermit[];
  readonly letters: readonly ShownRecord<NeighbourLetter>[];
  readonly parking: readonly WithPhotos<ParkingSigns>[];
}

/** Per permit the first planned day within it; nobody planned gives none. */
async function plannedStarts(
  deps: StreetDeps,
  permits: readonly SitePermit[],
): Promise<ReadonlyMap<string, LocalDate>> {
  const first = permits.map(({ validFrom }) => validFrom).sort()[0];
  if (first === undefined) return new Map();
  // By day: the first shift found inside a permit's days is its start.
  const shifts = await deps.planning.shiftsAtSites(
    [...new Set(permits.map(({ worksiteId }) => worksiteId))],
    first,
  );
  return new Map(
    permits.flatMap(({ id, worksiteId, validFrom, validUntil }) => {
      const start = shifts.find(
        (shift) =>
          shift.worksiteId === worksiteId && shift.date >= validFrom && shift.date <= validUntil,
      );
      return start === undefined ? [] : [[id, start.date] as const];
    }),
  );
}

export async function readStreetPage(
  deps: StreetDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<StreetPage>> {
  const found = await logPage(deps, 'parkingSigns', actor, worksiteId);
  if (!found.ok) return found;
  const { page, choices, admin } = found.value;
  const letterOn = choices.neighbourLetters && admin;
  const base = {
    ...page,
    enabled: letterOn || choices.parkingSigns,
    letterOn,
    parkingOn: choices.parkingSigns,
    keptDays: choices.streetRecordDays,
  };
  if (!base.enabled) return ok({ ...base, permits: [], letters: [], parking: [] });
  if (deps.street.files === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const [permits, letters, parking, photos] = await Promise.all([
    deps.permits.list([worksiteId]),
    letterOn ? deps.street.letters.list(worksiteId) : [],
    choices.parkingSigns ? deps.street.parking.list(worksiteId) : [],
    choices.parkingSigns ? deps.logPhotos.list('street', worksiteId) : [],
  ]);
  const planned = await plannedStarts(deps, permits);
  return ok({
    ...base,
    permits: permits.map(({ id, kind, label, reference, validFrom, validUntil }) => ({
      id,
      kind,
      label,
      reference,
      validFrom,
      validUntil,
      plannedOn: planned.get(id) ?? null,
    })),
    letters,
    parking: withPhotos(parking, photos),
  });
}

interface StreetPlace {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
}
export type OpenLetter = StreetPlace &
  Pick<
    NeighbourLetter,
    'permitId' | 'startsOn' | 'fullClosure' | 'streetWorks' | 'executionPermit' | 'deliveredOn'
  > & {
    readonly id: string;
    readonly recordedAt: string;
    /** The first planned day within the permit, or else the permit's first day. */
    readonly plannedOn: LocalDate;
  };
export type OpenParking = StreetPlace &
  Omit<ParkingSigns, 'permitId' | 'removedOn' | 'upTime'> & {
    readonly id: string;
    readonly validUntil: LocalDate;
  };
export interface StreetReminders {
  readonly today: LocalDate;
  readonly letters: readonly OpenLetter[];
  readonly parking: readonly OpenParking[];
  /** Site power, for administrators while that company choice is on (BC112). */
  readonly power: readonly OpenPower[];
}

/**
 * What the Overview asks about: letters whose work has not started, for the office, and signs that
 * are not up or not taken away, for the office and each site's own supervisors. No name, number or
 * text of a letter. With them, for the office, site power to claim for or to check (BC112). The page
 * works out whether a day passed or a start moved.
 */
export async function streetReminders(
  deps: StreetDeps,
  actor: Actor | null,
): Promise<Result<StreetReminders>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const day = await today(deps);
  const choices = await currentChoices(deps.choices);
  const [street, power] = await Promise.all([
    openStreet(deps, actor, admin, day, choices),
    admin && choices.sitePower ? deps.power.open(day) : [],
  ]);
  return ok({ today: day, ...street, power });
}

async function openStreet(
  deps: StreetDeps,
  actor: Actor,
  admin: boolean,
  day: LocalDate,
  choices: Pick<CompanyChoices, 'neighbourLetters' | 'parkingSigns'>,
): Promise<Pick<StreetReminders, 'letters' | 'parking'>> {
  const letterOn = choices.neighbourLetters && admin;
  const none = { letters: [], parking: [] };
  if ((!letterOn && !choices.parkingSigns) || deps.street.files === null) return none;
  const permits = await deps.permits.list(
    admin ? 'active' : await deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor'),
  );
  const ids = [...new Set(permits.map(({ worksiteId }) => worksiteId))];
  if (ids.length === 0) return none;
  const [sites, letters, parking] = await Promise.all([
    deps.store.listWorksites(ids),
    letterOn ? deps.street.letters.listFor(ids) : [],
    choices.parkingSigns ? deps.street.parking.listFor(ids) : [],
  ]);
  const permitOf = new Map(permits.map((permit) => [permit.id, permit]));
  const placeOf = new Map(
    sites
      .filter(({ state, country }) => state === 'active' && country === 'BE')
      .map(({ id, label, address, region }) => [
        id,
        { worksiteId: id, siteLabel: label, address, region } satisfies StreetPlace,
      ]),
  );
  const planned = await plannedStarts(
    deps,
    permits.filter(({ id }) => letters.some(({ permitId }) => permitId === id)),
  );
  return {
    letters: letters.flatMap((letter) => {
      const permit = permitOf.get(letter.permitId);
      const place = placeOf.get(letter.worksiteId);
      if (permit === undefined || place === undefined) return [];
      const plannedOn = planned.get(permit.id) ?? permit.validFrom;
      // Once the work has started, a letter for that start is history.
      if (plannedOn < day && letter.startsOn < day) return [];
      const {
        id,
        permitId,
        startsOn,
        fullClosure,
        streetWorks,
        executionPermit,
        deliveredOn,
        recordedAt,
      } = letter;
      return [
        {
          ...place,
          id,
          permitId,
          startsOn,
          fullClosure,
          streetWorks,
          executionPermit,
          deliveredOn,
          recordedAt,
          plannedOn,
        },
      ];
    }),
    parking: parking.flatMap((signs) => {
      const permit = permitOf.get(signs.permitId);
      const place = placeOf.get(signs.worksiteId);
      if (permit === undefined || place === undefined || signs.removedOn !== null) return [];
      // Up, with the permit still running: nothing to do. Never put up and over: nothing left.
      if (signs.upOn !== null ? permit.validUntil >= day : permit.validUntil < day) return [];
      const { id, startsOn, startsTime, hoursBefore, upOn } = signs;
      return [
        {
          ...place,
          id,
          startsOn,
          startsTime,
          hoursBefore,
          upOn,
          validUntil: permit.validUntil,
        },
      ];
    }),
  };
}

/** Removes both kinds of a site, also without the key or while the choices are off. */
export async function removeStreetRecords(
  deps: StreetDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly removed: number }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(worksiteId) || (await deps.store.getWorksite(worksiteId)) === null)
    return fail({ kind: 'not-found' });
  const ids = await deps.street.ids(worksiteId);
  for (const id of ids) await removeFromLog(deps, anyStreet(deps), actor, id);
  return ok({ removed: ids.length });
}
