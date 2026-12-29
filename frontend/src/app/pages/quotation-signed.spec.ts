import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { QuotationSigned } from './quotation-signed';

// BC69, ADR 0067: the signed copy with a sent quotation; synthetic values.
const PATH = '/api/v1/quotation-revisions/r1/files';

describe('QuotationSigned (BC69)', () => {
  let fixture: ComponentFixture<QuotationSigned>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(QuotationSigned);
    fixture.componentRef.setInput('revisionId', 'r1');
    fixture.componentRef.setInput('title', 'Bathroom (synthetic)');
    fixture.componentRef.setInput('version', 2);
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('offers the copy as a download, names the version and says what adding does not do', async () => {
    http.expectOne(PATH).flush({
      files: [
        {
          id: 'f1',
          revisionId: 'r1',
          contentType: 'application/pdf',
          sizeBytes: 2048,
          addedAt: '2026-12-05T10:00:00.000Z',
        },
      ],
      ready: true,
    });
    await settle(fixture);
    const link = root().querySelector('a');
    expect(link?.getAttribute('href')).toBe(`${PATH}/f1`);
    expect(link?.getAttribute('aria-label')).toContain('Bathroom (synthetic) (2)');
    expect(root().textContent).toContain('Adding it accepts nothing');
    expect(root().querySelector('input[type="file"]')).not.toBeNull();
  });

  it('offers no field without the installation’s key', async () => {
    http.expectOne(PATH).flush({ files: [], ready: false });
    await settle(fixture);
    expect(root().querySelector('input[type="file"]')).toBeNull();
    expect(root().querySelector('[role="alert"]')).toBeNull();
  });

  it('says so when the copies cannot be read', async () => {
    http.expectOne(PATH).flush(null, { status: 500, statusText: 'Error' });
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')).not.toBeNull();
  });
});
