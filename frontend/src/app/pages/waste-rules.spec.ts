import {
  emptyFields,
  invoicesWithoutRemoval,
  knownParty,
  partyNames,
  registerCsv,
  wasteNotes,
  type WasteInvoice,
  type WasteRemoval,
} from './waste-rules';

const removal = (over: Partial<WasteRemoval> = {}): WasteRemoval => ({
  id: 'r1',
  removedOn: '2026-12-01',
  stream: 'rubble',
  description: 'Broken brick',
  wasteCode: '17 01 07',
  kilograms: 1250,
  carrier: 'collector',
  transportMode: 'road',
  collectorRole: 'collector',
  collectorName: 'Example Containers',
  collectorAddress: 'Example Street 1',
  collectorNumber: '0000000097',
  destinationName: 'Example Sorting',
  destinationAddress: 'Example Quay 2',
  destinationNumber: '0000000196',
  processing: 'recycling',
  documentKind: 'receipt',
  documentNumber: 'SYNTH-1',
  paperPlace: null,
  supplierInvoiceId: null,
  hasPhoto: false,
  version: 1,
  ...over,
});
const invoice = (id: string, kind: WasteInvoice['kind'] = 'invoice'): WasteInvoice => ({
  id,
  kind,
  supplierName: 'Example Containers',
  number: id,
  issuedOn: '2026-12-05',
});

describe('waste removals (BC52, ADR 0115)', () => {
  it('names the empty columns, and asks no collector of own transport', () => {
    expect(emptyFields(removal())).toEqual([]);
    const own = { carrier: 'own', collectorName: null, collectorRole: null } as const;
    expect(emptyFields(removal({ ...own, collectorAddress: null, collectorNumber: null }))).toEqual(
      [],
    );
    expect(emptyFields(removal({ kilograms: null, collectorName: null }))).toEqual([
      'kilograms',
      'collectorName',
    ]);
  });

  it('notes a missing receipt anywhere, and the Brussels document only above 500 kg', () => {
    expect(wasteNotes(removal({ documentKind: null }), null)).toEqual(['no-receipt']);
    const own = { carrier: 'own' } as const;
    expect(wasteNotes(removal({ ...own, kilograms: 500 }), 'brussels')).toEqual([]);
    expect(wasteNotes(removal({ ...own, kilograms: 501 }), 'brussels')).toEqual(['brussels-own']);
    expect(wasteNotes(removal({ ...own, kilograms: 501 }), 'flanders')).toEqual([]);
    expect(wasteNotes(removal({ ...own, kilograms: null }), 'brussels')).toEqual([]);
    expect(
      wasteNotes(removal({ ...own, documentKind: 'traceability-document' }), 'brussels'),
    ).toEqual([]);
  });

  it('says from 2027 that the saved Flemish list has ended', () => {
    expect(wasteNotes(removal({ removedOn: '2026-12-31' }), 'flanders')).toEqual([]);
    expect(wasteNotes(removal({ removedOn: '2027-01-01' }), 'flanders')).toEqual(['flemish-2027']);
    expect(wasteNotes(removal({ removedOn: '2027-01-01' }), 'wallonia')).toEqual([]);
  });

  it('lists linked invoices no line names, without credit notes', () => {
    const invoices = [invoice('a'), invoice('b'), invoice('c', 'credit-note')];
    expect(
      invoicesWithoutRemoval(invoices, [removal({ supplierInvoiceId: 'a' })]).map(({ id }) => id),
    ).toEqual(['b']);
  });

  it('finds a party by name, whatever the capitals, and offers each name once', () => {
    const removals = [removal(), removal({ id: 'r2', collectorName: null })];
    expect(knownParty(removals, 'collector', ' example containers ')?.id).toBe('r1');
    expect(knownParty(removals, 'collector', '')).toBeUndefined();
    expect(partyNames(removals, 'destination')).toEqual(['Example Sorting']);
  });

  it('writes the register in tonnes, oldest first, and says what is not recorded', () => {
    const csv = registerCsv(
      [
        removal({ wasteCode: null, description: '=1+1' }),
        removal({ removedOn: '2026-11-02', carrier: 'own', collectorName: null }),
      ],
      'Harbour',
      {
        column: (field) => field,
        value: (_field, value) => value,
        document: (line) => line.documentNumber ?? '',
        notRecorded: 'Not recorded',
        own: 'Own transport',
      },
    );
    const lines = csv.trimEnd().split('\r\n');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toMatch(/^"site","removedOn","transportMode","kilograms"/);
    expect(lines[1]).toContain('"2026-11-02"');
    expect(lines[1]).toContain('"Own transport"');
    expect(lines[2]).toContain('"1.25"');
    expect(lines[2]).toContain('"Not recorded"');
    // A spreadsheet must not run what somebody typed.
    expect(lines[2]).toContain('"\'=1+1"');
  });
});
