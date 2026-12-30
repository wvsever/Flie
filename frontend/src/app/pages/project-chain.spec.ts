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

async function render(
  parties: ChainParty[],
  project: Project = PROJECT,
  flemishSites: readonly string[] = [],
) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ProjectChain);
  fixture.componentRef.setInput('project', project);
  fixture.componentRef.setInput('flemishSites', flemishSites);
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
  it('warns about a company with an open bankruptcy file, and blocks nothing (BC77)', async () => {
    const page = await render([
      party({ companyNumber: '0202239951' }),
      party({ id: 'm', name: 'Other (synthetic)', companyNumber: '0876543270' }),
    ]);
    const { fixture, http, root } = page;
    const warnings = () => [...root.querySelectorAll('[data-bankruptcy-warning]')];
    expect(warnings()).toHaveLength(0);
    http.expectOne('/api/v1/bankruptcy-files/parties').flush({
      parties: [
        { companyNumber: '0202239951', partyName: 'Another name', judgmentOn: '2026-12-01' },
        { companyNumber: null, partyName: 'Typed (synthetic)', judgmentOn: '2026-12-02' },
      ],
    });
    await settle(fixture);
    expect(warnings()).toHaveLength(1);
    expect(warnings()[0]?.textContent).toContain('Ask the trustee in writing');
    const name = root.querySelector<HTMLInputElement>('input[name=name]');
    if (name === null) throw new Error('no name');
    name.value = 'Typed (synthetic)';
    name.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(warnings()).toHaveLength(2);
    // One reading for all companies.
    http.expectNone('/api/v1/bankruptcy-files/parties');
  });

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

  // BC36 with BC4, ADR 0031 amendment of 23 December 2026.
  const HIRED = [
    party({}),
    party({
      id: 'm',
      parentId: 'c',
      role: 'main-contractor',
      name: 'Synthetic Builders',
      ownCompany: true,
    }),
    party({
      id: 'r',
      parentId: 'm',
      role: 'subcontractor',
      name: 'Roofing',
      startsOn: '2026-11-02',
    }),
    party({ id: 'd', parentId: 'r', role: 'subcontractor', name: 'Deeper' }),
  ];

  // BC36, ADR 0031 amendment of 24 December 2026; in every region.
  it('counts who has no signed statement on wages due, and records a signature', async () => {
    const { fixture, http, root } = await render(HIRED);
    const block = root.querySelector('flie-chain-wages');
    const read = () => block?.textContent.replace(/\s+/g, ' ') ?? '';
    expect(read()).toContain('Statement on wages due: 1 of 1 not recorded');
    expect(read()).toContain('Roofing: no signed statement recorded.');
    expect(read()).not.toContain('Deeper');
    const press = async (name: string) => {
      [...(block?.querySelectorAll('button') ?? [])]
        .find((button) => button.textContent.trim() === name)
        ?.click();
      await settle(fixture);
    };
    await press('Record the signature');
    for (const [name, value] of [
      ['wageStatementSignedOn', '2026-12-10'],
      ['wageStatementReference', ' SYN-1 '],
    ] as const) {
      const field = block?.querySelector<HTMLInputElement>(`input[name=${name}]`);
      if (!field) throw new Error(`no ${name}`);
      field.value = value;
      field.dispatchEvent(new Event('input'));
    }
    await press('Save');
    const request = http.expectOne('/api/v1/chain-parties/r');
    expect(request.request.body).toEqual({
      version: 1,
      wageStatementSignedOn: '2026-12-10',
      wageStatementReference: 'SYN-1',
    });
    request.flush({});
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/chain').flush({
      parties: HIRED.map((p) =>
        p.id === 'r'
          ? {
              ...p,
              version: 2,
              wageStatementSignedOn: '2026-12-10',
              wageStatementReference: 'SYN-1',
            }
          : p,
      ),
    });
    await settle(fixture);
    expect(read()).toContain('0 of 1 not recorded');
    expect(read()).toContain('signed on 10 Dec 2026, kept as SYN-1.');
  });

  it('prints the statement both sign, in the chosen language', async () => {
    const { fixture, root } = await render(HIRED);
    const block = root.querySelector('flie-chain-wages');
    block?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.click();
    await settle(fixture);
    const language = block?.querySelector<HTMLSelectElement>('select[name=wageLanguage]');
    if (!language) throw new Error('no language');
    language.value = 'nl';
    language.dispatchEvent(new Event('change'));
    await settle(fixture);
    const sheet = block?.querySelector('.wage-statement');
    expect(sheet?.getAttribute('lang')).toBe('nl');
    expect(sheet?.textContent).toContain('https://www.minimumlonen.be');
    expect(sheet?.textContent).toContain(
      'Roofing bevestigt dat hij het verschuldigd loon aan zijn werknemers betaalt en zal betalen.',
    );
    expect(sheet?.querySelectorAll('.signature')).toHaveLength(2);
  });

  it('asks for the Flemish statement only of a company hired directly, on a Flemish site', async () => {
    const { root } = await render(HIRED);
    expect(root.querySelector('flie-chain-statement')).toBeNull();
    expect(root.textContent).not.toContain('12/4');
    TestBed.resetTestingModule();
    const flemish = await render(HIRED, PROJECT, ['Harbour 12']);
    expect(flemish.root.querySelectorAll('flie-chain-statement')).toHaveLength(1);
    expect(flemish.text()).toContain('Statement and documents (Flanders): nothing recorded.');
    expect(flemish.text()).toContain('Not validated by a specialist.');
  });

  it('records a step with one tap, and offers a report only once documents were asked for', async () => {
    const { fixture, http, button, text } = await render(HIRED, PROJECT, ['Harbour 12']);
    expect(button('Missing documents reported: today')).toBeUndefined();
    button('Documents asked for: today')?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/chain-parties/r');
    const body = request.request.body as Record<string, unknown>;
    expect(Object.keys(body).sort()).toEqual(['evidenceAskedOn', 'version']);
    request.flush({});
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/chain').flush({
      parties: HIRED.map((p) => (p.id === 'r' ? { ...p, evidenceAskedOn: '2026-12-10' } : p)),
    });
    await settle(fixture);
    expect(text()).toContain('Documents asked for 10 Dec 2026');
    expect(button('Missing documents reported: today')).toBeDefined();
    expect(button('Documents complete: today')).toBeDefined();
  });

  it('writes the letter in the chosen language, with the documents only when ticked', async () => {
    const { fixture, root, button } = await render(HIRED, PROJECT, ['Harbour 12']);
    button('Letter to ask for them')?.click();
    await settle(fixture);
    const letter = () =>
      root.querySelector('.chain-request')?.textContent.replace(/\s+/g, ' ') ?? '';
    expect(letter()).toContain('Sites in the Flemish Region: Harbour 12');
    expect(letter()).toContain('Start of your works: 2 November 2026');
    expect(letter()).toContain('proof of legal residence');
    const language = root.querySelector<HTMLSelectElement>('select[name=requestLanguage]');
    if (language === null) throw new Error('no language');
    language.value = 'nl';
    language.dispatchEvent(new Event('change'));
    root.querySelector<HTMLInputElement>('input[name=requestDocuments]')?.click();
    await settle(fixture);
    expect(root.querySelector('.chain-request')?.getAttribute('lang')).toBe('nl');
    expect(letter()).toContain('Wij verklaren dat wij geen illegaal verblijvende');
    expect(letter()).toContain('geen zelfstandige beroepsactiviteit uitoefenen');
    expect(letter()).not.toContain('Limosa');
  });
});

