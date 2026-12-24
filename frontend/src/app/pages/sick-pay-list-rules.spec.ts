import { firstSafeDay, nextStep, oneDayCount } from './sick-pay-list-rules';
import { refundDeadline } from './sick-pay-refund-rules';

// ADR 0141, on BC50's dates; synthetic data. 1 March 2027 is a Monday.
const claim = { workerId: 'an', firstDay: '2027-03-01', kind: 'certificate' as const };
const none = new Map<string, never>();

it('moves from sending to the confirmation, the refund and done', () => {
  const { safe, latest } = refundDeadline(claim.firstDay, claim.kind, none);
  expect([safe, latest]).toEqual(['2027-03-05', '2027-03-08']);
  expect(nextStep(claim, safe, none)).toMatchObject({ kind: 'send', over: null, safe, latest });
  expect(nextStep(claim, '2027-03-06', none)).toMatchObject({ over: 'safe' });
  expect(nextStep(claim, latest, none)).toMatchObject({ over: 'safe' });
  expect(nextStep(claim, '2027-03-09', none)).toMatchObject({ over: 'latest' });
  const sent = { ...claim, sentOn: '2027-03-03' };
  expect(nextStep(sent, '2027-05-01', none)).toEqual({ kind: 'confirm' });
  const confirmed = { ...sent, confirmedOn: '2027-03-04' };
  expect(nextStep(confirmed, '2027-05-01', none)).toEqual({ kind: 'refund' });
  expect(nextStep({ ...claim, outcome: 'not-asked' }, '2027-05-01', none)).toEqual({
    kind: 'done',
  });
});

it('counts one worker’s days without a certificate in a calendar year', () => {
  const day = { workerId: 'an', firstDay: '2027-02-01', kind: 'one-day' as const };
  const list = [
    day,
    { ...day, firstDay: '2027-11-02' },
    { ...day, firstDay: '2026-11-02' },
    { ...day, workerId: 'bo' },
    claim,
  ];
  expect(oneDayCount(list, 'an', '2027')).toBe(2);
});

it('finds the first safe day among the certificates, over a public holiday', () => {
  const later = { ...claim, firstDay: '2027-03-26' };
  expect(firstSafeDay([later, claim])).toBe('2027-03-05');
  // Counted: 26, 27, 30 and 31 March and 1 April; Sunday and Easter Monday, 29 March, are not.
  expect(firstSafeDay([later])).toBe('2027-04-01');
  expect(firstSafeDay([])).toBeNull();
});
