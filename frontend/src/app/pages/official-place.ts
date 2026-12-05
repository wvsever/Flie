/**
 * A site's official place of work, prefilled from what the site already holds (ADR 0019
 * amendment of 4 December 2026): its coordinates, and its street, number and post code when its
 * address reads as a Belgian one. A person checks it before saving; the server checks it again.
 */
import type { OfficialPlace, Worksite } from '../api/models';

export interface PlaceDraft {
  readonly kind: 'address' | 'coordinates';
  readonly postCode: string;
  readonly municipality: string;
  readonly street: string;
  readonly houseNumber: string;
  readonly boxNumber: string;
  readonly latitude: string;
  readonly longitude: string;
}

export interface BelgianAddress {
  readonly streetName: string;
  readonly houseNumber: string | null;
  readonly boxNumber: string | null;
  readonly postCode: string;
  readonly municipalityName: string;
}

/**
 * Reads "Street 12 bus 3, 1000 Municipality" (comma, box word and country optional), or null when
 * no four-digit Belgian post code follows the street. Never guesses a part it cannot read.
 */
export function parseBelgianAddress(address: string): BelgianAddress | null {
  const text = address
    .replace(/\s+/g, ' ')
    .replace(/,?\s*(belgi[eë]|belgique|belgium|belgien)\s*$/i, '')
    .trim();
  const match = /^(.+?)[,\s]+(?:B-)?([1-9]\d{3})\s+([^\d,]+)$/i.exec(text);
  if (match === null) return null;
  const [, streetPart = '', postCode = '', municipalityName = ''] = match;
  const street = /^(.*?\D)\s*(\d+[A-Za-z]?)(?:\s*(?:bus|boîte|bte|box|b)\.?\s*([\w-]+))?$/i.exec(
    streetPart.replace(/,\s*$/, '').trim(),
  );
  const streetName = (street?.[1] ?? streetPart).replace(/[,\s]+$/, '').trim();
  if (streetName === '') return null;
  return {
    streetName,
    houseNumber: street?.[2] ?? null,
    boxNumber: street?.[3] ?? null,
    postCode,
    municipalityName: municipalityName.trim(),
  };
}

const EMPTY: PlaceDraft = {
  kind: 'address',
  postCode: '',
  municipality: '',
  street: '',
  houseNumber: '',
  boxNumber: '',
  latitude: '',
  longitude: '',
};

/**
 * The form for a site: its recorded official place when there is one; otherwise its address
 * when it reads as Belgian, with its coordinates kept for the other choice; otherwise its
 * coordinates; otherwise empty.
 */
export function placeDraft(
  site: Pick<Worksite, 'address' | 'latitude' | 'longitude'>,
  recorded: OfficialPlace | null,
): PlaceDraft {
  const coordinates = {
    latitude: site.latitude === null ? '' : String(site.latitude),
    longitude: site.longitude === null ? '' : String(site.longitude),
  };
  if (recorded !== null)
    return recorded.kind === 'coordinates'
      ? {
          ...EMPTY,
          kind: 'coordinates',
          latitude: String(recorded.latitude),
          longitude: String(recorded.longitude),
        }
      : {
          ...EMPTY,
          ...coordinates,
          postCode: recorded.postCode,
          municipality: recorded.municipalityName,
          street: recorded.streetName,
          houseNumber: recorded.houseNumber ?? '',
          boxNumber: recorded.boxNumber ?? '',
        };
  const address = parseBelgianAddress(site.address);
  if (address !== null)
    return {
      ...EMPTY,
      ...coordinates,
      postCode: address.postCode,
      municipality: address.municipalityName,
      street: address.streetName,
      houseNumber: address.houseNumber ?? '',
      boxNumber: address.boxNumber ?? '',
    };
  return {
    ...EMPTY,
    ...coordinates,
    kind: site.latitude !== null && site.longitude !== null ? 'coordinates' : 'address',
  };
}
