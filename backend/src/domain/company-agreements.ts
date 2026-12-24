/**
 * A collective agreement the company adds beside the list Flie ships (BC30, ADR 0074), typed from
 * the agreement itself. From when it binds is worked out in the browser, as for the shipped ones;
 * no rule on the server reads it. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export interface CompanyAgreementFields {
  readonly title: string;
  /** The whole registration number, such as 123456/CO/124. */
  readonly number: string | null;
  readonly concludedOn: LocalDate;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly noticeOn: LocalDate | null;
  /** The royal decree making it generally binding: both days or neither. */
  readonly decreeSignedOn: LocalDate | null;
  readonly decreePublishedOn: LocalDate | null;
}
export interface CompanyAgreement extends CompanyAgreementFields {
  readonly id: string;
}

const TITLE_LENGTH = 160;
const NUMBER_LENGTH = 40;
const DAYS = [
  'concludedOn',
  'startsOn',
  'endsOn',
  'noticeOn',
  'decreeSignedOn',
  'decreePublishedOn',
] as const;

export function readCompanyAgreement(
  body: Readonly<Record<string, unknown>>,
):
  | { readonly ok: true; readonly fields: CompanyAgreementFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const text = (field: string): string | null => {
    const typed = body[field] ?? '';
    return typeof typed === 'string' ? typed.trim().replace(/\s+/g, ' ') : null;
  };
  const title = text('title');
  if (title === null || title === '' || title.length > TITLE_LENGTH) return bad('title', 'length');
  const number = text('number');
  if (number === null || number.length > NUMBER_LENGTH) return bad('number', 'length');
  const days: Partial<Record<(typeof DAYS)[number], LocalDate>> = {};
  for (const field of DAYS) {
    const typed = body[field] ?? null;
    if (typed === null) continue;
    if (!isLocalDate(typed)) return bad(field, 'date');
    days[field] = typed;
  }
  const { concludedOn, startsOn } = days;
  if (concludedOn === undefined) return bad('concludedOn', 'required');
  if (startsOn === undefined) return bad('startsOn', 'required');
  const endsOn = days.endsOn ?? null;
  if (endsOn !== null && endsOn < startsOn) return bad('endsOn', 'before-start');
  const decreeSignedOn = days.decreeSignedOn ?? null;
  const decreePublishedOn = days.decreePublishedOn ?? null;
  if (decreePublishedOn === null && decreeSignedOn !== null)
    return bad('decreePublishedOn', 'required');
  if (decreeSignedOn === null && decreePublishedOn !== null)
    return bad('decreeSignedOn', 'required');
  if (decreeSignedOn !== null && decreePublishedOn !== null && decreePublishedOn < decreeSignedOn)
    return bad('decreePublishedOn', 'before-signed');
  return {
    ok: true,
    fields: {
      title,
      number: number === '' ? null : number,
      concludedOn,
      startsOn,
      endsOn,
      noticeOn: days.noticeOn ?? null,
      decreeSignedOn,
      decreePublishedOn,
    },
  };
}

export const sameCompanyAgreement = (a: CompanyAgreement, b: CompanyAgreement): boolean =>
  (['id', 'title', 'number', ...DAYS] as const).every((key) => a[key] === b[key]);
