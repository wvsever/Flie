import type { ChainParty } from '../api/models';
import {
  CATEGORY_CODES,
  classAdvice,
  classFor,
  classHeld,
  classNeeds,
  maxLevels,
  renewBy,
  renewSoon,
  simultaneousWorks,
  subcontractors,
  type CompanyRecognition,
} from './recognition-rules';

const TODAY = '2026-12-23';
const held = (
  category: string,
  recognitionClass: number,
  over: Partial<CompanyRecognition> = {},
): CompanyRecognition => ({
  id: category,
  category,
  recognitionClass,
  registerNumber: null,
  provisional: false,
  validUntil: null,
  ...over,
});
const contract = { category: 'D', estimatedValueCents: null, orderedOn: '2026-01-15' };

it('knows the decree’s codes once each, without P and T as such', () => {
  expect(CATEGORY_CODES).toHaveLength(78);
  expect(new Set(CATEGORY_CODES).size).toBe(78);
  expect(CATEGORY_CODES).not.toContain('P');
  expect(CATEGORY_CODES).not.toContain('T');
});

describe('the class a contract needs', () => {
  it('follows the highest amount of each class', () => {
    expect(classFor(16_200_000)).toBe(1);
    expect(classFor(16_200_001)).toBe(2);
    expect(classFor(40_000_000)).toBe(3);
    expect(classFor(639_600_000)).toBe(7);
    expect(classFor(639_600_001)).toBe(8);
  });

  it('asks class 3 for €400,000 in category D, and class 3 clears it', () => {
    expect(classAdvice(contract, 40_000_000, [held('D', 2)], TODAY)).toEqual({
      kind: 'not-covered',
      needed: 3,
      held: 2,
      amountCents: 40_000_000,
    });
    expect(classAdvice(contract, 40_000_000, [held('D', 3)], TODAY).kind).toBe('covered');
    expect(classAdvice(contract, 40_000_000, [], TODAY)).toMatchObject({ held: null });
  });

  it('needs none up to the threshold, which looks at the estimated value', () => {
    expect(classAdvice(contract, 7_500_000, [], TODAY).kind).toBe('below');
    expect(classAdvice({ ...contract, category: 'D13' }, 7_500_000, [], TODAY).kind).toBe(
      'not-covered',
    );
    expect(
      classAdvice({ ...contract, estimatedValueCents: 7_600_000 }, 7_400_000, [], TODAY),
    ).toMatchObject({ kind: 'not-covered', needed: 1 });
  });

  it('says what is missing instead of guessing', () => {
    expect(classAdvice({ ...contract, category: null }, 40_000_000, [], TODAY).kind).toBe(
      'no-category',
    );
    expect(classAdvice(contract, null, [], TODAY).kind).toBe('no-value');
    expect(classAdvice({ ...contract, orderedOn: '2024-05-31' }, 40_000_000, [], TODAY).kind).toBe(
      'older',
    );
  });
});

describe('what a class asks', () => {
  it('gives the figures of arts. 10 and 11, and none for the lowest class', () => {
    expect(classNeeds('D', 1)).toBeNull();
    expect(classNeeds('D', 3)).toEqual({
      equityCents: 8_500_000,
      turnoverCents: 75_000_000,
      referenceCents: [17_800_000, 11_000_000, 7_500_000, 5_500_000],
      workers: 5,
      managers: 1,
    });
    expect(classNeeds('D', 8)).toMatchObject({ equityCents: 180_000_000, workers: 83 });
  });

  it('asks 30% smaller works for a subcategory, and fewer workers for some', () => {
    expect(classNeeds('D13', 3)).toMatchObject({
      turnoverCents: 75_000_000,
      referenceCents: [12_460_000, 7_700_000, 5_250_000, 3_850_000],
      workers: 5,
    });
    expect(classNeeds('S1', 3)).toMatchObject({ workers: 4, managers: 1 });
  });
});

