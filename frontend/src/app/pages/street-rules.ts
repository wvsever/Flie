/**
 * Beside a street permit (BC103, BC123; ADRs 0245 and 0246): the last day to deliver a letter to the
 * neighbours, whether a start moved after they were told, and the hour the signs for parking places
 * must be up. Worked out in the browser as advice from the texts named in the ADRs (AI review, no
 * lawyer). Where no rule was read it says so; nothing here blocks the work.
 */
import type { SiteRegion } from '../api/models';
import { workingDay } from '../shared/last-day';
import { shiftDays } from '../shared/today';
import type { LogPage, LogRecord } from './site-log-rules';

export const EXECUTION_PERMITS = ['needed', 'exempt'] as const;
export type ExecutionPermit = (typeof EXECUTION_PERMITS)[number];

export interface StreetPermit {
  readonly id: string;
  readonly kind: string;
  readonly label: string | null;
  readonly reference: string | null;
  readonly validFrom: string;
  readonly validUntil: string;
  readonly plannedOn: string | null;
}
export interface NeighbourLetter extends LogRecord {
  readonly permitId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly work: string;
  readonly hindrance: string | null;
  readonly fullClosure: boolean;
  /** Utility or infrastructure works in the street. */
  readonly streetWorks: boolean;
  readonly executionPermit: ExecutionPermit | null;
  readonly contactName: string;
  readonly contactPhone: string;
  readonly workerId: string | null;
  readonly deliveredOn: string | null;
}
export interface ParkingSigns extends LogRecord {
  readonly permitId: string;
  readonly startsOn: string;
  readonly startsTime: string;
  readonly hoursBefore: number | null;
  readonly upOn: string | null;
  readonly upTime: string | null;
  readonly removedOn: string | null;
  readonly photos?: readonly string[];
}
export interface StreetPage extends LogPage {
  readonly letterOn: boolean;
  readonly parkingOn: boolean;
  readonly keptDays: number;
  readonly permits: readonly StreetPermit[];
  readonly letters: readonly NeighbourLetter[];
  readonly parking: readonly ParkingSigns[];
}
export interface Place {
  readonly address: string;
  readonly region: SiteRegion | null;
}

const GHENT_CODES = /\b(?:9000|903[012]|904[012]|905[012])\b/;
/** A Belgian postcode before the name of the town. */
const POSTCODE = /\b[1-9]\d{3}\s+\p{Lu}/u;
const GHENT_NAMES = /\b(?:gent|gand|ghent)\b/i;
/** Whether the typed address reads as the city of Ghent; the page says that it was read there. */
export const inGhent = ({ address, region }: Place): boolean =>
  (region === null || region === 'flanders') &&
  // A street can be named after the city, so a postcode decides where there is one.
  (POSTCODE.test(address) ? GHENT_CODES : GHENT_NAMES).test(address);

/** The start for which Ghent puts up new no-parking signs itself (city's page of 16 December 2026). */
export const GHENT_PLACES_SIGNS = '2027-01-01';
export const cityPlacesSigns = (place: Place, permitFrom: string): boolean =>
  inGhent(place) && permitFrom >= GHENT_PLACES_SIGNS;
/** The city's own form for the cars that are already there. */
export const GHENT_PLATES_FORM =
  'https://formulieren.stad.gent/productie4.2/formulier/nl-NL/DefaultEnvironment/sc_kennisgevingnummerplaten.aspx';

export type LetterRule =
  | 'ghent'
  | 'ghent-works'
  | 'ghent-closure'
  | 'brussels'
  | 'brussels-exempt'
  | 'brussels-ask'
  | 'wallonia'
  | 'none';

const workingDaysBefore = (date: string, count: number): string => {
  let day = date;
  for (let left = count; left > 0; left -= 1) day = workingDay(shiftDays(day, -1), -1);
  return day;
};

/** The rule that was read for the place, and the last day to deliver where it gives one. */
export function letterRule(
  place: Place,
  letter: Pick<NeighbourLetter, 'startsOn' | 'fullClosure' | 'streetWorks' | 'executionPermit'>,
): { readonly rule: LetterRule; readonly lastOn: string | null } {
  const { startsOn, fullClosure, streetWorks, executionPermit } = letter;
  if (inGhent(place)) {
    if (fullClosure) return { rule: 'ghent-closure', lastOn: shiftDays(startsOn, -10) };
    return streetWorks
      ? { rule: 'ghent-works', lastOn: shiftDays(startsOn, -7) }
      : { rule: 'ghent', lastOn: shiftDays(startsOn, -5) };
  }
  if (place.region === 'brussels') {
    if (executionPermit === 'needed')
      return { rule: 'brussels', lastOn: workingDaysBefore(startsOn, 3) };
    return executionPermit === 'exempt'
      ? { rule: 'brussels-exempt', lastOn: shiftDays(startsOn, -1) }
      : { rule: 'brussels-ask', lastOn: null };
  }
  return { rule: place.region === 'wallonia' ? 'wallonia' : 'none', lastOn: null };
}

