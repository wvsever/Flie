/**
 * A project's handover dossier (BC40, ADR 0085), assembled on the device from lists Flie already
 * serves. Each line has a stable key, so an earlier download can be compared with today's. The
 * file holds stable English codes whatever the interface language, and no person's name.
 */
import type { DossierLine, Worksite, WorkOrder } from '../api/models';
import type { Snag } from '../shared/snags';
import { quantityText } from '../shared/quantity-text';
import { csvField } from '../shared/trip-csv';
import type { PartEvidence } from './energy-rules';
import { EXPECTED_KINDS, type ProjectDocument } from './project-document-rules';
import type { ProjectCertificate } from './project-certificates';

export const SECTIONS = [
  'certificates',
  'work',
  'signatures',
  'photos',
  'materials',
  'energy',
  'documents',
  'snags',
] as const satisfies readonly DossierLine['section'][];
export type Section = DossierLine['section'];

export type { DossierLine };

export interface BookedMaterial {
  readonly item: string;
  readonly unit: string;
  readonly quantityThousandths: number;
  readonly reversed: boolean;
}

export interface DossierSources {
  readonly certificates: readonly ProjectCertificate[];
  /** The kinds the checklist lists once each, so one without a line shows as not recorded. */
  readonly listed: readonly string[];
  readonly workOrders: readonly WorkOrder[];
  /** The accepted orders the customer signed. */
  readonly signed: ReadonlySet<string>;
  /** How many photos each order has. */
  readonly photos: ReadonlyMap<string, number>;
  readonly materials: readonly BookedMaterial[];
  /** The trades' parts of the energy evidence (BC62), while the company keeps it. */
  readonly energy: readonly PartEvidence[];
  /** Product, as-built and maintenance documents (ADR 0188). */
  readonly documents: readonly ProjectDocument[];
  readonly snags: readonly Snag[];
}

const certificateLine = (kind: string, stored: ProjectCertificate | null): DossierLine => ({
  section: 'certificates',
  key: stored?.label == null ? kind : `${kind}:${stored.id}`,
  name: stored?.label == null ? kind : `${kind}: ${stored.label}`,
  state: stored?.state ?? 'not-recorded',
  detail: [stored?.reference, stored?.issuer, stored?.issuedOn]
    .filter((part) => part != null)
    .join(' · '),
});

/**
 * How many records show a part, then its product and thickness. A quoted line shows no use of a
 * product, so it does not count (ADR 0117).
 */
function energyLine(part: PartEvidence): DossierLine {
  const proofs = part.links.filter(({ kind }) => kind !== 'quotation').length;
  return {
    section: 'energy',
    key: part.part,
    name: part.part,
    state: proofs > 0 && part.product !== null ? 'present' : 'not-recorded',
    detail: [
      String(proofs),
      part.product,
      part.thicknessMm === null ? null : `${String(part.thicknessMm)} mm`,
    ]
      .filter((one) => one !== null)
      .join(' · '),
  };
}

/** Each document, then the kinds a dossier expects of which there is none. */
export const documentLines = (documents: readonly ProjectDocument[]): DossierLine[] => [
  ...documents.map(({ id, kind, title, part }) => ({
    section: 'documents' as const,
    key: id,
    name: title,
    state: 'present',
    detail: part === null ? kind : `${kind} · ${part}`,
  })),
  ...EXPECTED_KINDS.filter((kind) => !documents.some((one) => one.kind === kind)).map((kind) => ({
    section: 'documents' as const,
    key: kind,
    name: kind,
    state: 'not-recorded',
    detail: '',
  })),
];

/** Every line of the dossier, by section; what is not recorded is a line too, never left out. */
export function dossierLines(sources: DossierSources): DossierLine[] {
  const { certificates } = sources;
  const orders = [...sources.workOrders].sort(
    (a, b) => a.plannedOn.localeCompare(b.plannedOn) || a.title.localeCompare(b.title),
  );
  const net = new Map<string, { name: string; unit: string; quantity: number }>();
  for (const booking of sources.materials) {
    if (booking.reversed) continue;
    const key = `${booking.item.trim().toLowerCase()}|${booking.unit}`;
    const sum = net.get(key);
    net.set(key, {
      name: sum?.name ?? booking.item.trim(),
      unit: booking.unit,
      quantity: (sum?.quantity ?? 0) + booking.quantityThousandths,
    });
  }
  return [
    ...sources.listed.map((kind) =>
      certificateLine(kind, certificates.find((one) => one.kind === kind) ?? null),
    ),
    ...certificates
      .filter((one) => !sources.listed.includes(one.kind))
      .map((one) => certificateLine(one.kind, one)),
    ...orders.map((order) => ({
      section: 'work' as const,
      key: order.id,
      name: order.title,
      state: order.state,
      detail: order.plannedOn,
    })),
    ...orders
      .filter((order) => order.state === 'accepted')
      .map((order) => ({
        section: 'signatures' as const,
        key: order.id,
        name: order.title,
        state: sources.signed.has(order.id) ? 'signed' : 'not-recorded',
        detail: '',
      })),
    ...orders.flatMap((order) => {
      const count = sources.photos.get(order.id) ?? 0;
      return count === 0
        ? []
        : [
            {
              section: 'photos' as const,
              key: order.id,
              name: order.title,
              state: 'present',
              detail: String(count),
            },
          ];
    }),
    ...[...net].map(([key, { name, unit, quantity }]) => ({
      section: 'materials' as const,
      key,
      name,
      state: unit,
      detail: quantityText(quantity),
    })),
    ...sources.energy.map(energyLine),
    ...documentLines(sources.documents),
    ...sources.snags.map((snag) => ({
      section: 'snags' as const,
      key: snag.id,
      name: `${snag.location}: ${snag.description}`,
      state: snag.state,
      detail: '',
    })),
  ];
}

