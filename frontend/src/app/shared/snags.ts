/**
 * Snag list at handover (BC19, ADR 0040): the contract types and what the browser works out
 * from them. The server checks every change again; these only shape what the person sees.
 */
import type { I18n } from '../i18n/i18n.service';
import type { OutboxAction } from '../offline/outbox';

export type SnagState = 'open' | 'fixed' | 'accepted';
export type SnagAction = 'assign' | 'fix' | 'accept' | 'reopen';

export interface SnagPhotoRef {
  readonly id: string;
  readonly createdAt: string;
}

export interface Snag {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly projectId: string | null;
  readonly workOrderId: string | null;
  /** Only managers see the linked work order's title. */
  readonly workOrderTitle: string | null;
  readonly location: string;
  readonly description: string;
  readonly responsibleEmployerId: string | null;
  readonly responsibleName: string | null;
  /** The last day to have it ready; absent in a list this phone kept from before it. */
  readonly fixBy?: string | null;
  readonly state: SnagState;
  readonly version: number;
  readonly recordedByName: string;
  /** When the server received it. */
  readonly recordedAt: string;
  readonly stateSince: string;
  readonly photos: readonly SnagPhotoRef[];
}

export interface SnagParty {
  readonly id: string;
  readonly displayName: string;
  readonly ownCompany: boolean;
}

export interface SiteSnags {
  readonly snags: readonly Snag[];
  readonly parties: readonly SnagParty[];
  readonly canManage: boolean;
  readonly workOrders: readonly { readonly id: string; readonly title: string }[];
}

/** A snag as the list shows it: the server's, or one recorded here that waits to be sent. */
export interface ShownSnag extends Snag {
  /** True while a change to it waits in this phone's outbox. */
  readonly waiting: boolean;
}

export const LOCATION_MAX = 200;
export const DESCRIPTION_MAX = 1000;

const CREATE = /^\/worksites\/([^/]+)\/snags$/;
const ACT = /^\/snags\/([^/]+)\/actions$/;

export const snagsPath = (siteId: string): string => `/worksites/${siteId}/snags`;
export const snagActionPath = (snagId: string): string => `/snags/${snagId}/actions`;

/** True for an outbox action that records or changes a snag. */
export function isSnagAction(action: OutboxAction): boolean {
  return CREATE.test(action.path) || ACT.test(action.path);
}

/** The state an action leads to, or null when it does not apply; the server decides again. */
export function nextState(state: SnagState, action: SnagAction): SnagState | null {
  switch (action) {
    case 'assign':
      return state === 'accepted' ? null : state;
    case 'fix':
      return state === 'open' ? 'fixed' : null;
    case 'accept':
      return state === 'fixed' ? 'accepted' : null;
    case 'reopen':
      return state === 'open' ? null : 'open';
  }
}

/** The actions a person may offer on a snag in its state. */
export function availableActions(state: SnagState, canManage: boolean): SnagAction[] {
  const all: SnagAction[] = ['fix', 'accept', 'reopen'];
  return all.filter(
    (action) =>
      nextState(state, action) !== null &&
      (canManage || (action !== 'accept' && action !== 'reopen')),
  );
}

const day = (value: unknown): string | null => (typeof value === 'string' ? value : null);

/** An open snag whose last day has passed. */
export const isLate = (snag: Pick<Snag, 'state' | 'fixBy'>, today: string): boolean =>
  snag.state === 'open' && typeof snag.fixBy === 'string' && snag.fixBy < today;

const str = (value: unknown): string => (typeof value === 'string' ? value : '');

/**
 * Shows this phone's waiting snags and changes on top of the last list the server sent, for one
 * site. A recorded snag appears at the end; a change applies only to the version it was made
 * against, so once the server's list includes it, it is not applied twice.
 */
export function withQueuedSnags(
  siteId: string,
  snags: readonly Snag[],
  actions: readonly OutboxAction[],
  parties: readonly SnagParty[],
  recorder: string,
): ShownSnag[] {
  const byId = new Map<string, ShownSnag>(
    snags.map((snag) => [snag.id, { ...snag, waiting: false }]),
  );
  const partyName = (id: unknown): string | null =>
    parties.find((party) => party.id === id)?.displayName ?? null;
  for (const action of actions) {
    if (action.state !== 'pending') continue;
    const created = CREATE.exec(action.path);
    if (created !== null) {
      const id = str(action.body['id']);
      if (created[1] !== siteId || byId.has(id)) continue;
      const responsible = action.body['responsibleEmployerId'];
      byId.set(id, {
        id,
        worksiteId: siteId,
        siteLabel: '',
        projectId: null,
        workOrderId: null,
        workOrderTitle: null,
        location: str(action.body['location']),
        description: str(action.body['description']),
        responsibleEmployerId: typeof responsible === 'string' ? responsible : null,
        responsibleName: partyName(responsible),
        fixBy: day(action.body['fixBy']),
        state: 'open',
        version: 1,
        recordedByName: recorder,
        recordedAt: action.capturedAt,
        stateSince: action.capturedAt,
        photos: [],
        waiting: true,
      });
      continue;
    }
    const snag = byId.get(ACT.exec(action.path)?.[1] ?? '');
    const kind = action.body['action'] as SnagAction;
    if (snag === undefined || snag.version !== action.body['version']) continue;
    const next = nextState(snag.state, kind);
    if (next === null) continue;
    const responsible =
      kind === 'assign' ? action.body['responsibleEmployerId'] : snag.responsibleEmployerId;
    byId.set(snag.id, {
      ...snag,
      state: next,
      responsibleEmployerId: typeof responsible === 'string' ? responsible : null,
      responsibleName: kind === 'assign' ? partyName(responsible) : snag.responsibleName,
      // As on the server, a day that is not sent stays as it is.
      fixBy:
        kind === 'assign' && action.body['fixBy'] !== undefined
          ? day(action.body['fixBy'])
          : (snag.fixBy ?? null),
      version: snag.version + 1,
      stateSince: kind === 'assign' ? snag.stateSince : action.capturedAt,
      waiting: true,
    });
  }
  return [...byId.values()];
}

