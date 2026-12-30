/**
 * A faulty or recalled product (BC106, ADR 0228): which recorded names a search means, and the
 * line on whom the company told. A person decides which sites are really concerned. Pure functions.
 */
import type { LocalDate } from './dates';
import {
  longText,
  pastDay,
  reading,
  refuse,
  required,
  text,
  uuid,
  type Body,
  type Read,
} from './record-fields';

export const QUERY_LENGTH = [2, 80] as const;
export const RECALL_NOTICES_MAX = 2000;

/** The words of a search, or null when it is too short, too long or holds no letter or digit. */
export function queryWords(raw: string | null): string[] | null {
  const query = (raw ?? '').trim().toLowerCase();
  if (query.length < QUERY_LENGTH[0] || query.length > QUERY_LENGTH[1]) return null;
  if (!/[\p{L}\p{N}]/u.test(query)) return null;
  return [...new Set(query.split(/\s+/))].slice(0, 8);
}

/** Whether a letter or digit stands at this place, which makes a word go on. */
const goesOn = (value: string, at: number): boolean =>
  at >= 0 && at < value.length && /[\p{L}\p{N}]/u.test(value.charAt(at));

/** "K7" stands in "Clip K7, blue", not in "Clip K70". */
function holdsWord(name: string, word: string): boolean {
  for (let at = name.indexOf(word); at >= 0; at = name.indexOf(word, at + 1))
    if (!goesOn(name, at - 1) && !goesOn(name, at + word.length)) return true;
  return false;
}

/** All words in full; anything else the database found is only a name that looks like it. */
export const namesIt = (name: string, words: readonly string[]): boolean =>
  words.every((word) => holdsWord(name.toLowerCase(), word));

export interface RecallNoticeFields {
  readonly worksiteId: string;
  readonly product: string;
  readonly supplier: string | null;
  readonly customer: string;
  readonly toldOn: LocalDate | null;
  readonly note: string | null;
  /** The day it was solved there; kept outside the encrypted text, as the site is. */
  readonly solvedOn: LocalDate | null;
}

export function readRecallNotice(body: Body, today: LocalDate): Read<RecallNoticeFields> {
  return reading(() => {
    const toldOn = pastDay(body, 'toldOn', today);
    const solvedOn = pastDay(body, 'solvedOn', today);
    if (toldOn !== null && solvedOn !== null && solvedOn < toldOn)
      return refuse('solvedOn', 'order');
    return {
      worksiteId: required('worksiteId', uuid(body, 'worksiteId')),
      product: required('product', text(body, 'product', 160)),
      supplier: text(body, 'supplier', 120),
      customer: required('customer', text(body, 'customer', 160)),
      toldOn,
      note: longText(body, 'note', 500),
      solvedOn,
    };
  });
}
