/**
 * Ground works and utility plans, first slice (BC27, ADR 0066). Records only: the office types a
 * work order's "mechanical ground works" mark with the KLIP request reference, the request day and
 * the day the plans arrived; a worker or supervisor records a cable or pipe the plans did not show,
 * or not where they showed it; the office records which organisation it told and when. No rule
 * decides anything from these values, and nothing is blocked. Pure rules, tested without a
 * database.
 */
import { isLocalDate, type LocalDate } from './dates';

export const KLIP_REFERENCE_MAX = 40;
export const FINDING_NOTE_MAX = 1000;
export const TOLD_WHOM_MAX = 200;
/** A measured distance from where the plan showed it, in centimetres: up to 100 m. */
export const OFFSET_CM_MAX = 10_000;
/** Photos per finding: the trench from a few sides. */
export const PHOTOS_PER_FINDING = 6;
/** Findings per work order: a record of surprises, not a survey. */
export const FINDINGS_PER_ORDER = 50;
/** How far ahead of the server's clock a "told at" time may be: a phone's clock drift. */
export const TOLD_AT_SKEW_MS = 5 * 60 * 1000;

export const INSTALLATIONS = [
  'electricity',
  'gas',
  'water',
  'sewer',
  'telecom',
  'other',
  'unknown',
] as const;
export type Installation = (typeof INSTALLATIONS)[number];

export const SITUATIONS = ['not-on-plan', 'elsewhere'] as const;
export type Situation = (typeof SITUATIONS)[number];

/** What the office typed for a work order. */
export interface GroundWorksFields {
  readonly flagged: boolean;
  readonly klipReference: string | null;
  readonly requestedOn: LocalDate | null;
  readonly plansReceivedOn: LocalDate | null;
  /**
   * Works in the protected zone of a transport pipeline, 15 m on each side (royal decree of
   * 21 September 1988, art. 1, 6°; ADR 0090), and the days of the steps its arts. 4 and 5 name.
   */
  readonly nearPipeline: boolean;
  readonly operatorsNotifiedOn: LocalDate | null;
  readonly operatorsAnsweredOn: LocalDate | null;
  readonly startConfirmedOn: LocalDate | null;
  readonly findingsSignedOn: LocalDate | null;
  /** Near a natural gas distribution pipe: the page then lists the Flemish decree's steps. */
  readonly nearGas: boolean;
}

/** The days a record may hold for works near a transport pipeline (ADR 0090). */
const PIPELINE_DAYS = [
  'operatorsNotifiedOn',
  'operatorsAnsweredOn',
  'startConfirmedOn',
  'findingsSignedOn',
] as const;

/** What a worker or supervisor records about one cable or pipe. */
export interface FindingFields {
  readonly installation: Installation;
  readonly situation: Situation;
  readonly offsetCm: number | null;
  readonly damaged: boolean;
  readonly note: string | null;
}

/** Whom the office told and when. */
export interface ReportFields {
  readonly toldWhom: string;
  /** An instant, ISO 8601 in UTC. */
  readonly toldAt: string;
}

export type Refusal = { readonly field: string; readonly reason: string };
type Read<T> = { ok: true; value: T } | { ok: false; refusal: Refusal };

type Body = Readonly<Record<string, unknown>>;

const refuse = (field: string, reason: string): { ok: false; refusal: Refusal } => ({
  ok: false,
  refusal: { field, reason },
});

/** Printable text without control characters, trimmed; empty reads as null. */
function optionalText(value: unknown, max: number): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  if (text === '') return null;
  // eslint-disable-next-line no-control-regex
  if (text.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text))
    return undefined;
  return text;
}

function optionalDate(value: unknown): LocalDate | null | undefined {
  if (value === undefined || value === null || value === '') return null;
  return isLocalDate(value) ? value : undefined;
}

/**
 * Reads the office's ground-works fields. Days are past or today in the company's time zone:
 * they record what happened, never a plan. The plans cannot arrive before they were requested.
 * The KLIP reference is kept as typed: its format is not validated (ADR 0066).
 *
 * The pipeline and gas fields (ADR 0090) keep their stored value when the request leaves them out,
 * so a page still open from before they existed does not clear them.
 */
