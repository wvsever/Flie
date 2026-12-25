import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { FileBundle, fileNamePart, indexCsv, uniquePaths, type Bundle } from './file-bundle';

// BC40, ADR 0195: synthetic names and bytes.
describe('names in the download', () => {
  it('takes out what a system cannot write, and never leaves a path', () => {
    expect(fileNamePart('../a\\b: "c"?\u0000 d')).toBe('a b c d');
    expect(fileNamePart(' .. ')).toBe('file');
    expect(fileNamePart('é'.repeat(200))).toHaveLength(80);
  });

  it('numbers the second of a name, whatever its capitals', () => {
    const path = uniquePaths();
    expect([path('a/Plan', 'pdf'), path('a/plan', 'pdf'), path('a/Plan', 'png')]).toEqual([
      'a/Plan.pdf',
      'a/plan (2).pdf',
      'a/Plan.png',
    ]);
  });

  it('names a missing file in the index, and starts no formula', () => {
    expect(indexCsv([{ path: '', section: 'documents', name: '=1+1', included: false }])).toBe(
      '"path","section","name","state"\r\n"","documents","\'=1+1","missing"\r\n',
    );
  });
});

describe('FileBundle', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<FileBundle>;
  let saved: Blob | null;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;

  const start = async (files: Bundle['files']): Promise<void> => {
    saved = null;
    vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
      saved = blob as Blob;
      return 'blob:synthetic';
    });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(FileBundle);
    fixture.componentRef.setInput('fileName', 'all.zip');
    fixture.componentRef.setInput('gather', () =>
      Promise.resolve({ csv: { name: 'dossier.csv', text: 'x' }, files }),
    );
    await settle(fixture);
    must(root().querySelector('button')).click();
    await settle(fixture);
  };
  afterEach(() => {
    vi.restoreAllMocks();
    http.verify();
  });
  const pdf = { headers: { 'content-type': 'application/pdf' } };

  it('puts each file under its part, and names the one that is gone', async () => {
    await start([
      { section: 'documents', name: 'Roof plan', url: '/one' },
      { section: 'documents', name: 'Old sheet', url: '/two' },
      { section: 'signatures', name: 'Roof', text: '<svg/>', extension: 'svg' },
    ]);
    http.expectOne('/one').flush(new Uint8Array([37]).buffer, pdf);
    http.expectOne('/two').flush(new ArrayBuffer(0), { status: 404, statusText: 'Not Found' });
    await settle(fixture);
    const content = await must(saved).text();
    expect(content).toContain('documents/Roof plan.pdf');
    expect(content).toContain('signatures/Roof.svg');
    expect(content).toContain('"","documents","Old sheet","missing"');
    expect(must(root().querySelector('[data-bundle-status]')).textContent).toContain(
      'Files in it, besides the lists: 2.',
    );
    expect(must(root().querySelector('[data-bundle-missing]')).textContent).toContain('Old sheet');
  });

  it('saves nothing when a file cannot be read', async () => {
    await start([{ section: 'documents', name: 'Roof plan', url: '/one' }]);
    http.expectOne('/one').flush(new ArrayBuffer(0), { status: 500, statusText: 'x' });
    await settle(fixture);
    expect(saved).toBeNull();
    expect(must(root().querySelector('[role=alert]')).textContent).toContain('Nothing was saved');
    expect(must(root().querySelector('button')).disabled).toBe(false);
  });
});
