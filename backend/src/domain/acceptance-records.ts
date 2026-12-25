/**
 * Acceptance records of a project (BC65, ADR 0194): of the whole works or of one phase or
 * building. A record signed on the screen is bound to what both parties were shown: the browser
 * and the server each compute the digest of the same text. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  longText,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  UUID,
  type Body,
  type Read,
} from './record-fields';
import { readSignerName, readStrokes } from './signatures';

export const ACCEPTANCE_KINDS = ['provisional', 'final', 'single'] as const;
export const ACCEPTANCE_OUTCOMES = ['without', 'with', 'refused'] as const;
export const RECORD_SNAGS_MAX = 200;

export interface AcceptanceRecordFields {
  /** The phase or building; null is the whole works. */
  readonly part: string | null;
  readonly kind: (typeof ACCEPTANCE_KINDS)[number];
  readonly acceptedOn: LocalDate;
  readonly outcome: (typeof ACCEPTANCE_OUTCOMES)[number];
  /** The reservations, or the reason of a refusal. */
  readonly remarks: string | null;
}
export interface Signer {
  readonly name: string;
  readonly strokes: string;
}
export interface RecordSignatures {
  readonly client: Signer;
  readonly contractor: Signer;
  /** SHA-256 of what the browser showed. */
  readonly shownDigest: string;
}
export interface AcceptanceRecordRequest {
  readonly fields: AcceptanceRecordFields;
  readonly snagIds: readonly string[];
  /** Null when the record was signed on paper. */
  readonly signatures: RecordSignatures | null;
}

const record = (value: unknown): Body =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Body) : {};

function readSigner(body: Body, side: 'client' | 'contractor'): Signer {
  const signer = record(body[side]);
  const name = readSignerName(signer['name']) ?? refuse(`${side}Name`, 'required');
  const strokes = readStrokes(signer['strokes']) ?? refuse(`${side}Strokes`, 'format');
  // Two parties sign here, so unlike on a work order a typed name alone is not enough.
  return strokes === '' ? refuse(`${side}Strokes`, 'required') : { name, strokes };
}

function readSignatures(value: unknown): RecordSignatures | null {
  if (value === undefined || value === null) return null;
  const body = record(value);
  const shownDigest = body['shownDigest'];
  if (typeof shownDigest !== 'string' || !/^[0-9a-f]{64}$/.test(shownDigest))
    return refuse('shownDigest', 'format');
  return {
    client: readSigner(body, 'client'),
    contractor: readSigner(body, 'contractor'),
    shownDigest,
  };
}

function readSnagIds(value: unknown): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > RECORD_SNAGS_MAX) return refuse('snagIds', 'length');
  const ids = value.map((id: unknown) =>
    typeof id === 'string' && UUID.test(id) ? id : refuse('snagIds', 'uuid'),
  );
  return [...new Set(ids)];
}

export function readAcceptanceRecord(body: Body, today: LocalDate): Read<AcceptanceRecordRequest> {
  return reading(() => {
    const fields: AcceptanceRecordFields = {
      part: text(body, 'part', 120),
      kind: required('kind', oneOf(body, 'kind', ACCEPTANCE_KINDS)),
      acceptedOn: required('acceptedOn', pastDay(body, 'acceptedOn', today)),
      outcome: required('outcome', oneOf(body, 'outcome', ACCEPTANCE_OUTCOMES)),
      remarks: longText(body, 'remarks', 1000),
    };
    const snagIds = readSnagIds(body['snagIds']);
    if (fields.outcome === 'without' && fields.remarks !== null)
      return refuse('remarks', 'not-allowed');
    if (fields.outcome === 'without' && snagIds.length > 0) return refuse('snagIds', 'not-allowed');
    // A reservation or refusal that says nothing would be no use to anybody later.
    if (fields.outcome !== 'without' && fields.remarks === null && snagIds.length === 0)
      return refuse('remarks', 'required');
    return { fields, snagIds, signatures: readSignatures(body['signatures']) };
  });
}

export interface NamedSnag {
  readonly id: string;
  readonly siteLabel: string;
  readonly location: string;
  readonly description: string;
}

/** The chosen snags as the record names them, in one order for the browser and the server. */
export const snagLines = (snags: readonly NamedSnag[]): string[] =>
  [...snags]
    .sort((a, b) => (a.id < b.id ? -1 : 1))
    .map((snag) => `${snag.siteLabel}, ${snag.location}: ${snag.description}`);

export interface ShownAcceptance extends AcceptanceRecordFields {
  readonly project: string;
  readonly contractor: string;
  readonly snags: readonly string[];
}

/** The text that is digested: fixed key order, so the browser and the server agree. */
export const canonicalAcceptance = (shown: ShownAcceptance): string =>
  JSON.stringify({
    project: shown.project,
    contractor: shown.contractor,
    part: shown.part,
    kind: shown.kind,
    acceptedOn: shown.acceptedOn,
    outcome: shown.outcome,
    remarks: shown.remarks,
    snags: shown.snags,
  });
