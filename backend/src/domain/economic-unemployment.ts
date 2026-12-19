/**
 * Economic unemployment in PC 124 on the plan (BC42 Part B, ADR 0064, accepted by the owner on
 * 16 December 2026). The notice record holds what the office states: the kind, the period, the
 * form, the workers concerned, the day it says the notice was given and the RVA's unique
 * communication number with its date. Flie never claims a notice was given or a message received,
 * and nothing here refuses planning or anything else.
 */
import { isLocalDate } from './dates';

export const NOTICE_KINDS = ['full', 'partial'] as const;
export type NoticeKind = (typeof NOTICE_KINDS)[number];
export const NOTICE_FORMS = ['posting-site', 'posting-company', 'letter'] as const;
export type NoticeForm = (typeof NOTICE_FORMS)[number];

/** At most this many workers on one notice: a company posting names its whole crew. */
export const MAX_NOTICE_WORKERS = 200;

export interface EconomicNotice {
  readonly id: string;
  readonly kind: NoticeKind;
  readonly firstDay: string;
  readonly lastDay: string;
  readonly form: NoticeForm;
  /** Only for a posting at a site. */
  readonly worksiteId: string | null;
  /** Sorted, without repeats. */
  readonly workerIds: readonly string[];
  /** The day the office states the notice was given; null until it says so. */
  readonly noticeDate: string | null;
  /** The RVA's unique communication number and its date, as the office typed them. */
  readonly rvaNumber: string | null;
  readonly rvaDate: string | null;
  readonly version: number;
}

export type NoticeFields = Omit<EconomicNotice, 'id' | 'version'>;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export type NoticeProblem = { readonly field: string; readonly reason: string };

const isOneOf = <T extends string>(list: readonly T[], value: unknown): value is T =>
  typeof value === 'string' && (list as readonly string[]).includes(value);

function optionalDate(value: unknown): string | null | undefined {
  if (value === undefined || value === null || value === '') return null;
  return isLocalDate(value) ? value : undefined;
}

/** Reads the notice's fields from an untrusted body; the id and version are read by the caller. */
export function readNoticeFields(
  input: unknown,
): { ok: true; value: NoticeFields } | { ok: false; problem: NoticeProblem } {
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const problem = (field: string, reason: string) =>
    ({ ok: false, problem: { field, reason } }) as const;
  const kind = body['kind'];
  if (!isOneOf(NOTICE_KINDS, kind)) return problem('kind', 'unknown');
  const firstDay = body['firstDay'];
  const lastDay = body['lastDay'];
  if (!isLocalDate(firstDay)) return problem('firstDay', 'date');
  if (!isLocalDate(lastDay) || lastDay < firstDay) return problem('lastDay', 'range');
  const form = body['form'];
  if (!isOneOf(NOTICE_FORMS, form)) return problem('form', 'unknown');
  const site = body['worksiteId'] ?? null;
  if (form === 'posting-site') {
    if (typeof site !== 'string' || !UUID.test(site)) return problem('worksiteId', 'required');
  } else if (site !== null) return problem('worksiteId', 'not-a-site-posting');
  const workers = body['workerIds'];
  if (
    !Array.isArray(workers) ||
    workers.length === 0 ||
    workers.length > MAX_NOTICE_WORKERS ||
    !workers.every((id) => typeof id === 'string' && UUID.test(id))
  )
    return problem('workerIds', 'required');
  const workerIds = [...new Set(workers as string[])].sort();
  const noticeDate = optionalDate(body['noticeDate']);
  if (noticeDate === undefined) return problem('noticeDate', 'date');
  const rvaDate = optionalDate(body['rvaDate']);
  if (rvaDate === undefined) return problem('rvaDate', 'date');
  const rawNumber = body['rvaNumber'] ?? null;
  if (rawNumber !== null && typeof rawNumber !== 'string') return problem('rvaNumber', 'format');
  const rvaNumber = rawNumber === null || rawNumber.trim() === '' ? null : rawNumber.trim();
  if (rvaNumber !== null && rvaNumber.length > 40) return problem('rvaNumber', 'too-long');
  return {
    ok: true,
    value: {
      kind,
      firstDay,
      lastDay,
      form,
      worksiteId: form === 'posting-site' ? site : null,
      workerIds,
      noticeDate,
      rvaNumber,
      rvaDate,
    },
  };
}

/** Whether a stored notice holds exactly these fields, so a repeated request is a replay. */
export function sameNotice(stored: NoticeFields, fields: NoticeFields): boolean {
  return (
    stored.kind === fields.kind &&
    stored.firstDay === fields.firstDay &&
    stored.lastDay === fields.lastDay &&
    stored.form === fields.form &&
    stored.worksiteId === fields.worksiteId &&
    stored.noticeDate === fields.noticeDate &&
    stored.rvaNumber === fields.rvaNumber &&
    stored.rvaDate === fields.rvaDate &&
    stored.workerIds.length === fields.workerIds.length &&
    stored.workerIds.every((id, index) => fields.workerIds[index] === id)
  );
}
