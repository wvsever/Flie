import type { BillableSources } from '../api/models';
import {
  aboveListed,
  earlierStatements,
  itemsFor,
  lineCents,
  quantitiesOf,
  statementCents,
  statementCsv,
  type ClaimLine,
} from './claim-statement-rules';
import type { PublicClaim } from './public-contract-rules';

// BC25, ADR 0094; synthetic data.
const claim = (id: string, label: string, receivedOn: string): PublicClaim => ({
  id,
  projectId: 'p1',
  label,
  amountCents: 1,
  receivedOn,
  recordOn: null,
  invoiceOn: null,
  suspendedDays: 0,
  slowNoticeOn: null,
  paidOn: null,
  version: 1,
});
const line = (over: Partial<ClaimLine> = {}): ClaimLine => ({
  kind: 'item',
  itemKey: 'gutter',
  description: 'Zinc gutter',
  unit: 'metre',
  unitPriceCents: 4_250,
  listedThousandths: 120_000,
  quantityThousandths: 60_500,
  ...over,
});
const quoted = (key: string, description: string): BillableSources['quotationLines'][number] => ({
  id: `${key}-2`,
  quotationId: 'q1',
  quotationTitle: 'Roof',
  quotationRevision: 2,
  key,
  description,
  quantityThousandths: 130_000,
  unit: 'metre',
  unitPriceCents: 4_400,
  taxCodeId: 't1',
  billedThousandths: 0,
  billedInOtherUnit: false,
});

describe('claim statement rules (BC25)', () => {
  it('adds up only the claims received before, in order of their names within a day', () => {
    const claims = [
      claim('later', '11', '2026-05-01'),
      claim('tenth', '10', '2026-04-01'),
      claim('ninth', '9', '2026-04-01'),
      claim('first', '1', '2026-03-01'),
    ];
    const statements = claims.map(({ id }) => ({ claimId: id, lines: [line()] }));
    const [, tenth] = claims;
    if (tenth === undefined) throw new Error('no claim');
    const earlier = earlierStatements(tenth, claims, statements);
    expect(earlier.map(({ claimId }) => claimId)).toEqual(['first', 'ninth']);
    expect(quantitiesOf(earlier).get('gutter')).toBe(121_000);
  });

  it('shows the quotation’s items, those it dropped, and this statement’s own text and price', () => {
    const earlier = [
      { claimId: 'a', lines: [line({ itemKey: 'dropped', description: 'Old text' })] },
      { claimId: 'b', lines: [line({ itemKey: 'dropped', description: 'New text' }), line()] },
    ];
    const extra = line({ kind: 'order', itemKey: null, listedThousandths: null });
    const names = (own: ClaimLine[]): string[] =>
      itemsFor([quoted('gutter', 'Gutter, amended')], earlier, own).map(
        (item) => `${item.description} ${String(item.unitPriceCents)}`,
      );
    expect(names([])).toEqual(['Gutter, amended 4400', 'New text 4250']);
    expect(names([line(), extra])).toEqual(['Zinc gutter 4250', 'New text 4250']);
  });

  it('rounds each line to a cent and shows only what passes the listed quantity', () => {
    expect(lineCents(line({ quantityThousandths: 333, unitPriceCents: 100 }))).toBe(33);
    expect(lineCents(line({ quantityThousandths: -500, unitPriceCents: 1 }))).toBe(-1);
    expect(statementCents([line(), line({ quantityThousandths: -500 })])).toBe(255_000);
    expect(aboveListed(121_000, 120_000)).toBe(1_000);
    expect(aboveListed(120_000, 120_000)).toBe(0);
  });
});

describe('statementCsv', () => {
  it('lists items first with their quantities to date, and guards against formulas', () => {
    const line = (over: Partial<ClaimLine>): ClaimLine => ({
      kind: 'item',
      itemKey: 'gutter',
      description: 'Zinc gutter',
      unit: 'metre',
      unitPriceCents: 4_250,
      listedThousandths: 120_000,
      quantityThousandths: 30_500,
      ...over,
    });
    const extra = line({
      kind: 'order',
      itemKey: null,
      listedThousandths: null,
      description: '=1+1',
      quantityThousandths: 2_000,
    });
    const rows = statementCsv([extra, line({})], new Map([['gutter', 100_000]])).split('\r\n');
    expect(rows[1]).toBe(
      '"item","Zinc gutter","metre","42.5","120","100","30.5","130.5","10.5","1296.25"',
    );
    expect(rows[2]).toBe('"order","\'=1+1","metre","42.5","","","2","","","85"');
    expect(rows).toHaveLength(4);
  });
});
