import {
  ageInDays,
  counterpartyLines,
  counterpartyNamed,
  freshness,
  readCompanyNumber,
  type WithholdingCheck,
  type WithholdingListing,
} from './withholding-check-rules';

const NOW = new Date('2026-12-03T10:00:00Z');
const check = (overrides: Partial<WithholdingCheck>): WithholdingCheck => ({
  id: 'c1',
  companyNumber: '0876543270',
  counterpartyName: 'Roofing Example (synthetic)',
  checkedAt: '2026-12-01T09:00:00.000Z',
  outcome: 'no-obligation',
  evidenceReference: 'SYNTH-CHECK-0001',
  checkedBy: 'u1',
  checkedByName: 'Alex Admin (demo)',
  recordedAt: '2026-12-01T09:05:00.000Z',
  ...overrides,
});
const listing = (
  checks: WithholdingCheck[],
  counterparties: WithholdingListing['counterparties'] = [],
  staleAfterDays = 7,
): WithholdingListing => ({ checks, counterparties, staleAfterDays, settingsVersion: 0 });

describe('withholding check rules', () => {
  it('counts whole days since a check, never below zero', () => {
    expect(ageInDays('2026-12-03T09:00:00Z', NOW)).toBe(0);
    expect(ageInDays('2026-12-02T09:59:00Z', NOW)).toBe(1);
    expect(ageInDays('2026-11-23T10:00:00Z', NOW)).toBe(10);
    expect(ageInDays('2026-12-03T10:03:00Z', NOW)).toBe(0);
  });

  it('is unknown without a check, fresh within the period and stale after it', () => {
    expect(freshness(null, NOW, 7)).toBe('unknown');
    expect(freshness(check({ checkedAt: '2026-11-26T10:00:00Z' }), NOW, 7)).toBe('fresh');
    expect(freshness(check({ checkedAt: '2026-11-26T09:59:00Z' }), NOW, 7)).toBe('stale');
    // The period is the company's setting.
    expect(freshness(check({ checkedAt: '2026-11-26T09:59:00Z' }), NOW, 30)).toBe('fresh');
  });

  it('shows every hired company, unknown first, with the latest check by when it was made', () => {
    const lines = counterpartyLines(
      listing(
        [
          check({ id: 'old', checkedAt: '2026-11-01T09:00:00Z', outcome: 'obligation' }),
          check({ id: 'new', checkedAt: '2026-12-02T09:00:00Z' }),
          check({
            id: 'other',
            companyNumber: '0417497106',
            counterpartyName: 'Facades Example (synthetic)',
            checkedAt: '2026-11-01T09:00:00Z',
            outcome: 'obligation',
          }),
        ],
        [
          { companyNumber: '0876543270', name: 'Roofing Example (synthetic)' },
          { companyNumber: '0102030439', name: 'Electrics Example (synthetic)' },
        ],
      ),
      NOW,
    );
    expect(lines.map((line) => [line.name, line.freshness, line.latest?.id ?? null])).toEqual([
      ['Electrics Example (synthetic)', 'unknown', null],
      ['Facades Example (synthetic)', 'stale', 'other'],
      ['Roofing Example (synthetic)', 'fresh', 'new'],
    ]);
    expect(lines[0]?.ageDays).toBeNull();
    expect(lines[2]?.ageDays).toBe(1);
  });

  it('reads a company number as typed, with the mod-97 check', () => {
    expect(readCompanyNumber('BE 0876.543.270')).toBe('0876543270');
    expect(readCompanyNumber('0876543271')).toBeNull();
    expect(readCompanyNumber('123')).toBeNull();
  });
});

describe('counterpartyNamed', () => {
  const companies = [
    { companyNumber: '0876543270', name: 'Dakwerken Voorbeeld (synthetisch)' },
    { companyNumber: '0102030439', name: 'Électricité Exemple' },
    { companyNumber: '0417497106', name: 'Twice' },
    { companyNumber: '0123456749', name: 'twice' },
  ];
  it('matches a name ignoring case, accents and spacing, and only one company', () => {
    expect(
      counterpartyNamed(' dakwerken  voorbeeld (synthetisch) ', companies)?.companyNumber,
    ).toBe('0876543270');
    expect(counterpartyNamed('Electricite exemple', companies)?.companyNumber).toBe('0102030439');
    expect(counterpartyNamed('Twice', companies)).toBeNull();
    expect(counterpartyNamed('', companies)).toBeNull();
    expect(counterpartyNamed('Other', companies)).toBeNull();
  });
});
