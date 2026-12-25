/**
 * A file about a subcontractor or supplier who does not deliver (BC86, ADR 0146): what was agreed,
 * what is missing since when, the proof picked from Flie, the term the office chose and what came
 * of the notice. Flie names no term and says nothing about fault. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  day,
  longText,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  uuid,
  whole,
  type Body,
  type Read,
} from './record-fields';

export const SHORTCOMINGS_MAX = 2000;
/** Of each kind of proof, and of cost lines. */
export const PROOF_MAX = 60;
export const COSTS_MAX = 20;
export const CENTS_MAX = 10_000_000_000;

export const SENT_HOW = ['registered', 'email', 'hand', 'other'] as const;

/** A day the party's people were planned at the site, with how many; never who. */
export interface ProofDay {
  readonly date: LocalDate;
  readonly people: number;
}
export interface ProofSnag {
  readonly id: string;
  readonly text: string;
  readonly photos: number;
}
export interface ProofLine {
  readonly position: number;
  readonly item: string;
  readonly unit: string;
  /** What had not arrived when it was picked, in thousandths of the unit. */
  readonly missingThousandths: number;
}
export interface Proof {
  readonly days: readonly ProofDay[];
  readonly snags: readonly ProofSnag[];
  readonly lines: readonly ProofLine[];
}
export const NO_PROOF: Proof = { days: [], snags: [], lines: [] };

export interface CostLine {
  readonly description: string;
  readonly amountCents: number | null;
  readonly minutes: number | null;
}

/** What a site's supervisor may record too. `proof` is a {@link Proof} as JSON. */
export interface ShortcomingFacts {
  readonly worksiteId: string;
  readonly employerId: string | null;
  readonly orderId: string | null;
  readonly partyName: string;
  readonly agreed: string | null;
  readonly missing: string;
  readonly since: LocalDate;
  readonly proof: string;
}
/** What the office adds. `costs` is a list of {@link CostLine} as JSON. */
export interface ShortcomingOffice {
  readonly termOn: LocalDate | null;
  readonly sentOn: LocalDate | null;
  readonly sentHow: (typeof SENT_HOW)[number] | null;
  readonly answer: string | null;
  readonly owedCents: number | null;
  readonly costs: string;
  readonly closedOn: LocalDate | null;
}
export type ShortcomingFields = ShortcomingFacts & ShortcomingOffice;

export const NO_OFFICE: ShortcomingOffice = {
  termOn: null,
  sentOn: null,
  sentHow: null,
  answer: null,
  owedCents: null,
  costs: '[]',
  closedOn: null,
};

/** What a request picked, by day, snag or line; the server looks each of them up. */
export interface Picked {
  readonly days: readonly string[];
  readonly snagIds: readonly string[];
  readonly linePositions: readonly number[];
}

const picks = (body: Body, field: string): readonly unknown[] => {
  const value = body[field] ?? [];
  return Array.isArray(value) && value.length <= PROOF_MAX
    ? [...new Set(value as unknown[])]
    : refuse(field, 'length');
};
const words = (body: Body, field: string): readonly string[] =>
  picks(body, field).map((one) => (typeof one === 'string' ? one : refuse(field, 'unknown')));
const numbers = (body: Body, field: string): readonly number[] =>
  picks(body, field).map((one) => (typeof one === 'number' ? one : refuse(field, 'unknown')));

/** What is asked, before the server knows whether it exists. */
export interface ShortcomingRequest extends Omit<ShortcomingFacts, 'partyName' | 'proof'> {
  readonly picked: Picked;
}

export const readFacts = (body: Body, today: LocalDate): Read<ShortcomingRequest> =>
  reading(() => {
    const employerId = uuid(body, 'employerId');
    const orderId = uuid(body, 'orderId');
    if (employerId !== null && orderId !== null) refuse('orderId', 'one-party');
    return {
      worksiteId: required('worksiteId', uuid(body, 'worksiteId')),
      employerId,
      orderId,
      agreed: longText(body, 'agreed', 1000),
      missing: required('missing', longText(body, 'missing', 1000)),
      since: required('since', pastDay(body, 'since', today)),
      picked: {
        days: words(body, 'days'),
        snagIds: words(body, 'snagIds'),
        linePositions: numbers(body, 'linePositions'),
      },
    };
  });

function readCosts(body: Body): string {
  const value = body['costs'] ?? [];
  if (!Array.isArray(value) || value.length > COSTS_MAX) return refuse('costs', 'length');
  const costs = (value as unknown[]).map((raw): CostLine => {
    const line = (typeof raw === 'object' && raw !== null ? raw : {}) as Body;
    const description = required('description', text(line, 'description', 120));
    const amountCents = whole(line, 'amountCents', 0, CENTS_MAX);
    const minutes = whole(line, 'minutes', 0, 6_000_000);
    if (amountCents === null && minutes === null) refuse('costs', 'required');
    return { description, amountCents, minutes };
  });
  return JSON.stringify(costs);
}

export const readOffice = (
  body: Body,
  since: LocalDate,
  today: LocalDate,
): Read<ShortcomingOffice> =>
  reading(() => {
    const office: ShortcomingOffice = {
      termOn: day(body, 'termOn'),
      sentOn: pastDay(body, 'sentOn', today),
      sentHow: oneOf(body, 'sentHow', SENT_HOW),
      answer: longText(body, 'answer', 1000),
      owedCents: whole(body, 'owedCents', 0, CENTS_MAX),
      costs: readCosts(body),
      closedOn: pastDay(body, 'closedOn', today),
    };
    if (office.sentOn !== null && office.termOn !== null && office.termOn < office.sentOn)
      refuse('termOn', 'order');
    if (office.closedOn !== null && office.closedOn < since) refuse('closedOn', 'order');
    return office;
  });

/** The first of these with each wanted key, or null when one of them is not there. */
function found<T, K>(wanted: readonly K[], key: (one: T) => K, among: readonly T[]): T[] | null {
  const matches = wanted.flatMap((each) => among.find((one) => key(one) === each) ?? []);
  return matches.length === wanted.length ? matches : null;
}

/**
 * The proof with the words Flie holds now. What the file already names keeps the words it was
 * saved with, also when the snag or the order line has changed or gone since. Null names the field
 * of something that is not there to pick.
 */
export function pickProof(
  picked: Picked,
  available: Proof,
  stored: Proof,
): { readonly proof: Proof } | { readonly unknown: string } {
  const days = found(picked.days, (one) => one.date, [...stored.days, ...available.days]);
  if (days === null) return { unknown: 'days' };
  const snags = found(picked.snagIds, (one) => one.id, [...stored.snags, ...available.snags]);
  if (snags === null) return { unknown: 'snagIds' };
  const lines = found(picked.linePositions, (one) => one.position, [
    ...stored.lines,
    ...available.lines,
  ]);
  if (lines === null) return { unknown: 'linePositions' };
  return {
    proof: {
      days: days.toSorted((a, b) => a.date.localeCompare(b.date)),
      snags,
      lines: lines.toSorted((a, b) => a.position - b.position),
    },
  };
}
