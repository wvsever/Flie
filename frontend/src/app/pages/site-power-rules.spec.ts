import { claimLetter } from './site-power-claim-text';
import {
  claimPaidBy,
  claimWithoutDay,
  mayClaim,
  nextPowerCheck,
  powerDelay,
  powerLines,
} from './site-power-rules';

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

  it('offers the claim until its last day, and counts the sixty days to pay after it', () => {
    const late = { ...card, claimedOn: null };
    expect(mayClaim(late, 'flanders', '2027-04-08')).toBe(true);
    expect(mayClaim(late, 'flanders', '2027-04-09')).toBe(false);
    expect(mayClaim({ ...late, claimedOn: '2027-03-10' }, 'flanders', '2027-03-11')).toBe(false);
    // Not connected yet: the thirty days have not begun.
    expect(mayClaim({ ...late, connectedOn: null }, 'flanders', '2027-03-20')).toBe(false);
    expect(mayClaim(late, 'wallonia', '2027-03-20')).toBe(false);
    expect(claimPaidBy({ claimedOn: '2027-03-10' }, 'flanders')).toBe('2027-05-09');
    expect(claimPaidBy({ claimedOn: null }, 'flanders')).toBeNull();
    expect(claimPaidBy({ claimedOn: '2027-03-10' }, 'brussels')).toBeNull();
  });

  it('writes the claim with the number it must name, and without an amount', () => {
    const facts = { ...card, askedOn: null, reference: 'Q-1 (demo)' };
    const text = (over = {}) =>
      claimLetter(
        { ...facts, ...over },
        'Voorbeeldstraat 1, 9000 Gent',
        'Demo Construction',
        '2027-03-20',
      ).paragraphs.join('\n');
    expect(text()).toContain('Nummer van de aanvaarde offerte of de factuur: Q-1 (demo)');
    expect(text()).toContain('Afgesproken dag: 1 maart 2027');
    expect(text()).toContain('Aangesloten op: 9 maart 2027');
    expect(text()).not.toMatch(/euro|€|Aangevraagd op/);
    expect(text({ reference: null, kind: null })).toContain('factuur: [aan te vullen]');
  });

  it('tells the Overview of a claim until its last day, and of a check from thirty days before', () => {
    const late = { ...card, claimedOn: null, checkedOn: null, endedOn: '2027-03-15' };
    const claim = { asked: 'claim', day: '2027-04-08', days: 8 };
    expect(powerLines(late, 'flanders', '2027-04-08')).toEqual([claim]);
    expect(powerLines(late, 'flanders', '2027-04-09')).toEqual([]);
    expect(powerLines(late, null, '2027-04-08')).toEqual([]);
    const checked = { ...late, checkedOn: '2027-02-26', endedOn: null, claimedOn: '2027-03-10' };
    const said = (today: string) => powerLines(checked, 'wallonia', today);
    expect(said('2028-01-26')).toEqual([]);
    expect(said('2028-01-27')).toEqual([{ asked: 'check', day: '2028-02-26' }]);
    expect(said('2028-02-26')).toEqual([{ asked: 'check', day: '2028-02-26' }]);
    expect(said('2028-02-27')).toEqual([{ asked: 'checkPast', day: '2028-02-26' }]);
    expect(powerLines({ ...checked, endedOn: '2028-02-01' }, null, '2028-03-01')).toEqual([]);
  });

  it('asks the next check a year later', () => {
    expect(nextPowerCheck('2027-02-26')).toBe('2028-02-26');
  });
});