type AskedLetter = Pick<
  NeighbourLetter,
  'startsOn' | 'fullClosure' | 'streetWorks' | 'executionPermit' | 'deliveredOn'
>;
/** Days before the last day, or before the start without one, on which the Overview asks. */
const ASK_AHEAD = 3;

/**
 * What is asked about one permit's letters: `moved` when the neighbours were told another start than
 * the plan has now, `deliver` when no letter for this start went out and its last day is near.
 */
export function letterAsked(
  place: Place,
  letters: readonly AskedLetter[],
  plannedOn: string,
  today: string,
): {
  readonly asked: 'moved' | 'deliver';
  readonly told: string | null;
  readonly lastOn: string | null;
} | null {
  if (plannedOn < today) return null;
  const delivered = letters.filter(({ deliveredOn }) => deliveredOn !== null);
  if (delivered.some(({ startsOn }) => startsOn === plannedOn)) return null;
  const told = delivered.at(-1);
  const model = letters.at(-1);
  if (model === undefined) return null;
  const { lastOn } = letterRule(place, { ...model, startsOn: plannedOn });
  if (told !== undefined) return { asked: 'moved', told: told.startsOn, lastOn };
  return today >= shiftDays(lastOn ?? plannedOn, -ASK_AHEAD)
    ? { asked: 'deliver', told: null, lastOn }
    : null;
}

export interface Moment {
  readonly day: string;
  readonly time: string;
}
const GHENT_HOURS = 48;
/** The hours the page counts: what the office typed, or else the city's own. */
export const signHours = (place: Place, signs: Pick<ParkingSigns, 'hoursBefore'>): number | null =>
  signs.hoursBefore ?? (inGhent(place) ? GHENT_HOURS : null);

/** The hour by which the signs must be up, by the clock on the wall; null without a number of hours. */
export function signsUpBy(
  place: Place,
  signs: Pick<ParkingSigns, 'startsOn' | 'startsTime' | 'hoursBefore'>,
): Moment | null {
  const hours = signHours(place, signs);
  if (hours === null) return null;
  const at = new Date(Date.parse(`${signs.startsOn}T${signs.startsTime}:00Z`) - hours * 3_600_000);
  const iso = at.toISOString();
  return { day: iso.slice(0, 10), time: iso.slice(11, 16) };
}

/**
 * Ghent lets signs be placed between 9:00 and 16:00 only, unless the permit says otherwise
 * (conditions, 2.5): the last such moment before the hour. Elsewhere the hour itself.
 */
export function signsPlaceBy(place: Place, by: Moment): Moment {
  if (!inGhent(place) || (by.time >= '09:00' && by.time <= '16:00')) return by;
  return { day: by.time < '09:00' ? shiftDays(by.day, -1) : by.day, time: '16:00' };
}

/** Whether they went up after that hour, or the hour is a day that is over and they are not up. */
export function signsLate(
  by: Moment | null,
  signs: Pick<ParkingSigns, 'upOn' | 'upTime'>,
  today: string,
): boolean {
  if (by === null) return false;
  if (signs.upOn === null) return by.day < today;
  return `${signs.upOn}T${signs.upTime ?? '00:00'}` > `${by.day}T${by.time}`;
}

/** What the Overview asks about signs: to put them up from the day before, or to take them away. */
export function signsAsked(
  by: Moment | null,
  signs: Pick<ParkingSigns, 'upOn' | 'startsOn'> & { readonly validUntil: string },
  today: string,
): 'putUp' | 'takeAway' | null {
  if (signs.upOn !== null) return signs.validUntil < today ? 'takeAway' : null;
  return signs.startsOn >= today && (by?.day ?? signs.startsOn) <= shiftDays(today, 1)
    ? 'putUp'
    : null;
}

export type LetterLanguage = 'nl' | 'fr';
export const LETTER_LANGUAGES: readonly LetterLanguage[] = ['nl', 'fr'];

