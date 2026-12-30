/**
 * People at a company who are no workers in Flie, kept encrypted (ADR 0203): its working partners
 * and helpers with the day of their registration in the KBO (BC4; royal decree no. 38, arts.
 * 23bis/1 and 23bis/2) and its contact persons, such as the one a posting employer names (BC36; Act
 * of 5 March 2002, art. 7/2, § 1). A national or bis number has no field, and Flie registers nobody.
 * Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  bad,
  isUuid,
  oneOf,
  optionalDate,
  shortText,
  type Body,
  type ReadFields,
} from './office-records';

/** A partner of a company, or a helper of a self-employed person. */
export const PARTNER_ROLES = ['partner', 'helper'] as const;
export type PartnerRole = (typeof PARTNER_ROLES)[number];

export interface WorkingPartner {
  readonly employerId: string;
  readonly name: string;
  readonly role: PartnerRole;
  /** The first and last day of the activity; the last is empty while it runs. */
  readonly startsOn: LocalDate | null;
  readonly endsOn: LocalDate | null;
  /** The day of the registration in the KBO, as a person read it. */
  readonly registeredOn: LocalDate | null;
}

export interface CompanyContact {
  readonly employerId: string;
  readonly name: string;
  readonly task: string | null;
  readonly phone: string | null;
  readonly email: string | null;
  /** Whether the company named this person to the authorities for its posted workers. */
  readonly forPosting: boolean;
}

export const NAME_MAX = 80;
export const TASK_MAX = 60;
export const PHONE_MAX = 30;
export const EMAIL_MAX = 254;
const PHONE = /^\+?[\d ()./-]*\d[\d ()./-]*$/;
const EMAIL = /^[^\s@<>"?&]+@[^\s@<>"?&]+\.[^\s@<>"?&]+$/;

export const isPhone = (value: string): boolean => PHONE.test(value);
export const isEmail = (value: string): boolean => EMAIL.test(value);

function readPerson(
  body: Body,
): ReadFields<{ readonly employerId: string; readonly name: string }> {
  const { employerId } = body;
  if (!isUuid(employerId)) return bad('employerId', 'uuid');
  const name = shortText(body['name'], NAME_MAX);
  if (name === undefined) return bad('name', 'length');
  if (name === null) return bad('name', 'required');
  return { ok: true, fields: { employerId, name } };
}

export function readWorkingPartner(body: Body, today: LocalDate): ReadFields<WorkingPartner> {
  const person = readPerson(body);
  if (!person.ok) return person;
  const role = oneOf(PARTNER_ROLES, body['role']);
  if (role === undefined) return bad('role', 'unknown');
  const startsOn = optionalDate(body['startsOn']);
  if (startsOn === undefined) return bad('startsOn', 'date');
  const endsOn = optionalDate(body['endsOn']);
  if (endsOn === undefined) return bad('endsOn', 'date');
  if (endsOn !== null && startsOn !== null && endsOn < startsOn)
    return bad('endsOn', 'before-start');
  const registeredOn = optionalDate(body['registeredOn']);
  if (registeredOn === undefined) return bad('registeredOn', 'date');
  if (registeredOn !== null && registeredOn > today) return bad('registeredOn', 'not-after-today');
  return { ok: true, fields: { ...person.fields, role, startsOn, endsOn, registeredOn } };
}

export function readCompanyContact(body: Body): ReadFields<CompanyContact> {
  const person = readPerson(body);
  if (!person.ok) return person;
  const task = shortText(body['task'], TASK_MAX);
  if (task === undefined) return bad('task', 'length');
  const phone = shortText(body['phone'], PHONE_MAX);
  if (phone === undefined) return bad('phone', 'length');
  if (phone !== null && !PHONE.test(phone)) return bad('phone', 'phone');
  const email = shortText(body['email'], EMAIL_MAX);
  if (email === undefined) return bad('email', 'length');
  if (email !== null && !EMAIL.test(email)) return bad('email', 'email');
  const forPosting = body['forPosting'] ?? false;
  if (typeof forPosting !== 'boolean') return bad('forPosting', 'boolean');
  return { ok: true, fields: { ...person.fields, task, phone, email, forPosting } };
}
