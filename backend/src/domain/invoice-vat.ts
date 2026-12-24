/**
 * The VAT treatment the office confirms per line of a draft invoice (BC10, ADRs 0165 and 0174). The browser
 * suggests one from the office's answers and versioned rules; the server keeps what was confirmed
 * and sets the tax code that goes with it. No VAT rule is applied here, so none can refuse a line.
 * One thing is checked: under reverse charge the invoice shows no VAT, so the code has none.
 * Pure functions, no I/O.
 */
export const VAT_TREATMENTS = [
  'normal',
  'reverse-charge',
  'renovation',
  'rebuild',
  'heat-pump',
  // Royal decree no. 20, table A, headings XL, XXXVI, XXXII and XXXIII; table B, X and XI.
  'education',
  'social-housing',
  'adapted-home',
  'disability-housing',
  'public-housing',
  'social-letting',
] as const;
export type VatTreatment = (typeof VAT_TREATMENTS)[number];

/** What is kept about a line. The answers behind it are not: they describe the customer. */
export interface LineVat {
  readonly treatment: VatTreatment;
  readonly rulesVersion: number;
  readonly confirmedAt: string;
}

export interface VatChoice {
  readonly lineId: string;
  readonly treatment: VatTreatment;
  readonly taxCodeId: string;
}

type Problem = { readonly field: string; readonly reason: string };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const isId = (raw: unknown): raw is string => typeof raw === 'string' && UUID.test(raw);

export const fitsRate = (treatment: VatTreatment, rateBasisPoints: number): boolean =>
  treatment !== 'reverse-charge' || rateBasisPoints === 0;

/** Reads the lines to confirm: each once, at least one, at most `max`. */
export function readVatChoices(raw: unknown, max: number): readonly VatChoice[] | Problem {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > max)
    return { field: 'lines', reason: 'required' };
  const choices: VatChoice[] = [];
  for (const item of raw as unknown[]) {
    if (typeof item !== 'object' || item === null) return { field: 'lines', reason: 'object' };
    const { lineId, treatment, taxCodeId } = item as Readonly<Record<string, unknown>>;
    if (!isId(lineId) || choices.some((each) => each.lineId === lineId))
      return { field: 'lineId', reason: 'uuid' };
    const known = VAT_TREATMENTS.find((each) => each === treatment);
    if (known === undefined) return { field: 'treatment', reason: 'unknown' };
    if (!isId(taxCodeId)) return { field: 'taxCodeId', reason: 'required' };
    choices.push({ lineId, treatment: known, taxCodeId });
  }
  return choices;
}
