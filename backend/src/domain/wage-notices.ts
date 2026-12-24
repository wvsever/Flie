/**
 * An inspector's written notice that a company working for yours seriously fails to pay wages
 * (BC46, ADR 0098): Wage Protection Act of 12 April 1965, arts. 35/1 to 35/6. The facts as the
 * office types them; the browser works out when liability can start. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { readCompanyNumber } from './chain';

export interface WageNoticeFields {
  readonly companyName: string;
  /** Ten digits, or null when not known. */
  readonly companyNumber: string | null;
  readonly receivedOn: LocalDate;
  /** The period of joint liability as the notice names it (Social Penal Code, art. 49/1, 7°). */
  readonly liabilityFrom: LocalDate | null;
  readonly liabilityUntil: LocalDate | null;
  readonly reference: string | null;
  /** The day a copy was put up where the works are done (art. 35/4). */
  readonly postedOn: LocalDate | null;
}

export interface WageNotice extends WageNoticeFields {
  readonly id: string;
  readonly version: number;
}

export const WAGE_NOTICES = 200;

type Read =
  | { readonly ok: true; readonly fields: WageNoticeFields }
  | { readonly ok: false; readonly field: string; readonly reason: string };

export function readWageNotice(body: Readonly<Record<string, unknown>>, today: LocalDate): Read {
  const bad = (field: string, reason: string): Read => ({ ok: false, field, reason });
  const text = (name: string): string | null | undefined => {
    const raw = body[name] ?? null;
    if (raw === null) return null;
    return typeof raw === 'string' ? raw.trim().replace(/\s+/g, ' ') || null : undefined;
  };
  const day = (name: string): LocalDate | null | undefined => {
    const raw = body[name] ?? null;
    if (raw === null || raw === '') return null;
    return typeof raw === 'string' && isLocalDate(raw) ? raw : undefined;
  };
  const companyName = text('companyName');
  if (companyName === null) return bad('companyName', 'required');
  if (companyName === undefined || companyName.length > 120) return bad('companyName', 'length');
  const typed = text('companyNumber');
  const companyNumber = typed === null ? null : readCompanyNumber(typed ?? '');
  if (typed !== null && companyNumber === null) return bad('companyNumber', 'company-number');
  const reference = text('reference');
  if (reference === undefined || (reference?.length ?? 0) > 40) return bad('reference', 'length');
  const receivedOn = day('receivedOn');
  const liabilityFrom = day('liabilityFrom');
  const liabilityUntil = day('liabilityUntil');
  const postedOn = day('postedOn');
  if (receivedOn === undefined) return bad('receivedOn', 'date');
  if (liabilityFrom === undefined) return bad('liabilityFrom', 'date');
  if (liabilityUntil === undefined) return bad('liabilityUntil', 'date');
  if (postedOn === undefined) return bad('postedOn', 'date');
  if (receivedOn === null) return bad('receivedOn', 'required');
  if (receivedOn > today) return bad('receivedOn', 'future');
  if (postedOn !== null && postedOn > today) return bad('postedOn', 'future');
  if (postedOn !== null && postedOn < receivedOn) return bad('postedOn', 'order');
  // The notice can carry an earlier day than the one it arrived on, so only the pair is compared.
  if (liabilityUntil !== null && liabilityUntil < (liabilityFrom ?? receivedOn))
    return bad('liabilityUntil', 'order');
  return {
    ok: true,
    fields: {
      companyName,
      companyNumber,
      receivedOn,
      liabilityFrom,
      liabilityUntil,
      reference,
      postedOn,
    },
  };
}

export function sameWageNotice(a: WageNotice, b: WageNotice): boolean {
  return (
    a.companyName === b.companyName &&
    a.companyNumber === b.companyNumber &&
    a.receivedOn === b.receivedOn &&
    a.liabilityFrom === b.liabilityFrom &&
    a.liabilityUntil === b.liabilityUntil &&
    a.reference === b.reference &&
    a.postedOn === b.postedOn
  );
}
