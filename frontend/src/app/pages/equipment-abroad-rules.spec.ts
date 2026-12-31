import type { Worksite } from '../api/models';
import {
  abroadCsv,
  closed,
  earlierValue,
  movedOn,
  nearLimit,
  nextNumber,
  partsBack,
  rest,
  storedParts,
  toolsAbroad,
  type AbroadLine,
} from './equipment-abroad-rules';
import type { Tool } from './office-rules';

// BC122, ADR 0249: the crane of the ticket; every name is invented.
const line = (over: Partial<AbroadLine> = {}): AbroadLine => ({
  id: 'l1',
  version: 1,
  number: 1,
  toolId: 'crane',
  worksiteId: 'breda',
  leftOn: '2027-02-01',
  country: 'NL',
  recipient: 'Example Company, Voorbeeldweg 1, Breda',
  vatNumber: null,
  name: 'Mini crane',
  identifier: 'SYNTH-1',
  quantity: 1,
  valueCents: 4_500_000,
  document: null,
  returnedOn: null,
  returnedQuantity: null,
  notReturned: null,
  invoices: null,
  ...over,
});
const site = (id: string, country: string): Worksite => ({
  id,
  projectId: null,
  label: `${id} (demo)`,
  address: 'Example Street 1',
  timezone: 'Europe/Brussels',
  latitude: null,
  longitude: null,
  officialAttendanceUrl: null,
  region: null,
  country,
  state: 'active',
  version: 1,
});
const tool = (id: string, worksiteId: string | null, over: Partial<Tool> = {}) =>
  ({
    id,
    version: 1,
    name: id,
    identifier: null,
    ownership: 'own',
    worksiteId,
    placedOn: '2027-02-01',
    goneOn: null,
    ...over,
  }) as Tool;
const SITES = [site('breda', 'NL'), site('gent', 'BE'), site('kent', 'GB')];

describe('equipment abroad', () => {
  it('asks for a line for own tools in another country, not in Belgium', () => {
    const tools = [
      tool('crane', 'breda'),
      tool('saw', 'gent'),
      tool('drill', 'kent'),
      tool('hired', 'breda', { ownership: 'hired' }),
      tool('gone', 'breda', { goneOn: '2027-02-02' }),
    ];
    const asked = toolsAbroad(tools, SITES, []);
    expect(asked.map(({ tool: one, listed }) => [one.id, listed])).toEqual([
      ['crane', true],
      ['drill', false],
    ]);
    expect(toolsAbroad(tools, SITES, [line()]).map((one) => one.tool.id)).toEqual(['drill']);
    // Back in Belgium and sent again: a new line.
    const back = line({ returnedOn: '2027-02-26', returnedQuantity: 1 });
    expect(toolsAbroad(tools, SITES, [back])).toHaveLength(2);
  });

  it('is closed when all came back, or a reason says why not', () => {
    expect(closed(line())).toBe(false);
    expect(closed(line({ returnedOn: '2027-02-26' }))).toBe(true);
    const some = { quantity: 3, returnedOn: '2027-02-26', returnedQuantity: 2 };
    expect(closed(line(some))).toBe(false);
    expect(rest(line(some))).toBe(1);
    expect(rest(line())).toBeNull();
    expect(closed(line({ ...some, notReturned: 'Stolen (demo)' }))).toBe(true);
  });

  it('takes the parts that came back apart and puts them together again', () => {
    const parts = [
      { on: '2027-02-10', count: 2 },
      { on: '2027-02-20', count: 1 },
      { on: '2027-02-26', count: 4 },
    ];
    const stored = {
      returnedOn: '2027-02-26',
      returnedQuantity: 7,
      earlierReturns: '2027-02-10: 2; 2027-02-20: 1',
    };
    expect(storedParts([...parts].reverse())).toEqual(stored);
    expect(partsBack(line({ quantity: 8, ...stored }))).toEqual(parts);
    expect(rest(line({ quantity: 8, ...stored }))).toBe(1);
    expect(partsBack(line())).toEqual([]);
    // One return, its number left out: everything.
    expect(partsBack(line({ quantity: 3, returnedOn: '2027-02-10' }))).toEqual([
      { on: '2027-02-10', count: 3 },
    ]);
    expect(storedParts([{ on: '2027-02-10', count: 0 }])).toEqual({
      returnedOn: null,
      returnedQuantity: null,
      earlierReturns: null,
    });
  });

  it('sees that a tool was placed somewhere else', () => {
    const today = '2027-03-01';
    expect(movedOn(line(), [tool('crane', 'breda')], today)).toBeNull();
    const moved = tool('crane', 'gent', { placedOn: '2027-02-26' });
    expect(movedOn(line(), [moved], today)).toBe('2027-02-26');
    expect(movedOn(line({ returnedOn: '2027-02-26' }), [moved], today)).toBeNull();
    expect(movedOn(line(), [], today)).toBeNull();
  });

  it('numbers on, remembers the value, and warns near 24 months', () => {
    expect(nextNumber([])).toBe(1);
    expect(nextNumber([line({ number: 4 }), line({ number: 2 })])).toBe(5);
    expect(earlierValue([line(), line({ number: 2, valueCents: null })], 'crane')).toBe(4_500_000);
    expect(earlierValue([line()], 'saw')).toBeNull();
    expect(nearLimit(line(), '2028-11-01')).toBe(false);
    expect(nearLimit(line(), '2028-12-15')).toBe(true);
  });

  it('writes the file in the order of the numbers', () => {
    const rows = abroadCsv([line({ number: 2, valueCents: null }), line()]).split('\r\n');
    expect(rows).toHaveLength(4);
    expect(rows[1]).toContain('"45000","EUR"');
    expect(rows[2]).toContain('"2"');
  });
});
