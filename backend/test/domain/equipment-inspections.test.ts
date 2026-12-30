import { describe, expect, it } from 'vitest';
import {
  inspectionsAt,
  type EquipmentInspection,
  type ToolPlacing,
} from '../../src/domain/equipment-inspections';

// BC37 and BC72, ADR 0111 amendment of 30 December 2026: synthetic hoists on two sites.
const report = (over: Partial<EquipmentInspection> = {}): EquipmentInspection => ({
  id: 'r1',
  kind: 'lifting',
  equipment: 'Chain hoist',
  identifier: 'SYNTH-1',
  worksiteId: 'old',
  inspectedOn: '2026-12-10',
  inspectedBy: 'Example Inspections (demo)',
  result: 'out-of-use',
  reference: null,
  nextOn: null,
  recordedAt: '2026-12-10T10:00:00.000Z',
  ...over,
});
const tool = (over: Partial<ToolPlacing> = {}): ToolPlacing => ({
  name: 'chain hoist',
  identifier: 'synth-1',
  worksiteId: 'new',
  placedOn: '2026-12-12',
  goneOn: null,
  ...over,
});
const at = (tools: ToolPlacing[], reports = [report()]): string[] =>
  ['old', 'new'].filter((site) => inspectionsAt(site, reports, tools).length > 0);

describe('where an inspected piece of equipment is', () => {
  it.each<[string, ToolPlacing[], string[]]>([
    ['no tool in the list: the site of the report', [], ['old']],
    ['moved after the inspection', [tool()], ['new']],
    ['moved on the day of the inspection', [tool({ placedOn: '2026-12-10' })], ['new']],
    ['the list is older than the report: both', [tool({ placedOn: '2026-12-01' })], ['old', 'new']],
    ['the list knows no day: both', [tool({ placedOn: null })], ['old', 'new']],
    ['back at the depot', [tool({ worksiteId: null })], []],
    ['gone since', [tool({ worksiteId: 'old', goneOn: '2026-12-20' })], []],
    ['another number is another tool', [tool({ identifier: 'SYNTH-2' })], ['old']],
    ['two tools with the same name and number', [tool(), tool()], ['old']],
  ])('%s', (_, tools, sites) => {
    expect(at(tools)).toEqual(sites);
  });

  it('counts only the latest report, also one that names no site', () => {
    const reports = [report({ id: 'r2', worksiteId: null, result: 'clear' }), report()];
    expect(inspectionsAt('new', reports, [tool()]).map(({ id }) => id)).toEqual(['r2']);
    expect(at([], reports)).toEqual([]);
  });
});
