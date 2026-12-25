/**
 * A project's certificate checklist (BC40, ADR 0079): which certificates and warranties others
 * issued, by reference, or that one does not apply. Flie issues none, keeps no copy and decides no
 * duty; a kind without a line is only "not recorded". Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export const CERTIFICATE_KINDS = [
  'electrical-inspection',
  'gas-installer',
  'gas-inspection',
  'energy-performance',
  'airtightness',
  'asbestos',
  'demolition',
  'warranty',
  'other',
] as const;
export type CertificateKind = (typeof CERTIFICATE_KINDS)[number];

/** Warranties and other documents carry a name, so a project may have several. */
export const isNamedKind = (kind: CertificateKind): boolean =>
  kind === 'warranty' || kind === 'other';

/** Lines per project; enough for a large building's warranties. */
export const CERTIFICATES_PER_PROJECT = 60;

export interface ProjectCertificate {
  readonly id: string;
  readonly projectId: string;
  readonly kind: CertificateKind;
  readonly label: string | null;
  readonly state: 'present' | 'not-applicable';
  readonly reference: string | null;
  /** The company or body that issued it; never a person's name, as the screen asks. */
  readonly issuer: string | null;
  readonly issuedOn: LocalDate | null;
  /** The last day of a warranty; null for the other kinds and while not recorded (BC65). */
  readonly endsOn: LocalDate | null;
}

export type CertificateFields = Omit<ProjectCertificate, 'id' | 'projectId'>;

/** One line of text: trimmed, inner whitespace collapsed; undefined when not text or too long. */
const line = (raw: unknown, max: number): string | null | undefined => {
  if (raw === undefined || raw === null) return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

export function readCertificate(
  body: Readonly<Record<string, unknown>>,
):
  | { readonly ok: true; readonly fields: CertificateFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const kind = CERTIFICATE_KINDS.find((known) => known === body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const state = body['state'];
  if (state !== 'present' && state !== 'not-applicable') return bad('state', 'unknown');
  const label = line(body['label'], 60);
  const reference = line(body['reference'], 60);
  const issuer = line(body['issuer'], 80);
  if (label === undefined) return bad('label', 'length');
  if (reference === undefined) return bad('reference', 'length');
  if (issuer === undefined) return bad('issuer', 'length');
  const issuedOn = body['issuedOn'] ?? null;
  if (issuedOn !== null && !isLocalDate(issuedOn)) return bad('issuedOn', 'date');
  const endsOn = body['endsOn'] ?? null;
  if (endsOn !== null) {
    if (kind !== 'warranty') return bad('endsOn', 'not-allowed');
    if (!isLocalDate(endsOn)) return bad('endsOn', 'date');
    if (issuedOn !== null && endsOn < issuedOn) return bad('endsOn', 'order');
  }
  if (isNamedKind(kind) !== (label !== null))
    return bad('label', isNamedKind(kind) ? 'required' : 'not-allowed');
  // A document that does not apply has no details, and one with a name is simply left out.
  if (
    state === 'not-applicable' &&
    (isNamedKind(kind) || reference !== null || issuer !== null || issuedOn !== null)
  )
    return bad('state', 'not-allowed');
  return { ok: true, fields: { kind, label, state, reference, issuer, issuedOn, endsOn } };
}

export const sameCertificate = (a: ProjectCertificate, b: ProjectCertificate): boolean =>
  (
    [
      'id',
      'projectId',
      'kind',
      'label',
      'state',
      'reference',
      'issuer',
      'issuedOn',
      'endsOn',
    ] as const
  ).every((key) => a[key] === b[key]);
