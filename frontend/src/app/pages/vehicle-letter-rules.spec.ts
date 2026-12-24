import {
  letterDays,
  letterReminder,
  runsFromNotification,
  usualDriverAnswers,
  type DueLetter,
} from './vehicle-letter-rules';

// BC60, ADR 0128; synthetic letters. The ticket's example: sent 10 November, received 14 November.
const letter = (over: Partial<DueLetter> = {}): DueLetter => ({
  id: 'l1',
  vehicleId: 'v1',
  factsOn: '2026-11-03',
  sender: 'federal',
  holder: 'company',
  sentOn: '2026-11-10',
  receivedOn: '2026-11-14',
  notifiedOn: '2026-11-13',
  outcome: 'open',
  ...over,
});

describe('letterDays', () => {
  it('counts each period from the day its text names', () => {
    const answerBy = (over: Partial<DueLetter>) => letterDays(letter(over)).answerBy;
    expect(answerBy({})).toBe('2026-11-25');
    // A Sunday: no rule read moves it.
    expect(answerBy({ sender: 'wallonia' })).toBe('2026-11-29');
    expect(answerBy({ sender: 'flemish-zone' })).toBe('2026-12-13');
    expect(answerBy({ sender: 'flemish-municipal', holder: 'own-name' })).toBe('2026-12-13');
    expect(answerBy({ sender: 'municipal-parking' })).toBe('2026-12-13');
    expect(answerBy({ sender: 'brussels-zone' })).toBe('2026-12-16');
  });

  it('shows the Brussels payment day beside the objection, also over the end of February', () => {
    expect(letterDays(letter({ sender: 'brussels-zone' })).payBy).toBe('2027-01-16');
    expect(letterDays(letter({ sender: 'brussels-zone', sentOn: '2026-12-24' })).payBy).toBe(
      '2027-02-27',
    );
    expect(letterDays(letter()).payBy).toBeNull();
  });

  it('names the day that is missing', () => {
    expect(letterDays(letter({ sentOn: null })).missing).toBe('sentOn');
    expect(letterDays(letter({ sender: 'wallonia', receivedOn: null })).missing).toBe('receivedOn');
    expect(letterDays(letter({ sender: 'flemish-zone', notifiedOn: null })).missing).toBe(
      'notifiedOn',
    );
  });

  // Road Traffic Act, arts. 29quater, § 2, 4° and 67ter: the fine is for a natural person.
  it('gives a company fifteen days from sending for a Flemish municipality’s letter', () => {
    for (const holder of ['company', 'lessor'] as const) {
      const asked = letter({ sender: 'flemish-municipal', holder });
      expect(letterDays(asked).answerBy).toBe('2026-11-25');
      expect(letterDays({ ...asked, sentOn: null }).missing).toBe('sentOn');
      expect(runsFromNotification(asked)).toBe(false);
    }
    expect(runsFromNotification({ sender: 'flemish-municipal', holder: 'own-name' })).toBe(true);
  });

  it('names a registered usual driver only where art. 67ter applies', () => {
    expect(usualDriverAnswers(letter())).toBe(true);
    expect(usualDriverAnswers(letter({ sender: 'flemish-municipal' }))).toBe(true);
    expect(usualDriverAnswers(letter({ holder: 'own-name' }))).toBe(false);
    expect(usualDriverAnswers(letter({ sender: 'wallonia' }))).toBe(false);
  });

  it('gives no day where no rule was read, or for a plate in a person’s own name', () => {
    const none = { answerBy: null, missing: null, payBy: null };
    expect(letterDays(letter({ sender: 'parking-charge' }))).toEqual(none);
    expect(letterDays(letter({ sender: 'other' }))).toEqual(none);
    expect(letterDays(letter({ holder: 'own-name' }))).toEqual(none);
    expect(letterDays(letter({ holder: 'own-name', sender: 'wallonia' }))).toEqual(none);
    expect(letterDays(letter({ holder: 'lessor' })).answerBy).toBe('2026-11-25');
  });
});

describe('letterReminder', () => {
  it('reminds of an open letter, before and after its last day', () => {
    expect(letterReminder(letter(), '2026-11-25')).toEqual({ kind: 'Answer', date: '2026-11-25' });
    expect(letterReminder(letter(), '2026-11-26')?.kind).toBe('Passed');
    expect(letterReminder(letter({ sender: 'other' }), '2026-11-26')?.kind).toBe('NoDate');
  });

  it('keeps reminding of a payment while an objection runs, and of nothing else', () => {
    const contested = letter({ sender: 'brussels-zone', outcome: 'contested' });
    expect(letterReminder(contested, '2027-01-16')).toEqual({ kind: 'Pay', date: '2027-01-16' });
    expect(letterReminder(contested, '2027-01-17')).toBeNull();
    expect(letterReminder(letter({ outcome: 'contested' }), '2026-11-20')).toBeNull();
  });
});
