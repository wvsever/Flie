import type { InvoiceDetail } from '../api/models';
import { premiumInvoice, premiumRecord } from '../testing/premium-invoice';
import {
  quotedGaps,
  FLEMISH_KINDS,
  kindRule,
  monthsLater,
  premiumNotes,
  type PremiumKind,
  type PremiumLine,
  type PremiumNote,
  type PremiumSheet,
  type Region,
} from './premium-rules';

const line = (kind: PremiumKind, values: PremiumLine['values'] = {}): PremiumLine => ({
  kind,
  values,
});
const roof = (over: PremiumLine['values'] = {}): PremiumLine =>
  line('roof-insulation', {
    placement: 'pitched',
    material: 'mineral',
    brand: 'Example',
    type: 'Roll',
    area: '80',
    thickness: '18',
    rd: '5.1',
    materialCost: '2000',
    placementCost: '2000',
    ...over,
  });

function notes(
  region: Region | null,
  lines: PremiumSheet['lines'],
  over: Partial<PremiumSheet> = {},
  detail: InvoiceDetail = premiumInvoice(400_000, 50_000),
): PremiumNote[] {
  const record = premiumRecord(region);
  const sheet: PremiumSheet = {
    ...record.sheet,
    worksiteId: 's1',
    applied: 'from-march-2026',
    applicantNamed: 'yes',
    worksDoneOn: '2026-11-20',
    lines,
    ...over,
  };
  return premiumNotes(detail, sheet, record.sources, null);
}
const ids = (list: readonly PremiumNote[]): string[] => list.map((note) => note.id);
/** The kind of note that can carry this id. */
type NoteOf<I, N = PremiumNote> = N extends { id: infer J } ? (I extends J ? N : never) : never;
const find = <I extends PremiumNote['id']>(
  list: readonly PremiumNote[],
  id: I,
): NoteOf<I> | undefined => list.find((note) => note.id === id) as NoteOf<I> | undefined;

