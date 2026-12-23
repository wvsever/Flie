import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ChainParty, Project } from '../api/models';
import { settle } from '../testing/settle';
import { ProjectChain } from './project-chain';

const PROJECT: Project = {
  id: 'p1',
  label: 'Harbour Lane renovation',
  contractValueExclVatCents: null,
  contractRole: 'main-contractor',
  subcontractingLevels: 0,
  priorNotice: null,
  state: 'active',
  version: 1,
};

const party = (over: Partial<ChainParty>): ChainParty => ({
  id: 'c',
  projectId: 'p1',
  parentId: null,
  role: 'client',
  name: 'Owner',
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
  ...over,
});

async function render(parties: ChainParty[], project: Project = PROJECT) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ProjectChain);
  fixture.componentRef.setInput('project', project);
  const read: (readonly ChainParty[])[] = [];
  fixture.componentInstance.chainRead.subscribe((value) => read.push(value));
  fixture.detectChanges();
  const root = fixture.nativeElement as HTMLElement;
  const details = root.querySelector('details');
  if (details === null) throw new Error('no details');
  details.open = true;
  // Browsers fire toggle themselves too; the page reads the chain once either way.
  details.dispatchEvent(new Event('toggle'));
  await settle(fixture);
  http.expectOne('/api/v1/projects/p1/chain').flush({ parties });
  await settle(fixture);
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const button = (name: string) =>
    [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === name);
  return { fixture, http, root, text, button, read };
}

