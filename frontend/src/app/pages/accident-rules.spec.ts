import { declareBy } from './accident-rules';

describe('declareBy', () => {
  const accident = {
    handling: 'undecided',
    happenedOn: '2027-01-11',
    worsenedOn: null,
    declaredOn: null,
  } as const;
  it('counts eight days from the day after the accident', () => {
    expect(declareBy(accident)).toBe('2027-01-19');
    expect(declareBy({ ...accident, handling: 'declare' })).toBe('2027-01-19');
  });
  it('counts from the day the office learned that first aid was not enough', () => {
    expect(declareBy({ ...accident, handling: 'declare', worsenedOn: '2027-01-28' })).toBe(
      '2027-02-05',
    );
  });
  it('names no day once declared or for first aid only', () => {
    expect(declareBy({ ...accident, handling: 'first-aid' })).toBeNull();
    expect(declareBy({ ...accident, handling: 'declare', declaredOn: '2027-01-12' })).toBeNull();
  });
});