describe('premium rules (BC17, ADR 0088)', () => {
  it('says nothing for a region it has no rules for', () => {
    expect(ids(notes('flanders', {}, { worksiteId: null }))).toEqual(['no-site']);
    expect(ids(notes(null, { l1: roof() }))).toEqual(['region-unknown']);
    expect(ids(notes('wallonia', { l1: roof() }))).toEqual(['wallonia']);
  });

  it('has nothing to warn about for a complete Flemish line', () => {
    const list = notes('flanders', { l1: roof() });
    expect(list.every((note) => note.tone === 'info')).toBe(true);
    expect(find(list, 'apply-by')?.date).toBe('2028-11-30');
  });

  it('warns that some customers lose the heat pump premium after 31 December 2027', () => {
    const issued = (issuedOn: string): InvoiceDetail => {
      const detail = premiumInvoice(400_000);
      return { ...detail, invoice: { ...detail.invoice, issuedOn } };
    };
    const pump = (kind: PremiumKind, issuedOn = '2026-11-30', over: Partial<PremiumSheet> = {}) =>
      find(notes('flanders', { l1: line(kind) }, over, issued(issuedOn)), 'pump-apply-by')?.tone;
    expect(pump('heat-pump')).toBe('check');
    expect(pump('heat-pump-boiler', '2026-01-01')).toBe('check');
    // Two years after the invoice comes first, the application is in already, or another kind.
    expect(pump('heat-pump', '2025-12-31')).toBeUndefined();
    expect(pump('heat-pump', '2026-01-01', { applied: 'before-march-2026' })).toBeUndefined();
    expect(pump('glazing')).toBeUndefined();
  });

  it('names what the 2026 decree also asks for an air-to-water pump and for asbestos', () => {
    const air = { l1: line('heat-pump', { pumpType: 'air-water' }), l2: line('asbestos-roof') };
    expect(ids(notes('flanders', air))).toEqual(
      expect.arrayContaining(['pump-only-heating', 'asbestos-cost']),
    );
    const before = ids(notes('flanders', air, { applied: 'before-march-2026' }));
    expect(before).not.toContain('pump-only-heating');
    expect(before).not.toContain('asbestos-cost');
    const ground = { l1: line('heat-pump', { pumpType: 'geothermal' }) };
    expect(ids(notes('flanders', ground))).not.toContain('pump-only-heating');
  });

  it('names a missing Rd value, and typing it clears the warning', () => {
    const without = Object.fromEntries(
      Object.entries(roof().values).filter(([field]) => field !== 'rd'),
    );
    const missing = notes('flanders', { l1: line('roof-insulation', without) });
    expect(find(missing, 'fields')).toMatchObject({ tone: 'missing', groups: [['rd']] });
    expect(find(notes('flanders', { l1: roof() }), 'fields')).toBeUndefined();
  });

  it('compares a value with the region’s limit, the limit itself included', () => {
    const limit = (kind: PremiumKind, values: PremiumLine['values']) =>
      find(notes('flanders', { l1: line(kind, values) }), 'limit')?.limit.field;
    expect(limit('roof-insulation', { rd: '4.5' })).toBeUndefined();
    expect(limit('roof-insulation', { rd: '4.49' })).toBe('rd');
    expect(limit('wall-outside', { rd: '2.9' })).toBe('rd');
    expect(limit('wall-inside', { rd: '2' })).toBeUndefined();
    expect(limit('cavity-wall', { lambda: '0.066' })).toBe('lambda');
    expect(limit('cavity-wall', { thickness: '4' })).toBe('thickness');
    expect(limit('glazing', { ug: '1.1' })).toBe('ug');
    expect(limit('solid-door', { u: '2' })).toBeUndefined();
  });

  it('adds up a category and warns below €1,000 excluding VAT', () => {
    const small = premiumInvoice(60_000, 39_999);
    const low = notes('flanders', { l1: roof(), l2: line('roof-works') }, {}, small);
    expect(find(low, 'below-minimum')).toMatchObject({ category: 'roof', cents: 99_999 });
    const enough = premiumInvoice(60_000, 40_000);
    const lines = { l1: roof(), l2: line('roof-works') };
    expect(find(notes('flanders', lines, {}, enough), 'below-minimum')).toBeUndefined();
  });

  it('asks for the applicant’s name, the application date and the date of the works', () => {
    const open = { applicantNamed: null, applied: null, worksDoneOn: null } as const;
    expect(ids(notes('flanders', { l1: roof() }, open))).toEqual(
      expect.arrayContaining(['name-unknown', 'applied-unknown', 'no-works-date']),
    );
    const named = notes('flanders', { l1: roof() }, { applicantNamed: 'no' });
    expect(find(named, 'not-named')?.tone).toBe('missing');
  });

  it('follows the rules of the application date for asbestos and refrigerant', () => {
    const asbestos = { l1: roof(), l2: line('asbestos-roof', { slatesArea: '40' }) };
    expect(find(notes('flanders', asbestos), 'fields')?.groups).toEqual([
      ['declarationNumber', 'declaredOn'],
    ]);
    const early = notes('flanders', asbestos, { applied: 'before-march-2026' });
    expect(find(early, 'fields')?.groups).toEqual([['declaredOn']]);
    expect(kindRule('heat-pump', 'from-march-2026').asked).toContainEqual(['refrigerant']);
    expect(kindRule('heat-pump', 'before-march-2026').asked).not.toContainEqual(['refrigerant']);
  });

  it('warns about ventilation, an early inspection and a split that does not add up', () => {
    const windows = notes('flanders', { l1: line('windows', { ventilation: 'none' }) });
    expect(find(windows, 'ventilation-missing')?.tone).toBe('missing');
    const electrical = (inspectedOn?: string) =>
      notes('flanders', {
        l1: line('electrical', inspectedOn === undefined ? {} : { inspectedOn }),
      });
    expect(find(electrical(), 'fields')?.groups).toEqual([['inspectedOn']]);
    expect(find(electrical('2026-11-19'), 'inspection-early')).toBeDefined();
    expect(find(electrical('2026-11-21'), 'inspection-early')).toBeUndefined();
    expect(find(notes('flanders', { l1: roof({ placementCost: '1' }) }), 'split')).toBeDefined();
  });

  it('says when works only count together with others, or a photo is gone', () => {
    expect(find(notes('flanders', { l2: line('roof-works') }), 'together')?.kinds).toEqual([
      'roof-insulation',
    ]);
    const kept = { l1: line('glazing', { photo: 'o1/f1' }) };
    expect(find(notes('flanders', kept), 'photo-gone')).toBeUndefined();
    const gone = { l1: line('glazing', { photo: 'o1/f9' }) };
    expect(find(notes('flanders', gone), 'photo-gone')).toBeDefined();
  });

  it('leaves out a credited line and a category of another region', () => {
    const detail = premiumInvoice(400_000);
    const credited: InvoiceDetail = {
      ...detail,
      lines: detail.lines.map((l) => ({
        ...l,
        creditedBy: { invoiceId: 'c1', number: 'C2026-0001', state: 'issued' },
      })),
    };
    expect(ids(notes('flanders', { l1: roof() }, {}, credited))).toEqual(
      expect.arrayContaining(['no-lines', 'credited']),
    );
    expect(ids(notes('brussels', { l1: roof() }))).toContain('other-region');
  });

  it('checks the Brussels invoice details and marks the annex to re-check', () => {
    const list = notes('brussels', { l1: line('brussels', { annexCode: 'F1', rd: '3.5' }) });
    expect(ids(list)).toEqual(
      expect.arrayContaining(['brussels-suspended', 'brussels-attestation', 'brussels-annex']),
    );
    expect(find(list, 'brussels-particulars')?.items).toEqual(['bank-account']);
    expect(find(list, 'apply-by')?.date).toBe('2027-11-30');
  });

  it('adds months without passing the end of a month', () => {
    expect(monthsLater('2028-02-29', 12)).toBe('2029-02-28');
    expect(monthsLater('2026-08-31', 6)).toBe('2027-02-28');
    expect(monthsLater('2026-12-31', 24)).toBe('2028-12-31');
  });

  it('asks nothing twice', () => {
    for (const kind of FLEMISH_KINDS) {
      const rule = kindRule(kind, null);
      const fields = [...rule.asked.flat(), ...rule.optional];
      expect(new Set(fields).size, kind).toBe(fields.length);
    }
  });
});

