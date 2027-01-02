import type { DossierDocument, Engagement } from '../api/models';
import {
  adviserQuestions,
  currentEngagement,
  dossierEngagement,
  limosaAtMostUntil,
  longPosting,
  reminderCounts,
  renewPermitBy,
  validity,
} from './dossier-rules';

const TODAY = '2026-12-03';
const document = (over: Partial<DossierDocument>): DossierDocument => ({
  id: crypto.randomUUID(),
  workerId: 'w1',
  employerId: null,
  kind: 'a1',
  label: null,
  reference: null,
  issuingCountry: 'PL',
  validFrom: '2026-10-01',
  validUntil: null,
  note: null,
  checkedOn: null,
  checkedBy: null,
  withdrawnOn: null,
  version: 1,
  ...over,
});

describe('the dossier on the page', () => {
  it('reads each document as valid, ending within 30 days, ended or not yet valid', () => {
    expect(validity(document({}), TODAY)).toBe('valid');
    expect(validity(document({ validUntil: '2027-01-02' }), TODAY)).toBe('ending');
    expect(validity(document({ validUntil: '2027-01-03' }), TODAY)).toBe('valid');
    expect(validity(document({ validUntil: TODAY }), TODAY)).toBe('ending');
    expect(validity(document({ validUntil: '2026-12-02' }), TODAY)).toBe('ended');
    expect(validity(document({ validFrom: '2026-12-04' }), TODAY)).toBe('future');
  });

  it('asks the adviser only about a posted worker with no current Limosa or A1', () => {
    const a1 = document({ validUntil: '2026-12-20' });
    expect(adviserQuestions('posted', [a1], TODAY)).toEqual(['limosa']);
    expect(adviserQuestions('posted', [document({ validUntil: '2026-11-30' })], TODAY)).toEqual([
      'limosa',
      'a1',
    ]);
    expect(adviserQuestions('domestic', [], TODAY)).toEqual([]);
    expect(adviserQuestions('unknown', [], TODAY)).toEqual([]);
    expect(adviserQuestions('exempt', [], TODAY)).toEqual([]);
  });

  it('takes a seen Limosa receipt as an answer until a recorded declaration has ended since', () => {
    const limosa = (validUntil: string) => document({ kind: 'limosa', validUntil });
    expect(adviserQuestions('posted', [], TODAY, '2026-10-01')).toEqual(['a1']);
    expect(adviserQuestions('posted', [], TODAY, null)).toEqual(['limosa', 'a1']);
    // The receipt was seen before the recorded declaration ended: a new one is needed.
    expect(adviserQuestions('posted', [limosa('2026-11-30')], TODAY, '2026-10-01')).toEqual([
      'limosa',
      'a1',
    ]);
    // A receipt seen after the old declaration ended is the new one.
    expect(adviserQuestions('posted', [limosa('2026-11-30')], TODAY, '2026-12-01')).toEqual(['a1']);
  });

  it('counts what ends soon and what has ended', () => {
    expect(
      reminderCounts(
        [
          document({ validUntil: '2026-12-10' }),
          document({ validUntil: '2026-11-10' }),
          document({}),
        ],
        TODAY,
      ),
    ).toEqual({ ending: 1, ended: 1 });
  });

  it('finds the engagement that covers today', () => {
    const engagement = (startsOn: string, endsOn: string | null): Engagement => ({
      id: startsOn,
      workerId: 'w1',
      employerId: 'e1',
      startsOn,
      endsOn,
      postingStatus: 'unknown',
      postingNote: null,
      version: 1,
    });
    expect(
      currentEngagement(
        [engagement('2026-01-01', '2026-06-30'), engagement('2026-07-01', null)],
        TODAY,
      )?.id,
    ).toBe('2026-07-01');
    expect(currentEngagement([engagement('2026-01-01', '2026-06-30')], TODAY)).toBeNull();
  });
});

describe('longPosting (BC36)', () => {
  const posted = {
    startsOn: '2026-01-15',
    endsOn: null as string | null,
    postingStatus: 'posted' as const,
  };
  it('names twelve and eighteen months from 90 days before', () => {
    const days = { noticeUntil: '2027-01-14', after12: '2027-01-15', after18: '2027-07-15' };
    expect(longPosting(posted, '2026-10-16')).toBeNull();
    expect(longPosting(posted, '2026-10-17')).toEqual(days);
    expect(longPosting(posted, '2027-09-01')).toEqual(days);
  });
  it('stays silent for a posting that ends in time, or no posting', () => {
    expect(longPosting({ ...posted, endsOn: '2027-01-14' }, '2027-01-02')).toBeNull();
    expect(longPosting({ ...posted, endsOn: '2027-01-15' }, '2027-01-02')).not.toBeNull();
    expect(longPosting({ ...posted, postingStatus: 'unknown' }, '2027-09-01')).toBeNull();
  });
});

describe('dossierEngagement', () => {
  const engagement = (startsOn: string, endsOn: string | null = null) => ({ startsOn, endsOn });
  it('warns 120 days ahead for a work permit, and counts back two months for its renewal', () => {
    const permit = document({ kind: 'work-permit', validUntil: '2027-04-02' });
    expect(validity(permit, TODAY)).toBe('ending');
    expect(validity({ ...permit, validUntil: '2027-04-03' }, TODAY)).toBe('valid');
    expect(renewPermitBy(permit)).toBe('2027-02-02');
    expect(renewPermitBy({ ...permit, validUntil: '2027-04-30' })).toBe('2027-02-28');
    expect(renewPermitBy({ ...permit, validUntil: null })).toBeNull();
    expect(renewPermitBy(document({ validUntil: '2027-04-02' }))).toBeNull();
  });

  it('names the latest last day of a Limosa declaration recorded for more than 24 months', () => {
    const limosa = (validUntil: string | null) =>
      limosaAtMostUntil(document({ kind: 'limosa', validFrom: '2026-10-01', validUntil }));
    expect(limosa('2028-09-30')).toBeNull();
    expect(limosa('2028-10-01')).toBe('2028-09-30');
    expect(limosa(null)).toBe('2028-09-30');
    expect(limosaAtMostUntil(document({ validUntil: null }))).toBeNull();
  });

  it('lists the current engagement, or else the first starting within 30 days', () => {
    expect(dossierEngagement([engagement('2026-01-01')], TODAY)).toEqual({
      engagement: engagement('2026-01-01'),
      startsLater: false,
    });
    expect(dossierEngagement([engagement('2026-12-30'), engagement('2026-12-10')], TODAY)).toEqual({
      engagement: engagement('2026-12-10'),
      startsLater: true,
    });
    // 30 days ahead is still listed; 31 is not yet.
    expect(dossierEngagement([engagement('2027-01-02')], TODAY)?.startsLater).toBe(true);
    expect(dossierEngagement([engagement('2027-01-03')], TODAY)).toBeNull();
    expect(dossierEngagement([engagement('2026-01-01', '2026-06-30')], TODAY)).toBeNull();
  });
});
