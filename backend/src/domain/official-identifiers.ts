/**
 * Checks for the identifiers an official attendance registration needs (BE2, ADR 0019). Pure;
 * the server applies them before anything is stored. A number that passes is well formed, not
 * proven to belong to anyone.
 */

/** The national number's two check digits, for births before and after 2000 (BIS numbers too). */
export function validNationalNumber(value: string): boolean {
  if (!/^\d{11}$/.test(value)) return false;
  const body = Number(value.slice(0, 9));
  const check = Number(value.slice(9));
  return 97 - (body % 97) === check || 97 - ((2_000_000_000 + body) % 97) === check;
}

/** A Belgian enterprise number: 10 digits starting with 0 or 1, the last two a mod-97 check. */
export function validEnterpriseNumber(value: string): boolean {
  if (!/^[01]\d{9}$/.test(value)) return false;
  return 97 - (Number(value.slice(0, 8)) % 97) === Number(value.slice(8));
}

/** Removes the spaces, dots and dashes people type in these numbers. */
export function digitsOnly(value: string): string {
  return value.replace(/[\s.\-/]/g, '');
}

export type OfficialPlace =
  | { readonly kind: 'coordinates'; readonly latitude: number; readonly longitude: number }
  | {
      readonly kind: 'address';
      readonly postCode: string;
      readonly municipalityName: string;
      readonly streetName: string;
      readonly houseNumber: string | null;
      readonly boxNumber: string | null;
    };

type Problem = { readonly field: string; readonly reason: string };
const text = (value: unknown, max: number): string | null =>
  typeof value === 'string' && value.trim() !== '' && value.trim().length <= max
    ? value.trim()
    : null;

/** Reads a site's configured place of work from untrusted input. */
export function readPlace(
  raw: Readonly<Record<string, unknown>>,
): { readonly place: OfficialPlace } | { readonly problem: Problem } {
  if (raw['kind'] === 'coordinates') {
    const { latitude, longitude } = raw;
    if (
      typeof latitude !== 'number' ||
      typeof longitude !== 'number' ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      Math.abs(latitude) > 90 ||
      Math.abs(longitude) > 180
    )
      return { problem: { field: 'latitude', reason: 'coordinates' } };
    return { place: { kind: 'coordinates', latitude, longitude } };
  }
  if (raw['kind'] === 'address') {
    const postCode = text(raw['postCode'], 4);
    if (postCode === null || !/^[1-9]\d{3}$/.test(postCode))
      return { problem: { field: 'postCode', reason: 'post-code' } };
    const municipalityName = text(raw['municipalityName'], 100);
    if (municipalityName === null)
      return { problem: { field: 'municipalityName', reason: 'required' } };
    const streetName = text(raw['streetName'], 150);
    if (streetName === null) return { problem: { field: 'streetName', reason: 'required' } };
    const optional = (field: string): string | null | Problem => {
      const value = raw[field];
      if (value === undefined || value === null || value === '') return null;
      return text(value, 20) ?? { field, reason: 'length' };
    };
    const houseNumber = optional('houseNumber');
    if (typeof houseNumber === 'object' && houseNumber !== null) return { problem: houseNumber };
    const boxNumber = optional('boxNumber');
    if (typeof boxNumber === 'object' && boxNumber !== null) return { problem: boxNumber };
    return {
      place: { kind: 'address', postCode, municipalityName, streetName, houseNumber, boxNumber },
    };
  }
  return { problem: { field: 'kind', reason: 'unknown-kind' } };
}