describe('the class held', () => {
  it('counts what one recognition brings for another, with fewer classes', () => {
    expect(classHeld([held('D', 5)], 'D1', TODAY)).toBe(5);
    expect(classHeld([held('D', 5)], 'E', TODAY)).toBe(2);
    expect(classHeld([held('D', 3)], 'E', TODAY)).toBeNull();
    expect(classHeld([held('D', 5)], 'D13', TODAY)).toBeNull();
    expect(classHeld([held('D', 5), held('E', 3)], 'E', TODAY)).toBe(3);
  });

  it('leaves out an ended one, and lets a provisional one bring nothing else', () => {
    expect(classHeld([held('D', 5, { validUntil: '2026-12-22' })], 'D', TODAY)).toBeNull();
    const provisional = held('D', 5, { provisional: true, validUntil: '2027-06-30' });
    expect(classHeld([provisional], 'D', TODAY)).toBe(5);
    expect(classHeld([provisional], 'D1', TODAY)).toBeNull();
  });

  it('reminds to extend a provisional one, asked three months before its end', () => {
    const one = held('D', 2, { provisional: true, validUntil: '2027-04-15' });
    expect(renewBy('2027-04-15')).toBe('2027-01-15');
    expect(renewBy('2027-05-31')).toBe('2027-02-28');
    expect(renewSoon(one, '2026-12-15')).toBe(false);
    expect(renewSoon(one, '2026-12-16')).toBe(true);
    expect(renewSoon({ ...one, provisional: false }, TODAY)).toBe(false);
  });
});

it('counts levels under the main contractor, three for a category and two for a subcategory', () => {
  const party = (id: string, role: ChainParty['role'], parentId: string | null): ChainParty => ({
    id,
    projectId: 'p1',
    parentId,
    role,
    name: id,
    companyNumber: null,
    ownCompany: false,
    contractValueExclVatCents: null,
    startsOn: null,
    endsOn: null,
    declarationStatus: null,
    declarationReference: null,
    declaredOn: null,
    declarationNote: null,
    instructionsClause: false,
    instructionsClauseOn: null,
    instructionsClauseReference: null,
    version: 1,
  });
  const lines = subcontractors([
    party('town', 'client', null),
    party('main', 'main-contractor', 'town'),
    party('third', 'subcontractor', 'second'),
    party('second', 'subcontractor', 'first'),
    party('first', 'subcontractor', 'main'),
    party('loose', 'subcontractor', null),
  ]);
  expect(lines.map((line) => [line.party.id, line.level, line.hiredBy])).toEqual([
    ['first', 1, 'main'],
    ['second', 2, 'first'],
    ['third', 3, 'second'],
    ['loose', null, null],
  ]);
  expect(maxLevels('D')).toBe(3);
  expect(maxLevels('D13')).toBe(2);
});

it('adds up the active projects against the limit of the class (art. 3, § 3)', () => {
  const project = (contractValueExclVatCents: number | null, state = 'active', id = 'p1') => ({
    id,
    state,
    contractValueExclVatCents,
  });
  const projects = [project(81_900_000), project(null), project(900_000_000, 'archived')];
  expect(simultaneousWorks(1, projects, [])).toEqual({
    maxCents: 81_900_000,
    totalCents: 81_900_000,
    counted: 1,
    withoutValue: 1,
    shared: 0,
    over: false,
  });
  expect(simultaneousWorks(1, [...projects, project(1)], [])?.over).toBe(true);
  // In a temporary partnership only the company's own share counts; an archived one still does not.
  const partnership = project(100_000_000, 'active', 'p2');
  const share = { projectId: 'p2', basisPoints: 3_333 };
  expect(simultaneousWorks(2, [project(81_900_000), partnership], [share])).toMatchObject({
    totalCents: 81_900_000 + 33_330_000,
    counted: 2,
    shared: 1,
  });
  expect(simultaneousWorks(2, [{ ...partnership, state: 'archived' }], [share])).toMatchObject({
    totalCents: 0,
    shared: 0,
  });
  expect(simultaneousWorks(8, projects, [])?.maxCents).toBe(31_200_000_000);
  expect(simultaneousWorks(9, projects, [])).toBeNull();
});
