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

  it('says when a document is a newer version', async () => {
    const mine = TestBed.createComponent(SiteDocuments);
    await settle(mine);
    http
      .expectOne('/api/v1/me/site-documents')
      .flush({ documents: [{ ...onSite, newVersion: true }] });
    await settle(mine);
    expect(textOf(mine)).toContain('200 kB · new version · added 20 Dec 2026');
  });

  it('is replaced by a newer one, which starts with its name and kind', async () => {
    const older = { ...drawing, id: 'd0', title: 'Drawing (old)', part: null, replaced: true };
    const newest = { ...drawing, part: null, siteAccess: 'crew', replacesId: 'd0' };
    const fixture = TestBed.createComponent(ProjectDocumentList);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('stored', { documents: [older, newest], ready: true });
    await settle(fixture);
    const page = fixture.nativeElement as HTMLElement;
    expect(textOf(fixture)).toContain('Replaced by a newer version · Other document');
    // Only the newest can be opened to the site or replaced.
    expect(page.querySelectorAll('[data-document] select')).toHaveLength(1);
    const select = must(page.querySelector<HTMLSelectElement>('#field-document-replaces'));
    expect(
      [...select.querySelectorAll('option')].map((option) => option.textContent.trim()),
    ).toEqual(['No, it is a new document', 'Drawing floor 1 (20 Dec 2026)']);
    select.value = 'd1';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    const title = must(page.querySelector<HTMLInputElement>('#field-document-title'));
    const kind = must(page.querySelector<HTMLSelectElement>('#field-document-kind'));
    expect([title.value, kind.value]).toEqual(['Drawing floor 1', 'other']);

    // Removing the newest brings the one before it back, so the question says so.
    const ask = vi.spyOn(window, 'confirm').mockReturnValue(false);
    for (const button of page.querySelectorAll<HTMLButtonElement>('[data-document] button'))
      button.click();
    expect(ask.mock.calls.map(([question]) => question)).toEqual([
      expect.not.stringContaining('becomes the newest again') as string,
      expect.stringContaining('becomes the newest again') as string,
    ]);
    ask.mockRestore();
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