describe('quotedGaps', () => {
  it('names only what a quotation can hold and still lacks', () => {
    const open = quotedGaps(
      { kind: 'wall-inside', values: { brand: 'Example', rd: '1.9' } },
      false,
    );
    expect(open.groups).toEqual([['material'], ['type'], ['area'], ['thickness']]);
    expect(open.limits).toEqual([{ field: 'rd', min: 2 }]);
    // Billed in square metres, the quantity is the area.
    expect(quotedGaps({ kind: 'wall-inside', values: {} }, true).groups).not.toContainEqual([
      'area',
    ]);
  });

  it('takes one of two facts, and accepts a value on the limit', () => {
    const pump = quotedGaps({ kind: 'heat-pump', values: { efficiency: '150' } }, false);
    expect(pump.groups).toContainEqual(['compressorPower', 'gasPower']);
    expect(pump.groups).not.toContainEqual(['energyLabel', 'efficiency']);
    expect(quotedGaps({ kind: 'glazing', values: { ug: '1' } }, false).limits).toEqual([]);
    expect(quotedGaps({ kind: 'glazing', values: { ug: '1.1' } }, false).limits).toHaveLength(1);
    expect(quotedGaps({ kind: 'pipes', values: {} }, false)).toEqual({ groups: [], limits: [] });
  });
});
