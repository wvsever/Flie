import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import type { WithholdingCheck, WithholdingListing } from './withholding-check-rules';
import { WithholdingChecks } from './withholding-checks';

const DAY = 86_400_000;
const at = (daysAgo: number): string => new Date(Date.now() - daysAgo * DAY - 60_000).toISOString();
const ROOFER: WithholdingCheck = {
  id: 'c1',
  companyNumber: '0876543270',
  counterpartyName: 'Roofing Example (synthetic)',
  checkedAt: at(2),
  outcome: 'no-obligation',
  evidenceReference: 'SYNTH-CHECK-0001',
  projectId: 'p1',
  checkedBy: 'u1',
  checkedByName: 'Alex Admin (demo)',
  recordedAt: at(2),
};
const FACADES: WithholdingCheck = {
  ...ROOFER,
  id: 'c2',
  companyNumber: '0417497106',
  counterpartyName: 'Facades Example (synthetic)',
  checkedAt: at(20),
  outcome: 'obligation',
  evidenceReference: 'SYNTH-CHECK-0002',
  projectId: null,
};
const LISTING: WithholdingListing = {
  checks: [ROOFER, FACADES],
  counterparties: [
    { companyNumber: '0876543270', name: 'Roofing Example (synthetic)', projectIds: ['p1'] },
    { companyNumber: '0102030439', name: 'Electrics Example (synthetic)', projectIds: [] },
  ],
  projects: [
    { id: 'p1', label: 'Flats (synthetic)', active: true },
    { id: 'p2', label: 'School (synthetic)', active: true },
    { id: 'p0', label: 'Old shed (synthetic)', active: false },
  ],
  staleAfterDays: 7,
  settingsVersion: 0,
};

