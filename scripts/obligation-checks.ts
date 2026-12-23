/**
 * The rules behind `scripts/check-obligations.ts`, apart from reading files, so
 * `scripts/check-obligations.spec.ts` can test each one with a broken inventory.
 */
import type { Obligation, Text } from '../frontend/src/app/pages/obligation-inventory-data.ts';

/** What the rest of the repository has that a row may name. */
export interface References {
  readonly rules: ReadonlySet<string>;
  readonly registers: ReadonlySet<string>;
  readonly tickets: ReadonlySet<string>;
  readonly adrs: ReadonlySet<string>;
}

export interface Sources {
  /** The compliance engine's source, which lists its rules in `RULES`. */
  readonly engine: string;
  readonly register: string;
  readonly tickets: readonly string[];
  readonly adrFiles: readonly string[];
}

function found(content: string, pattern: RegExp): Set<string> {
  return new Set([...content.matchAll(pattern)].map((match) => match[1] ?? ''));
}

/**
 * Reads the engine's obligations from its source: the module needs the backend's build to load.
 * An empty set means the source changed shape, which `inventoryProblems` reports.
 */
export function readReferences(sources: Sources): References {
  const start = sources.engine.indexOf('export const RULES');
  const end = sources.engine.indexOf('\n];', start);
  return {
    rules: found(
      start < 0 ? '' : sources.engine.slice(start, end),
      /^\s+obligation: '([a-z0-9-]+)',$/gm,
    ),
    registers: found(sources.register, /^\| \[(REG-[0-9a-f-]+)\]/gm),
    tickets: new Set(
      sources.tickets.flatMap((page) =>
        [...found(page, /<a id="ticket-([a-z0-9-]+)"><\/a>/g)].map((id) => id.toUpperCase()),
      ),
    ),
    adrs: found(sources.adrFiles.join('\n'), /^docs\/adr\/(\d{4})-.+\.md$/gm),
  };
}

const ID = /^OBL-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function isDay(value: string): boolean {
  const time = Date.parse(`${value}T00:00:00Z`);
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value;
}

export function inventoryProblems(
  rows: readonly Obligation[],
  version: { readonly number: number; readonly date: string },
  outside: Readonly<Record<string, string>>,
  references: References,
): string[] {
  const problems: string[] = [];
  for (const [name, set] of Object.entries(references))
    if ((set as ReadonlySet<string>).size === 0)
      problems.push(`no ${name} found in the repository; the check cannot read its sources`);
  if (!Number.isInteger(version.number) || version.number < 1 || !isDay(version.date))
    problems.push('the version needs a whole number from 1 and a real date');

  const ids = new Set<string>();
  const rowsPerRule = new Map<string, number>();
  const usedRegisters = new Set<string>();
  for (const row of rows) {
    const name = `${row.id} (${row.title.en})`;
    const say = (problem: string): void => {
      problems.push(`${name}: ${problem}`);
    };
    if (!ID.test(row.id)) say('the ID is not OBL- and a lowercase UUID v4');
    if (ids.has(row.id)) say('the ID is used twice');
    ids.add(row.id);

    const texts: readonly (Text | null | undefined)[] = [
      row.title,
      row.trigger,
      row.deadline,
      row.evidence,
      row.note,
    ];
    for (const text of texts)
      if (text && [text.en, text.nl, text.fr].some((value) => value.trim() === ''))
        say('a text is empty in one language; use null for unknown');
    for (const day of [row.from, row.until])
      if (day !== null && !isDay(day)) say(`${day} is not a day`);
    if (row.from !== null && row.until !== null && row.until < row.from)
      say('it ends before it starts');
    if (row.service !== null && !row.service.url.startsWith('https://'))
      say('the official service needs an https address');

    if (row.registers.length === 0) say('it names no register entry');
    for (const [kind, values, known] of [
      ['rule', row.rules, references.rules],
      ['register entry', row.registers, references.registers],
      ['ticket', row.tickets, references.tickets],
      ['ADR', row.adrs, references.adrs],
    ] as const)
      for (const value of values) if (!known.has(value)) say(`${kind} ${value} does not exist`);
    for (const rule of row.rules) rowsPerRule.set(rule, (rowsPerRule.get(rule) ?? 0) + 1);
    for (const register of row.registers) usedRegisters.add(register);

    if (row.coverage !== 'not-covered' && (row.tickets.length === 0 || row.adrs.length === 0))
      say('it is covered, so it must name the ticket and the ADR');
    if (row.rules.length > 0 && (row.coverage === 'not-covered' || row.coverage === 'by-hand'))
      say('it has a rule, so its coverage is at least advice');
  }

  for (const rule of references.rules) {
    const count = rowsPerRule.get(rule) ?? 0;
    if (count !== 1) problems.push(`engine rule ${rule} has ${count} rows instead of one`);
  }
  for (const register of references.registers)
    if (!usedRegisters.has(register) && !Object.hasOwn(outside, register))
      problems.push(`register entry ${register} has no row and no reason to stay outside`);
  for (const register of Object.keys(outside)) {
    if (!references.registers.has(register))
      problems.push(`${register}, kept outside the inventory, does not exist`);
    if (usedRegisters.has(register))
      problems.push(`${register} is kept outside the inventory but a row names it`);
  }
  return problems;
}
