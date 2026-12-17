/**
 * Documentation checks (ticket A2):
 * - every relative Markdown link points to an existing file and, when it has a
 *   fragment, to an existing heading or explicit anchor;
 * - governance and feature registers: each index row has a well-formed
 *   PREFIX-uuid-v4 ID, IDs are unique, and the details page has exactly one
 *   matching heading per row and no heading without a row.
 *
 * Usage: node scripts/check-docs.ts
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize, relative } from 'node:path';
import { repoFiles, repoRoot, report } from './lib.ts';

/** A register prefix is one or more uppercase segments, e.g. D, SEC, F-R. */
const PREFIX = '[A-Z]+(?:-[A-Z]+)*';
const UUID_V4 = '[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}';
/** A register ID has no spaces, so a row linking a feature by its name ("AI-assisted …") is not one. */
const REGISTER_ROW = new RegExp(
  `^\\|\\s*\\[(${PREFIX}-[^\\]\\s]+)\\]\\(([^)#]+)#([^)]+)\\)\\s*\\|`,
);
const problems: string[] = [];

// Tier-one startup documents have a deterministic size budget, not a token estimate.
// Keep detailed policies in tier two; never truncate evidence or weaken legal gates.
const tierOneBudget = 8_000;
for (const file of ['AGENTS.md', 'docs/agent-context.md']) {
  const path = join(repoRoot, file);
  if (!existsSync(path)) {
    problems.push(`Missing tier-one context document: ${file}`);
    continue;
  }
  const size = readFileSync(path, 'utf8').length;
  if (size > tierOneBudget) {
    problems.push(`${file} has ${size} code units; tier-one budget is ${tierOneBudget}`);
  }
}

/** Strip fenced code blocks and inline code so example links are not checked. */
function proseLines(markdown: string): string[] {
  let fenced = false;
  return markdown.split('\n').map((line) => {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced;
      return '';
    }
    return fenced ? '' : line.replace(/`[^`]*`/g, '');
  });
}

/** GitHub's heading anchor algorithm, including -1, -2 suffixes for duplicates. */
function anchorsOf(markdown: string): Set<string> {
  const anchors = new Set<string>();
  const counts = new Map<string, number>();
  for (const line of proseLines(markdown)) {
    const heading = /^#{1,6}\s+(.+?)\s*#*\s*$/.exec(line);
    if (heading?.[1] !== undefined) {
      const text = heading[1].replace(/<[^>]+>/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
      const base = text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, '')
        .replace(/\s/g, '-');
      const seen = counts.get(base) ?? 0;
      anchors.add(seen === 0 ? base : `${base}-${seen}`);
      counts.set(base, seen + 1);
    }
    for (const match of line.matchAll(/<a\s+(?:id|name)="([^"]+)"/g)) {
      if (match[1] !== undefined) anchors.add(match[1]);
    }
  }
  return anchors;
}

const markdownFiles = repoFiles('*.md');
const anchorCache = new Map<string, Set<string>>();
function anchorsFor(file: string): Set<string> {
  let anchors = anchorCache.get(file);
  if (anchors === undefined) {
    anchors = anchorsOf(readFileSync(join(repoRoot, file), 'utf8'));
    anchorCache.set(file, anchors);
  }
  return anchors;
}

let linkCount = 0;
for (const file of markdownFiles) {
  const lines = proseLines(readFileSync(join(repoRoot, file), 'utf8'));
  lines.forEach((line, index) => {
    for (const match of line.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const target = match[1] ?? '';
      if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue; // http:, https:, mailto:
      linkCount += 1;
      const [pathPart = '', fragment] = target.split('#', 2);
      const targetFile =
        pathPart === '' ? file : normalize(join(dirname(file), decodeURIComponent(pathPart)));
      const where = `${file}:${index + 1}`;
      if (relative(repoRoot, join(repoRoot, targetFile)).startsWith('..')) {
        problems.push(`${where} links outside the repository: ${target}`);
        continue;
      }
      if (!existsSync(join(repoRoot, targetFile))) {
        problems.push(`${where} links to a missing file: ${target}`);
        continue;
      }
      if (
        fragment !== undefined &&
        fragment !== '' &&
        targetFile.endsWith('.md') &&
        statSync(join(repoRoot, targetFile)).isFile()
      ) {
        if (!anchorsFor(targetFile).has(fragment)) {
          problems.push(`${where} links to a missing anchor: ${target}`);
        }
      }
    }
  });
}

// Registers: any Markdown table whose rows link IDs to a details page.
interface Row {
  readonly id: string;
  readonly where: string;
}
const registers = new Map<string, { index: string; rows: Row[] }>();
const allIds = new Map<string, string>();
for (const file of markdownFiles) {
  readFileSync(join(repoRoot, file), 'utf8')
    .split('\n')
    .forEach((line, index) => {
      const row = REGISTER_ROW.exec(line);
      if (row === null) return;
      const [, id = '', detailsPath = '', fragment = ''] = row;
      const where = `${file}:${index + 1}`;
      const details = normalize(join(dirname(file), detailsPath));
      if (!new RegExp(`^${PREFIX}-${UUID_V4}$`).test(id)) {
        problems.push(`${where} register ID is not PREFIX-<lowercase uuid v4>: ${id}`);
      }
      if (fragment !== id.toLowerCase()) {
        problems.push(`${where} register link fragment does not match its ID: ${id}`);
      }
      const previous = allIds.get(id);
      if (previous !== undefined) {
        problems.push(`${where} duplicates register ID ${id} first used at ${previous}`);
      }
      allIds.set(id, where);
      const register = registers.get(details) ?? { index: file, rows: [] };
      register.rows.push({ id, where });
      registers.set(details, register);
    });
}

for (const [details, { index, rows }] of registers) {
  const headings = new Map<string, number>();
  for (const line of proseLines(readFileSync(join(repoRoot, details), 'utf8'))) {
    const heading = new RegExp(`^##\\s+(${PREFIX}-[0-9a-f-]+)\\s*$`).exec(line);
    if (heading?.[1] !== undefined) headings.set(heading[1], (headings.get(heading[1]) ?? 0) + 1);
  }
  for (const { id, where } of rows) {
    const count = headings.get(id) ?? 0;
    if (count !== 1)
      problems.push(`${where} ${id} has ${count} matching headings in ${details} (expected 1)`);
  }
  const indexed = new Set(rows.map((row) => row.id));
  for (const id of headings.keys()) {
    if (!indexed.has(id)) problems.push(`${details} heading ${id} has no row in ${index}`);
  }
}

report(
  'check-docs',
  problems,
  `${markdownFiles.length} Markdown files, ${linkCount} relative links, ${registers.size} registers, ${allIds.size} register IDs`,
);
