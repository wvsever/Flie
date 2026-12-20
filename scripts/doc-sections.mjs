// Read-only Markdown locator. No corpus mutation or dependency installation.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

function locate(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  if (lines.at(-1) === '') lines.pop();
  const entries = [];
  const counts = new Map();
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fm = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fm) {
      if (!fence) {
        fence = fm[1];
        continue;
      }
      if (fm[1][0] === fence[0] && fm[1].length >= fence.length && !fm[2].trim()) {
        fence = null;
      }
      continue;
    }
    if (fence) continue;
    const h = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (h) {
      const base = h[2]
        .replace(/`[^`]*`/g, '')
        .replace(/<[^>]+>/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, '')
        .replace(/\s/g, '-');
      const n = counts.get(base) || 0;
      counts.set(base, n + 1);
      entries.push({
        anchor: n ? `${base}-${n}` : base,
        start: i + 1,
        level: h[1].length,
        kind: 'heading',
      });
    }
    for (const a of line.matchAll(/<a\s+(?:id|name)="([^"]+)"/g)) {
      entries.push({
        anchor: a[1],
        start: i + 1,
        level: 0,
        kind: line.startsWith('|') ? 'row' : 'anchor',
      });
    }
    const op = /^\|\s*((?:`[a-z][a-zA-Z0-9]*\.[a-z][a-zA-Z0-9]*`\s*(?:\/\s*)?)+)\s*\|/.exec(line);
    if (op) {
      for (const m of op[1].matchAll(/`([^`]+)`/g)) {
        entries.push({ anchor: m[1], start: i + 1, level: 0, kind: 'row' });
      }
    }
  }
  return entries.map((e, i) => {
    const next = entries
      .slice(i + 1)
      .find(
        (x) =>
          x.start > e.start &&
          (e.kind === 'anchor' || (x.kind === 'heading' && x.level <= e.level)),
      );
    const end = e.kind === 'row' ? e.start : (next?.start ?? lines.length + 1) - 1;
    return {
      anchor: e.anchor,
      start: e.start,
      end,
      chars: lines.slice(e.start - 1, end).join('\n').length,
    };
  });
}

const [file, selector, ref = 'HEAD'] = process.argv.slice(2);
if (
  !file ||
  !selector ||
  !/^[A-Za-z0-9_./-]+\.md$/.test(file) ||
  file.startsWith('/') ||
  file.split('/').includes('..') ||
  !/^[A-Za-z0-9][A-Za-z0-9_./-]*$/.test(ref)
) {
  console.error('Usage: node scripts/doc-sections.mjs FILE.md ANCHOR|--list [REF]');
  process.exit(2);
}
const cwd = fileURLToPath(new URL('..', import.meta.url));
function git(args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
}
const commit = git(['rev-parse', '--verify', ref + '^{commit}']).trim();
const blob = git(['rev-parse', '--verify', commit + ':' + file]).trim();
const entries = locate(git(['show', commit + ':' + file]));
const matches =
  selector === '--list' ? entries : entries.filter((entry) => entry.anchor === selector);
if (selector !== '--list' && matches.length !== 1) {
  console.error('Locator missing or ambiguous; inspect the document or select an exact anchor.');
  process.exit(1);
}
console.log(JSON.stringify({ file, commit, blob, entries: matches }, null, 2));
