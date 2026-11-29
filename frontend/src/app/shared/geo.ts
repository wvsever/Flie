export interface Point {
  readonly latitude: number;
  readonly longitude: number;
}

/** Great-circle distance in metres (haversine); accurate enough to rank nearby sites. */
export function distanceMeters(a: Point, b: Point): number {
  const radius = 6_371_000;
  const toRad = (deg: number): number => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * radius * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Distance from a position to every site with coordinates, ranked nearest
 * first. Ties keep the original order, so equal distances never jump around.
 */
export function rankByDistance<
  T extends {
    readonly id: string;
    readonly latitude?: number | null;
    readonly longitude?: number | null;
  },
>(sites: readonly T[], from: Point): { readonly site: T; readonly meters: number }[] {
  return sites
    .flatMap((site, index) =>
      typeof site.latitude === 'number' && typeof site.longitude === 'number'
        ? [
            {
              site,
              index,
              meters: distanceMeters(from, { latitude: site.latitude, longitude: site.longitude }),
            },
          ]
        : [],
    )
    .sort((a, b) => a.meters - b.meters || a.index - b.index)
    .map(({ site, meters }) => ({ site, meters }));
}

/** "350 m" or "2.4 km", rounded so it does not suggest false precision. */
export function formatDistance(meters: number, locale: string): string {
  if (meters < 1000) return `${String(Math.max(10, Math.round(meters / 10) * 10))} m`;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(meters / 1000)} km`;
}