/** The letter's own words, in the neighbours' language and not the screen's. */
const LETTER_TEXT = {
  nl: {
    subject: 'Werken in uw straat',
    greeting: 'Beste buur,',
    from: 'Vanaf {start} voeren wij werken uit op dit adres: {address}.',
    until: 'Wij verwachten klaar te zijn op {end}.',
    work: 'Wat wij doen: {work}',
    hindrance: 'Wat u ervan merkt: {hindrance}',
    closure: 'De straat is tijdens deze werken volledig afgesloten.',
    contact: 'Hebt u een vraag of een klacht? Bel {name} op {phone}.',
    closing: 'Met vriendelijke groeten,',
  },
  fr: {
    subject: 'Travaux dans votre rue',
    greeting: 'Chère voisine, cher voisin,',
    from: 'À partir du {start}, nous effectuons des travaux à cette adresse : {address}.',
    until: 'Nous pensons terminer le {end}.',
    work: 'Ce que nous faisons : {work}',
    hindrance: 'Ce que vous remarquerez : {hindrance}',
    closure: 'La rue sera entièrement fermée pendant ces travaux.',
    contact: 'Une question ou une plainte ? Appelez {name} au {phone}.',
    closing: 'Cordialement,',
  },
} as const;

const longDay = (language: LetterLanguage, day: string): string =>
  new Intl.DateTimeFormat(`${language}-BE`, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${day}T00:00:00Z`));

export type BoardRule = 'ghent' | 'brussels' | 'wallonia' | 'none';
/** Whose rule on a board at the site was read for the place. */
export function boardRule(place: Place): BoardRule {
  if (inGhent(place)) return 'ghent';
  return place.region === 'brussels' || place.region === 'wallonia' ? place.region : 'none';
}

/** The board's own words. */
const BOARD_TEXT = {
  nl: {
    title: 'Hier werken wij',
    from: 'Vanaf {start}',
    until: 'Vermoedelijk tot {end}',
    client: 'Opdrachtgever: {client}',
    by: 'Uitvoerder: {company}',
    phone: 'Vragen of klachten? Tel. {phone}',
  },
  fr: {
    title: 'Travaux en cours',
    from: 'À partir du {start}',
    until: 'Fin prévue : {end}',
    client: 'Maître d’ouvrage : {client}',
    by: 'Entrepreneur : {company}',
    phone: 'Questions ou plaintes ? Tél. {phone}',
  },
} as const;

type LetterFacts = Pick<
  NeighbourLetter,
  'startsOn' | 'endsOn' | 'work' | 'hindrance' | 'fullClosure' | 'contactPhone'
>;
const fill = (line: string, values: Readonly<Record<string, string>>): string =>
  line.replace(/\{(\w+)\}/g, (_, name: string) => values[name] ?? '');

/** The letter's facts for a board that everybody reads: a telephone number, but nobody's name. */
export function boardText(
  language: LetterLanguage,
  letter: LetterFacts,
  company: string,
  client: string,
): {
  readonly title: string;
  readonly lines: string[];
  readonly by: string;
  readonly phone: string;
} {
  const [board, words] = [BOARD_TEXT[language], LETTER_TEXT[language]];
  return {
    title: board.title,
    lines: [
      letter.work,
      fill(board.from, { start: longDay(language, letter.startsOn) }),
      ...(letter.endsOn === null
        ? []
        : [fill(board.until, { end: longDay(language, letter.endsOn) })]),
      ...(letter.hindrance === null
        ? []
        : [fill(words.hindrance, { hindrance: letter.hindrance })]),
      ...(letter.fullClosure ? [words.closure] : []),
      ...(client === '' ? [] : [fill(board.client, { client })]),
    ],
    by: fill(board.by, { company }),
    phone: fill(board.phone, { phone: letter.contactPhone }),
  };
}

/** The subject and the lines of the letter. */
export function letterText(
  language: LetterLanguage,
  letter: LetterFacts & Pick<NeighbourLetter, 'contactName'>,
  address: string,
): {
  readonly subject: string;
  readonly greeting: string;
  readonly lines: string[];
  readonly closing: string;
} {
  const text = LETTER_TEXT[language];
  const { endsOn, hindrance } = letter;
  return {
    subject: text.subject,
    greeting: text.greeting,
    lines: [
      fill(text.from, { start: longDay(language, letter.startsOn), address }),
      ...(endsOn === null ? [] : [fill(text.until, { end: longDay(language, endsOn) })]),
      fill(text.work, { work: letter.work }),
      ...(hindrance === null ? [] : [fill(text.hindrance, { hindrance })]),
      ...(letter.fullClosure ? [text.closure] : []),
      fill(text.contact, { name: letter.contactName, phone: letter.contactPhone }),
    ],
    closing: text.closing,
  };
}
