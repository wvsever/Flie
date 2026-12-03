import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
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
  version: 1,
  ...over,
});

async function render(parties: ChainParty[]) {
  TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ProjectChain);
  fixture.componentRef.setInput('project', PROJECT);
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
  return { fixture, http, root, text, button };
}

describe('ProjectChain', () => {
  it('reads the chain only when opened, and shows it as a tree with what is declared', async () => {
    const { text } = await render([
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
        declarationReference: 'SYNTH-30BIS-1',
        declaredOn: '2026-11-02',
      }),
    ]);
    expect(text()).toContain('Chain of companies (3)');
    expect(text()).toContain('Synthetic Builders · Main contractor · our company · 0123.456.749');
    expect(text()).toContain('Declared: reference SYNTH-30BIS-1, on 2 Nov 2026.');
    // One level below the company in the chain, none recorded on the project.
    expect(text()).toContain('The chain shows 1 level(s) of subcontractors below the company');
    expect(text()).toContain('Flie sends nothing');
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
});
