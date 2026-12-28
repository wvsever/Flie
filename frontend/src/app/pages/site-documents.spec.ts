import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { ProjectDocumentList } from './project-documents';
import { SiteDocuments } from './site-documents';

// BC40, ADR 0188 amendment: documents the office opens to a site; synthetic data.
describe('documents opened to a site', () => {
  let http: HttpTestingController;
  const drawing = {
    id: 'd1',
    kind: 'other',
    title: 'Drawing floor 1',
    contentType: 'application/pdf',
    sizeBytes: 204800,
    addedAt: '2026-12-20T10:00:00.000Z',
  };
  const onSite = { ...drawing, worksiteId: 's1', worksiteLabel: 'Harbour (demo)' };
  const textOf = (fixture: ComponentFixture<unknown>): string =>
    (fixture.nativeElement as HTMLElement).textContent.replace(/\s+/g, ' ');

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
  });
  afterEach(() => {
    http.verify();
  });

  it('names the site on the reader’s own day, not on the site’s page', async () => {
    const mine = TestBed.createComponent(SiteDocuments);
    await settle(mine);
    http.expectOne('/api/v1/me/site-documents').flush({ documents: [onSite] });
    await settle(mine);
    expect(textOf(mine)).toContain(
      'Harbour (demo) · Other document · PDF, 200 kB · added 20 Dec 2026',
    );
    const link = must((mine.nativeElement as HTMLElement).querySelector('a'));
    expect(link.getAttribute('href')).toBe('/api/v1/worksites/s1/documents/d1');

    const site = TestBed.createComponent(SiteDocuments);
    site.componentRef.setInput('siteId', 's1');
    await settle(site);
    http.expectOne('/api/v1/worksites/s1/documents').flush({ documents: [onSite] });
    await settle(site);
    expect(textOf(site)).toContain('Drawing floor 1');
    expect(textOf(site)).not.toContain('Harbour');
  });

  it('stays hidden with nothing to show or when refused', async () => {
    for (const answer of ['none', 'refused']) {
      const fixture = TestBed.createComponent(SiteDocuments);
      await settle(fixture);
      const request = http.expectOne('/api/v1/me/site-documents');
      if (answer === 'none') request.flush({ documents: [] });
      else request.flush(null, { status: 403, statusText: 'Forbidden' });
      await settle(fixture);
      expect(textOf(fixture).trim()).toBe('');
    }
  });

  it('is chosen by the office, per document', async () => {
    const fixture = TestBed.createComponent(ProjectDocumentList);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('stored', {
      documents: [{ ...drawing, part: null, siteAccess: 'supervisors' }],
      ready: true,
    });
    await settle(fixture);
    const select = must(
      (fixture.nativeElement as HTMLElement).querySelector<HTMLSelectElement>(
        '[aria-label="Who on the site can open Drawing floor 1"]',
      ),
    );
    expect(select.value).toBe('supervisors');
    for (const [value, siteAccess] of [
      ['crew', 'crew'],
      ['', null],
    ] as const) {
      select.value = value;
      select.dispatchEvent(new Event('change'));
      await settle(fixture);
      const sent = http.expectOne('/api/v1/project-documents/d1/site-access');
      expect(sent.request.body).toEqual({ siteAccess });
      sent.flush({ siteAccess });
      await settle(fixture);
    }
    expect(textOf(fixture)).toContain('Saved.');
  });
});
