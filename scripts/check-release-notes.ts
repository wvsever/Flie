/**
 * Release-notes checks (ticket REL1):
 * - every feature the release notes list has the status its Status line in
 *   page in docs/features/ gives, and every done or partly done feature is listed;
 * - every Status line starts with Implemented, Partly, Planned or Declined, so
 *   the status can be read without interpretation;
 * - every `npm run <script>` in the operator pages names a script in package.json.
 *
 * Usage: node scripts/check-release-notes.ts
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { repoFiles, repoRoot, report } from './lib.ts';

type Status = 'Done' | 'Partly done' | 'Planned' | 'Declined';
const problems: string[] = [];
const read = (path: string): string => readFileSync(join(repoRoot, path), 'utf8');

/** Each feature's status, read from the first words of its Status line. */
function featureStatuses(): Map<string, { name: string; status: Status }> {
  const features = new Map<string, { name: string; status: Status }>();
  const sections = repoFiles('docs/features/*.md').flatMap((file) =>
    read(file).split(/^## /m).slice(1),
  );
  for (const section of sections) {
    const id = section.split('\n', 1)[0]?.trim() ?? '';
    if (!id.startsWith('FEAT-')) continue;
    const name = /^\*\*([^*]+)\*\*$/m.exec(section)?.[1] ?? id;
    const line = /^\*\*Status\*\* — (.*)$/m.exec(section)?.[1];
    let status: Status = 'Planned';
    if (line !== undefined) {
      if (line.startsWith('Implemented')) status = 'Done';
      else if (line.startsWith('Partly')) status = 'Partly done';
      else if (line.startsWith('Declined')) status = 'Declined';
      else if (line.startsWith('Planned')) status = 'Planned';
      else
        problems.push(
          `docs/features/${id.toLowerCase()}.md: Status must start with Implemented, Partly, Planned or Declined`,
        );
    }
    features.set(id.toLowerCase(), { name, status });
  }
  return features;
}

const features = featureStatuses();
const notes = read('docs/release-notes.md');
const ROW =
  /^\|\s*\[([^\]]+)\]\((?:feature-details\.md|features\/feat-[0-9a-f-]+\.md)#(feat-[0-9a-f-]+)\)\s*\|\s*([^|]+?)\s*\|/gm;
const listed = new Set<string>();
for (const match of notes.matchAll(ROW)) {
  const [, label, anchor = '', claimed = ''] = match;
  listed.add(anchor);
  const feature = features.get(anchor);
  if (feature === undefined) {
    problems.push(
      `docs/release-notes.md lists ${label ?? anchor}, which is not in the feature details`,
    );
    continue;
  }
  if (claimed !== feature.status)
    problems.push(
      `docs/release-notes.md says ${feature.name} is "${claimed}", but its Status line says "${feature.status}"`,
    );
}
for (const [anchor, feature] of features)
  if ((feature.status === 'Done' || feature.status === 'Partly done') && !listed.has(anchor))
    problems.push(`docs/release-notes.md does not list ${feature.name} (${feature.status})`);

const scripts = Object.keys(
  (JSON.parse(read('package.json')) as { scripts: Record<string, string> }).scripts,
);
const pages = ['docs/release-notes.md', 'docs/company-deployment.md', 'docs/deployment.md'];
let commands = 0;
for (const page of pages)
  for (const match of read(page).matchAll(/npm run ([a-z0-9:_-]+)/g)) {
    commands += 1;
    if (!scripts.includes(match[1] ?? ''))
      problems.push(`${page} runs npm run ${match[1] ?? ''}, which package.json does not define`);
  }

report(
  'check-release-notes',
  problems,
  `${features.size} features, ${listed.size} listed in the release notes, ${commands} npm commands`,
);