/** The project's own sites, archived ones included: their work belongs in the dossier. */
export const sitesOf = (sites: readonly Worksite[], projectId: string): Worksite[] =>
  sites.filter((site) => site.projectId === projectId);

const COLUMNS = ['projectId', 'madeOn', 'section', 'key', 'name', 'state', 'detail'] as const;

export function dossierCsv(
  projectId: string,
  madeOn: string,
  lines: readonly DossierLine[],
): string {
  const rows = lines.map((line) =>
    [projectId, madeOn, line.section, line.key, line.name, line.state, line.detail]
      .map(csvField)
      .join(','),
  );
  return `${[COLUMNS.map(csvField).join(','), ...rows].join('\r\n')}\r\n`;
}

/** Reads quoted or plain CSV fields, as a spreadsheet may save them again; ',' or ';'. */
function readRows(text: string): string[][] {
  const source = text.replace(/^\uFEFF/, '');
  const separator = /^"?projectId"?;/.test(source) ? ';' : ',';
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < source.length; i++) {
    const char = source.charAt(i);
    if (quoted) {
      if (char !== '"') field += char;
      else if (source.charAt(i + 1) === '"') {
        field += '"';
        i++;
      } else quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === separator) {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      rows.push([...row, field.replace(/\r$/, '')]);
      row = [];
      field = '';
    } else field += char;
  }
  if (field !== '' || row.length > 0) rows.push([...row, field]);
  return rows;
}

/** `csvField` puts an apostrophe before a formula sign; taken off again to compare. */
const plain = (value: string): string => value.replace(/^'(?=[=+\-@\t\r])/, '');

export interface EarlierDossier {
  readonly madeOn: string;
  readonly lines: readonly DossierLine[];
}

/** An earlier download of the same project, or why it cannot be compared. */
export function readDossierCsv(
  text: string,
  projectId: string,
): EarlierDossier | 'not-a-dossier' | 'other-project' {
  const [header, ...rows] = readRows(text);
  if (header?.join() !== COLUMNS.join()) return 'not-a-dossier';
  const lines: DossierLine[] = [];
  let madeOn = '';
  for (const row of rows) {
    if (row.length === 1 && row[0] === '') continue;
    const [project, made, section, key, name, state, detail] = row.map(plain);
    if (
      made === undefined ||
      key === undefined ||
      name === undefined ||
      state === undefined ||
      detail === undefined ||
      !(SECTIONS as readonly unknown[]).includes(section)
    )
      return 'not-a-dossier';
    if (project !== projectId) return 'other-project';
    madeOn = made;
    lines.push({ section: section as Section, key, name, state, detail });
  }
  return lines.length === 0 ? 'not-a-dossier' : { madeOn, lines };
}

export interface DossierChange {
  readonly kind: 'added' | 'changed' | 'gone';
  /** The line now, or as it was when it is gone. */
  readonly line: DossierLine;
  /** The line before, when it changed. */
  readonly before: DossierLine | null;
}

/** What differs from an earlier download, in the dossier's order; lines that are gone last. */
export function dossierChanges(
  before: readonly DossierLine[],
  now: readonly DossierLine[],
): DossierChange[] {
  const id = (line: DossierLine): string => `${line.section}/${line.key}`;
  const old = new Map(before.map((line) => [id(line), line]));
  const current = new Set(now.map(id));
  const changes = now.flatMap((line): DossierChange[] => {
    const was = old.get(id(line));
    if (was === undefined) return [{ kind: 'added', line, before: null }];
    return was.name === line.name && was.state === line.state && was.detail === line.detail
      ? []
      : [{ kind: 'changed', line, before: was }];
  });
  return [
    ...changes,
    ...before
      .filter((line) => !current.has(id(line)))
      .map((line): DossierChange => ({ kind: 'gone', line, before: null })),
  ];
}
