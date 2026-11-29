import { distanceMeters, formatDistance, rankByDistance } from './geo';

describe('site distance ranking', () => {
  it('measures a known distance within a few metres', () => {
    // 0.01° of latitude is about 1112 m everywhere.
    const meters = distanceMeters(
      { latitude: 50, longitude: 4 },
      { latitude: 50.01, longitude: 4 },
    );
    expect(meters).toBeGreaterThan(1105);
    expect(meters).toBeLessThan(1120);
    expect(distanceMeters({ latitude: 50, longitude: 4 }, { latitude: 50, longitude: 4 })).toBe(0);
  });

  it('ranks nearest first, keeps equal distances in input order and leaves out sites without coordinates', () => {
    const sites = [
      { id: 'far', latitude: 51, longitude: 4 },
      { id: 'none', latitude: null, longitude: null },
      { id: 'tie-1', latitude: 50.1, longitude: 4 },
      { id: 'tie-2', latitude: 50.1, longitude: 4 },
    ];
    const ranked = rankByDistance(sites, { latitude: 50, longitude: 4 });
    expect(ranked.map((entry) => entry.site.id)).toEqual(['tie-1', 'tie-2', 'far']);
  });

  it('rounds distances so they do not suggest false precision', () => {
    expect(formatDistance(3, 'en')).toBe('10 m');
    expect(formatDistance(354, 'en')).toBe('350 m');
    expect(formatDistance(2449, 'en')).toBe('2.4 km');
    expect(formatDistance(2449, 'nl')).toBe('2,4 km');
  });
});
