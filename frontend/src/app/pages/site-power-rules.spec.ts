import { claimWithoutDay, nextPowerCheck, powerDelay } from './site-power-rules';

// BC112, ADR 0247: the examples of the ticket.
describe('site power', () => {
  const card = { kind: 'temporary', promisedOn: '2027-03-01', connectedOn: '2027-03-09' } as const;

  it('counts the days late in Flanders, the last day to claim and the amount', () => {
    expect(powerDelay(card, 'flanders', '2027-03-20')).toEqual({
      days: 8,
      claimBy: '2027-04-08',
      perDay: 50,
    });
    expect(powerDelay({ ...card, kind: null }, 'flanders', '2027-03-20')?.perDay).toBeNull();
    expect(powerDelay({ ...card, connectedOn: null }, 'flanders', '2027-03-04')).toMatchObject({
      days: 3,
      claimBy: null,
    });
  });

  it('says nothing on time, without an agreed day, or in another region', () => {
    expect(powerDelay({ ...card, connectedOn: '2027-03-01' }, 'flanders', '2027-04-01')).toBeNull();
    expect(powerDelay({ ...card, promisedOn: null }, 'flanders', '2027-04-01')).toBeNull();
    expect(powerDelay(card, 'wallonia', '2027-04-01')).toBeNull();
    expect(powerDelay(card, 'brussels', '2027-04-01')).toBeNull();
    expect(powerDelay(card, null, '2027-04-01')).toBeNull();
  });

  it('names the last day to claim when the agreed day is not filled in', () => {
    const open = { promisedOn: null, connectedOn: '2027-03-09', claimedOn: null };
    expect(claimWithoutDay(open, 'flanders')).toBe('2027-04-08');
    expect(claimWithoutDay({ ...open, promisedOn: '2027-03-09' }, 'flanders')).toBeNull();
    expect(claimWithoutDay({ ...open, claimedOn: '2027-03-10' }, 'flanders')).toBeNull();
    expect(claimWithoutDay(open, 'brussels')).toBeNull();
  });

  it('asks the next check a year later', () => {
    expect(nextPowerCheck('2027-02-26')).toBe('2028-02-26');
  });
});
