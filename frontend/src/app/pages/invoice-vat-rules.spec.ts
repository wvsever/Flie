import type { TaxCode, VatTreatment } from '../api/models';
import {
  confirmedEarlier,
  knownAnswers,
  occupationYear,
  suggestVat,
  VAT_CUSTOMERS,
  VAT_JOBS,
  VAT_SPECIALS,
  VAT_WORKS,
  vatCodes,
  type VatAnswers,
  type VatSpecial,
  type VatWork,
} from './invoice-vat-rules';

// BC10, ADR 0165: royal decree no. 1, art. 20; royal decree no. 20, headings XXXI and XXXVII, and
// art. 1quater/1. ADR 0174: table A, headings XXXII, XXXIII, XXXVI and XL; table B, X and XI.
const HOME: VatAnswers = {
  customer: 'end-user',
  job: 'existing-home',
  special: null,
  use: 'private',
  occupiedIn: 1990,
  notOccupied: false,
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

  it('keeps what the reduced rates leave out at the normal rate', () => {
    for (const job of VAT_JOBS) expect(answer({ job }, 'cleaning')).toEqual(['normal', 'cleaning']);
    for (const job of VAT_JOBS.filter((each) => each !== 'special')) {
      for (const work of ['fossil-heating', 'outside', 'business-rooms'] as const)
        expect(answer({ job }, work)).toEqual(['normal', work]);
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
    expect(answer({ use: 'mixed' }, 'heat-pump')).toEqual([null, 'split-heating']);
    expect(answer({ use: 'mixed' }, 'private-part')).toEqual(['renovation', 'renovation']);
    expect(answer({ use: null }, 'private-part')).toEqual(['renovation', 'renovation']);
  });

  it('gives a heat pump its own rate only from 2026 to 2030', () => {
    const young = { occupiedIn: 2020 };
    expect(answer(young, 'heat-pump')).toEqual(['heat-pump', 'heat-pump']);
    expect(answer({ job: 'new-home' }, 'heat-pump')).toEqual(['heat-pump', 'heat-pump-new-home']);
    expect(answer({ job: 'rebuild-undeclared' }, 'heat-pump')[0]).toBe('heat-pump');
    expect(answer({ job: 'new-home', use: null }, 'heat-pump')).toEqual([null, 'missing']);
    expect(answer({ job: 'new-home', use: 'mixed' }, 'heat-pump')).toEqual([null, 'split-heating']);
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

  it('suggests nothing while an answer is missing', () => {
    expect(answer({}, null)).toEqual([null, 'missing']);
    expect(answer({ customer: null })).toEqual([null, 'missing']);
    expect(answer({ job: null })).toEqual([null, 'missing']);
    expect(answer({ use: null })).toEqual([null, 'missing']);
    expect(answer({ occupiedIn: null })).toEqual([null, 'missing']);
    for (const customer of VAT_CUSTOMERS.filter((each) => each !== 'returns'))
      expect(answer({ customer, job: 'special' })).toEqual([null, 'missing']);
  });
});

describe('suggestVat for buildings with a rate of their own (ADR 0174)', () => {
  const special = (
    kind: VatSpecial,
    over: Partial<VatAnswers> = {},
    work: VatWork = 'works',
    year = 2026,
  ) => answer({ job: 'special', special: kind, occupiedIn: null, ...over }, work, year);
  const fresh = { notOccupied: true };

  it('gives 6% to schools, social housing and housing for people with a disability at any age', () => {
    for (const [kind, treatment] of [
      ['school', 'education'],
      ['social', 'social-housing'],
      ['adapted', 'adapted-home'],
      ['disability', 'disability-housing'],
    ] as const) {
      for (const customer of ['end-user', 'other'] as const)
        expect(special(kind, { customer })).toEqual([treatment, treatment]);
      expect(special(kind, {}, 'heat-pump')[0]).toBe(treatment);
    }
  });

  it('gives 12% under social policy, or 6% once the building is ten years old', () => {
    for (const [kind, treatment] of [
      ['public', 'public-housing'],
      ['care', 'public-housing'],
      ['letting', 'social-letting'],
      ['let-care', 'social-letting'],
    ] as const) {
      expect(special(kind)).toEqual([null, 'missing']);
      expect(special(kind, fresh)).toEqual([treatment, treatment]);
      expect(special(kind, { occupiedIn: 2017 })).toEqual([treatment, treatment]);
      expect(special(kind, { occupiedIn: 2016 })).toEqual(['renovation', 'renovation']);
      // A year typed before the box was ticked no longer counts.
      expect(special(kind, { ...fresh, occupiedIn: 1990 })[0]).toBe(treatment);
    }
  });

  it('gives a heat pump its own 6% where the building is at 12%', () => {
    expect(special('care', { occupiedIn: 2020 }, 'heat-pump')).toEqual(['heat-pump', 'heat-pump']);
    expect(special('public', fresh, 'heat-pump')).toEqual(['heat-pump', 'heat-pump-new-home']);
    expect(special('letting', fresh, 'heat-pump', 2031)[0]).toBe('social-letting');
  });

  it('asks the age where the customer can be an end user', () => {
    expect(special('public', { customer: 'other' })).toEqual([null, 'missing']);
    expect(special('letting', { customer: 'other', occupiedIn: 1990 })[0]).toBe('social-letting');
    expect(special('care', { customer: 'other', occupiedIn: 1990 })[0]).toBe('renovation');
  });

  it('keeps heating on fossil fuel at the building’s rate, where its heading does not exclude it', () => {
    expect(special('school', {}, 'fossil-heating')).toEqual(['education', 'special-fossil']);
    expect(special('care', { occupiedIn: 1990 }, 'fossil-heating')).toEqual([
      'public-housing',
      'special-fossil',
    ]);
    expect(special('letting', fresh, 'fossil-heating')[0]).toBe('social-letting');
    expect(special('letting', { occupiedIn: 1990 }, 'fossil-heating')).toEqual([
      null,
      'special-unclear',
    ]);
  });

  it('leaves out what lies outside, business rooms and demolition alone', () => {
    for (const kind of VAT_SPECIALS) {
      expect(special(kind, fresh, 'outside')).toEqual(
        kind === 'school' ? ['education', 'school-outside'] : ['normal', 'outside'],
      );
      expect(special(kind, fresh, 'demolition')).toEqual([null, 'special-unclear']);
      expect(special(kind, fresh, 'cleaning')).toEqual(['normal', 'cleaning']);
    }
    expect(special('social', {}, 'business-rooms')).toEqual(['normal', 'business-rooms']);
    expect(special('school', {}, 'business-rooms')[0]).toBe('education');
    expect(special('social', { use: 'mixed' })).toEqual([null, 'split']);
    expect(special('social', { use: null })).toEqual([null, 'missing']);
    for (const work of ['heat-pump', 'fossil-heating'] as const)
      for (const kind of ['care', 'let-care', 'public'] as const)
        expect(special(kind, { occupiedIn: 1990, use: 'mixed' }, work)).toEqual([
          null,
          'split-heating',
        ]);
    for (const kind of ['care', 'let-care', 'disability'] as const) {
      expect(special(kind, fresh, 'business-rooms')).toEqual(['normal', 'business-rooms']);
      expect(special(kind, { ...fresh, use: 'mixed' })).toEqual([null, 'split-care']);
    }
    expect(special('care', { ...fresh, use: 'mixed' }, 'private-part')[0]).toBe('public-housing');
    expect(special('social', { use: 'mixed' }, 'private-part')[0]).toBe('social-housing');
    expect(special('school', { use: null })[0]).toBe('education');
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
      job: null,
      special: null,
    });
    expect(knownAnswers([vat('adapted-home')])).toEqual({
      customer: null,
      job: 'special',
      special: 'adapted',
    });
    // Two kinds of building share this one.
    expect(knownAnswers([vat('public-housing')])).toEqual({
      customer: null,
      job: 'special',
      special: null,
    });
    expect(knownAnswers([vat('normal'), vat('reverse-charge')]).customer).toBe('returns');
    expect(knownAnswers([vat('normal')])).toEqual({ customer: null, job: null, special: null });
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
    const special = [
      code('6% scholen', 600),
      code('6% sociale huisvesting', 600),
      code('12%', 1200),
      code('12% rubriek XI', 1200),
    ];
    expect(labels('education', special)[0]).toBe('6% scholen');
    expect(labels('social-housing', special)[0]).toBe('6% sociale huisvesting');
    expect(labels('public-housing', special)[0]).toBe('12%');
    expect(labels('social-letting', special)[0]).toBe('12% rubriek XI');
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
