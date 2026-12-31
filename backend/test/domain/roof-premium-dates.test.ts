import { describe, expect, it } from 'vitest';
import { dateLines, type RoofFacts } from '../../../frontend/src/app/pages/roof-premium-rules';
import { nextRoofStep, roofStepDue, type DatedRoof } from '../../src/domain/roof-premiums';

const none: DatedRoof = {
  home: null,
  heated: null,
  before2006: null,
  rebuilt: null,
  activationOn: null,
  serviceOn: null,
  notifiedOn: null,
  paymentAskedOn: null,
};
const STEPS = { activateBy: 'activate', notifyBy: 'notify', askBy: 'ask' } as const;

describe('the last days of the asbestos roof premium (BC111)', () => {
  it('are the days the page shows', () => {
    const seen = new Set<string | undefined>();
    for (const activationOn of [null, '2027-11-30', '2029-12-31'])
      for (const serviceOn of [null, '2027-11-30', '2029-10-15', '2031-08-31'])
        for (const notifiedOn of [null, '2028-02-29', '2031-11-30'])
          for (const paymentAskedOn of [null, '2028-03-01']) {
            const facts = { ...none, activationOn, serviceOn, notifiedOn, paymentAskedOn };
            const lines = dateLines(
              { ...facts, quoteSignedOn: null, firstInvoiceOn: null } as unknown as RoofFacts,
              '2027-01-01',
            ).flatMap(({ note, date }) =>
              note in STEPS ? [{ step: STEPS[note as keyof typeof STEPS], lastOn: date }] : [],
            );
            const next = nextRoofStep(facts);
            seen.add(next?.step);
            // The page lists every open step; the reminder names the first.
            if (lines.length === 0) expect(next, JSON.stringify(facts)).toBeNull();
            else {
              expect(lines, JSON.stringify(facts)).toContainEqual(next);
              expect(lines.every(({ lastOn }) => lastOn >= (next?.lastOn ?? ''))).toBe(true);
            }
          }
    expect(seen).toEqual(new Set(['activate', 'notify', 'ask', undefined]));
  });

  it('are named from 60 days before until 30 days after', () => {
    const facts = { ...none, activationOn: '2027-01-10', serviceOn: '2027-03-15' };
    const named = (today: string) => roofStepDue(facts, today)?.lastOn ?? null;
    expect(named('2027-04-15')).toBeNull();
    expect(named('2027-04-16')).toBe('2027-06-15');
    expect(named('2027-07-15')).toBe('2027-06-15');
    expect(named('2027-07-16')).toBeNull();
  });

  it('are not named for a building without a right to it', () => {
    const facts = { ...none, serviceOn: '2027-03-15' };
    const out = [{ home: true }, { heated: true }, { rebuilt: true }, { before2006: false }];
    for (const over of [...out, { activationOn: '2030-01-01' }])
      expect(nextRoofStep({ ...facts, ...over }), JSON.stringify(over)).toBeNull();
    expect(nextRoofStep({ ...facts, before2006: true, heated: false })).not.toBeNull();
  });
});
