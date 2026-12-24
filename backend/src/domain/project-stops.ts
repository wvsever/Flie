/**
 * A job that stops before it is done (BC93, ADR 0147): what the office types. The browser works out
 * the sheet; nothing here says what a customer owes. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  UUID,
  whole,
  type Body,
  type Read,
} from './record-fields';

/** Only the first can become a claim; a withdrawal and a serious default follow other rules. */
export const STOP_REASONS = ['customer', 'withdrawal', 'default', 'other'] as const;
export const STOP_TOLD = ['registered', 'email', 'spoken', 'other'] as const;
export const STOP_LINES_MAX = 400;
export const STOP_MATERIALS_MAX = 50;
const CENTS_MAX = 10_000_000_000;

export interface StoppedMaterial {
  readonly description: string;
  readonly amountCents: number;
  readonly returnable: 'yes' | 'no' | null;
}

export interface ProjectStopFields {
  readonly reason: (typeof STOP_REASONS)[number];
  readonly stoppedOn: LocalDate;
  readonly told: (typeof STOP_TOLD)[number] | null;
  readonly contractOn: LocalDate | null;
  readonly fixedPrice: 'yes' | 'no' | null;
  /** The share carried out in whole percent, by the id of the quotation line. */
  readonly done: Readonly<Record<string, number>>;
  readonly materials: readonly StoppedMaterial[];
  /** What the customer paid already, without VAT. */
  readonly receivedCents: number | null;
}

function readDone(body: Body): Record<string, number> {
  const value = body['done'] ?? {};
  if (typeof value !== 'object' || Array.isArray(value)) return refuse('done', 'unknown');
  const lines = Object.keys(value);
  if (lines.length > STOP_LINES_MAX) return refuse('done', 'length');
  return Object.fromEntries(
    lines.sort().map((line) => {
      const percent = (value as Body)[line];
      if (!UUID.test(line)) refuse('done', 'unknown');
      return typeof percent === 'number' &&
        Number.isInteger(percent) &&
        percent >= 0 &&
        percent <= 100
        ? [line, percent]
        : refuse('done', 'range');
    }),
  );
}

function readMaterials(body: Body): StoppedMaterial[] {
  const value = body['materials'] ?? [];
  if (!Array.isArray(value) || value.length > STOP_MATERIALS_MAX)
    return refuse('materials', 'length');
  return (value as unknown[]).map((raw) => {
    const line = (typeof raw === 'object' && raw !== null ? raw : {}) as Body;
    return {
      description: required('description', text(line, 'description', 120)),
      amountCents: required('amountCents', whole(line, 'amountCents', 0, CENTS_MAX)),
      returnable: oneOf(line, 'returnable', ['yes', 'no'] as const),
    };
  });
}

export const readProjectStop = (body: Body, today: LocalDate): Read<ProjectStopFields> =>
  reading(() => {
    const stoppedOn = required('stoppedOn', pastDay(body, 'stoppedOn', today));
    const contractOn = pastDay(body, 'contractOn', today);
    if (contractOn !== null && contractOn > stoppedOn) refuse('contractOn', 'order');
    return {
      reason: required('reason', oneOf(body, 'reason', STOP_REASONS)),
      stoppedOn,
      told: oneOf(body, 'told', STOP_TOLD),
      contractOn,
      fixedPrice: oneOf(body, 'fixedPrice', ['yes', 'no'] as const),
      done: readDone(body),
      materials: readMaterials(body),
      receivedCents: whole(body, 'receivedCents', 0, CENTS_MAX),
    };
  });
