/**
 * What an agent proposes for the dossier (ADR 0071): the fields of a new document, whose it is and
 * where the agent found it. A proposal is not a record. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { readDocument, type DocumentKind, type DossierDocument, type Problem } from './dossier';

export const PROPOSAL_STATES = ['waiting', 'recorded', 'rejected', 'withdrawn', 'expired'] as const;
export type ProposalState = (typeof PROPOSAL_STATES)[number];
/** Waiting proposals per agent. */
export const MAX_WAITING_PROPOSALS = 200;
/** Days a proposal waits before its contents are deleted. */
export const PROPOSAL_DAYS = 30;
export const SOURCE_MAX = 160;

export interface ProposedPaper {
  readonly kind: DocumentKind;
  readonly label: string | null;
  readonly reference: string | null;
  readonly issuingCountry: string | null;
  /** Null when the agent could not read it: it says so instead of guessing. */
  readonly validFrom: LocalDate | null;
  readonly validUntil: LocalDate | null;
}
export const PAPER_FIELDS = [
  'kind',
  'label',
  'reference',
  'issuingCountry',
  'validFrom',
  'validUntil',
] as const satisfies readonly (keyof ProposedPaper)[];

export interface ProposalContent extends ProposedPaper {
  /** Exactly one of the two is set. */
  readonly workerId: string | null;
  readonly employerId: string | null;
  readonly source: string;
}

const ALLOWED: readonly string[] = ['id', 'companyId', 'workerId', 'source', ...PAPER_FIELDS];
/** Control, direction and other invisible characters could make a value read as something else. */
const INVISIBLE = /[\p{Cc}\p{Cf}\p{Co}\p{Cs}]/u;
const spaced = (raw: string): string => raw.trim().replace(/\s+/g, ' ');

/** Kinds an agent neither reads nor proposes: agents were accepted for the earlier ones (ADR 0071). */
export const KEPT_FROM_AGENTS: readonly DocumentKind[] = ['ten-year-insurance', 'recognition'];

/**
 * Reads a proposal with the rules of a document typed by a person, except that an unreadable first
 * day may be left out. Any other field is refused, so an agent can never say that a person saw the
 * paper.
 */
export function readProposal(
  body: Readonly<Record<string, unknown>>,
): { readonly ok: true; readonly content: ProposalContent } | ({ readonly ok: false } & Problem) {
  const bad = (field: string, reason: string): { ok: false } & Problem => ({
    ok: false,
    field,
    reason,
  });
  const extra = Object.keys(body).find((key) => !ALLOWED.includes(key));
  if (extra !== undefined) return bad(extra.slice(0, 40), 'not-allowed');
  const workerId = typeof body['workerId'] === 'string' ? body['workerId'] : null;
  const employerId = typeof body['companyId'] === 'string' ? body['companyId'] : null;
  if ((workerId === null) === (employerId === null)) return bad('companyId', 'one-subject');

  const source = typeof body['source'] === 'string' ? spaced(body['source']) : '';
  if (source === '' || source.length > SOURCE_MAX) return bad('source', 'length');
  for (const [field, value] of [
    ['source', source],
    ['label', body['label']],
    ['reference', body['reference']],
  ] as const)
    if (typeof value === 'string' && INVISIBLE.test(spaced(value))) return bad(field, 'characters');

  const from = body['validFrom'];
  const unread = from === undefined || from === null || from === '';
  // The other rules still need a first day: the last one, or any.
  const standIn = isLocalDate(body['validUntil']) ? body['validUntil'] : '2000-01-01';
  const read = readDocument(
    { ...body, validFrom: unread ? standIn : from },
    workerId === null ? 'employer' : 'worker',
  );
  if (!read.ok) return bad(read.field, read.reason);
  const { kind, label, reference, issuingCountry, validFrom, validUntil } = read.fields;
  if (KEPT_FROM_AGENTS.includes(kind)) return bad('kind', 'unknown-kind');
  return {
    ok: true,
    content: {
      workerId,
      employerId,
      source,
      kind,
      label,
      reference,
      issuingCountry,
      validFrom: unread ? null : validFrom,
      validUntil,
    },
  };
}

export function sameContent(a: ProposalContent, b: ProposalContent): boolean {
  return (
    a.workerId === b.workerId &&
    a.employerId === b.employerId &&
    a.source === b.source &&
    changedFields(a, b).length === 0
  );
}

/** The names of the fields that differ, never their values. */
export function changedFields(
  proposed: ProposedPaper,
  recorded: ProposedPaper,
): (keyof ProposedPaper)[] {
  return PAPER_FIELDS.filter((field) => proposed[field] !== recorded[field]);
}

const plain = (value: string | null): string => (value ?? '').toLowerCase().replace(/[\s./-]/g, '');

/**
 * Whether a recorded document looks like the proposed one: the same kind, name and last day, and
 * the same reference unless one of the two has none. A renewal under the same policy number has
 * another last day, so it does not. Only a hint for the reader.
 */
export function looksSame(
  proposed: ProposedPaper,
  document: Pick<DossierDocument, 'kind' | 'label' | 'reference' | 'validUntil'>,
): boolean {
  return (
    proposed.kind === document.kind &&
    plain(proposed.label) === plain(document.label) &&
    proposed.validUntil === document.validUntil &&
    (proposed.reference === null ||
      document.reference === null ||
      plain(proposed.reference) === plain(document.reference))
  );
}
