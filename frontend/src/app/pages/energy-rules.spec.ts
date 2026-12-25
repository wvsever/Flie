import {
  choices,
  imageUrl,
  shownLinks,
  type EvidenceRecord,
  type PartEvidence,
} from './energy-rules';

const record = (over: Partial<EvidenceRecord>): EvidenceRecord => ({
  kind: 'material',
  recordId: 'm1',
  line: 0,
  label: 'Mineral wool',
  quantityThousandths: 6000,
  unit: 'pack',
  day: '2026-06-01',
  workOrderId: 'w1',
  hasImage: false,
  ...over,
});
const RECORDS = [
  record({ kind: 'delivery', recordId: 'd1', line: 1, workOrderId: null, hasImage: true }),
  record({ kind: 'delivery', recordId: 'd1', line: 2, workOrderId: null, hasImage: true }),
  record({ kind: 'photo', recordId: 'p1', hasImage: true }),
];
const part: PartEvidence = {
  part: 'insulation',
  product: null,
  thicknessMm: null,
  links: [
    { kind: 'delivery', recordId: 'd1', line: 2 },
    { kind: 'material', recordId: 'gone', line: 0 },
  ],
};

describe('energy evidence rules', () => {
  it('shows a link with its record, or that the record is gone', () => {
    expect(shownLinks(part, RECORDS).map((link) => link.record)).toEqual([RECORDS[1], null]);
  });

  it('offers what is not linked yet, line by line', () => {
    expect(choices(part, RECORDS).map((group) => [group.kind, group.records])).toEqual([
      ['delivery', [RECORDS[0]]],
      ['photo', [RECORDS[2]]],
    ]);
  });

  it('shows a work photo and the photo of a delivery note', () => {
    const note = '/api/v1/purchase-deliveries/d1/image';
    expect([...RECORDS, record({})].map(imageUrl)).toEqual([
      note,
      note,
      '/api/v1/work-orders/w1/photos/p1',
      null,
    ]);
  });
});
