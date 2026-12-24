import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { dossierCsv, type DossierLine } from './handover-rules';
import { ProjectHandover } from './project-handover';

// BC40, ADR 0085: assembled in the browser from lists the office already reads; synthetic data.
describe('ProjectHandover (BC40)', () => {
  let fixture: ComponentFixture<ProjectHandover>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (selector: string): string =>
    must(root().querySelector(selector)).textContent.replace(/\s+/g, ' ').trim();

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectHandover);
    fixture.componentRef.setInput('id', 'p1');
    await settle(fixture);
    http.expectOne('/api/v1/projects').flush({ projects: [{ id: 'p1', label: 'Flats (demo)' }] });
    http.expectOne('/api/v1/worksites').flush({
      worksites: [
        { id: 's1', projectId: 'p1' },
        { id: 's2', projectId: 'p2' },
      ],
    });
    http.expectOne('/api/v1/projects/p1/certificates').flush({ certificates: [] });
    http.expectOne('/api/v1/projects/p1/billable').flush({
      materials: [{ item: 'Sand', unit: 'tonne', quantityThousandths: 1500, reversed: false }],
      workOrders: [{ id: 'o1', signedVersion: 2 }],
    });
  });
  afterEach(() => {
    http.verify();
  });
  const DOCUMENTS = '/api/v1/projects/p1/documents';
  const finish = async (
    energy: object = { enabled: false, file: null },
    documents: object = { documents: [], ready: true },
  ): Promise<void> => {
    http.expectOne(DOCUMENTS).flush(documents);
    http.expectOne('/api/v1/projects/p1/energy-evidence').flush(energy);
    http.expectOne('/api/v1/projects/p1/snags').flush({ snags: [] });
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/work-orders').flush({
      workOrders: [{ id: 'o1', title: 'Roof', plannedOn: '2026-12-01', state: 'accepted' }],
    });
    await settle(fixture);
    http.expectOne('/api/v1/work-orders/o1/photos').flush({ photos: [{}, {}] });
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/handover-shares').flush({ shares: [], receipts: [] });
    await settle(fixture);
  };

  it('shows each part, what is not recorded and what Flie does not hold', async () => {
    await finish();
    expect(text('[aria-label="Certificates and warranties"]')).toContain(
      'Electrical inspection reportNot recorded',
    );
    expect(text('[aria-label="Work orders"]')).toContain('RoofAccepted · 1 Dec 2026');
    expect(text('[aria-label="Customer’s signature on accepted work"]')).toContain('Signed');
    expect(text('[aria-label="Photos of the work"]')).toContain('Photos: 2');
    expect(text('[aria-label="Materials used"]')).toContain('Sand1.5 t');
    expect(text('[aria-label="Snags"]')).toContain('Nothing recorded.');
    expect(root().textContent).toContain('Not held in Flie');
    expect(root().textContent).not.toContain('energy performance');
  });

  it('adds the energy evidence, while the company keeps it (BC62, ADR 0172)', async () => {
    await finish({
      enabled: true,
      file: {
        parts: [
          {
            part: 'insulation',
            product: 'Wool (demo)',
            thicknessMm: 120,
            links: [{ kind: 'photo', recordId: 'f1', line: 0 }],
          },
          { part: 'glazing', product: null, thicknessMm: null, links: [] },
        ],
      },
    });
    const energy = text('[aria-label="Evidence for the energy performance declaration"]');
    expect(energy).toContain('InsulationPresent · Wool (demo) · 120 mm');
    expect(energy).toContain('Windows and glazingNot recorded');
    expect(root().querySelector('a[href="/projects/p1/energy"]')).not.toBeNull();
  });

  it('names missing documents, and reads them again after one was added (ADR 0188)', async () => {
    await finish();
    const section = '[aria-label="Product, as-built and maintenance documents"]';
    expect(text(section)).toContain('Product documentNot recorded');
    expect(text(section)).toContain('As-built documentNot recorded');
    const file = new File(['%PDF-1.7'], 'Roof boards.pdf', { type: 'application/pdf' });
    const chooser = must(root().querySelector<HTMLInputElement>('#document-file'));
    Object.defineProperty(chooser, 'files', { configurable: true, value: [file] });
    chooser.dispatchEvent(new Event('change'));
    await settle(fixture);
    const add = (): void => {
      must(root().querySelector(`${section} form`)).dispatchEvent(new Event('submit'));
    };
    add();
    await settle(fixture);
    const announced = http.expectOne({ method: 'POST', url: DOCUMENTS });
    const { id } = announced.request.body as { id: string };
    expect(announced.request.body).toEqual({
      id,
      kind: 'product',
      title: 'Roof boards',
      part: null,
    });
    announced.flush({ id, replayed: false });
    await settle(fixture);
    const url = `/api/v1/project-documents/${id}/file`;
    // The connection goes; the next try is the same document.
    http.expectOne({ method: 'PUT', url }).error(new ProgressEvent('error'));
    await settle(fixture);
    http.expectOne(DOCUMENTS).flush({ documents: [], ready: true });
    await settle(fixture);
    add();
    await settle(fixture);
    const again = http.expectOne({ method: 'POST', url: DOCUMENTS });
    expect(again.request.body).toEqual(announced.request.body);
    again.flush({ id, replayed: true });
    await settle(fixture);
    const sent = http.expectOne({ method: 'PUT', url });
    expect(sent.request.body).toBe(file);
    sent.flush({});
    await settle(fixture);
    const stored = {
      id: '0f0e0d0c-0b0a-4908-8706-050403020100',
      kind: 'product',
      title: 'Roof boards',
      part: null,
      contentType: 'application/pdf',
      sizeBytes: 2048,
      addedAt: '2026-12-03T10:00:00Z',
    };
    http.expectOne(DOCUMENTS).flush({ documents: [stored], ready: true });
    await settle(fixture);
    expect(text(section)).not.toContain('Product documentNot recorded');
    expect(text(section)).toContain('Product document · PDF, 2 kB · 3 Dec 2026');
    expect(must(root().querySelector('[data-document] a')).getAttribute('href')).toBe(
      `/api/v1/project-documents/${stored.id}/file`,
    );
  });

  it('offers no upload while the installation has no key', async () => {
    await finish(undefined, { documents: [], ready: false });
    expect(root().querySelector('#document-file')).toBeNull();
    expect(root().textContent).toContain('first set the key that encrypts files');
  });

  it('compares an earlier file on the device', async () => {
    await finish();
    const choose = async (csv: string): Promise<void> => {
      const input = must(root().querySelector<HTMLInputElement>('#handover-earlier'));
      Object.defineProperty(input, 'files', {
        configurable: true,
        value: [{ text: () => Promise.resolve(csv) }],
      });
      input.dispatchEvent(new Event('change'));
      await settle(fixture);
    };
    const earlier: DossierLine = {
      section: 'materials',
      key: 'sand|tonne',
      name: 'Sand',
      state: 'tonne',
      detail: '1',
    };
    await choose(dossierCsv('p1', '2026-12-01', [earlier]));
    expect(text('[aria-live]')).toContain('changes since 1 Dec 2026');
    expect(text('[aria-live]')).toContain('Before: 1 t. Now: 1.5 t');
    await choose(dossierCsv('p2', '2026-12-01', [earlier]));
    expect(text('[aria-live]')).toBe('This file is from another project.');
  });

  it('shows no dossier when a list cannot be read', async () => {
    http.expectOne(DOCUMENTS).flush({ documents: [], ready: true });
    http.expectOne('/api/v1/projects/p1/energy-evidence').flush({ enabled: false, file: null });
    http
      .expectOne('/api/v1/projects/p1/snags')
      .flush({ status: 500 }, { status: 500, statusText: 'Error' });
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')).not.toBeNull();
    expect(root().querySelector('#handover-earlier')).toBeNull();
  });
});