export interface SnagCounts {
  readonly open: number;
  readonly fixed: number;
  readonly accepted: number;
}

/** How many snags are open (not fixed yet), fixed and waiting for acceptance, and accepted. */
export function countSnags(snags: readonly Pick<Snag, 'state'>[]): SnagCounts {
  return {
    open: snags.filter((snag) => snag.state === 'open').length,
    fixed: snags.filter((snag) => snag.state === 'fixed').length,
    accepted: snags.filter((snag) => snag.state === 'accepted').length,
  };
}

/** Snags grouped by site in the order given, for a project's handover list. */
export function bySite<T extends Pick<Snag, 'worksiteId' | 'siteLabel'>>(
  snags: readonly T[],
): { siteLabel: string; snags: T[] }[] {
  const groups = new Map<string, { siteLabel: string; snags: T[] }>();
  for (const snag of snags) {
    const group = groups.get(snag.worksiteId) ?? { siteLabel: snag.siteLabel, snags: [] };
    group.snags.push(snag);
    groups.set(snag.worksiteId, group);
  }
  return [...groups.values()];
}

/** The companies named to fix at least one of the snags, by name, for printing one company's list. */
export function responsibleCompanies(
  snags: readonly Pick<Snag, 'responsibleEmployerId' | 'responsibleName'>[],
): { id: string; name: string }[] {
  const names = new Map<string, string>();
  for (const snag of snags)
    if (snag.responsibleEmployerId !== null)
      names.set(snag.responsibleEmployerId, snag.responsibleName ?? '');
  return [...names]
    .map(([id, name]) => ({ id, name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** The snags one company is to fix, or all of them when no company is chosen (''). */
export function forCompany<T extends Pick<Snag, 'responsibleEmployerId'>>(
  snags: readonly T[],
  employerId: string,
): T[] {
  return employerId === ''
    ? [...snags]
    : snags.filter((snag) => snag.responsibleEmployerId === employerId);
}

/** Characters of the list itself; the server takes a letter of at most 10,000. */
const LETTER_LIST_MAX = 8500;

type LetterSnag = Pick<Snag, 'location' | 'description' | 'fixBy'>;
interface Letter {
  readonly title: string;
  readonly paragraphs: readonly string[];
}

const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim();

/**
 * One list per site, numbered, up to what an e-mail holds, and how many did not fit. A heading
 * stands only above a list that holds something.
 */
function letterLists(
  i18n: I18n,
  groups: readonly { readonly heading: string; readonly snags: readonly LetterSnag[] }[],
): { readonly lists: readonly string[]; readonly left: number } {
  let length = 0;
  let left = 0;
  const lists: string[] = [];
  for (const { heading, snags } of groups) {
    const lines = heading === '' ? [] : [oneLine(heading)];
    const start = lines.length;
    length += heading.length + 2;
    snags.forEach((snag, index) => {
      const day =
        typeof snag.fixBy === 'string'
          ? ` (${i18n.t('snags.readyBy', { date: i18n.formatLocalDate(snag.fixBy) })})`
          : '';
      const line = `${String(index + 1)}. ${oneLine(snag.location)}: ${oneLine(snag.description)}${day}`;
      length += line.length + 1;
      // Once one does not fit, nothing after it goes in either.
      if (length <= LETTER_LIST_MAX) lines.push(line);
      else left += 1;
    });
    if (lines.length > start) lists.push(lines.join('\n'));
  }
  return { lists, left };
}

function letter(
  i18n: I18n,
  title: string,
  opening: string,
  groups: Parameters<typeof letterLists>[1],
  company: string,
): Letter {
  const { lists, left } = letterLists(i18n, groups);
  return {
    title: title.slice(0, 200),
    paragraphs: [
      opening,
      ...lists,
      ...(left === 0 ? [] : [i18n.t('snags.mailMore', { count: left })]),
      i18n.t('snags.mailConfirm'),
      `${i18n.t('snags.mailClosing')}\n${company}`,
    ],
  };
}

/**
 * The e-mail to a subcontractor the office starts from (ADR 0190): where, what and by when, for
 * what is still open. Not who recorded a snag, nor another company's snags. What no longer fits is
 * counted, never left out silently.
 */
export const snagLetter = (
  i18n: I18n,
  snags: readonly LetterSnag[],
  site: string,
  to: string,
  company: string,
): Letter =>
  letter(
    i18n,
    i18n.t('snags.mailSubject', { site }),
    i18n.t('snags.mailOpening', { site, company: to }),
    [{ heading: '', snags }],
    company,
  );

/** The same for one company's open snags on several sites, a list under each site's name. */
export const sitesSnagLetter = (
  i18n: I18n,
  snags: readonly (LetterSnag & Pick<Snag, 'worksiteId' | 'siteLabel'>)[],
  to: string,
  company: string,
): Letter =>
  letter(
    i18n,
    i18n.t('openSnags.mailSubject'),
    i18n.t('openSnags.mailOpening', { company: to }),
    bySite(snags).map((group) => ({ heading: group.siteLabel, snags: group.snags })),
    company,
  );
