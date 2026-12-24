/**
 * The contractor's own asbestos check before a job, and a find during it (BC48, ADR 0096; Code of
 * well-being at work, art. VI.3-10). Records only: the office types what it knows about a work
 * order; a worker records material that may hold asbestos; the office records the analysis and who
 * decided to resume. No rule decides anything from these values, and nothing is blocked. Pure
 * rules, tested without a database.
 */
import { isLocalDate, type LocalDate } from './dates';
import type { Refusal } from './ground-works';

export const ASBESTOS_TEXT_MAX = 200;
export const ASBESTOS_NOTE_MAX = 1000;

export const ASBESTOS_ANSWERS = [
  'inventory',
  'identified',
  'none-suspect',
  'no-existing',
  'doubt',
] as const;
export type AsbestosAnswer = (typeof ASBESTOS_ANSWERS)[number];

/** `not-in-sample`: the laboratory found none in what it was given, which says no more than that. */
export const ASBESTOS_RESULTS = ['asbestos', 'not-in-sample'] as const;
export type AsbestosResult = (typeof ASBESTOS_RESULTS)[number];

/** What the office knows about one work order; no answer when nobody looked at it. */
export interface AsbestosAnswerFields {
  readonly answer: AsbestosAnswer | null;
  readonly answeredOn: LocalDate | null;
  readonly reference: string | null;
}

/** What a worker or supervisor records about suspect material. */
export interface AsbestosFindFields {
  /** Broken, drilled or sawn, so fibres may have come free. */
  readonly damaged: boolean;
  readonly note: string | null;
}

/** What followed a find: the analysis, and the decision to resume. */
export interface AsbestosOutcomeFields {
  readonly result: AsbestosResult | null;
  readonly resultOn: LocalDate | null;
  readonly resultReference: string | null;
  readonly restartOn: LocalDate | null;
  readonly restartBy: string | null;
}

type Read<T> = { ok: true; value: T } | { ok: false; refusal: Refusal };
type Body = Readonly<Record<string, unknown>>;

const refuse = (field: string, reason: string): { ok: false; refusal: Refusal } => ({
  ok: false,
  refusal: { field, reason },
});

/** Trimmed text without control characters, null when empty, undefined when refused. */
function optionalText(value: unknown, max: number, lines: boolean): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  if (text === '') return null;
  // eslint-disable-next-line no-control-regex
  if (text.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text))
    return undefined;
  return !lines && text.includes('\n') ? undefined : text;
}

/** A day no later than today: these records say what happened, never what is planned. */
function pastDay(
  body: Body,
  field: string,
  today: LocalDate,
): { value: LocalDate | null } | { refused: { ok: false; refusal: Refusal } } {
  const value = body[field];
  if (value === undefined || value === null || value === '') return { value: null };
  if (!isLocalDate(value)) return { refused: refuse(field, 'date') };
  return value > today ? { refused: refuse(field, 'future') } : { value };
}

const isOneOf = <T extends string>(values: readonly T[], value: unknown): value is T =>
  (values as readonly unknown[]).includes(value);

/** An answer has a day; without an answer there is neither a day nor a reference. */
export function readAsbestosAnswer(body: Body, today: LocalDate): Read<AsbestosAnswerFields> {
  const answer = body['answer'] ?? null;
  if (answer === null)
    return { ok: true, value: { answer: null, answeredOn: null, reference: null } };
  if (!isOneOf(ASBESTOS_ANSWERS, answer)) return refuse('answer', 'unknown');
  const day = pastDay(body, 'answeredOn', today);
  if ('refused' in day) return day.refused;
  if (day.value === null) return refuse('answeredOn', 'date');
  const reference = optionalText(body['reference'], ASBESTOS_TEXT_MAX, false);
  if (reference === undefined) return refuse('reference', 'length');
  return { ok: true, value: { answer, answeredOn: day.value, reference } };
}

export function readAsbestosFind(body: Body): Read<AsbestosFindFields> {
  const damaged = body['damaged'] ?? false;
  if (typeof damaged !== 'boolean') return refuse('damaged', 'boolean');
  const note = optionalText(body['note'], ASBESTOS_NOTE_MAX, true);
  if (note === undefined) return refuse('note', 'length');
  return { ok: true, value: { damaged, note } };
}

/**
 * The result with its day, and the decision to resume with who took it. Each pair is complete or
 * empty. A restart without a result is taken as typed: Flie records, it does not judge.
 */
