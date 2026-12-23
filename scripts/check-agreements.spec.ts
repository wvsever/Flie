import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Agreement } from '../frontend/src/app/pages/agreement-sources-data.ts';
import { agreementProblems, pageText } from './agreement-checks.ts';
import { supplementProblems } from './supplement-checks.ts';

const agreement: Agreement = {
  number: '100001',
  title: { en: 'Synthetic', nl: 'Synthetisch', fr: 'Synthétique' },
  concluded: '2031-02-10',
  start: '2031-04-01',
  end: '2032-12-31',
  notice: { published: '2031-05-05', source: 'notice' },
  decree: { signed: '2031-08-03', published: '2031-09-01', source: 'decree' },
  changes: '100000',
  successor: null,
  usedIn: [],
};
const pages: Record<string, string> = {
  notice: `<p>Inhoudstafel van 5 mei 2031</p>
    gesloten op 01/01/2030 van 01/02/2030 tot 01/03/2030 - registratienummer : 100009/CO/1240000.
    gesloten op 10/02/2031 - wijziging van overeenkomst nummer 100000 - geldigheidsduur : van
    01/04/2031 tot 31/12/2032 - registratienummer : 100001/CO/1240000.`,
  decree: `<p>Inhoudstafel van 1 september 2031</p><b>3 AUGUSTUS 2031.</b> - overeenkomst van
    10 februari 2031, nummer 100001/CO/124, wijzigt 100000/CO/124, van&nbsp;1 april 2031 tot
    31 december 2032`,
};
const read = (source: string): string | null => {
  const page = pages[source];
  return page === undefined ? null : pageText(page);
};
const problems = (change: Partial<Agreement>): string[] =>
  agreementProblems([{ ...agreement, ...change }], read);

void test('an entry that agrees with its saved texts has no problem', () => {
  assert.deepEqual(problems({}), []);
});

void test('a date that is not in the texts is found', () => {
  assert.deepEqual(problems({ start: '2031-04-02' }), [
    '100001: 2031-04-02 not in its notice',
    '100001: 2031-04-02 not in its decree',
  ]);
});

void test('a day is not mistaken for the end of another day', () => {
  const late = pageText('Inhoudstafel van 21 september 2031');
  const found = agreementProblems([{ ...agreement, notice: null }], () => late);
  assert.ok(found.includes('100001: 2031-09-01 not in its decree'));
});

void test("another agreement's part of the same notice does not count", () => {
  assert.deepEqual(problems({ decree: null, concluded: '2030-01-01' }), [
    '100001: 2030-01-01 not in its notice',
  ]);
});

void test('an open end needs the words in the notice', () => {
  assert.deepEqual(problems({ end: null, decree: null }), [
    '100001: its notice does not say it is open-ended',
  ]);
});

void test('a missing text, an unknown successor and a double entry are found', () => {
  assert.deepEqual(problems({ notice: null, decree: null, successor: '100002' }), [
    '100001: names neither a Gazette notice nor a royal decree',
    '100001: its successor 100002 is not in the list',
  ]);
  assert.deepEqual(problems({ decree: { signed: '', published: '', source: 'gone' } }), [
    '100001: gone is not saved',
  ]);
  assert.deepEqual(agreementProblems([agreement, agreement], read), ['100001: listed twice']);
});

void test('a supplement is looked up by the words before its percentage', () => {
  const page = pageText('Dak A . . . . . 12,5 Dak B . . . . . 10 nacht betaald tegen 125 pct.');
  const text = { en: 'Synthetic', nl: 'Synthetisch', fr: 'Synthétique' };
  const found = (percents: number[], ...words: string[]): string[] =>
    supplementProblems([{ id: 'one', group: 'heavy', percents, text }], { one: words }, page);
  assert.deepEqual(found([12.5, 10], 'dak a', 'dak b'), []);
  assert.deepEqual(found([25], 'nacht betaald tegen {t} pct.'), []);
  assert.deepEqual(found([12], 'dak a'), ['one: 12% not in its text']);
  assert.deepEqual(found([10, 20], 'dak b'), ['one: not every percentage has its words']);
  assert.deepEqual(supplementProblems([], {}, null), ['the text of the supplements is not saved']);
});
