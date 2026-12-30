/**
 * The company's contractor recognitions (BC31, ADR 0083), typed from its own certificate. Flie
 * queries no official list and decides no category. Pure functions, no I/O.
 */
import type { ChainParty } from './chain';
import { isLocalDate, type LocalDate } from './dates';

/** The categories and subcategories of art. 4 of the royal decree of 26 September 1991. */
const SUBCATEGORIES: Readonly<Record<string, readonly number[]>> = {
  A: [1],
  B: [1],
  C: [1, 2, 3, 5, 6, 7],
  D: [1, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 29],
  E: [1, 2, 4],
  F: [1, 2, 3],
  G: [1, 2, 3, 4, 5],
  H: [1, 2],
  K: [1, 2, 3],
  L: [1, 2],
  M: [1],
  N: [1, 2],
  P: [1, 2, 3, 4],
  S: [1, 2, 3, 4],
  T: [2, 3, 4, 6],
  U: [],
  V: [],
};
/** P and T only group their subcategories; the decree gives them no recognition of their own. */
const GROUPS_ONLY = ['P', 'T'];
/** Every code a recognition can have, by letter. */
export const RECOGNITION_CATEGORIES: readonly string[] = Object.entries(SUBCATEGORIES).flatMap(
  ([letter, numbers]) => [
    ...(GROUPS_ONLY.includes(letter) ? [] : [letter]),
    ...numbers.map((number) => `${letter}${String(number)}`),
  ],
);
const CODES: ReadonlySet<string> = new Set(RECOGNITION_CATEGORIES);

export const isRecognitionCategory = (raw: unknown): raw is string =>
  typeof raw === 'string' && CODES.has(raw);

export interface RecognitionFields {
  readonly category: string;
  /** 1 to 8. */
  readonly recognitionClass: number;
  readonly registerNumber: string | null;
  readonly provisional: boolean;
  /** The last day; required for a provisional recognition. */
  readonly validUntil: LocalDate | null;
}
export interface CompanyRecognition extends RecognitionFields {
  readonly id: string;
}

export function readRecognition(
  body: Readonly<Record<string, unknown>>,
):
  | { readonly ok: true; readonly fields: RecognitionFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const category = body['category'];
  if (!isRecognitionCategory(category)) return bad('category', 'unknown');
  const recognitionClass = body['recognitionClass'];
  if (
    typeof recognitionClass !== 'number' ||
    !Number.isInteger(recognitionClass) ||
    recognitionClass < 1 ||
    recognitionClass > 8
  )
    return bad('recognitionClass', 'range');
  const typed = body['registerNumber'] ?? '';
  if (typeof typed !== 'string') return bad('registerNumber', 'length');
  const registerNumber = typed.trim().replace(/\s+/g, ' ');
  if (registerNumber.length > 40) return bad('registerNumber', 'length');
  const provisional = body['provisional'];
  if (typeof provisional !== 'boolean') return bad('provisional', 'boolean');
  const validUntil = body['validUntil'] ?? null;
  if (validUntil !== null && !isLocalDate(validUntil)) return bad('validUntil', 'date');
  if (provisional && validUntil === null) return bad('validUntil', 'required');
  return {
    ok: true,
    fields: {
      category,
      recognitionClass,
      registerNumber: registerNumber === '' ? null : registerNumber,
      provisional,
      validUntil,
    },
  };
}

export const sameRecognition = (a: CompanyRecognition, b: CompanyRecognition): boolean =>
  (
    ['id', 'category', 'recognitionClass', 'registerNumber', 'provisional', 'validUntil'] as const
  ).every((key) => a[key] === b[key]);

/** How deep each subcontractor sits under the main contractor: 1 for a direct one, null unknown. */
export function subcontractorLevels(
  parties: readonly Pick<ChainParty, 'id' | 'parentId' | 'role' | 'name'>[],
): { readonly id: string; readonly name: string; readonly level: number | null }[] {
  const byId = new Map(parties.map((party) => [party.id, party]));
  const levelOf = (parentId: string | null): number | null => {
    let above = parentId === null ? undefined : byId.get(parentId);
    for (let level = 1; level <= parties.length; level += 1) {
      if (above === undefined || above.role === 'client') return null;
      if (above.role === 'main-contractor') return level;
      above = above.parentId === null ? undefined : byId.get(above.parentId);
    }
    return null;
  };
  return parties
    .filter((party) => party.role === 'subcontractor')
    .map(({ id, name, parentId }) => ({ id, name, level: levelOf(parentId) }))
    .sort((a, b) => (a.level ?? 99) - (b.level ?? 99) || a.name.localeCompare(b.name));
}