export function readAsbestosOutcome(body: Body, today: LocalDate): Read<AsbestosOutcomeFields> {
  const result = body['result'] ?? null;
  if (result !== null && !isOneOf(ASBESTOS_RESULTS, result)) return refuse('result', 'unknown');
  const resultOn = pastDay(body, 'resultOn', today);
  if ('refused' in resultOn) return resultOn.refused;
  if ((result === null) !== (resultOn.value === null))
    return refuse(result === null ? 'result' : 'resultOn', 'missing');
  const resultReference = optionalText(body['resultReference'], ASBESTOS_TEXT_MAX, false);
  if (resultReference === undefined) return refuse('resultReference', 'length');
  if (resultReference !== null && result === null) return refuse('result', 'missing');
  const restartOn = pastDay(body, 'restartOn', today);
  if ('refused' in restartOn) return restartOn.refused;
  const restartBy = optionalText(body['restartBy'], ASBESTOS_TEXT_MAX, false);
  if (restartBy === undefined) return refuse('restartBy', 'length');
  if ((restartOn.value === null) !== (restartBy === null))
    return refuse(restartBy === null ? 'restartBy' : 'restartOn', 'missing');
  return {
    ok: true,
    value: {
      result,
      resultOn: resultOn.value,
      resultReference,
      restartOn: restartOn.value,
      restartBy,
    },
  };
}

export const sameAnswer = (a: AsbestosAnswerFields, b: AsbestosAnswerFields): boolean =>
  a.answer === b.answer && a.answeredOn === b.answeredOn && a.reference === b.reference;

export const sameOutcome = (a: AsbestosOutcomeFields, b: AsbestosOutcomeFields): boolean =>
  a.result === b.result &&
  a.resultOn === b.resultOn &&
  a.resultReference === b.resultReference &&
  a.restartOn === b.restartOn &&
  a.restartBy === b.restartBy;

/** Only the simple operations of the Code, annex VI.3-2, A, or any other technique (art. VI.3-53). */
export const REMOVAL_METHODS = ['simple', 'other'] as const;
export type RemovalMethod = (typeof REMOVAL_METHODS)[number];

/**
 * Own removal work on one order (ADR 0198; Code, art. VI.3-27, § 2): the notice the office sent, the
 * first day it states and the inspectorate's written agreement to urgent works. The browser works
 * out the last day for the notice.
 */
export interface AsbestosRemovalFields {
  readonly method: RemovalMethod | null;
  readonly noticeSentOn: LocalDate | null;
  readonly noticeStartOn: LocalDate | null;
  readonly noticeReference: string | null;
  readonly agreedOn: LocalDate | null;
}

/** A notice has its day and the start it states; without one there is no reference or agreement. */
export function readAsbestosRemoval(body: Body, today: LocalDate): Read<AsbestosRemovalFields> {
  const none = { noticeSentOn: null, noticeStartOn: null, noticeReference: null, agreedOn: null };
  const method = body['method'] ?? null;
  if (method === null) return { ok: true, value: { method, ...none } };
  if (!isOneOf(REMOVAL_METHODS, method)) return refuse('method', 'unknown');
  const sent = pastDay(body, 'noticeSentOn', today);
  if ('refused' in sent) return sent.refused;
  const agreed = pastDay(body, 'agreedOn', today);
  if ('refused' in agreed) return agreed.refused;
  const reference = optionalText(body['noticeReference'], ASBESTOS_TEXT_MAX, false);
  if (reference === undefined) return refuse('noticeReference', 'length');
  const start = body['noticeStartOn'] ?? null;
  if (start !== null && start !== '' && !isLocalDate(start)) return refuse('noticeStartOn', 'date');
  const stated = start === '' ? null : start;
  if (sent.value === null)
    return stated === null && reference === null && agreed.value === null
      ? { ok: true, value: { method, ...none } }
      : refuse('noticeSentOn', 'missing');
  if (stated === null) return refuse('noticeStartOn', 'missing');
  return {
    ok: true,
    value: {
      method,
      noticeSentOn: sent.value,
      noticeStartOn: stated,
      noticeReference: reference,
      agreedOn: agreed.value,
    },
  };
}

export const sameRemoval = (a: AsbestosRemovalFields, b: AsbestosRemovalFields): boolean =>
  a.method === b.method &&
  a.noticeSentOn === b.noticeSentOn &&
  a.noticeStartOn === b.noticeStartOn &&
  a.noticeReference === b.noticeReference &&
  a.agreedOn === b.agreedOn;
