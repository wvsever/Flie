import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const repoRoot = fileURLToPath(new URL('..', import.meta.url));

/** Files tracked by git (plus untracked, not ignored), relative to the repository root. */
export function repoFiles(...patterns: string[]): string[] {
  const output = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '--', ...patterns],
    {
      cwd: repoRoot,
      encoding: 'utf8',
    },
  );
  return output.split('\n').filter((line) => line !== '');
}

export function report(name: string, problems: readonly string[], checked: string): void {
  if (problems.length > 0) {
    console.error(`${name}: ${problems.length} problem(s)`);
    for (const problem of problems) {
      console.error(`  - ${problem}`);
    }
    process.exitCode = 1;
    return;
  }
  console.log(`${name}: ok (${checked})`);
}
