import type { Agreement } from '../frontend/src/app/pages/agreement-sources-data.ts';

const MONTHS = [
  'januari',
  'februari',
  'maart',
  'april',
  'mei',
  'juni',
  'juli',
  'augustus',
  'september',
  'oktober',
  'november',
  'december',
];

/** 2026-04-01 as the Gazette writes it: "1 april 2026". */
function inDutch(day: string): string {
  const [year, month, date] = day.split('-').map(Number);
  return `${date} ${MONTHS[(month ?? 1) - 1]} ${year}`;
}

/** Whether a page shows this day; "1 april 2026" is not found in "21 april 2026". */
const showsDay = (page: string, day: string): boolean =>
  new RegExp(`(?<!\\d)${inDutch(day)}`).test(page);

/** 2026-04-01 as a deposit notice writes it: "01/04/2026". */
const inFigures = (day: string): string => day.split('-').reverse().join('/');

/** The words of a saved web page, in lower case with single spaces. */
export function pageText(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\b1er /g, '1 ')
    .toLowerCase();
}

/**
 * What is wrong with the list of agreements (BC30, ADR 0074): a fact its saved text does not
 * show, a number used twice, a reference to nothing or days out of order.
 */
export function agreementProblems(
  agreements: readonly Agreement[],
  read: (source: string) => string | null,
): string[] {
  const problems: string[] = [];
  const numbers = new Set<string>();
  for (const agreement of agreements) {
    const problem = (text: string): void => {
      problems.push(`${agreement.number}: ${text}`);
    };
    if (numbers.has(agreement.number)) problem('listed twice');
    numbers.add(agreement.number);
    if (
      [agreement.title.en, agreement.title.nl, agreement.title.fr].some(
        (title) => title.trim() === '',
      )
    ) {
      problem('a title is empty');
    }
    if (agreement.end !== null && agreement.end < agreement.start) problem('ends before it starts');
    if (agreement.notice === null && agreement.decree === null) {
      problem('names neither a Gazette notice nor a royal decree');
    }
    const { successor } = agreement;
    if (successor !== null && !agreements.some((one) => one.number === successor)) {
      problem(`its successor ${successor} is not in the list`);
    }

    const { notice, decree } = agreement;
    if (notice !== null) {
      const page = read(notice.source);
      if (page === null) problem(`${notice.source} is not saved`);
      else {
        if (!showsDay(page, notice.published)) problem('notice date not in its text');
        // One notice lists many agreements: look only at the part that ends in this number.
        const before = page.split(`registratienummer : ${agreement.number}/co/124`);
        const own =
          before.length > 1 ? (before[0] ?? '').split('registratienummer :').at(-1) : null;
        if (own === null || own === undefined) problem('number not in its Gazette notice');
        else {
          const days = [agreement.concluded, agreement.start, agreement.end];
          for (const day of days) {
            if (day !== null && !own.includes(inFigures(day))) problem(`${day} not in its notice`);
          }
          if (agreement.end === null && !own.includes('onbepaalde duur')) {
            problem('its notice does not say it is open-ended');
          }
          if (agreement.changes !== null && !own.includes(agreement.changes)) {
            problem(`its notice does not name ${agreement.changes}`);
          }
        }
      }
    }
    if (decree !== null) {
      const page = read(decree.source);
      if (page === null) problem(`${decree.source} is not saved`);
      else {
        if (!page.includes(`${agreement.number}/co/124`)) problem('number not in its decree');
        if (agreement.changes !== null && !page.includes(agreement.changes)) {
          problem(`its decree does not name ${agreement.changes}`);
        }
        const days = [
          decree.signed,
          decree.published,
          agreement.concluded,
          agreement.start,
          agreement.end,
        ];
        for (const day of days) {
          if (day !== null && !showsDay(page, day)) problem(`${day} not in its decree`);
        }
      }
    }
  }
  return problems;
}
