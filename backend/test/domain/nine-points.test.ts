import { describe, expect, it } from 'vitest';
import { NINE_POINTS_QUESTIONS, readNinePoints, RENTED_MAX } from '../../src/domain/nine-points';

const TODAY = '2026-12-28';
const ID = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const OTHER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const first = { through: 'self', ownEmployee: 'no', family: 'no', sector: 'yes' };
const read = (over: object) =>
  readNinePoints(
    {
      workerId: ID,
      engagementId: ID,
      answeredOn: TODAY,
      startsOn: '2026-03-01',
      first,
      answers: { d: 'yes' },
      rented: [],
      ...over,
    },
    TODAY,
  );
const problem = (over: object) => {
  const { field, reason } = read(over) as { field?: string; reason?: string };
  return [field, reason];
};

describe('the answers of the nine points (BC85, ADR 0212)', () => {
  it('keeps an answer for every question; one left out is not known', () => {
    const result = read({ rented: [ID, OTHER, ID] });
    if (!result.ok) throw new Error(result.reason);
    expect(Object.keys(result.fields.answers)).toEqual([...NINE_POINTS_QUESTIONS]);
    expect(result.fields.answers).toMatchObject({ aCompany: 'unknown', d: 'yes', i: 'unknown' });
    expect(result.fields.first).toEqual(first);
    expect(result.fields.rented).toEqual([OTHER, ID]);
  });

  it('refuses an employee of the other company, who gets no sheet', () => {
    expect(problem({ first: { ...first, through: 'employee' } })).toEqual(['first', 'unknown']);
  });

  it('refuses other answers, other questions and free text', () => {
    expect(problem({ answers: { d: 'maybe' } })).toEqual(['answers', 'unknown']);
    expect(problem({ answers: { note: 'yes' } })).toEqual(['answers', 'unknown']);
    expect(problem({ first: { ...first, note: 'free text' } })).toEqual(['first', 'unknown']);
    expect(problem({ first: { ...first, family: 'cousin' } })).toEqual(['first', 'unknown']);
    expect(problem({ first: null })).toEqual(['first', 'required']);
    expect(problem({ answers: [] })).toEqual(['answers', 'required']);
  });

  it('asks for both days and refuses answers of a day to come', () => {
    expect(problem({ answeredOn: '2026-12-29' })).toEqual(['answeredOn', 'not-after-today']);
    expect(problem({ answeredOn: null })).toEqual(['answeredOn', 'required']);
    expect(problem({ startsOn: '' })).toEqual(['startsOn', 'required']);
    expect(problem({ startsOn: '1 March' })).toEqual(['startsOn', 'date']);
  });

  it('takes ids of rented things only, and not without end', () => {
    expect(problem({ rented: ['Tile saw'] })).toEqual(['rented', 'uuid']);
    expect(problem({ rented: Array.from({ length: RENTED_MAX + 1 }, () => ID) })).toEqual([
      'rented',
      'length',
    ]);
  });
});
