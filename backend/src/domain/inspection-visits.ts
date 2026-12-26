/**
 * Visits by an inspectorate: what was asked, letters about a fine and an order to stop the work
 * (BC92, ADR 0159). The last days are advice, worked out here once, because the Overview needs
 * them on the server and the page shows the same ones. A period counts from the day a letter was
 * presented, that day included: the earlier of the two readings. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  answer,
  day,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  uuid,
  type Body,
  type Read,
} from './record-fields';
import { addDays } from './timesheets';

export const INSPECTION_VISITS_MAX = 500;
export const VISIT_LINES_MAX = 30;
export const VISIT_LETTERS_MAX = 10;
export const PHOTOS_PER_VISIT = 30;

export const AUTHORITIES = ['labour', 'flanders', 'wallonia', 'brussels', 'other'] as const;
export type Authority = (typeof AUTHORITIES)[number];

export interface VisitLine {
  /** Chosen by the browser; a photo names it. */
  readonly id: string;
  readonly kind: 'papers' | 'repair' | 'other';
  /** Ordered by the inspector, or only asked for. */
  readonly ordered: boolean;
  readonly text: string;
  readonly atOnce: boolean;
  readonly dueOn: LocalDate | null;
  readonly doneOn: LocalDate | null;
  /** Where in Flie the proof is. */
  readonly place: 'dossier' | 'equipment' | 'snags' | null;
  /** The one snag or equipment inspection that is the proof, when the office picked it. */
  readonly itemId: string | null;
}
export interface VisitLetter {
  readonly id: string;
  readonly kind: 'proposal' | 'decision' | 'other';
  readonly presentedOn: LocalDate;
  /** A second letter about the same fine; it gives no new period. */
  readonly remindedOn: LocalDate | null;
  /** The last day as the letter gives it, for a period Flie does not know. */
  readonly dueOn: LocalDate | null;
  /** The defence or the appeal went out. */
  readonly answeredOn: LocalDate | null;
  readonly paidOn: LocalDate | null;
}
export interface StopOrder {
  readonly orderedOn: LocalDate;
  readonly oral: boolean;
  readonly part: string | null;
  /** The written order, or the written confirmation of an oral one, arrived. */
  readonly writtenOn: LocalDate | null;
  /** Typed by the office from what the inspectorate says; never worked out. */
  readonly liftedOn: LocalDate | null;
}
export interface InspectionVisitFields {
  readonly worksiteId: string;
  readonly visitedOn: LocalDate;
  readonly authority: Authority;
  readonly authorityName: string | null;
  readonly reference: string | null;
  readonly lines: readonly VisitLine[];
  readonly letters: readonly VisitLetter[];
  readonly stop: StopOrder | null;
  readonly closedOn: LocalDate | null;
}

const asBody = (value: unknown, field: string): Body =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Body)
    : refuse(field, 'unknown');

function list<T extends { readonly id: string }>(
  body: Body,
  field: string,
  max: number,
  read: (item: Body) => T,
): readonly T[] {
  const value = body[field] ?? [];
  if (!Array.isArray(value)) return refuse(field, 'unknown');
  if (value.length > max) return refuse(field, 'too-many');
  const items = value.map((item: unknown) => read(asBody(item, field)));
  return new Set(items.map(({ id }) => id)).size === items.length
    ? items
    : refuse(field, 'duplicate');
}

const readLine =
  (visitedOn: LocalDate, today: LocalDate) =>
  (body: Body): VisitLine => {
    const atOnce = answer(body, 'atOnce') ?? false;
    const dueOn = atOnce ? null : day(body, 'dueOn');
    const doneOn = pastDay(body, 'doneOn', today);
    if ((dueOn !== null && dueOn < visitedOn) || (doneOn !== null && doneOn < visitedOn))
      return refuse('lines', 'order');
    const place = oneOf(body, 'place', ['dossier', 'equipment', 'snags'] as const);
    const itemId = uuid(body, 'itemId');
    // The dossier is one page, so there is no item in it to name.
    if (itemId !== null && place !== 'equipment' && place !== 'snags')
      return refuse('lines', 'place');
    return {
      id: required('id', uuid(body, 'id')),
      kind: required('kind', oneOf(body, 'kind', ['papers', 'repair', 'other'] as const)),
      ordered: answer(body, 'ordered') ?? false,
      text: required('text', text(body, 'text', 200)),
      atOnce,
      dueOn,
      doneOn,
      place,
      itemId,
    };
  };

