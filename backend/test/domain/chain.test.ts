import { describe, expect, it } from 'vitest';
import { chainProblem, readCompanyNumber, readParty } from '../../src/domain/chain';

// BC2, ADR 0030: the chain of companies on a project. Synthetic numbers only.
describe('the chain of companies on a project', () => {
  it('reads a Belgian company number with its check digits, as typed', () => {
    expect(readCompanyNumber('0123.456.749')).toBe('0123456749');
    expect(readCompanyNumber('BE 0876 543 270')).toBe('0876543270');
    expect(readCompanyNumber('1234567894')).toBe('1234567894');
    for (const bad of ['0123456748', '123456749', '2123456749', 'BE012345674X', ''])
      expect(readCompanyNumber(bad), bad).toBeNull();
  });

  it('needs what each declaration status says, and keeps nothing it does not', () => {
    const base = { role: 'subcontractor', name: ' Roofing  Ltd ', parentId: 'p1' };
    expect(readParty({ ...base, declarationStatus: 'declared' })).toMatchObject({
      ok: false,
      field: 'declarationReference',
    });
    const declared = readParty({
      ...base,
      declarationStatus: 'declared',
      declarationReference: 'synth30b0000a',
      declaredOn: '2026-11-02',
      declarationNote: 'ignored',
    });
    expect(declared).toMatchObject({
      ok: true,
      fields: {
        name: 'Roofing Ltd',
        declarationStatus: 'declared',
        declarationReference: 'SYNTH30B0000A',
        declarationNote: null,
      },
    });
    // One rule with a site's declaration: 13 characters without I or O (ADR 0030 amendment).
    expect(
      readParty({
        ...base,
        declarationStatus: 'declared',
        declarationReference: 'SYNTH-30BIS-1',
        declaredOn: '2026-11-02',
      }),
    ).toMatchObject({ ok: false, field: 'declarationReference', reason: 'format' });
    // Not checked for a contract not recorded as declared, and not kept either.
    expect(
      readParty({ ...base, declarationStatus: 'not-declared', declarationReference: 'free text' }),
    ).toMatchObject({ ok: true, fields: { declarationReference: null } });
    // Why a declaration is not required is optional: no duty asks for the note.
    expect(readParty({ ...base, declarationStatus: 'not-required' })).toMatchObject({
      ok: true,
      fields: { declarationStatus: 'not-required', declarationNote: null },
    });
    expect(readParty({ ...base, companyNumber: '0123456748' })).toMatchObject({
      field: 'companyNumber',
    });
    expect(readParty({ ...base, startsOn: '2026-12-02', endsOn: '2026-12-01' })).toMatchObject({
      field: 'endsOn',
    });
    // The client has no contract above it, so no declaration.
    expect(
      readParty({ role: 'client', name: 'Owner', declarationStatus: 'declared' }),
    ).toMatchObject({
      ok: true,
      fields: { parentId: null, declarationStatus: null },
    });
  });

  it('keeps the chain a tree headed by one client, with one own company', () => {
    const client = { id: 'c', parentId: null, role: 'client' as const, ownCompany: false };
    const main = { id: 'm', parentId: 'c', role: 'main-contractor' as const, ownCompany: true };
    const sub = { id: 's', parentId: 'm', role: 'subcontractor' as const, ownCompany: false };
    const chain = [client, main, sub];
    expect(chainProblem(sub, chain)).toBeNull();
    expect(chainProblem({ ...client, id: 'c2' }, chain)).toBe('client-exists');
    expect(chainProblem({ ...sub, parentId: 'nope' }, chain)).toBe('unknown-parent');
    expect(chainProblem({ ...main, parentId: 's' }, chain)).toBe('main-under-client');
    expect(chainProblem({ ...sub, id: 's2', parentId: 'c' }, chain)).toBe('sub-under-contractor');
    expect(chainProblem({ ...sub, id: 's3', ownCompany: true }, chain)).toBe('own-company-exists');
    // Moving a party under its own subcontractor would make it its own ancestor.
    const lower = { id: 't', parentId: 's', role: 'subcontractor' as const, ownCompany: false };
    expect(chainProblem({ ...sub, parentId: 't' }, [...chain, lower])).toBe('cycle');
  });
});