describe('WithholdingChecks', () => {
  let fixture: ComponentFixture<WithholdingChecks>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(
    listing: WithholdingListing = LISTING,
    query: { number?: string; name?: string; project?: string } = {},
    evidence: 'optional' | 'every-check' = 'optional',
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WithholdingChecks);
    // Bound from the query parameters by the router, as the dossier's link sends them.
    if (query.number !== undefined) fixture.componentRef.setInput('number', query.number);
    if (query.name !== undefined) fixture.componentRef.setInput('name', query.name);
    if (query.project !== undefined) fixture.componentRef.setInput('project', query.project);
    fixture.detectChanges();
    http.expectOne('/api/v1/withholding-checks').flush(listing);
    // The company's choices (ADR 0045): advice only.
    http
      .expectOne('/api/v1/company-choices')
      .flush({ withholdingYears: 7, withholdingEvidence: evidence });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const rows = (): string[] =>
    [...root.querySelectorAll('ul.rows > li')].map((li) => li.textContent.replace(/\s+/g, ' '));
  const submit = (): HTMLButtonElement | null =>
    root.querySelector<HTMLButtonElement>(
      'form[aria-labelledby="record-heading"] button[type="submit"]',
    );

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows each counterparty as unknown, stale or checked, with what was reported and by whom', async () => {
    await render();
    const [electrics, facades, roofer] = rows();
    expect(electrics).toContain('Electrics Example (synthetic) Unknown');
    expect(electrics).toContain('No check recorded.');
    // The unknown is said once, above the list, not on every row.
    expect(text()).toContain(
      'Companies without a check: 1. Flie can’t tell whether you must withhold for them',
    );
    expect(facades).toContain('Facades Example (synthetic) Stale');
    expect(facades).toContain('Reported: obligation to withhold');
    expect(facades).toContain('20 days ago');
    expect(roofer).toContain('Roofing Example (synthetic) Checked');
    expect(roofer).toContain('Company number 0876.543.270');
    expect(roofer).toContain('2 days ago');
    expect(roofer).toContain('by Alex Admin (demo)');
    expect(roofer).toContain('Evidence: SYNTH-CHECK-0001');
    expect(text()).toContain('The law looks at the company’s debts on the day of each payment');
    expect(text()).toContain('A check older than 7 days shows as stale');
  });

  it('never claims a cleared payment, an amount or a call to the service, and takes no file', async () => {
    await render();
    expect(text()).toContain('Flie does not consult the service, compute an amount to withhold');
    expect(text()).not.toMatch(/cleared|may be paid|€/i);
    expect(root.querySelector('input[type="file"]')).toBeNull();
    const link = root.querySelector<HTMLAnchorElement>('a[target="_blank"]');
    expect(link?.href).toContain('socialsecurity.be');
  });

  it('records a check from a counterparty row, with the company number as digits and the time in UTC', async () => {
    await render();
    root
      .querySelector<HTMLButtonElement>(
        'button[aria-label="Record a check for Electrics Example (synthetic)"]',
      )
      ?.click();
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('#check-number')?.value).toBe('0102.030.439');
    type('#check-at', '2026-12-02T09:30');
    type('#check-outcome', 'obligation');
    type('#check-evidence', ' SYNTH-CHECK-0003 ');
    await settle(fixture);
    submit()?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/withholding-checks' });
    expect(request.request.body).toMatchObject({
      companyNumber: '0102030439',
      counterpartyName: 'Electrics Example (synthetic)',
      checkedAt: new Date('2026-12-02T09:30').toISOString(),
      outcome: 'obligation',
      evidenceReference: 'SYNTH-CHECK-0003',
      // No project links the electrician, so none is filled in.
      projectId: null,
    });
    expect(Object.keys(request.request.body as object)).not.toContain('checkedBy');
    request.flush({ check: ROOFER, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/withholding-checks').flush(LISTING);
    await settle(fixture);
    expect(text()).toContain('Check recorded.');
  });

  it('asks for a valid company number and never for evidence', async () => {
    await render();
    type('#check-number', '0876.543.271');
    await settle(fixture);
    expect(text()).toContain('This is not a valid Belgian company number.');
    expect(submit()?.disabled).toBe(true);
    type('#check-number', '0876543270');
    await settle(fixture);
    expect(submit()?.disabled).toBe(false);
    expect(root.querySelector<HTMLInputElement>('#check-evidence')?.required).toBe(false);
    submit()?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/withholding-checks' });
    expect(request.request.body).toMatchObject({
      outcome: 'no-obligation',
      evidenceReference: null,
    });
    request.flush({ check: ROOFER, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/withholding-checks').flush(LISTING);
    await settle(fixture);
  });

  it('records what the service reported today in one tap from a row', async () => {
    await render();
    const before = Date.now();
    root
      .querySelector<HTMLButtonElement>(
        'button[aria-label="The service reported an obligation today for Electrics Example (synthetic)"]',
      )
      ?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/withholding-checks' });
    const body = request.request.body as Record<string, string | null>;
    expect(body).toMatchObject({
      companyNumber: '0102030439',
      counterpartyName: 'Electrics Example (synthetic)',
      outcome: 'obligation',
      evidenceReference: null,
      projectId: null,
    });
    expect(Date.parse(body['checkedAt'] ?? '')).toBeGreaterThanOrEqual(before - 1000);
    request.flush({ check: ROOFER, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/withholding-checks').flush(LISTING);
    await settle(fixture);
    expect(text()).toContain('Check recorded for Electrics Example (synthetic), now.');
  });

  it('resets the outcome and the evidence when a row prefills the form', async () => {
    await render();
    type('#check-outcome', 'unavailable');
    type('#check-evidence', 'SYNTH-LEFTOVER');
    await settle(fixture);
    root
      .querySelector<HTMLButtonElement>(
        'button[aria-label="Record a check for Roofing Example (synthetic)"]',
      )
      ?.click();
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('#check-evidence')?.value).toBe('');
    expect(root.querySelector<HTMLSelectElement>('#check-outcome')?.value).toBe('no-obligation');
  });

  it('shows earlier checks of a counterparty on request', async () => {
    await render();
    root
      .querySelector<HTMLButtonElement>(
        'button[aria-label="Earlier checks of Roofing Example (synthetic)"]',
      )
      ?.click();
    http.expectOne('/api/v1/withholding-checks?companyNumber=0876543270').flush({
      ...LISTING,
      checks: [ROOFER, { ...ROOFER, id: 'c0', outcome: 'unavailable', evidenceReference: null }],
    });
    await settle(fixture);
    const history = root.querySelector(
      'ul[aria-label="Earlier checks of Roofing Example (synthetic)"]',
    );
    expect(history?.querySelectorAll('li')).toHaveLength(2);
    expect(history?.textContent).toContain('Service unavailable, no answer');
  });

  it('saves the stale period against its version', async () => {
    await render();
    type('#stale-days', '30');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('form[aria-labelledby="stale-heading"] button')?.click();
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/withholding-check-settings' });
    expect(request.request.body).toEqual({ staleAfterDays: 30, version: 0 });
    request.flush({ staleAfterDays: 30, version: 1 });
    await settle(fixture);
    http
      .expectOne('/api/v1/withholding-checks')
      .flush({ ...LISTING, staleAfterDays: 30, settingsVersion: 1 });
    await settle(fixture);
    expect(text()).toContain('A check older than 30 days shows as stale');
    expect(rows()[1]).toContain('Facades Example (synthetic) Checked');
  });

  it('fills in the company from the dossier’s link, and ignores a number it cannot read', async () => {
    await render(LISTING, { number: '0102030439', name: 'Electrics Example (synthetic)' });
    expect(root.querySelector<HTMLInputElement>('#check-number')?.value).toBe('0102.030.439');
    expect(root.querySelector<HTMLInputElement>('#check-name')?.value).toBe(
      'Electrics Example (synthetic)',
    );
    fixture.destroy();
    http.verify();
    TestBed.resetTestingModule();
    await render(LISTING, { number: '12345' });
    expect(root.querySelector<HTMLInputElement>('#check-number')?.value).toBe('');
  });

  it('labels the companies a project links, and notes the others without hiding them', async () => {
    await render();
    const [electrics, facades, roofer] = rows();
    expect(roofer).toContain('Project: Flats (synthetic)');
    const note =
      'No project links this company. From 1 January 2027, RSZ’s data may be consulted only about a company you have or are considering a contract with (Act of 27 June 1969, art. 12, § 4).';
    expect(electrics).toContain(note);
    // Known only from its checks: still listed, with the note.
    expect(facades).toContain(note);
    expect(root.querySelectorAll('[data-no-project-link]')).toHaveLength(2);
    // Only active projects can be chosen.
    const options = [...root.querySelectorAll('#check-project option')].map((o) =>
      o.textContent.trim(),
    );
    expect(options).toEqual(['No project', 'Flats (synthetic)', 'School (synthetic)']);
  });

  it('preselects the only project whose chain holds the company, and sends it', async () => {
    await render();
    root
      .querySelector<HTMLButtonElement>(
        'button[aria-label="Record a check for Roofing Example (synthetic)"]',
      )
      ?.click();
    await settle(fixture);
    expect(root.querySelector<HTMLSelectElement>('#check-project')?.value).toBe('p1');
    submit()?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/withholding-checks' });
    expect(request.request.body).toMatchObject({ companyNumber: '0876543270', projectId: 'p1' });
    request.flush({ check: ROOFER, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/withholding-checks').flush(LISTING);
    await settle(fixture);
    // A one-tap check names the same project.
    root
      .querySelector<HTMLButtonElement>(
        'button[aria-label="The service reported no obligation today for Roofing Example (synthetic)"]',
      )
      ?.click();
    const quick = http.expectOne({ method: 'POST', url: '/api/v1/withholding-checks' });
    expect(quick.request.body).toMatchObject({ outcome: 'no-obligation', projectId: 'p1' });
    quick.flush({ check: ROOFER, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/withholding-checks').flush(LISTING);
    await settle(fixture);
  });

  it('fills in the project from the link, and ignores one that is unknown or archived', async () => {
    await render(LISTING, { number: '0102030439', project: 'p2' });
    expect(root.querySelector<HTMLSelectElement>('#check-project')?.value).toBe('p2');
    fixture.destroy();
    http.verify();
    TestBed.resetTestingModule();
    // An archived project falls back to the only one the chain links.
    await render(LISTING, { number: '0876543270', project: 'p0' });
    expect(root.querySelector<HTMLSelectElement>('#check-project')?.value).toBe('p1');
  });

  it('advises naming the project for a check from 1 January 2027, once, and still saves', async () => {
    await render();
    type('#check-number', '0102030439');
    type('#check-at', '2026-12-31T10:00');
    await settle(fixture);
    expect(root.querySelector('[data-project-advice]')).toBeNull();
    type('#check-at', '2027-01-04T09:00');
    await settle(fixture);
    const advice = root.querySelectorAll('[data-project-advice]');
    expect(advice).toHaveLength(1);
    expect(advice[0]?.textContent.trim()).toBe(
      'From 1 January 2027 you must be able to justify each consultation: name the project.',
    );
    // Advice, never a block.
    expect(submit()?.disabled).toBe(false);
    type('#check-project', 'p2');
    await settle(fixture);
    expect(root.querySelector('[data-project-advice]')).toBeNull();
  });

  it('explains a project the server no longer knows', async () => {
    await render();
    type('#check-number', '0102030439');
    type('#check-project', 'p2');
    await settle(fixture);
    submit()?.click();
    http
      .expectOne({ method: 'POST', url: '/api/v1/withholding-checks' })
      .flush(
        { status: 422, title: 'Invalid', field: 'projectId', reason: 'unknown' },
        { status: 422, statusText: 'Unprocessable Entity' },
      );
    await settle(fixture);
    expect(text()).toContain('This project no longer exists. Choose another one.');
  });

  it('reminds of evidence when the company asks for it on every check, and still saves', async () => {
    await render(LISTING, {}, 'every-check');
    expect(root.querySelector('[data-evidence-reminder]')?.textContent).toContain(
      'You can still save without it.',
    );
    expect(root.querySelector('[data-kept-years]')?.textContent).toContain('7 years');
    type('#check-evidence', 'SYNTH-CHECK-0009');
    fixture.detectChanges();
    expect(root.querySelector('[data-evidence-reminder]')).toBeNull();
  });

  it('says nothing about evidence by default', async () => {
    await render();
    expect(root.querySelector('[data-evidence-reminder]')).toBeNull();
  });
});
