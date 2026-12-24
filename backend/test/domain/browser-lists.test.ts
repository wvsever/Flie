import { describe, expect, it } from 'vitest';
import {
  KIND_IDS,
  KINDS,
  SETTING_NAMES,
} from '../../../frontend/src/app/pages/privacy-papers-data';
import { SUPPLEMENTS } from '../../../frontend/src/app/pages/sector-allowances-data';
import { TOOL_TRADE_IDS } from '../../../frontend/src/app/shared/pay-records';
import { SUPPLEMENT_CASES, TOOL_TRADES } from '../../src/domain/pay-records';
import { PRIVACY_CHOICES, PRIVACY_KINDS } from '../../src/domain/privacy-papers';

// The server checks ids and the browser holds the words (BC35, ADR 0118; BC63, ADR 0119).
describe('lists the browser and the server share', () => {
  it('has the same supplements, with the same group and number of cases', () => {
    const server = Object.entries(SUPPLEMENT_CASES).flatMap(([group, kinds]) =>
      Object.entries(kinds).map(([id, cases]) => `${group} ${id} ${String(cases)}`),
    );
    const browser = SUPPLEMENTS.map(
      ({ group, id, percents }) => `${group} ${id} ${String(percents.length)}`,
    );
    expect(browser.sort()).toEqual(server.sort());
  });

  it('has the same tool trades and kinds of personal data', () => {
    expect([...TOOL_TRADE_IDS].sort()).toEqual([...TOOL_TRADES].sort());
    expect(KIND_IDS).toEqual(PRIVACY_KINDS);
  });

  it('has words for every choice the privacy papers follow, and knows every setting it reads', () => {
    const followed = Object.entries(PRIVACY_CHOICES)
      .filter(([, follows]) => follows)
      .map(([name]) => `choice.${name}`);
    expect(followed.filter((key) => !(key in SETTING_NAMES))).toEqual([]);
    const read = Object.values(KINDS).flatMap(({ when, periods, extra = [] }) => [
      ...when,
      ...periods.map(({ setting }) => setting),
      ...extra.map((one) => one.when),
    ]);
    expect(read.filter((key) => key.startsWith('choice.') && !followed.includes(key))).toEqual([]);
  });
});