const readLetter =
  (today: LocalDate) =>
  (body: Body): VisitLetter => {
    const presentedOn = required('presentedOn', pastDay(body, 'presentedOn', today));
    const letter = {
      id: required('id', uuid(body, 'id')),
      kind: required('kind', oneOf(body, 'kind', ['proposal', 'decision', 'other'] as const)),
      presentedOn,
      remindedOn: pastDay(body, 'remindedOn', today),
      dueOn: day(body, 'dueOn'),
      answeredOn: pastDay(body, 'answeredOn', today),
      paidOn: pastDay(body, 'paidOn', today),
    };
    const { remindedOn, dueOn, answeredOn, paidOn } = letter;
    return [remindedOn, dueOn, answeredOn, paidOn].some((one) => one !== null && one < presentedOn)
      ? refuse('letters', 'order')
      : letter;
  };

function readStop(value: unknown, today: LocalDate): StopOrder | null {
  if ((value ?? null) === null) return null;
  const body = asBody(value, 'stop');
  const orderedOn = required('orderedOn', pastDay(body, 'orderedOn', today));
  const writtenOn = pastDay(body, 'writtenOn', today);
  const liftedOn = pastDay(body, 'liftedOn', today);
  if ((writtenOn !== null && writtenOn < orderedOn) || (liftedOn !== null && liftedOn < orderedOn))
    return refuse('stop', 'order');
  return {
    orderedOn,
    oral: answer(body, 'oral') ?? false,
    part: text(body, 'part', 200),
    writtenOn,
    liftedOn,
  };
}

export function readInspectionVisit(body: Body, today: LocalDate): Read<InspectionVisitFields> {
  return reading(() => {
    const worksiteId = required('worksiteId', uuid(body, 'worksiteId'));
    const visitedOn = required('visitedOn', pastDay(body, 'visitedOn', today));
    const stop = readStop(body['stop'], today);
    const closedOn = pastDay(body, 'closedOn', today);
    if (closedOn !== null && closedOn < visitedOn) return refuse('closedOn', 'order');
    // An order that was not recorded as lifted keeps the visit open.
    if (closedOn !== null && stop?.liftedOn === null) return refuse('closedOn', 'stop-not-lifted');
    return {
      worksiteId,
      visitedOn,
      authority: required('authority', oneOf(body, 'authority', AUTHORITIES)),
      authorityName: text(body, 'authorityName', 120),
      reference: text(body, 'reference', 60),
      lines: list(body, 'lines', VISIT_LINES_MAX, readLine(visitedOn, today)),
      letters: list(body, 'letters', VISIT_LETTERS_MAX, readLetter(today)),
      stop,
      closedOn,
    };
  });
}

/** The last of `months` months that count `from` as their first day. */
export function monthsFrom(from: LocalDate, months: number): LocalDate {
  const [year = 0, month = 1, date = 1] = from.split('-').map(Number);
  const last = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  const same = new Date(Date.UTC(year, month - 1 + months, Math.min(date, last)));
  return addDays(same.toISOString().slice(0, 10), -1);
}

export interface LetterDays {
  /** Social Penal Code, art. 77: thirty days, not extended by a second letter. */
  readonly defenceBy: LocalDate | null;
  /**
   * Social Penal Code, art. 88: three months. None once an appeal went out in time: it suspends
   * the decision (Act of 2 June 2010, art. 3).
   */
  readonly payBy: LocalDate | null;
  /** Act of 2 June 2010, art. 3: three months. */
  readonly appealBy: LocalDate | null;
}
/** Only for the labour authorities: other inspectorates have periods Flie does not know. */
export function letterDays(authority: Authority, letter: VisitLetter): LetterDays {
  const labour = authority === 'labour';
  const months = labour && letter.kind === 'decision' ? monthsFrom(letter.presentedOn, 3) : null;
  const appealed = months !== null && letter.answeredOn !== null && letter.answeredOn <= months;
  return {
    defenceBy: labour && letter.kind === 'proposal' ? addDays(letter.presentedOn, 29) : null,
    payBy: appealed ? null : months,
    appealBy: months,
  };
}

/** Flemish decree of 14 July 2023, art. 102/2: 45 days after the written order was notified. */
export const stopAppealBy = (authority: Authority, stop: StopOrder | null): LocalDate | null =>
  authority === 'flanders' && stop !== null && stop.writtenOn !== null
    ? addDays(stop.writtenOn, 44)
    : null;

/** The last days of what is still open, for the Overview; a line due at once counts as the visit. */
export function openDays(visit: InspectionVisitFields): readonly LocalDate[] {
  if (visit.closedOn !== null) return [];
  const lines = visit.lines
    .filter(({ doneOn }) => doneOn === null)
    .map(({ atOnce, dueOn }) => (atOnce ? visit.visitedOn : dueOn));
  const letters = visit.letters.flatMap((letter) => {
    const { defenceBy, payBy } = letterDays(visit.authority, letter);
    return [
      letter.answeredOn === null ? defenceBy : null,
      letter.paidOn === null ? payBy : null,
      letter.answeredOn === null && letter.paidOn === null ? letter.dueOn : null,
    ];
  });
  return [...lines, ...letters].filter((one) => one !== null).sort();
}