// BC2, ADR 0030 amendment of 24 December 2026; synthetic companies.
describe('ChainLiability in the chain', () => {
  const own = party({
    id: 'm',
    parentId: 'c',
    role: 'main-contractor',
    name: 'Us',
    ownCompany: true,
  });
  const roofer = party({
    id: 'r',
    parentId: 'm',
    role: 'subcontractor',
    name: 'Roofer',
    contractValueExclVatCents: 1_250_000,
  });

  it('says who comes before the company, and the recorded price as the limit', async () => {
    const { root } = await render([
      party({}),
      own,
      roofer,
      party({ id: 'h', parentId: 'r', role: 'subcontractor', name: 'Helper' }),
    ]);
    const block = root.querySelector('flie-chain-liability');
    const lines = [...(block?.querySelectorAll('li') ?? [])].map((item) =>
      item.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(lines).toHaveLength(2);
    expect(lines[0]).toContain('Roofer: your company hired it, so it can be called on directly');
    expect(lines[0]).toContain('12,500.00');
    expect(lines[1]).toContain('Helper: first Roofer, in that order; then your company');
    expect(block?.textContent).toContain('Flie does not know whether any of these companies has');
  });

  it('shows nothing while the company hired nobody', async () => {
    const { root } = await render([party({}), own]);
    expect(root.querySelector('flie-chain-liability details')).toBeNull();
  });
});

// BC3, ADR 0041 amendment of 24 December 2026; synthetic companies.
describe('ChainChecks in the chain', () => {
  const own = party({
    id: 'm',
    parentId: 'c',
    role: 'main-contractor',
    name: 'Us',
    ownCompany: true,
  });
  const hired = (id: string, companyNumber: string | null, parentId = 'm') =>
    party({ id, parentId, role: 'subcontractor', name: `Sub ${id}`, companyNumber });

  it('suggests a check for a company it hired without one, and no other', async () => {
    const { fixture, http, root } = await render([
      party({ companyNumber: '0200000008' }),
      own,
      hired('a', '0200000107'),
      hired('b', '0200000206'),
      hired('c', null),
      hired('d', '0200000305', 'a'),
    ]);
    expect(root.querySelector('flie-chain-checks li')).toBeNull();
    http.expectOne('/api/v1/withholding-checks').flush({
      checks: [{ companyNumber: '0200000206' }],
      counterparties: [],
      projects: [],
      staleAfterDays: 1,
      settingsVersion: 0,
    });
    await settle(fixture);
    const links = [...root.querySelectorAll('flie-chain-checks a')];
    expect(links.map((link) => link.textContent.trim())).toEqual(['Sub a']);
    expect(links[0]?.getAttribute('href')).toContain('project=p1');
  });

  it('says nothing when the checks cannot be read, and reads none without a hired company', async () => {
    const { fixture, http, root } = await render([party({}), own, hired('a', '0200000107')]);
    http
      .expectOne('/api/v1/withholding-checks')
      .flush({ status: 503 }, { status: 503, statusText: 'Service Unavailable' });
    await settle(fixture);
    expect(root.querySelector('flie-chain-checks .notice')).toBeNull();
    TestBed.resetTestingModule();
    const { http: other } = await render([party({}), own]);
    other.expectNone('/api/v1/withholding-checks');
  });
});