describe('ProjectChain', () => {
  it('links each hired company with a number to a withholding check for this project', async () => {
    // ADR 0041 update of 5 December 2026: the chain carries the project as the check's purpose.
    const { root } = await render([
      party({ companyNumber: '0202239951' }),
      party({
        id: 'm',
        parentId: 'c',
        role: 'main-contractor',
        name: 'Synthetic Builders',
        ownCompany: true,
        companyNumber: '0123456749',
        declarationStatus: 'not-declared',
      }),
      party({
        id: 'r',
        parentId: 'm',
        role: 'subcontractor',
        name: 'Roofing',
        companyNumber: '0876543270',
        declarationStatus: 'not-declared',
      }),
      party({
        id: 'e',
        parentId: 'm',
        role: 'subcontractor',
        name: 'Electrics',
        declarationStatus: 'not-declared',
      }),
    ]);
    const links = [...root.querySelectorAll('a[href^="/withholding-checks"]')];
    // Not the client, not the company itself, not a company without a number.
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/withholding-checks?number=0876.543.270&name=Roofing&project=p1',
    ]);
    expect(links[0]?.getAttribute('aria-label')).toBe('Record a check for Roofing');
  });

  it('reads the chain only when opened, and shows it as a tree with what is declared', async () => {
    const { text, read } = await render([
      party({}),
      party({
        id: 'm',
        parentId: 'c',
        role: 'main-contractor',
        name: 'Synthetic Builders',
        ownCompany: true,
        companyNumber: '0123456749',
        declarationStatus: 'not-declared',
      }),
      party({
        id: 'r',
        parentId: 'm',
        role: 'subcontractor',
        name: 'Roofing',
        declarationStatus: 'declared',
        declarationReference: 'SYNTH30B0000A',
        declaredOn: '2026-11-02',
      }),
    ]);
    expect(text()).toContain('Chain of companies (3)');
    expect(text()).toContain('Synthetic Builders · Main contractor · our company · 0123.456.749');
    expect(text()).toContain('Declared: reference SYNTH30B0000A, on 2 Nov 2026.');
    // The chain decides the levels now, so there is nothing to reconcile with the project.
    expect(text()).not.toContain('level(s)');
    expect(text()).toContain('Flie sends nothing');
    // Handed to the project's scope, which shows what the chain says instead of asking.
    expect(read.map((parties) => parties.length)).toEqual([3]);
  });

  it('starts with the client, then adds contractors under who hired them', async () => {
    const { fixture, http, root, button } = await render([]);
    const role = root.querySelector<HTMLSelectElement>('select[name=role]');
    expect([...(role?.options ?? [])].map((o) => o.value)).toEqual([
      'client',
      'main-contractor',
      'subcontractor',
    ]);
    const name = root.querySelector<HTMLInputElement>('input[name=name]');
    if (name === null) throw new Error('no name');
    name.value = 'Owner (synthetic)';
    name.dispatchEvent(new Event('input'));
    button('Add a company')?.click();
    await settle(fixture);
    const sent = http.expectOne((r) => r.method === 'POST');
    expect(sent.request.body).toMatchObject({ role: 'client', name: 'Owner (synthetic)' });
    expect(sent.request.body).not.toHaveProperty('parentId');
    sent.flush({ party: party({ name: 'Owner (synthetic)' }), replayed: false });
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/chain').flush({ parties: [party({})] });
    await settle(fixture);
    expect(
      [...(root.querySelector<HTMLSelectElement>('select[name=role]')?.options ?? [])].map(
        (o) => o.value,
      ),
    ).toEqual(['main-contractor', 'subcontractor']);
  });

  it('words a refusal from the server', async () => {
    const { fixture, http, root, button, text } = await render([party({})]);
    const name = root.querySelector<HTMLInputElement>('input[name=name]');
    if (name === null) throw new Error('no name');
    name.value = 'Too high';
    name.dispatchEvent(new Event('input'));
    button('Add a company')?.click();
    await settle(fixture);
    http
      .expectOne((r) => r.method === 'POST')
      .flush({ reason: 'unknown-parent' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(text()).toContain('Choose who hired this company.');
  });

  it('fills in the project’s contract value when the company itself is added', async () => {
    const { fixture, root } = await render([party({})], {
      ...PROJECT,
      contractValueExclVatCents: 165_000_000,
    });
    const own = root.querySelector<HTMLInputElement>('input[name=own]');
    if (own === null) throw new Error('no checkbox');
    own.checked = true;
    own.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('input[name=value]')?.value).toBe('1650000.00');
  });

  it('words a malformed declaration reference with the one rule', async () => {
    const { fixture, http, button, text } = await render([
      party({}),
      party({
        id: 'm',
        parentId: 'c',
        role: 'main-contractor',
        name: 'Synthetic Builders',
        declarationStatus: 'not-declared',
      }),
    ]);
    button('Record the declaration')?.click();
    await settle(fixture);
    button('Save')?.click();
    await settle(fixture);
    http
      .expectOne((r) => r.method === 'PATCH')
      .flush(
        { field: 'declarationReference', reason: 'format' },
        { status: 422, statusText: 'Unprocessable' },
      );
    await settle(fixture);
    expect(text()).toContain('13 digits or letters, without I or O');
  });

  // BC26, ADR 0047 amendment of 7 December 2026: the art. 31 instructions clause per contract.
  it('records the instructions clause on a contract with a day and reference, never the client', async () => {
    const { fixture, http, root, text, button } = await render([
      party({}),
      party({
        id: 'm',
        parentId: 'c',
        role: 'main-contractor',
        name: 'Synthetic Builders',
        ownCompany: true,
        declarationStatus: 'not-declared',
      }),
      party({
        id: 'p',
        parentId: 'm',
        role: 'subcontractor',
        name: 'Plastering',
        declarationStatus: 'not-declared',
        version: 4,
      }),
    ]);
    expect(root.querySelector('[data-testid=chain-clause-c]')).toBeNull();
    expect(root.querySelector('[data-testid=chain-clause-p]')?.textContent).toContain(
      'Instructions clause: not recorded.',
    );
    expect(text()).toContain('art. 31');
    const record = [...root.querySelectorAll('button')].find(
      (b) => b.getAttribute('aria-label') === 'Record the instructions clause for Plastering',
    );
    record?.click();
    await settle(fixture);
    const box = root.querySelector<HTMLInputElement>('input[name=instructionsClause]');
    if (box === null) throw new Error('no clause box');
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    await settle(fixture);
    const day = root.querySelector<HTMLInputElement>('input[name=instructionsClauseOn]');
    const reference = root.querySelector<HTMLInputElement>(
      'input[name=instructionsClauseReference]',
    );
    if (day === null || reference === null) throw new Error('no clause details');
    day.value = '2026-11-20';
    day.dispatchEvent(new Event('input'));
    reference.value = 'Contract SYN-7';
    reference.dispatchEvent(new Event('input'));
    button('Save')?.click();
    await settle(fixture);
    const patch = http.expectOne('/api/v1/chain-parties/p');
    expect(patch.request.method).toBe('PATCH');
    expect(patch.request.body).toEqual({
      version: 4,
      instructionsClause: true,
      instructionsClauseOn: '2026-11-20',
      instructionsClauseReference: 'Contract SYN-7',
    });
    patch.flush({});
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/chain').flush({
      parties: [
        party({}),
        party({
          id: 'p',
          parentId: 'c',
          role: 'main-contractor',
          name: 'Plastering',
          declarationStatus: 'not-declared',
          instructionsClause: true,
          instructionsClauseOn: '2026-11-20',
          instructionsClauseReference: 'Contract SYN-7',
        }),
      ],
    });
    await settle(fixture);
    expect(text()).toContain('Instructions clause: recorded (20 Nov 2026 · Contract SYN-7).');
    // The company did not hire this party here, so the works council line is not for it.
    expect(text()).not.toContain('tells its works council');
  });

  // ADR 0047 amendment of 23 December 2026: art. 31, § 1, on the works council.
  it('names the works council on a clause of a party the company itself hired', async () => {
    const chain = (instructionsClause: boolean) => [
      party({}),
      party({
        id: 'm',
        parentId: 'c',
        role: 'main-contractor',
        name: 'Synthetic Builders',
        ownCompany: true,
        declarationStatus: 'not-declared',
      }),
      party({
        id: 'p',
        parentId: 'm',
        role: 'subcontractor',
        name: 'Plastering',
        declarationStatus: 'not-declared',
        instructionsClause,
      }),
    ];
    const recorded = await render(chain(true));
    expect(recorded.text()).toContain('tells its works council about the contract without delay');
    expect(recorded.text()).toContain('members of the union delegation');
  });
});
