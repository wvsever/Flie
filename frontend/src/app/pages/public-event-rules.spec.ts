import { letterOf } from './public-event-letter';
import { endsOn, eventState, figuresBy, sendBy, type PublicEvent } from './public-event-rules';

// BC43, ADR 0097: royal decree of 14 January 2013, arts. 38/14 to 38/16, 44, 80 and 83.
const ZONE = 'Europe/Brussels';
const event = (over: Partial<PublicEvent>): PublicEvent => ({
  id: 'e1',
  projectId: 'p1',
  kind: 'circumstance',
  occurredOn: '2026-09-01',
  occurredAt: null,
  description: 'Old foundation in the trench (synthetic)',
  effect: null,
  answerBy: null,
  sentOn: null,
  figuresSentOn: null,
  siteLabel: null,
  version: 1,
  ...over,
});

describe('public event periods', () => {
  it('gives thirty days to report, fifteen to answer or remark, or the authority’s own day', () => {
    expect(sendBy(event({}), ZONE)).toEqual({ day: '2026-10-01', time: null });
    expect(sendBy(event({ kind: 'failure-record' }), ZONE).day).toBe('2026-09-16');
    expect(sendBy(event({ kind: 'failure-record', answerBy: '2026-09-08' }), ZONE).day).toBe(
      '2026-09-08',
    );
    expect(sendBy(event({ kind: 'diary-entry' }), ZONE).day).toBe('2026-09-16');
  });

  it('counts 48 hours for an oral order, also when the clock changes', () => {
    const order = (occurredOn: string, occurredAt: string | null) =>
      sendBy(event({ kind: 'oral-order', occurredOn, occurredAt }), ZONE);
    // The ticket's example: Tuesday at ten, so Thursday at ten.
    expect(order('2026-09-01', '10:00')).toEqual({ day: '2026-09-03', time: '10:00' });
    // The clock goes back on 25 October 2026 and forward on 28 March 2027.
    expect(order('2026-10-24', '10:00')).toEqual({ day: '2026-10-26', time: '09:00' });
    expect(order('2027-03-27', '10:00')).toEqual({ day: '2027-03-29', time: '11:00' });
    // Without an hour, the earliest reading.
    expect(order('2026-09-01', null)).toEqual({ day: '2026-09-02', time: null });
  });

  it('tells an open period from one that ended, and a letter sent in time from a late one', () => {
    const at = (iso: string, over: Partial<PublicEvent> = {}) =>
      eventState(event(over), ZONE, Date.parse(iso));
    expect(at('2026-10-01T21:00:00Z')).toBe('open');
    expect(at('2026-10-01T22:30:00Z')).toBe('passed');
    const order = { kind: 'oral-order', occurredAt: '10:00' } as const;
    expect(at('2026-09-03T08:00:00Z', order)).toBe('open');
    expect(at('2026-09-03T08:01:00Z', order)).toBe('passed');
    expect(at('2026-12-01T08:00:00Z', { sentOn: '2026-10-01' })).toBe('sent');
    expect(at('2026-12-01T08:00:00Z', { sentOn: '2026-10-02' })).toBe('sent-late');
  });

  it('has a period that ends in a weekend run on to the next working day, not the 48 hours', () => {
    const state = (over: Partial<PublicEvent>, iso: string) =>
      eventState(event(over), ZONE, Date.parse(iso));
    // Thirty days after Thursday 1 October 2026 is Saturday 31 October.
    const saturday = { occurredOn: '2026-10-01' };
    expect(sendBy(event(saturday), ZONE).day).toBe('2026-10-31');
    expect(endsOn(event(saturday), ZONE)).toBe('2026-11-02');
    expect(state(saturday, '2026-11-02T12:00:00Z')).toBe('open');
    expect(state(saturday, '2026-11-03T12:00:00Z')).toBe('passed');
    expect(state({ ...saturday, sentOn: '2026-11-02' }, '2026-12-01T12:00:00Z')).toBe('sent');
    expect(state({ ...saturday, sentOn: '2026-11-03' }, '2026-12-01T12:00:00Z')).toBe('sent-late');
    const order = { kind: 'oral-order', occurredOn: '2026-10-09', occurredAt: '10:00' } as const;
    expect(state(order, '2026-10-12T07:00:00Z')).toBe('passed');
    const own = { kind: 'failure-record', ...saturday, answerBy: '2026-10-10' } as const;
    expect(endsOn(event(own), ZONE)).toBe('2026-10-10');
  });

  it('gives ninety days for the figures after the acceptance, or after the warranty', () => {
    const contract = { completedOn: null, provisionalOn: '2026-10-01', warrantyMonths: 12 };
    expect(figuresBy(event({}), contract)).toEqual({ day: '2026-12-30', after: 'acceptance' });
    expect(figuresBy(event({ occurredOn: '2027-02-01' }), contract)).toEqual({
      day: '2027-12-30',
      after: 'warranty',
    });
    expect(figuresBy(event({}), { ...contract, provisionalOn: null })).toEqual({
      day: null,
      after: 'acceptance',
    });
    expect(figuresBy(event({ kind: 'diary-entry' }), contract)).toBeNull();
  });

  it('drafts the letter in its language, and asks for the effect that is missing', () => {
    const facts = {
      company: 'Flie Demo',
      authority: 'Town (synthetic)',
      reference: 'SYNTH-1',
      project: 'Town hall',
      kind: 'circumstance',
      day: '1 september 2026',
      time: null,
      description: 'Oude fundering in de sleuf',
      effect: null,
    } as const;
    const letter = letterOf(facts, 'nl');
    expect(letter.subject).toContain('38/14');
    expect(letter.paragraphs).toContain('Opdracht: Town hall, SYNTH-1');
    expect(letter.paragraphs.join(' ')).toContain('[aan te vullen');
    const order = letterOf({ ...facts, kind: 'oral-order', time: '10:00' }, 'fr');
    expect(order.paragraphs.join(' ')).toContain('Le 1 september 2026 à 10:00');
    expect(order.paragraphs).toContain('À l’attention du fonctionnaire dirigeant : [à compléter]');
    expect(letter.paragraphs.join(' ')).not.toContain('leidend ambtenaar');
  });
});