export function readGroundWorks(
  body: Body,
  today: LocalDate,
  current: GroundWorksFields | null = null,
): Read<GroundWorksFields> {
  const flagged = body['flagged'];
  if (typeof flagged !== 'boolean') return refuse('flagged', 'boolean');
  const klipReference = optionalText(body['klipReference'], KLIP_REFERENCE_MAX);
  if (klipReference === undefined || klipReference?.includes('\n') === true)
    return refuse('klipReference', 'length');
  const requestedOn = optionalDate(body['requestedOn']);
  if (requestedOn === undefined) return refuse('requestedOn', 'date');
  if (requestedOn !== null && requestedOn > today) return refuse('requestedOn', 'future');
  const plansReceivedOn = optionalDate(body['plansReceivedOn']);
  if (plansReceivedOn === undefined) return refuse('plansReceivedOn', 'date');
  if (plansReceivedOn !== null && plansReceivedOn > today)
    return refuse('plansReceivedOn', 'future');
  if (requestedOn !== null && plansReceivedOn !== null && plansReceivedOn < requestedOn)
    return refuse('plansReceivedOn', 'before-request');

  const nearPipeline = body['nearPipeline'] ?? current?.nearPipeline ?? false;
  if (typeof nearPipeline !== 'boolean') return refuse('nearPipeline', 'boolean');
  const nearGas = body['nearGas'] ?? current?.nearGas ?? false;
  if (typeof nearGas !== 'boolean') return refuse('nearGas', 'boolean');
  const days: Record<(typeof PIPELINE_DAYS)[number], LocalDate | null> = {
    operatorsNotifiedOn: null,
    operatorsAnsweredOn: null,
    startConfirmedOn: null,
    findingsSignedOn: null,
  };
  for (const field of PIPELINE_DAYS) {
    const day = body[field] === undefined ? (current?.[field] ?? null) : optionalDate(body[field]);
    if (day === undefined) return refuse(field, 'date');
    if (day !== null && day > today) return refuse(field, 'future');
    days[field] = day;
  }
  if (
    days.operatorsNotifiedOn !== null &&
    days.operatorsAnsweredOn !== null &&
    days.operatorsAnsweredOn < days.operatorsNotifiedOn
  )
    return refuse('operatorsAnsweredOn', 'before-notice');
  return {
    ok: true,
    value: {
      flagged,
      klipReference,
      requestedOn,
      plansReceivedOn,
      nearPipeline,
      ...days,
      nearGas,
    },
  };
}

export function isInstallation(value: unknown): value is Installation {
  return typeof value === 'string' && (INSTALLATIONS as readonly string[]).includes(value);
}

export function isSituation(value: unknown): value is Situation {
  return typeof value === 'string' && (SITUATIONS as readonly string[]).includes(value);
}

/**
 * Reads a finding. A distance only makes sense for a cable or pipe found elsewhere than the plan
 * showed it; for one the plans did not show at all it is refused rather than silently dropped.
 */
export function readFinding(body: Body): Read<FindingFields> {
  const installation = body['installation'];
  if (!isInstallation(installation)) return refuse('installation', 'unknown');
  const situation = body['situation'];
  if (!isSituation(situation)) return refuse('situation', 'unknown');
  const offset = body['offsetCm'] ?? null;
  if (
    offset !== null &&
    (typeof offset !== 'number' ||
      !Number.isInteger(offset) ||
      offset < 0 ||
      offset > OFFSET_CM_MAX)
  )
    return refuse('offsetCm', 'range');
  if (offset !== null && situation !== 'elsewhere') return refuse('offsetCm', 'not-elsewhere');
  const damaged = body['damaged'] ?? false;
  if (typeof damaged !== 'boolean') return refuse('damaged', 'boolean');
  const note = optionalText(body['note'], FINDING_NOTE_MAX);
  if (note === undefined) return refuse('note', 'length');
  return { ok: true, value: { installation, situation, offsetCm: offset, damaged, note } };
}

const ISO_INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?Z$/;

/**
 * Reads whom the office told and when. The time is an instant no later than now (a few minutes'
 * clock drift allowed): it records a call that was made, never one planned.
 */
export function readReport(body: Body, nowMs: number): Read<ReportFields> {
  const toldWhom = optionalText(body['toldWhom'], TOLD_WHOM_MAX);
  if (toldWhom === undefined || toldWhom === null || toldWhom.includes('\n'))
    return refuse('toldWhom', 'length');
  const toldAt = body['toldAt'];
  if (typeof toldAt !== 'string' || !ISO_INSTANT.test(toldAt) || Number.isNaN(Date.parse(toldAt)))
    return refuse('toldAt', 'instant');
  if (Date.parse(toldAt) > nowMs + TOLD_AT_SKEW_MS) return refuse('toldAt', 'future');
  return { ok: true, value: { toldWhom, toldAt: new Date(Date.parse(toldAt)).toISOString() } };
}

/** True when a stored finding holds exactly these fields: a resend of the same record. */
export function sameFinding(stored: FindingFields, fields: FindingFields): boolean {
  return (
    stored.installation === fields.installation &&
    stored.situation === fields.situation &&
    stored.offsetCm === fields.offsetCm &&
    stored.damaged === fields.damaged &&
    stored.note === fields.note
  );
}

/** True when the stored record already holds these values. */
export function sameGroundWorks(stored: GroundWorksFields, fields: GroundWorksFields): boolean {
  return (
    stored.flagged === fields.flagged &&
    stored.klipReference === fields.klipReference &&
    stored.requestedOn === fields.requestedOn &&
    stored.plansReceivedOn === fields.plansReceivedOn &&
    stored.nearPipeline === fields.nearPipeline &&
    stored.nearGas === fields.nearGas &&
    PIPELINE_DAYS.every((field) => stored[field] === fields[field])
  );
}
