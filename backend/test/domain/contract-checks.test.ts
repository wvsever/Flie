import { describe, expect, it } from 'vitest';
import {
  EMPTY_CONTRACT_CHECKS,
  readContractFacts,
  readLiabilityInsurance,
  sameContractFacts,
  type ContractFacts,
} from '../../src/domain/contract-checks';

// BC24, ADR 0087: reading the facts the office types about a contract. Synthetic values.
const read = (body: Record<string, unknown>): ContractFacts => {
  const facts = readContractFacts(body);
  if ('field' in facts) throw new Error(`${facts.field}: ${facts.reason}`);
  return facts;
};

describe('readContractFacts', () => {
  it('reads a field left out as not recorded', () => {
    expect({ ...read({}), version: 0 }).toEqual(EMPTY_CONTRACT_CHECKS);
  });

  it('names the first field at fault', () => {
    const cases: [Record<string, unknown>, string][] = [
      [{ breyne: 'maybe' }, 'breyne'],
      [{ offPremises: true }, 'offPremises'],
      [{ depositCents: -1 }, 'depositCents'],
      [{ askedCents: 1.5 }, 'askedCents'],
      [{ worksDoneCents: 10_000_000_001 }, 'worksDoneCents'],
      [{ signedOn: '2027-02-30' }, 'signedOn'],
      [{ guarantee: 'bank' }, 'guarantee'],
      [{ breyneItems: { price: 'yes' } }, 'breyneItems'],
      [{ breyneItems: { colour: 'present' } }, 'breyneItems'],
      [{ breyneItems: ['price'] }, 'breyneItems'],
    ];
    for (const [body, field] of cases) expect(readContractFacts(body)).toMatchObject({ field });
  });

  it('compares the checklist by its answers, not by their order', () => {
    const a = read({ breyneItems: { price: 'present', owner: 'missing' } });
    const b = read({ breyneItems: { owner: 'missing', price: 'present', plans: null } });
    expect(sameContractFacts(a, b)).toBe(true);
    expect(JSON.stringify(a.breyneItems)).toBe(JSON.stringify(b.breyneItems));
    expect(sameContractFacts(a, read({ breyneItems: { price: 'present' } }))).toBe(false);
  });
});

describe('readLiabilityInsurance', () => {
  it('needs all three and tidies the text', () => {
    const full = { insurerName: ' Example  Insurer ', insurerNumber: '0123', policyNumber: 'P-1' };
    expect(readLiabilityInsurance(full)).toEqual({ ...full, insurerName: 'Example Insurer' });
    for (const field of Object.keys(full))
      expect(readLiabilityInsurance({ ...full, [field]: ' ' })).toMatchObject({ field });
  });
});
