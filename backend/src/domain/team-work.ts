/**
 * Team work on site (BC51, ADR 0125): what the office states about one team on one day. The wage-tax
 * exemption of art. 275/5, § 5 of the Income Tax Code 1992 asks for work in teams of at least two;
 * being on a site at the same time does not show that, so a person says who worked together and on
 * what. Flie judges no team and works out no exemption.
 */
import { isLocalDate, type LocalDate } from './dates';

export const TEAM_OUTCOMES = ['team', 'separate', 'unsure'] as const;
export type TeamOutcome = (typeof TEAM_OUTCOMES)[number];
/** Someone in the team without hours in Flie. */
export const TEAM_PARTNERS = ['manager', 'subcontractor'] as const;
export type TeamPartner = (typeof TEAM_PARTNERS)[number];

export const MAX_TASK = 200;
export const MAX_MEMBERS = 50;
const DAY_MINUTES = 1_440;

export interface TeamMember {
  readonly workerId: string;
  readonly minutes: number;
  /** A student or a learner in alternating training, who does not make the two. */
  readonly learner: boolean;
}

export interface TeamWorkDay {
  readonly id: string;
  readonly worksiteId: string;
  readonly date: LocalDate;
  readonly outcome: TeamOutcome;
  /** What the team did together; null unless the outcome is 'team'. */
  readonly task: string | null;
  readonly partner: TeamPartner | null;
  /** By worker. */
  readonly members: readonly TeamMember[];
}

export interface TeamWorkProblem {
  readonly field: 'id' | 'worksiteId' | 'date' | 'outcome' | 'task' | 'partner' | 'members';
  readonly reason: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const isUuid = (value: unknown): value is string => typeof value === 'string' && UUID.test(value);
const isOneOf = <T extends string>(values: readonly T[], value: unknown): value is T =>
  typeof value === 'string' && (values as readonly string[]).includes(value);
const asRecord = (value: unknown): Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Readonly<Record<string, unknown>>)
    : {};

function readMembers(input: unknown): TeamMember[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_MEMBERS) return null;
  const members: TeamMember[] = [];
  for (const raw of input as unknown[]) {
    const { workerId, minutes, learner = false } = asRecord(raw);
    if (!isUuid(workerId) || typeof learner !== 'boolean') return null;
    if (typeof minutes !== 'number' || !Number.isInteger(minutes)) return null;
    if (minutes < 1 || minutes > DAY_MINUTES) return null;
    if (members.some((member) => member.workerId === workerId)) return null;
    members.push({ workerId, minutes, learner });
  }
  return members.sort((a, b) => a.workerId.localeCompare(b.workerId));
}

/** Reads one confirmation from an untrusted body. */
export function readTeamWorkDay(
  input: unknown,
): { ok: true; value: TeamWorkDay } | { ok: false; problem: TeamWorkProblem } {
  const body = asRecord(input);
  const refuse = (
    field: TeamWorkProblem['field'],
    reason: string,
  ): { ok: false; problem: TeamWorkProblem } => ({ ok: false, problem: { field, reason } });
  const { id, worksiteId, date, outcome, partner = null } = body;
  if (!isUuid(id)) return refuse('id', 'uuid');
  if (!isUuid(worksiteId)) return refuse('worksiteId', 'uuid');
  if (!isLocalDate(date)) return refuse('date', 'date');
  if (!isOneOf(TEAM_OUTCOMES, outcome)) return refuse('outcome', 'unknown');
  if (partner !== null && !isOneOf(TEAM_PARTNERS, partner)) return refuse('partner', 'unknown');
  const members = readMembers(body['members']);
  if (members === null) return refuse('members', 'members');
  const typed = body['task'] ?? '';
  if (typeof typed !== 'string') return refuse('task', 'text');
  const task = typed.trim();
  if (task.length > MAX_TASK) return refuse('task', 'too-long');
  if (outcome !== 'team')
    return {
      ok: true,
      value: { id, worksiteId, date, outcome, task: null, partner: null, members },
    };
  if (task === '') return refuse('task', 'required');
  if (members.length < 2 && partner === null) return refuse('members', 'alone');
  return { ok: true, value: { id, worksiteId, date, outcome, task, partner, members } };
}

export const sameTeamWorkDay = (a: TeamWorkDay, b: TeamWorkDay): boolean =>
  a.id === b.id &&
  a.worksiteId === b.worksiteId &&
  a.date === b.date &&
  a.outcome === b.outcome &&
  a.task === b.task &&
  a.partner === b.partner &&
  a.members.length === b.members.length &&
  a.members.every((member, index) => {
    const other = b.members[index];
    return (
      member.workerId === other?.workerId &&
      member.minutes === other.minutes &&
      member.learner === other.learner
    );
  });
