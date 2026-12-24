import { describe, expect, it } from 'vitest';
import {
  chainProblem,
  instructionsClauseRecorded,
  readCompanyNumber,
  readParty,
} from '../../src/domain/chain';

const TODAY = '2026-12-23';
const read = (body: Record<string, unknown>, current?: Parameters<typeof readParty>[2]) =>
  readParty(body, TODAY, current);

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
    expect(read({ ...base, declarationStatus: 'declared' })).toMatchObject({
      ok: false,
      field: 'declarationReference',
    });
    const declared = read({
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
      read({
        ...base,
        declarationStatus: 'declared',
        declarationReference: 'SYNTH-30BIS-1',
        declaredOn: '2026-11-02',
      }),
    ).toMatchObject({ ok: false, field: 'declarationReference', reason: 'format' });
    // Not checked for a contract not recorded as declared, and not kept either.
    expect(
      read({ ...base, declarationStatus: 'not-declared', declarationReference: 'free text' }),
    ).toMatchObject({ ok: true, fields: { declarationReference: null } });
    // Why a declaration is not required is optional: no duty asks for the note.
    expect(read({ ...base, declarationStatus: 'not-required' })).toMatchObject({
      ok: true,
      fields: { declarationStatus: 'not-required', declarationNote: null },
    });
    expect(read({ ...base, companyNumber: '0123456748' })).toMatchObject({
      field: 'companyNumber',
    });
    expect(read({ ...base, startsOn: '2026-12-02', endsOn: '2026-12-01' })).toMatchObject({
      field: 'endsOn',
    });
    // The client has no contract above it, so no declaration.
    expect(read({ role: 'client', name: 'Owner', declarationStatus: 'declared' })).toMatchObject({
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

  // BC4, ADR 0030 amendment of 24 December 2026.
  it('reads the contract clauses of a subcontractor, in their fixed order, and nobody else’s', () => {
    const base = { role: 'subcontractor', name: 'Plastering (synthetic)', parentId: 'p1' };
    expect(read(base)).toMatchObject({ ok: true, fields: { contractClauses: [] } });
    const ticked = read({
      ...base,
      contractClauses: ['attendance-duty', 'safety-duties', 'safety-duties'],
    });
    if (!ticked.ok) throw new Error('expected the clauses to be read');
    expect(ticked.fields.contractClauses).toEqual(['safety-duties', 'attendance-duty']);
    // Another change keeps them; a contract that becomes the main contractor's has none.
    expect(read({ name: 'Renamed' }, ticked.fields)).toMatchObject({
      fields: { contractClauses: ['safety-duties', 'attendance-duty'] },
    });
    expect(read({ role: 'main-contractor' }, ticked.fields)).toMatchObject({
      fields: { contractClauses: [] },
    });
    for (const contractClauses of [['price'], 'safety-duties', null])
      expect(read({ ...base, contractClauses })).toMatchObject({
        ok: false,
        field: 'contractClauses',
      });
  });

  // BC26, ADR 0047 amendment of 7 December 2026: the art. 31 instructions clause per contract.
  it('reads the instructions clause of a contract, never the client', () => {
    const base = { role: 'subcontractor', name: 'Plastering (synthetic)', parentId: 'p1' };
    expect(read(base)).toMatchObject({
      ok: true,
      fields: { instructionsClause: false, instructionsClauseOn: null },
    });
    expect(
      read({
        ...base,
        instructionsClause: true,
        instructionsClauseOn: '2026-11-20',
        instructionsClauseReference: '  Contract  SYN-7 ',
      }),
    ).toMatchObject({
      ok: true,
      fields: {
        instructionsClause: true,
        instructionsClauseOn: '2026-11-20',
        instructionsClauseReference: 'Contract SYN-7',
      },
    });
    // The day and the reference go with the tick.
    const ticked = read({
      ...base,
      instructionsClause: true,
      instructionsClauseOn: '2026-11-20',
    });
    if (!ticked.ok) throw new Error('expected the clause to be read');
    const untick = read({ instructionsClause: false }, ticked.fields);
    expect(untick).toMatchObject({
      ok: true,
      fields: { instructionsClause: false, instructionsClauseOn: null },
    });
    expect(read({ ...base, instructionsClause: 'yes' })).toMatchObject({
      ok: false,
      field: 'instructionsClause',
    });
    expect(read({ ...base, instructionsClauseOn: '20-11-2026' })).toMatchObject({
      ok: false,
      field: 'instructionsClauseOn',
    });
    expect(read({ ...base, instructionsClauseReference: 'x'.repeat(41) })).toMatchObject({
      ok: false,
      field: 'instructionsClauseReference',
    });
    expect(
      read({ role: 'client', name: 'Owner (synthetic)', instructionsClause: true }),
    ).toMatchObject({ ok: true, fields: { instructionsClause: false } });
  });

  it('counts the clause only on a contract the company itself is party to', () => {
    const chain = [
      { id: 'client', parentId: null, ownCompany: false, instructionsClause: false },
      { id: 'own', parentId: 'client', ownCompany: true, instructionsClause: false },
      { id: 'plaster', parentId: 'own', ownCompany: false, instructionsClause: false },
      { id: 'deeper', parentId: 'plaster', ownCompany: false, instructionsClause: true },
    ];
    expect(instructionsClauseRecorded(chain)).toBe(false);
    const tick = (id: string) =>
      chain.map((party) => (party.id === id ? { ...party, instructionsClause: true } : party));
    expect(instructionsClauseRecorded(tick('plaster'))).toBe(true);
    expect(instructionsClauseRecorded(tick('own'))).toBe(true);
    // Without the company in the chain, no contract is the company's.
    expect(
      instructionsClauseRecorded(tick('plaster').map((party) => ({ ...party, ownCompany: false }))),
    ).toBe(false);
    expect(instructionsClauseRecorded([])).toBe(false);
  });

  // BC36 with BC4, ADR 0031 amendment of 23 December 2026: days only, never a document.
  it('reads the days of a statement and its documents, never the client', () => {
    const base = { role: 'subcontractor', name: 'Roofing (synthetic)', parentId: 'p1' };
    const asked = read({ ...base, statementReceivedOn: TODAY, evidenceAskedOn: '2026-12-10' });
    if (!asked.ok) throw new Error('expected the days to be read');
    expect(asked.fields).toMatchObject({
      statementReceivedOn: TODAY,
      evidenceAskedOn: '2026-12-10',
      evidenceCompleteOn: null,
      evidenceReportedOn: null,
    });
    // A day left out keeps its value; an empty one clears it.
    expect(read({ evidenceAskedOn: '' }, asked.fields)).toMatchObject({
      fields: { statementReceivedOn: TODAY, evidenceAskedOn: null },
    });
    expect(read({ ...base, evidenceCompleteOn: '2026-12-24' })).toMatchObject({
      field: 'evidenceCompleteOn',
      reason: 'future',
    });
    expect(read({ ...base, evidenceAskedOn: '10-12-2026' })).toMatchObject({ reason: 'date' });
    expect(read({ evidenceReportedOn: '2026-12-09' }, asked.fields)).toMatchObject({
      field: 'evidenceReportedOn',
      reason: 'before-asked',
    });
    expect(
      read({ role: 'client', name: 'Owner (synthetic)', statementReceivedOn: TODAY }),
    ).toMatchObject({ ok: true, fields: { statementReceivedOn: null } });
  });
});
