import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { Project } from '../api/models';
import { settle } from '../testing/settle';
import { ProjectCertificates, type ProjectCertificate } from './project-certificates';

// BC40, ADR 0079: a project's certificate checklist; synthetic data.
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
const PATH = '/api/v1/projects/p1/certificates';
const line = (over: Partial<ProjectCertificate>): ProjectCertificate => ({
  id: 'c1',
  projectId: 'p1',
  kind: 'electrical-inspection',
  label: null,
  state: 'present',
  reference: null,
  issuer: null,
  issuedOn: null,
  endsOn: null,
  ...over,
});

describe('ProjectCertificates (BC40)', () => {
  let fixture: ComponentFixture<ProjectCertificates>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (selector: string): string =>
    root().querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
  const button = (label: string): HTMLButtonElement => {
    const found = [...root().querySelectorAll('button')].find(
      (b) => (b.getAttribute('aria-label') ?? b.textContent.trim()) === label,
    );
    if (found === undefined) throw new Error(`no button ${label}`);
    return found;
  };
  const answer = async (certificates: ProjectCertificate[], more: object = {}): Promise<void> => {
    http.expectOne({ method: 'GET', url: PATH }).flush({ certificates, ...more });
    await settle(fixture);
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectCertificates);
    fixture.componentRef.setInput('project', PROJECT);
    fixture.detectChanges();
    http.expectNone(PATH);
    const details = root().querySelector('details');
    if (details === null) throw new Error('no details');
    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    await answer([
      line({ reference: 'SYNTH-1', issuer: 'Body (demo)', issuedOn: '2026-05-04' }),
      line({ id: 'c2', kind: 'demolition', state: 'not-applicable' }),
      line({ id: 'c3', kind: 'warranty', label: 'Roof' }),
    ]);
  });

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('tells present, not applicable and not recorded apart', () => {
    expect(text('[data-summary]')).toBe('2 present, 1 not applicable, 5 not recorded');
    expect(text('[data-kind="electrical-inspection"] span')).toBe(
      'Electrical inspection reportPresent · SYNTH-1 · Body (demo) · 4 May 2026',
    );
    expect(text('[data-kind="demolition"]')).toContain('Not applicable');
    expect(text('[data-kind="asbestos"]')).toContain('Not recorded');
    expect(text('[data-kind="warranty"]')).toContain('Warranty: Roof');
  });

  it('explains the electrical check, unless the project has none', async () => {
    expect(root().querySelector('[data-electrical]')).toBeNull();
    const again = async (lines: ProjectCertificate[]): Promise<void> => {
      button('Remove: Warranty: Roof').click();
      http.expectOne({ method: 'DELETE', url: '/api/v1/project-certificates/c3' }).flush({});
      await settle(fixture);
      await answer([...lines, line({ id: 'c3', kind: 'warranty', label: 'Roof' })], {
        electricalCheck: true,
      });
    };
    await again([]);
    expect(text('[data-electrical]')).toMatch(/recognised body.*6\.4\.1.*site cabin.*25 years/);
    expect(text('[data-electrical]')).toContain('Not validated by a specialist');
    await again([line({ id: 'e1', kind: 'electrical-inspection', state: 'not-applicable' })]);
    expect(root().querySelector('[data-electrical]')).toBeNull();
  });

  it('explains the energy papers per region, unless the project needs none', async () => {
    const again = async (lines: ProjectCertificate[]): Promise<void> => {
      button('Remove: Warranty: Roof').click();
      http.expectOne({ method: 'DELETE', url: '/api/v1/project-certificates/c3' }).flush({});
      await settle(fixture);
      await answer([...lines, line({ id: 'c3', kind: 'warranty', label: 'Roof' })], {
        energyRegions: ['wallonia', 'brussels'],
      });
    };
    await again([]);
    expect(text('[data-energy]')).toMatch(/Wallonia: .*art.*Brussels: .*two months/);
    expect(text('[data-energy]')).not.toContain('Flanders');
    expect(text('[data-energy]')).toContain('not validated by a specialist');
    await again([line({ id: 'p1', kind: 'energy-performance', state: 'not-applicable' })]);
    expect(root().querySelector('[data-energy]')).toBeNull();
  });

  it('explains the gas papers per region of the project, unless it has no gas', async () => {
    expect(root().querySelector('[data-gas]')).toBeNull();
    const again = async (lines: ProjectCertificate[]): Promise<void> => {
      button('Remove: Warranty: Roof').click();
      http.expectOne({ method: 'DELETE', url: '/api/v1/project-certificates/c3' }).flush({});
      await settle(fixture);
      await answer([...lines, line({ id: 'c3', kind: 'warranty', label: 'Roof' })], {
        gasRegions: ['brussels', 'flanders'],
      });
    };
    const none = (kind: 'gas-installer' | 'gas-inspection') =>
      line({ id: kind, kind, state: 'not-applicable' });
    await again([none('gas-inspection')]);
    expect(text('[data-gas]')).toMatch(/Flanders: .*art\. 72.*Brussels: .*1 January 2027/);
    expect(text('[data-gas]')).not.toContain('Wallonia');
    expect(text('[data-gas]')).toContain('not validated by a specialist');
    await again([none('gas-inspection'), none('gas-installer')]);
    expect(root().querySelector('[data-gas]')).toBeNull();
  });

  it('records a reference, a named warranty and what does not apply', async () => {
    button('Not applicable: Airtightness test report').click();
    const none = http.expectOne({ method: 'POST', url: PATH });
    expect(none.request.body).toMatchObject({ kind: 'airtightness', state: 'not-applicable' });
    none.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    await answer([]);
    expect(text('[role="status"]')).toBe('Recorded: Airtightness test report.');

    button('Add a warranty').click();
    await settle(fixture);
    const set = (name: string, value: string): void => {
      const field = root().querySelector<HTMLInputElement>(`input[name="${name}"]`);
      if (field === null) throw new Error(`no ${name}`);
      field.value = value;
      field.dispatchEvent(new Event('input'));
    };
    set('label', 'Windows');
    set('reference', 'SYNTH-W');
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    const warranty = http.expectOne({ method: 'POST', url: PATH });
    expect(warranty.request.body).toMatchObject({
      kind: 'warranty',
      label: 'Windows',
      state: 'present',
      reference: 'SYNTH-W',
      issuer: null,
      issuedOn: null,
      endsOn: null,
    });
    warranty.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    await answer([]);
    expect(root().querySelector('form')).toBeNull();
  });

  it('removes a line, and keeps the form with an explanation when the kind was just taken', async () => {
    button('Remove: Demolition certificate').click();
    http.expectOne({ method: 'DELETE', url: '/api/v1/project-certificates/c2' }).flush({});
    await settle(fixture);
    await answer([]);
    expect(text('[role="status"]')).toBe('Removed: Demolition certificate.');
    button('Record: Electrical inspection report').click();
    await settle(fixture);
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    http
      .expectOne({ method: 'POST', url: PATH })
      .flush({ reason: 'kind-taken', status: 409 }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    await answer([line({})]);
    expect(text('[role="alert"]')).toContain('already recorded');
    expect(root().querySelector('form')).not.toBeNull();
  });
});
