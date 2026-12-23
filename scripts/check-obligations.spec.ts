import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Obligation } from '../frontend/src/app/pages/obligation-inventory-data.ts';
import { inventoryProblems, readReferences, type References } from './obligation-checks.ts';

const text = { en: 'Synthetic', nl: 'Synthetisch', fr: 'Synthétique' };
const row: Obligation = {
  id: 'OBL-11111111-1111-4111-8111-111111111111',
  title: text,
  instruments: [],
  from: '2026-01-01',
  until: null,
  region: 'federal',
  actors: [],
  trigger: null,
  deadline: null,
  evidence: null,
  service: null,
  coverage: 'advice',
  rules: ['rule-a'],
  registers: ['REG-a'],
  tickets: ['BC1'],
  adrs: ['0025'],
};
const references: References = {
  rules: new Set(['rule-a']),
  registers: new Set(['REG-a']),
  tickets: new Set(['BC1']),
  adrs: new Set(['0025']),
};
const version = { number: 1, date: '2026-12-23' };
const check = (
  rows: readonly Obligation[],
  outside: Record<string, string> = {},
  known: References = references,
): string => inventoryProblems(rows, version, outside, known).join('\n');

await test('a complete inventory has no problem', () => {
  assert.equal(check([row]), '');
});

await test('an engine rule needs exactly one row', () => {
  assert.match(check([{ ...row, rules: [] }]), /engine rule rule-a has 0 rows instead of one/);
  const second = { ...row, id: 'OBL-22222222-2222-4222-8222-222222222222' };
  assert.match(check([row, second]), /engine rule rule-a has 2 rows instead of one/);
});

await test('a dangling rule, register entry, ticket or ADR fails', () => {
  assert.match(check([{ ...row, rules: ['rule-a', 'gone'] }]), /rule gone does not exist/);
  assert.match(check([{ ...row, registers: ['REG-x'] }]), /register entry REG-x does not exist/);
  assert.match(check([{ ...row, tickets: ['BC99'] }]), /ticket BC99 does not exist/);
  assert.match(check([{ ...row, adrs: ['9999'] }]), /ADR 9999 does not exist/);
});

await test('an obligation with no ticket can only be not covered', () => {
  const plain = { ...row, rules: [], tickets: [], adrs: [] };
  const noRules = { ...references, rules: new Set(['rule-a']) };
  assert.match(check([plain], {}, noRules), /must name the ticket and the ADR/);
  assert.doesNotMatch(check([row, { ...plain, coverage: 'not-covered' }]), /must name/);
  assert.match(check([{ ...row, coverage: 'by-hand' }]), /at least advice/);
});

await test('a register entry has a row or a reason to stay outside, never both', () => {
  const more = { ...references, registers: new Set(['REG-a', 'REG-b']) };
  assert.match(check([row], {}, more), /REG-b has no row/);
  assert.equal(check([row], { 'REG-b': 'not a duty' }, more), '');
  assert.match(check([row], { 'REG-a': 'not a duty' }), /but a row names it/);
});

await test('IDs, days and texts are well formed', () => {
  assert.match(check([row, row]), /used twice/);
  assert.match(check([{ ...row, id: 'OBL-1' }]), /UUID v4/);
  assert.match(check([{ ...row, from: '2026-02-30' }]), /2026-02-30 is not a day/);
  assert.match(check([{ ...row, until: '2025-01-01' }]), /ends before it starts/);
  assert.match(check([{ ...row, trigger: { ...text, fr: '' } }]), /empty in one language/);
});

await test('references are read from the sources, and none found is a problem', () => {
  const read = readReferences({
    engine: "export const RULES = [\n  {\n    obligation: 'rule-a',\n  },\n];\nobligation: 'x',",
    register: '| [REG-0a](details.md#reg-0a) | Synthetic |',
    tickets: ['<a id="ticket-bc1"></a>BC1'],
    adrFiles: ['docs/adr/0025-compliance-engine.md', 'docs/adr/README.md'],
  });
  assert.deepEqual([...read.rules], ['rule-a']);
  assert.deepEqual([...read.registers], ['REG-0a']);
  assert.deepEqual([...read.tickets], ['BC1']);
  assert.deepEqual([...read.adrs], ['0025']);
  assert.match(check([row], {}, { ...references, rules: new Set() }), /no rules found/);
});
