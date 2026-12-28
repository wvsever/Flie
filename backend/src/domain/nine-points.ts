/**
 * The answers of the sheet with the nine points about a self-employed person in the crew (BC85,
 * ADR 0212), kept only when the company chooses so, and encrypted. The answers are the office's
 * own. Flie stores no count, no presumption and no fact it showed beside them: the page works those
 * out again. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  bad,
  isUuid,
  oneOf,
  optionalDate,
  type Body,
  type FieldProblem,
  type ReadFields,
} from './office-records';

const ANSWERS = ['unknown', 'yes', 'no'] as const;
type Answer = (typeof ANSWERS)[number];
/** An employee of the other company gets no sheet, so nothing is kept about them either. */
const THROUGH = ['unknown', 'self', 'company'] as const;
const FIRST = ['ownEmployee', 'family', 'sector'] as const;
/** Points a, b, c and g are asked in two ways (ADR 0160). */
export const NINE_POINTS_QUESTIONS = [
  'aCompany',
  'aPerson',
  'bCompany',
  'bPerson',
  'cCompany',
  'cPerson',
  'd',
  'e',
  'f',
  'gFact',
  'gFreedom',
  'h',
  'i',
] as const;
/** The most vehicles and items ticked as rented: far more than one person holds. */
export const RENTED_MAX = 100;

export interface NinePointsAnswers {
  readonly workerId: string;
  readonly engagementId: string;
  /** The day the office gave these answers. */
  readonly answeredOn: LocalDate;
  /** The start the office reads the commission's year from. */
  readonly startsOn: LocalDate;
  readonly first: { readonly through: (typeof THROUGH)[number] } & Readonly<
    Record<(typeof FIRST)[number], Answer>
  >;
  readonly answers: Readonly<Record<(typeof NINE_POINTS_QUESTIONS)[number], Answer>>;
  /** Vehicles and items of the company that the person rents, by id. */
  readonly rented: readonly string[];
}

const asRecord = (value: unknown): Body | null =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Body) : null;

/** One answer per question; a question left out is not known, an unknown name is refused. */
function readAnswers<K extends string>(
  field: string,
  questions: readonly K[],
  sent: Body,
): Readonly<Record<K, Answer>> | FieldProblem {
  if (Object.keys(sent).some((name) => !(questions as readonly string[]).includes(name)))
    return bad(field, 'unknown');
  const read = questions.map((question) => [question, oneOf(ANSWERS, sent[question] ?? 'unknown')]);
  return read.some(([, answer]) => answer === undefined)
    ? bad(field, 'unknown')
    : (Object.fromEntries(read) as Record<K, Answer>);
}
const isProblem = (value: object): value is FieldProblem => 'ok' in value;

export function readNinePoints(body: Body, today: LocalDate): ReadFields<NinePointsAnswers> {
  const { workerId, engagementId, rented } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  const answeredOn = optionalDate(body['answeredOn']);
  if (answeredOn === undefined) return bad('answeredOn', 'date');
  if (answeredOn === null) return bad('answeredOn', 'required');
  if (answeredOn > today) return bad('answeredOn', 'not-after-today');
  const startsOn = optionalDate(body['startsOn']);
  if (startsOn === undefined) return bad('startsOn', 'date');
  if (startsOn === null) return bad('startsOn', 'required');
  const sentFirst = asRecord(body['first']);
  if (sentFirst === null) return bad('first', 'required');
  const { through: sentThrough, ...others } = sentFirst;
  const through = oneOf(THROUGH, sentThrough);
  if (through === undefined) return bad('first', 'unknown');
  const first = readAnswers('first', FIRST, others);
  if (isProblem(first)) return first;
  const sentAnswers = asRecord(body['answers']);
  if (sentAnswers === null) return bad('answers', 'required');
  const answers = readAnswers('answers', NINE_POINTS_QUESTIONS, sentAnswers);
  if (isProblem(answers)) return answers;
  if (!Array.isArray(rented) || !rented.every(isUuid)) return bad('rented', 'uuid');
  if (rented.length > RENTED_MAX) return bad('rented', 'length');
  return {
    ok: true,
    fields: {
      workerId,
      engagementId,
      answeredOn,
      startsOn,
      first: { through, ...first },
      answers,
      rented: [...new Set(rented)].sort(),
    },
  };
}
