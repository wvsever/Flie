/**
 * What the qualification runs against RSZ's simulation share: a case's result, and the evidence
 * table. A pack holds codes, counts and yes or no, never what was sent.
 */
export type CaseResult = 'passed' | 'failed' | 'not-run';

export interface PackRow {
  readonly id: string;
  readonly operation: string;
  readonly expected: string;
  readonly result: CaseResult;
  /** Codes and counts, or why the case was not run. */
  readonly detail: string;
}

/** A problem code from the service, or a marker when it is shaped like an identifier. */
export const safeCode = (code: string): string =>
  /^[A-Za-z0-9._-]{1,120}$/.test(code) && !/\d{6,}/.test(code) ? code : 'unreadable-code';

export function resultCounts(rows: readonly PackRow[]): string {
  const count = (result: CaseResult): string =>
    String(rows.filter((item) => item.result === result).length);
  return `${count('passed')} passed, ${count('failed')} failed, ${count('not-run')} not run`;
}

export function caseTable(rows: readonly PackRow[]): string[] {
  const cell = (text: string): string => text.replace(/[\\|]/g, '\\$&').replace(/\s+/g, ' ');
  return [
    '| Case | Operation | Expected | Result | Detail |',
    '|---|---|---|---|---|',
    ...rows.map(
      (item) =>
        `| ${item.id} | ${cell(item.operation)} | ${cell(item.expected)} | ${item.result === 'not-run' ? 'not run' : item.result} | ${cell(item.detail)} |`,
    ),
  ];
}
