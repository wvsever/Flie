import type { WorkOrder } from '../api/models';
import type { Snag } from '../shared/snags';
import {
  documentLines,
  dossierChanges,
  dossierCsv,
  dossierLines,
  readDossierCsv,
  type DossierLine,
  type DossierSources,
} from './handover-rules';

const order = (id: string, state: WorkOrder['state']): WorkOrder => ({
  id,
  worksiteId: 's1',
  worksiteLabel: 'Site (demo)',
  title: `Order ${id}`,
  description: '',
  plannedOn: '2026-12-01',
  assigneeWorkerId: null,
  assigneeName: 'Robin Worker (demo)',
  state,
  completionNote: null,
  version: 1,
  createdAt: '',
  updatedAt: '',
});
const SOURCES: DossierSources = {
  certificates: [
    {
      id: 'c1',
      projectId: 'p1',
      kind: 'electrical-inspection',
      label: null,
      state: 'present',
      reference: 'SYNTH-1',
      issuer: null,
      issuedOn: '2026-05-04',
      endsOn: null,
    },
    {
      id: 'c2',
      projectId: 'p1',
      kind: 'warranty',
      label: 'Roof',
      state: 'present',
      reference: null,
      issuer: null,
      issuedOn: null,
      endsOn: null,
    },
  ],
  listed: ['electrical-inspection', 'asbestos'],
  workOrders: [order('o1', 'accepted'), order('o2', 'accepted'), order('o3', 'completed')],
  signed: new Set(['o1']),
  photos: new Map([
    ['o1', 3],
    ['o2', 0],
  ]),
  documents: [],
  materials: [
    { item: 'Brick', unit: 'piece', quantityThousandths: 2_000_000, reversed: false },
    { item: 'brick ', unit: 'piece', quantityThousandths: 500_500, reversed: false },
    { item: 'Brick', unit: 'piece', quantityThousandths: 9_000_000, reversed: true },
  ],
  energy: [
    {
      part: 'insulation',
      product: 'Wool 035 (demo)',
      thicknessMm: 120,
      links: [
        { kind: 'delivery', recordId: 'd1', line: 1 },
        { kind: 'quotation', recordId: 'q1', line: 0 },
      ],
    },
    {
      part: 'glazing',
      product: 'Glass (demo)',
      thicknessMm: null,
      links: [{ kind: 'quotation', recordId: 'q2', line: 0 }],
    },
  ],
  snags: [
    {
      id: 'n1',
      location: 'Roof',
      description: '=Loose "flashing", east\nside',
      state: 'open',
    } as Snag,
  ],
};
const short = (lines: readonly DossierLine[]): string[] =>
  lines.map((line) => [line.section, line.name, line.state, line.detail].join(' / '));

it('assembles every part and names what is not recorded', () => {
  expect(short(dossierLines(SOURCES)).slice(0, -1)).toEqual([
    'certificates / electrical-inspection / present / SYNTH-1 · 2026-05-04',
    'certificates / asbestos / not-recorded / ',
    'certificates / warranty: Roof / present / ',
    'work / Order o1 / accepted / 2026-12-01',
    'work / Order o2 / accepted / 2026-12-01',
    'work / Order o3 / completed / 2026-12-01',
    'signatures / Order o1 / signed / ',
    'signatures / Order o2 / not-recorded / ',
    'photos / Order o1 / present / 3',
    'materials / Brick / piece / 2500.5',
    'energy / insulation / present / 1 · Wool 035 (demo) · 120 mm',
    // A quoted line does not show that the product was used.
    'energy / glazing / not-recorded / 0 · Glass (demo)',
    'documents / product / not-recorded / ',
    'documents / as-built / not-recorded / ',
    // Somebody else draws the coordinator's file up (ADR 0198).
    'documents / post-intervention / not-received / ',
  ]);
});

it('writes a file without names that reads back the same', () => {
  const lines = dossierLines(SOURCES);
  const csv = dossierCsv('p1', '2026-12-23', lines);
  expect(csv).not.toContain('Robin');
  // A formula sign is neutralised for spreadsheets.
  expect(csv).not.toContain('"=');
  expect(readDossierCsv(csv, 'p1')).toEqual({ madeOn: '2026-12-23', lines });
  // A spreadsheet may save it again with semicolons and without quotes.
  const resaved =
    'projectId;madeOn;section;key;name;state;detail\np1;2026-12-23;work;o1;A;accepted;x\n';
  expect(readDossierCsv(resaved, 'p1')).toMatchObject({ lines: [{ key: 'o1', name: 'A' }] });
});

it('refuses another file or another project', () => {
  const csv = dossierCsv('p1', '2026-12-23', dossierLines(SOURCES));
  expect(readDossierCsv(csv, 'p2')).toBe('other-project');
  expect(readDossierCsv('a,b\n1,2', 'p1')).toBe('not-a-dossier');
  expect(readDossierCsv('', 'p1')).toBe('not-a-dossier');
  expect(readDossierCsv(csv.replace('"work"', '"works"'), 'p1')).toBe('not-a-dossier');
});

it('shows what changed since an earlier file', () => {
  const before = dossierLines(SOURCES);
  expect(dossierChanges(before, before)).toEqual([]);
  const now = dossierLines({
    ...SOURCES,
    signed: new Set(['o1', 'o2']),
    snags: [],
    photos: new Map([['o3', 1]]),
  });
  expect(
    dossierChanges(before, now).map((one) => `${one.kind} ${one.line.section}/${one.line.key}`),
  ).toEqual(['changed signatures/o2', 'added photos/o3', 'gone photos/o1', 'gone snags/n1']);
});

it('leaves out a document that a newer version replaces (BC40)', () => {
  const plan = {
    kind: 'as-built' as const,
    part: null,
    contentType: 'application/pdf',
    sizeBytes: 1,
    addedAt: '2026-12-20T10:00:00.000Z',
  };
  const named = (replaced: boolean): string[] =>
    documentLines([
      { ...plan, id: 'd1', title: 'Plan A (demo)', replaced: true },
      { ...plan, id: 'd2', title: 'Plan B (demo)', replaced },
    ]).map(({ name, state }) => `${name} ${state}`);
  expect(named(false)).toEqual([
    'Plan B (demo) present',
    'product not-recorded',
    'post-intervention not-received',
  ]);
  expect(named(true)).toContain('as-built not-recorded');
});
