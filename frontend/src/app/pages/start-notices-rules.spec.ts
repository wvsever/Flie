import { conditionQuestions, startNotices, type ComingStart } from './start-notices-rules';
import type { SitePermit } from './site-permit-rules';

const permit = (over: Partial<SitePermit> = {}): SitePermit => ({
  id: 'p1',
  worksiteId: 's1',
  kind: 'other',
  label: 'Planning permit',
  authority: null,
  reference: null,
  validFrom: '2026-01-01',
  validUntil: '2027-12-31',
  conditions: null,
  noticePostedOn: null,
  startLetterSentOn: null,
  mustStartBy: null,
  gipodReference: null,
  gipodRequestedOn: null,
  gipodEnteredOn: null,
  hasFile: false,
  version: 1,
  ...over,
});

const start = (
  region: ComingStart['region'],
  permits: readonly SitePermit[],
  firstOn = '2027-02-01',
): ComingStart => ({ worksiteId: 's1', worksiteLabel: 'Mill Road', region, firstOn, permits });

const lines = (starts: readonly ComingStart[], today = '2027-01-10') =>
  startNotices(starts, today).map((notice) => [notice.rule, notice.dueBy, notice.state]);

describe('startNotices', () => {
  it('counts the Walloon letter fifteen days back and the notice to the day before', () => {
    expect(lines([start('wallonia', [permit()])])).toEqual([
      ['wallonia-letter', '2027-01-17', 'due'],
      ['wallonia-notice', '2027-01-31', 'due'],
    ]);
  });

  it('counts both Brussels notices eight days back, late from the day after', () => {
    const starts = [start('brussels', [permit()])];
    expect(lines(starts, '2027-01-24').map(([, due, state]) => [due, state])).toEqual([
      ['2027-01-24', 'due'],
      ['2027-01-24', 'due'],
    ]);
    expect(lines(starts, '2027-01-25').map(([, , state]) => state)).toEqual(['late', 'late']);
  });

  it('asks for GIPOD four weeks before, for works that close a street or already name GIPOD', () => {
    const gipod = [['gipod-entered', '2027-01-04', 'late']];
    const road = { label: null } as const;
    expect(lines([start('flanders', [permit({ kind: 'signalling', ...road })])])).toEqual(gipod);
    expect(
      lines([start('flanders', [permit({ kind: 'crane', gipodReference: 'G-1', ...road })])]),
    ).toEqual(gipod);
    for (const other of [permit({ kind: 'crane', ...road }), permit()])
      expect(lines([start('flanders', [other])])).toEqual([]);
    expect(lines([start('brussels', [permit({ kind: 'signalling', ...road })])])).toEqual([]);
  });

  it('puts what is done last, and leaves out a permit that ended before the start', () => {
    expect(
      lines([start('wallonia', [permit({ startLetterSentOn: '2027-01-05' })])]).map(
        ([rule, , state]) => [rule, state],
      ),
    ).toEqual([
      ['wallonia-notice', 'due'],
      ['wallonia-letter', 'done'],
    ]);
    expect(lines([start('wallonia', [permit({ validUntil: '2027-01-31' })])])).toEqual([]);
  });

  it('moves with the plan', () => {
    expect(lines([start('wallonia', [permit()], '2027-02-08')])[0]?.[1]).toBe('2027-01-24');
  });
});

describe('conditionQuestions', () => {
  const site = start('flanders', []);
  it('asks nothing while the company does not record the state of the street', () => {
    expect(conditionQuestions([site])).toEqual([]);
  });

  it('asks for photos from before the work and for notices not sent', () => {
    const asks = (beforeOn: string | null, accessToSend: number) =>
      conditionQuestions([{ ...site, condition: { beforeOn, accessToSend } }]).map((q) => q.ask);
    expect(asks(null, 1)).toEqual(['photos', 'access']);
    expect(asks('2027-01-20', 0)).toEqual([]);
  });
});
