/**
 * The joint committee the company's social secretariat uses, per staff group and from a date
 * (BC29, ADR 0050). A company setting, never a fact about one person: no worker or engagement is
 * named. Flie decides no committee and refuses nothing because of a value; the browser words its
 * advice from it.
 */
import { isLocalDate } from './dates';

export const STAFF_GROUPS = ['manual', 'other'] as const;
export type StaffGroup = (typeof STAFF_GROUPS)[number];

export interface JointCommittee {
  readonly id: string;
  readonly staffGroup: StaffGroup;
  /** The number as the social secretariat writes it (124, 200, 149.01); null: not stated. */
  readonly committee: string | null;
  readonly startsOn: string;
}

/** One to three digits, without a leading zero, and an optional two-digit sub-committee. */
const COMMITTEE = /^[1-9][0-9]{0,2}(?:\.[0-9]{2})?$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export type JointCommitteeProblem =
  | { readonly field: 'id'; readonly reason: 'uuid' }
  | { readonly field: 'staffGroup'; readonly reason: 'unknown' }
  | { readonly field: 'committee'; readonly reason: 'format' }
  | { readonly field: 'startsOn'; readonly reason: 'date' };

const isGroup = (value: unknown): value is StaffGroup =>
  typeof value === 'string' && (STAFF_GROUPS as readonly string[]).includes(value);

/**
 * Reads one dated value from an untrusted body. An absent or empty committee means "not stated
 * from this date"; "PC 124", "CP 124" and "124" are all read as 124.
 */
export function readJointCommittee(
  input: unknown,
): { ok: true; value: JointCommittee } | { ok: false; problem: JointCommitteeProblem } {
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const fail = (problem: JointCommitteeProblem): { ok: false; problem: JointCommitteeProblem } => ({
    ok: false,
    problem,
  });
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id)) return fail({ field: 'id', reason: 'uuid' });
  const staffGroup = body['staffGroup'];
  if (!isGroup(staffGroup)) return fail({ field: 'staffGroup', reason: 'unknown' });
  const raw = body['committee'] ?? null;
  if (raw !== null && typeof raw !== 'string')
    return fail({ field: 'committee', reason: 'format' });
  const trimmed = raw === null ? '' : raw.trim().replace(/^(?:pc|cp)\s*/i, '');
  const committee = trimmed === '' ? null : trimmed;
  if (committee !== null && !COMMITTEE.test(committee))
    return fail({ field: 'committee', reason: 'format' });
  const startsOn = body['startsOn'];
  if (!isLocalDate(startsOn)) return fail({ field: 'startsOn', reason: 'date' });
  return { ok: true, value: { id, staffGroup, committee, startsOn } };
}

export const sameJointCommittee = (a: JointCommittee, b: JointCommittee): boolean =>
  a.id === b.id &&
  a.staffGroup === b.staffGroup &&
  a.committee === b.committee &&
  a.startsOn === b.startsOn;
