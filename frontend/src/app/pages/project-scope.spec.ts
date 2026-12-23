import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { ChainParty, Project } from '../api/models';
import { settle } from '../testing/settle';
import { ProjectScope, readEuro } from './project-scope';

const PROJECT: Project = {
  id: 'p1',
  label: 'Riverside housing',
  contractValueExclVatCents: null,
  contractRole: null,
  subcontractingLevels: null,
  priorNotice: null,
  state: 'active',
  version: 2,
};

describe('readEuro', () => {
  it('reads euro with a decimal point or comma into cents, and refuses the rest', () => {
    expect(readEuro('')).toBeNull();
    expect(readEuro('  ')).toBeNull();
    expect(readEuro('900000')).toBe(90_000_000);
    expect(readEuro('1250000,5')).toBe(125_000_050);
    expect(readEuro('0.07')).toBe(7);
    expect(readEuro('10000000000')).toBe(1_000_000_000_000);
    expect(readEuro('10000000000.01')).toBe('invalid');
    expect(readEuro('10.005')).toBe('invalid');
    expect(readEuro('-5')).toBe('invalid');
    expect(readEuro('1 000')).toBe('invalid');
    expect(readEuro('€5')).toBe('invalid');
  });
});

describe('ProjectScope', () => {
  let fixture: ComponentFixture<ProjectScope>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let saved: Project[];

  async function render(project: Project): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectScope);
    fixture.componentRef.setInput('project', project);
    saved = [];
    fixture.componentInstance.saved.subscribe((value) => saved.push(value));
    fixture.detectChanges();
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const field = (name: string): HTMLInputElement | HTMLSelectElement => {
    const element = root.querySelector<HTMLInputElement | HTMLSelectElement>(
      `[data-scope="${name}"]`,
    );
    if (element === null) throw new Error(`no ${name}`);
    return element;
  };

  function set(name: string, value: string): void {
    const element = field(name);
    element.value = value;
    element.dispatchEvent(new Event(element instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  async function save(): Promise<void> {
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('labels each field and shows every fact as not recorded', async () => {
    await render(PROJECT);
    expect(root.querySelector('summary')?.textContent).toContain('Contract and chain');
    const value = field('value');
    expect(value.value).toBe('');
    expect(root.querySelector(`label[for="${value.id}"]`)?.textContent).toContain(
      'Contract value excluding VAT',
    );
    expect(field('role').value).toBe('');
    expect(field('levels').value).toBe('');
    const notice = field('prior-notice');
    expect(notice.value).toBe('');
    expect(root.querySelector(`label[for="${notice.id}"]`)?.textContent).toContain(
      'prior notice under the Welfare Act',
    );
  });

  it('names the two confirmed prior notices and says once that other cases are unknown', async () => {
    await render(PROJECT);
    const notice = field('prior-notice');
    const hintId = notice.getAttribute('aria-describedby') ?? '';
    const hint = root.querySelector(`[id="${hintId}"]`)?.textContent ?? '';
    expect(hint).toContain('asbestos removal');
    expect(hint).toContain('first use of biological agents of groups 2 to 4');
    expect(hint.match(/unknown/g)).toHaveLength(1);
    expect(hint).toContain('ask FOD WASO');
  });

  it('saves the facts with the version read and hands back the project', async () => {
    await render(PROJECT);
    set('value', '900000,50');
    set('role', 'subcontractor');
    set('levels', '1');
    set('prior-notice', 'yes');
    await save();
    const request = http.expectOne({ method: 'PATCH', url: '/api/v1/projects/p1' });
    expect(request.request.body).toEqual({
      contractValueExclVatEur: 900_000.5,
      contractRole: 'subcontractor',
      subcontractingLevels: 1,
      priorNotice: true,
      version: 2,
    });
    request.flush({
      ...PROJECT,
      contractValueExclVatCents: 90_000_050,
      contractRole: 'subcontractor',
      subcontractingLevels: 1,
      version: 3,
    });
    await settle(fixture);
    expect(saved.map((project) => project.version)).toEqual([3]);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Saved.');
  });

  it('clears facts back to not recorded', async () => {
    await render({
      ...PROJECT,
      contractValueExclVatCents: 50_000_000,
      contractRole: 'main-contractor',
      subcontractingLevels: 0,
      priorNotice: false,
    });
    expect(field('value').value).toBe('500000.00');
    expect(field('prior-notice').value).toBe('no');
    set('value', '');
    set('role', '');
    set('levels', '');
    set('prior-notice', '');
    await save();
    expect(http.expectOne('/api/v1/projects/p1').request.body).toEqual({
      contractValueExclVatEur: null,
      contractRole: null,
      subcontractingLevels: null,
      priorNotice: null,
      version: 2,
    });
  });

  it('refuses an amount it cannot read without sending it, and names the field', async () => {
    await render(PROJECT);
    set('value', '12.345');
    await save();
    http.expectNone('/api/v1/projects/p1');
    const value = field('value');
    expect(value.getAttribute('aria-invalid')).toBe('true');
    // The error and the hint both describe the field, the error first.
    const [errorId = 'none', hintId = 'none'] = (
      value.getAttribute('aria-describedby') ?? ''
    ).split(' ');
    expect(root.querySelector(`#${errorId}`)?.textContent).toContain('at most two decimals');
    expect(root.querySelector(`#${hintId}`)?.textContent).toContain('excluding VAT');
  });

  it('shows the server’s refusal of a stale version', async () => {
    await render(PROJECT);
    set('role', 'main-contractor');
    await save();
    http
      .expectOne('/api/v1/projects/p1')
      .flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(saved).toEqual([]);
    expect(root.querySelector('.notice-error')).not.toBeNull();
  });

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
  const CHAIN = [
    party({}),
    party({ id: 'm', parentId: 'c', role: 'main-contractor', ownCompany: true }),
    party({ id: 's', parentId: 'm', role: 'subcontractor' }),
  ];

  it('reads the chain when opened and shows its role and levels instead of asking them', async () => {
    await render({ ...PROJECT, contractRole: 'subcontractor', subcontractingLevels: 0 });
    const details = root.querySelector('details');
    if (details === null) throw new Error('no details');
    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/chain').flush({ parties: CHAIN });
    await settle(fixture);
    expect(root.querySelector('[data-scope="role"]')).toBeNull();
    expect(root.querySelector('[data-scope="levels"]')).toBeNull();
    expect(root.querySelector('[data-scope="from-chain"]')?.textContent).toContain(
      'your company is main contractor, with one level of subcontractors',
    );
    // What the chain gives is not sent, so a value left in the project is not changed.
    set('value', '1000');
    await save();
    expect(http.expectOne('/api/v1/projects/p1').request.body).toEqual({
      contractValueExclVatEur: 1000,
      priorNotice: null,
      version: 2,
    });
  });

  it('still asks the role when the chain does not mark the company', async () => {
    await render(PROJECT);
    fixture.componentInstance.useChain([party({})]);
    await settle(fixture);
    expect(root.querySelector('[data-scope="role"]')).not.toBeNull();
    expect(root.querySelector('[data-scope="levels"]')).toBeNull();
    expect(root.querySelector('[data-scope="from-chain"]')?.textContent).toContain(
      'does not mark your company yet',
    );
  });
});
