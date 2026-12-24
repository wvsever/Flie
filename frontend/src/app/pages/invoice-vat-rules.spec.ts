import type { TaxCode, VatTreatment } from '../api/models';
import {
  confirmedEarlier,
  knownAnswers,
  occupationYear,
  suggestVat,
  VAT_CUSTOMERS,
  VAT_JOBS,
  VAT_WORKS,
  vatCodes,
  type VatAnswers,
  type VatWork,
} from './invoice-vat-rules';

// BC10, ADR 0165: royal decree no. 1, art. 20; royal decree no. 20, headings XXXI and XXXVII, and
// art. 1quater/1.
const HOME: VatAnswers = {
  customer: 'end-user',
  job: 'existing-home',
  use: 'private',
  occupiedIn: 1990,
};
const answer = (over: Partial<VatAnswers>, work: VatWork | null = 'works', year = 2026) => {
  const { treatment, reason } = suggestVat({ ...HOME, ...over }, work, year);
  return [treatment, reason];
};

describe('suggestVat', () => {
  it('puts the reverse charge before every rate, except for what is no work on a building', () => {
    for (const job of VAT_JOBS)
      for (const work of VAT_WORKS)
        expect(answer({ customer: 'returns', job }, work)[0]).toBe(
          work === 'not-works' ? 'normal' : 'reverse-charge',
        );
    // Nothing about the building is asked then.
    expect(answer({ customer: 'returns', job: null, use: null, occupiedIn: null })).toEqual([
      'reverse-charge',
      'reverse-charge',
    ]);
  });

  it('keeps what the reduced rates leave out at the normal rate, except where rules were not read', () => {
    for (const job of VAT_JOBS) {
      expect(answer({ job }, 'cleaning')).toEqual(['normal', 'cleaning']);
      for (const work of ['fossil-heating', 'outside', 'business-rooms'] as const)
        expect(answer({ job }, work)).toEqual(
          job === 'special' ? [null, 'special'] : ['normal', work],
        );
    }
  });

  it('covers demolition only as part of a declared rebuild', () => {
    expect(answer({}, 'demolition')).toEqual(['normal', 'demolition']);
    expect(answer({ job: 'rebuild' }, 'demolition')).toEqual(['rebuild', 'rebuild']);
  });

  it('counts whole calendar years to ten, by the year of the invoice', () => {
    expect(answer({ occupiedIn: 2016 })).toEqual(['renovation', 'renovation']);
    expect(answer({ occupiedIn: 2017 })).toEqual(['normal', 'young-home']);
    expect(answer({ occupiedIn: 2017 }, 'works', 2027)).toEqual(['renovation', 'renovation']);
  });

  it('splits a home with a business, unless the line is for the private part', () => {
    expect(answer({ use: 'mixed' })).toEqual([null, 'split']);
    expect(answer({ use: 'mixed' }, 'heat-pump')).toEqual([null, 'split']);
    expect(answer({ use: 'mixed' }, 'private-part')).toEqual(['renovation', 'renovation']);
    expect(answer({ use: null }, 'private-part')).toEqual(['renovation', 'renovation']);
  });

  it('gives a heat pump its own rate only from 2026 to 2030', () => {
    const young = { occupiedIn: 2020 };
    expect(answer(young, 'heat-pump')).toEqual(['heat-pump', 'heat-pump']);
    expect(answer({ job: 'new-home' }, 'heat-pump')).toEqual(['heat-pump', 'heat-pump-new-home']);
    expect(answer({ job: 'rebuild-undeclared' }, 'heat-pump')[0]).toBe('heat-pump');
    expect(answer({ job: 'new-home', use: null }, 'heat-pump')).toEqual([null, 'missing']);
    expect(answer({ job: 'new-home', use: 'mixed' }, 'heat-pump')).toEqual([null, 'split']);
    expect(answer({ job: 'other' }, 'heat-pump')).toEqual(['normal', 'job-other']);
    expect(answer({ occupiedIn: 2022 }, 'heat-pump', 2031)).toEqual(['normal', 'young-home']);
    expect(answer({ job: 'new-home' }, 'heat-pump', 2025)).toEqual(['normal', 'new-home']);
    // In an old home it is part of the renovation.
    expect(answer({}, 'heat-pump')).toEqual(['renovation', 'renovation']);
  });

  it('asks the declaration for a rebuild, and not who the customer is', () => {
    expect(answer({ job: 'rebuild' })).toEqual(['rebuild', 'rebuild']);
    expect(answer({ job: 'rebuild', customer: 'other' }, 'heat-pump')[0]).toBe('rebuild');
    expect(answer({ job: 'rebuild-undeclared' })).toEqual(['normal', 'new-home']);
  });

  it('suggests nothing while an answer is missing or the rules are not read', () => {
    expect(answer({}, null)).toEqual([null, 'missing']);
    expect(answer({ customer: null })).toEqual([null, 'missing']);
    expect(answer({ job: null })).toEqual([null, 'missing']);
    expect(answer({ use: null })).toEqual([null, 'missing']);
    expect(answer({ occupiedIn: null })).toEqual([null, 'missing']);
    for (const customer of VAT_CUSTOMERS.filter((each) => each !== 'returns'))
      expect(answer({ customer, job: 'special' })).toEqual([null, 'special']);
  });
});

