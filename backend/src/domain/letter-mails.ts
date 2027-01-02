/**
 * Letters the office e-mails to a customer, a neighbour, a contractor, a carrier or a supplier (ADR 0190): which there
 * are and what a sent one must hold. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { readEmail } from './signatures';

export const LETTER_KINDS = [
  'street-invitation',
  'after-sales',
  'payment-reminder',
  'quotation-question',
  'contract-renewal',
  'late-claim',
  'access-notice',
  'purchase-order',
  'snag-list',
  'company-snags',
  'quotation',
  'carrier-reservation',
  'invoice-contest',
  'service-due',
  'contract-term',
] as const;
export type LetterKind = (typeof LETTER_KINDS)[number];

export const SUBJECT_MAX = 200;
export const LETTER_MAX = 10_000;
/** Letters in any 24 hours; a provider's free plan allows 100 e-mails a day (ADR 0028). */
export const LETTERS_PER_DAY = 50;

/** Invoices one payment reminder can name beside its first. */
export const ALSO_INVOICES_MAX = 29;

export interface LetterFields {
  readonly recipient: string;
  /** One second address that gets the same e-mail; both see each other's address. */
  readonly copyTo: string | null;
  readonly subject: string;
  readonly text: string;
  /** The day in the letter, so that one left open overnight is not sent with an old date. */
  readonly writtenOn: LocalDate;
}

export const readLetterKind = (raw: unknown): LetterKind | null =>
  LETTER_KINDS.find((known) => known === raw) ?? null;

/** The dotted places a printed letter leaves for a pen. */
const OPEN_PLACE = /…{2,}|\.{5,}/;

export function readLetter(
  body: Readonly<Record<string, unknown>>,
):
  | { readonly ok: true; readonly fields: LetterFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const email = readEmail(body['recipient']);
  if (!email.valid) return bad('recipient', 'email');
  if (email.email === null) return bad('recipient', 'required');
  // One address: a list would send the letter to people the office did not confirm.
  if (/[,;<>"]/.test(email.email)) return bad('recipient', 'email');
  const copy = readEmail(body['copyTo'] ?? '');
  if (!copy.valid || (copy.email !== null && /[,;<>"]/.test(copy.email)))
    return bad('copyTo', 'email');
  if (copy.email === email.email) return bad('copyTo', 'same');
  const subject = typeof body['subject'] === 'string' ? body['subject'].trim() : '';
  if (subject === '') return bad('subject', 'required');
  if (subject.length > SUBJECT_MAX) return bad('subject', 'length');
  if (/\p{Cc}/u.test(subject)) return bad('subject', 'one-line');
  const text = typeof body['text'] === 'string' ? body['text'].replaceAll('\r\n', '\n').trim() : '';
  if (text === '') return bad('text', 'required');
  if (text.length > LETTER_MAX) return bad('text', 'length');
  if (OPEN_PLACE.test(text)) return bad('text', 'open-places');
  const writtenOn = body['writtenOn'];
  if (!isLocalDate(writtenOn)) return bad('writtenOn', 'date');
  return {
    ok: true,
    fields: { recipient: email.email, copyTo: copy.email, subject, text, writtenOn },
  };
}
