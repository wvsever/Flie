import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { CatenaReading, ChainParty } from '../api/models';
import { settle } from '../testing/settle';
import { ProjectCatena } from './project-catena';

const PARTY: ChainParty = {
  id: 'm',
  projectId: 'p1',
  parentId: null,
  role: 'main-contractor',
  name: 'Synthetic Builders',
  companyNumber: '0123456749',
  ownCompany: true,
  contractValueExclVatCents: null,
  startsOn: '2026-11-03',
  endsOn: null,
  declarationStatus: 'not-declared',
  declarationReference: null,
  declaredOn: null,
  declarationNote: null,
  instructionsClause: false,
  instructionsClauseOn: null,
  instructionsClauseReference: null,
  version: 1,
};
const DECLARATION = {
  reference: '1Y1SYNTHCAT01',
  status: 'active',
  sector: null,
  purpose: null,
  place: 'Harbour Lane 12, 9000 Gent',
  client: null,
  startsOn: '2026-11-02',
  endsOn: null,
};
const company = (name: string, companyNumber: string) => ({
  name,
  companyNumber,
  foreignNumber: null,
});

async function render(answer: CatenaReading) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ProjectCatena);
  fixture.componentRef.setInput('projectId', 'p1');
  fixture.componentRef.setInput('mode', 'simulation');
  fixture.componentRef.setInput('parties', [PARTY]);
  const used: string[] = [];
  fixture.componentInstance.useReference.subscribe(({ party, reference }) =>
    used.push(`${party.id} ${reference}`),
  );
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const press = async (name: string): Promise<void> => {
    [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === name)?.click();
    await settle(fixture);
  };
  // What was declared before is Flie's own record (ADR 0187).
  http
    .expectOne('/api/v1/projects/p1/catena-submissions')
    .flush({ canDeclare: false, submissions: [] });
  // Nothing is asked of RSZ until a person does.
  http.expectNone('/api/v1/projects/p1/catena');
  await press('Fetch from Catena');
  http.expectOne('/api/v1/projects/p1/catena').flush(answer);
  await settle(fixture);
  return { fixture, http, press, used, text: () => root.textContent.replace(/\s+/g, ' ') };
}

describe('ProjectCatena (BC33, ADR 0043)', () => {
  it('lists declarations, compares the chosen one and hands over its reference', async () => {
    const { fixture, http, press, used, text } = await render({
      mode: 'simulation',
      outcome: 'declarations',
      declarations: { total: 60, items: [DECLARATION] },
    });
    expect(text()).toContain('RSZ simulation');
    expect(text()).toContain('The first 1 of 60 are shown');
    await press('Compare');
    const request = http.expectOne('/api/v1/projects/p1/catena');
    expect(request.request.body).toEqual({ reference: '1Y1SYNTHCAT01' });
    request.flush({
      mode: 'simulation',
      outcome: 'chain',
      reference: '1Y1SYNTHCAT01',
      chain: {
        declaration: DECLARATION,
        contracts: { total: 0, items: [] },
        relationships: {
          total: 3,
          items: [
            {
              id: 'a',
              parentId: null,
              contractReference: null,
              company: company('X', '0123456749'),
              startsOn: '2026-11-02',
              endsOn: null,
            },
            {
              id: 'b',
              parentId: 'a',
              contractReference: null,
              company: company('Synthetic Scaffolding', '0987654300'),
              startsOn: null,
              endsOn: null,
            },
          ],
        },
      },
    } satisfies CatenaReading);
    await settle(fixture);
    expect(text()).toContain('Starts on 3 Nov 2026 in Flie, on 2 Nov 2026 in Catena.');
    expect(text()).toContain('Only in Catena');
    expect(text()).toContain('Synthetic Scaffolding · 0987.654.300');
    // Two of three were read.
    expect(text()).toContain('Not everything could be read');
    await press('Use this reference');
    expect(used).toEqual(['m 1Y1SYNTHCAT01']);
    http.verify();
  });

  it.each([
    [{ kind: 'refused', code: 'missingScope' }, 'RSZ refused the request (missingScope)'],
    [{ kind: 'unavailable', note: 'timeout' }, 'RSZ gave no answer'],
    [{ kind: 'unavailable', note: 'no-token' }, 'RSZ gave no access'],
    [{ kind: 'unreadable' }, 'not in the published form'],
  ] as const)('says that nothing was read after %o', async (failure, words) => {
    const { text } = await render({ mode: 'simulation', outcome: 'failed', failure });
    expect(text()).toContain(words);
    expect(text()).not.toContain('Only in Flie');
  });
});