describe('occupationYear', () => {
  it('takes a year up to that of the invoice', () => {
    expect(occupationYear(' 1998 ', 2026)).toBe(1998);
    expect(occupationYear('2027', 2026)).toBeNull();
    expect(occupationYear('98', 2026)).toBeNull();
  });
});

describe('confirmedEarlier', () => {
  it('compares calendar years where the company is', () => {
    const at = (confirmedAt: string) =>
      confirmedEarlier(
        { treatment: 'normal', rulesVersion: 1, confirmedAt },
        2027,
        'Europe/Brussels',
      );
    expect(at('2026-12-31T22:30:00Z')).toBe(true);
    // Already 2027 in Brussels.
    expect(at('2026-12-31T23:30:00Z')).toBe(false);
    expect(confirmedEarlier(null, 2027, 'Europe/Brussels')).toBe(false);
  });
});

describe('knownAnswers', () => {
  it('reads the customer and the building from lines confirmed before', () => {
    const vat = (treatment: VatTreatment) => ({
      vat: { treatment, rulesVersion: 1, confirmedAt: '2026-12-24T09:00:00Z' },
    });
    expect(knownAnswers([{ vat: null }, vat('renovation')])).toEqual({
      customer: 'end-user',
      job: 'existing-home',
    });
    expect(knownAnswers([vat('normal'), vat('reverse-charge')]).customer).toBe('returns');
    expect(knownAnswers([vat('normal')])).toEqual({ customer: null, job: null });
  });
});

describe('vatCodes', () => {
  const code = (label: string, rateBasisPoints: number, over: Partial<TaxCode> = {}): TaxCode => ({
    id: label,
    label,
    rateBasisPoints,
    invoiceNote: null,
    active: true,
    version: 1,
    ...over,
  });
  const labels = (treatment: VatTreatment, codes: TaxCode[]) => {
    const found = vatCodes(treatment, codes);
    return [found.first?.label ?? null, found.codes.map(({ label }) => label)];
  };

  it('puts the code that names the treatment first', () => {
    const codes = [code('6%', 600), code('6% afbraak', 600), code('6% renovatie', 600)];
    expect(labels('renovation', codes)).toEqual([
      '6% renovatie',
      ['6% renovatie', '6%', '6% afbraak'],
    ]);
    expect(labels('rebuild', codes)[0]).toBe('6% afbraak');
    expect(labels('heat-pump', codes)[0]).toBe('6%');
  });

  it('picks no code that names something else, nor a 0% code that does not say why', () => {
    expect(labels('heat-pump', [code('6% renovatie', 600)])).toEqual([null, ['6% renovatie']]);
    expect(labels('reverse-charge', [code('0%', 0)])).toEqual([null, ['0%']]);
    expect(labels('reverse-charge', [code('0%', 0), code('Btw verlegd', 0)])[0]).toBe(
      'Btw verlegd',
    );
    expect(labels('normal', [code('21%', 2100, { active: false })])).toEqual([null, []]);
  });
});
