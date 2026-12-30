/**
 * Whom a worker can turn to about safety and health (BC110, ADR 0235): the names and contact details
 * an employer puts in a place workers can easily reach (Code on well-being at work, art. I.2-17,
 * § 2). Kept encrypted; nothing about a worker's health has a field. Pure functions, no I/O.
 */
import { EMAIL_MAX, isEmail, isPhone, NAME_MAX, PHONE_MAX } from './employer-people';
import { bad, isUuid, oneOf, shortText, type Body, type ReadFields } from './office-records';

export const CONTACT_KINDS = [
  'adviser',
  'physician',
  'psychosocial',
  'confidential',
  'service',
] as const;
export type ContactKind = (typeof CONTACT_KINDS)[number];

export interface PreventionContact {
  readonly kind: ContactKind;
  readonly name: string;
  readonly phone: string | null;
  readonly email: string | null;
  /** The company's own worker, for a confidential person or an internal adviser. */
  readonly workerId: string | null;
}

export function readPreventionContact(body: Body): ReadFields<PreventionContact> {
  const kind = oneOf(CONTACT_KINDS, body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const name = shortText(body['name'], NAME_MAX);
  if (name === undefined) return bad('name', 'length');
  if (name === null) return bad('name', 'required');
  const phone = shortText(body['phone'], PHONE_MAX);
  if (phone === undefined) return bad('phone', 'length');
  if (phone !== null && !isPhone(phone)) return bad('phone', 'phone');
  const email = shortText(body['email'], EMAIL_MAX);
  if (email === undefined) return bad('email', 'length');
  if (email !== null && !isEmail(email)) return bad('email', 'email');
  if (phone === null && email === null) return bad('phone', 'required');
  const workerId = body['workerId'] ?? null;
  if (workerId !== null && !isUuid(workerId)) return bad('workerId', 'uuid');
  return { ok: true, fields: { kind, name, phone, email, workerId } };
}
