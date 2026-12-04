import { parseBelgianAddress, placeDraft } from './official-place';

// ADR 0019 amendment of 4 December 2026: a site's place starts from what the site holds.
describe('parseBelgianAddress', () => {
  it('reads street, number, box, post code and municipality', () => {
    expect(parseBelgianAddress('Voorbeeldstraat 12 bus 3, 9000 Gent')).toEqual({
      streetName: 'Voorbeeldstraat',
      houseNumber: '12',
      boxNumber: '3',
      postCode: '9000',
      municipalityName: 'Gent',
    });
    expect(parseBelgianAddress('Rue de l’Exemple 7b, 5000 Namur, Belgique')).toEqual({
      streetName: 'Rue de l’Exemple',
      houseNumber: '7b',
      boxNumber: null,
      postCode: '5000',
      municipalityName: 'Namur',
    });
    expect(parseBelgianAddress('Kerkplein 1000 Brussel')).toMatchObject({
      streetName: 'Kerkplein',
      houseNumber: null,
      postCode: '1000',
    });
  });

  it('reads nothing it cannot place', () => {
    for (const address of ['Behind the depot', '', '9000 Gent', 'Main Street 5, London'])
      expect(parseBelgianAddress(address), address).toBeNull();
  });
});

describe('placeDraft', () => {
  const site = { address: 'Voorbeeldstraat 12, 9000 Gent', latitude: 51.05, longitude: 3.72 };
  it('prefers the recorded place, then the address, then the position', () => {
    expect(placeDraft(site, { kind: 'coordinates', latitude: 50.1, longitude: 4.2 })).toMatchObject(
      { kind: 'coordinates', latitude: '50.1', longitude: '4.2' },
    );
    expect(placeDraft(site, null)).toMatchObject({
      kind: 'address',
      street: 'Voorbeeldstraat',
      houseNumber: '12',
      postCode: '9000',
      latitude: '51.05',
    });
    expect(placeDraft({ ...site, address: 'Depot' }, null)).toMatchObject({
      kind: 'coordinates',
      street: '',
      latitude: '51.05',
    });
    expect(placeDraft({ address: 'Depot', latitude: null, longitude: null }, null)).toMatchObject({
      kind: 'address',
      street: '',
      latitude: '',
    });
  });
});
