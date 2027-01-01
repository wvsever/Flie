import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { ProjectDocumentList } from './project-documents';
import { SiteDocuments } from './site-documents';

/** Keeps values as they are: the test's structuredClone does not copy a Blob. */
class BlobStore extends MemoryDeviceStore {
  private readonly values = new Map<string, unknown>();
  override get<T>(key: string): Promise<T | undefined> {
    return Promise.resolve(this.values.get(key) as T | undefined);
  }
  override set(key: string, value: unknown): Promise<void> {
    this.values.set(key, value);
    return Promise.resolve();
  }
  override delete(key: string): Promise<void> {
    this.values.delete(key);
    return Promise.resolve();
  }
  override keys(prefix: string): Promise<string[]> {
    return Promise.resolve([...this.values.keys()].filter((key) => key.startsWith(prefix)));
  }
}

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
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new BlobStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
  });
  afterEach(() => {
    http.verify();
  });

  it('names the site on the reader’s own day, not on the site’s page', async () => {
    const mine = TestBed.createComponent(SiteDocuments);
    await settle(mine);
    http.expectOne('/api/v1/me/site-documents').flush({ documents: [onSite], keepOnPhone: false });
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

  it('opens without a signal while the company chose it, and says when the phone read the list', async () => {
    const fetched: string[] = [];
    vi.stubGlobal('fetch', (url: string) => {
      fetched.push(url);
      return Promise.resolve(new Response(new Uint8Array(url.endsWith('d2') ? 26 * 1024 ** 2 : 9)));
    });
    vi.spyOn(window.URL, 'createObjectURL').mockReturnValue('blob:kept');
    const open = async (
      documents: object[] | null,
      keepOnPhone = true,
    ): Promise<[string, (string | null)[]]> => {
      const fixture = TestBed.createComponent(SiteDocuments);
      await settle(fixture);
      const request = http.expectOne('/api/v1/me/site-documents');
      if (documents === null) request.error(new ProgressEvent('error'), { status: 0 });
      else request.flush({ documents, keepOnPhone });
      await settle(fixture);
      const links = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
      const shown: [string, (string | null)[]] = [
        textOf(fixture),
        [...links].map((link) => link.getAttribute('href')),
      ];
      fixture.destroy();
      return shown;
    };
    try {
      const large = { ...onSite, id: 'd2', title: 'Large scan' };
      const [text, links] = await open([onSite, large]);
      expect(text).toContain('also opens without a signal');
      expect(links).toEqual(['blob:kept', '/api/v1/worksites/s1/documents/d2']);
      expect(fetched).toHaveLength(2);

      // Without a signal the kept one opens; the one too large to keep has no link.
      const [offline, kept] = await open(null);
      expect(offline).toContain('No signal. Your phone read this list on');
      expect(offline).toContain('opens with a signal only');
      expect(kept).toEqual(['blob:kept']);

      // Replaced by a newer one: the older file leaves the phone.
      await open([{ ...onSite, id: 'd3' }]);
      const device = await TestBed.inject(DEVICE_STORE);
      expect(await device.keys('cache:robin:site-document')).toEqual([
        'cache:robin:site-documents',
        'cache:robin:site-document:d3',
      ]);

      // Switched off: nothing stays, and nothing is fetched.
      const before = fetched.length;
      const [off] = await open([{ ...onSite, id: 'd3' }], false);
      expect(off).toContain('You need a signal to open one.');
      expect(await device.keys('cache:robin:site-document')).toEqual([]);
      expect(fetched).toHaveLength(before);
      expect(await open(null)).toEqual(['', []]);
    } finally {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
    }
  });

  it('says when a document is a newer version', async () => {
    const mine = TestBed.createComponent(SiteDocuments);
    await settle(mine);
    http
      .expectOne('/api/v1/me/site-documents')
      .flush({ documents: [{ ...onSite, newVersion: true }], keepOnPhone: false });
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
      if (answer === 'none') request.flush({ documents: [], keepOnPhone: false });
      else request.flush(null, { status: 403, statusText: 'Forbidden' });
      await settle(fixture);
      expect(textOf(fixture).trim()).toBe('');
    }
  });

  it('starts a message to the crew of each active site, only for the newest they can open', async () => {
    const go = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const older = { ...drawing, id: 'd0', title: 'Floor A', part: null, replaced: true };
    const documents = [
      { ...older, siteAccess: 'crew' },
      { ...drawing, part: null, siteAccess: 'crew', replacesId: 'd0' },
      { ...drawing, id: 'd2', title: 'Prices', part: null, siteAccess: 'supervisors' },
      { ...drawing, id: 'd3', title: 'Sheet', part: null, siteAccess: 'crew' },
    ];
    const fixture = TestBed.createComponent(ProjectDocumentList);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('stored', { documents, ready: true });
    fixture.componentRef.setInput('sites', [
      { id: 's1', label: 'Harbour', state: 'active' },
      { id: 's2', label: 'Old yard', state: 'archived' },
    ]);
    await settle(fixture);
    const links = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>(
        'a[href="/sites/s1"], a[href="/sites/s2"]',
      ),
    ];
    expect(links.map((link) => link.getAttribute('aria-label'))).toEqual([
      'Tell the crew of Harbour about Drawing floor 1',
      'Tell the crew of Harbour about Sheet',
    ]);
    for (const link of links) link.click();
    expect(go.mock.calls.map(([, extras]) => extras?.state?.['crewMessage'] as unknown)).toEqual([
      {
        kind: 'instruction',
        tomorrow: false,
        body: 'There is a new version of “Floor A” (added 20 Dec 2026): “Drawing floor 1”. Do not work from the older one. Open the new one in Flie under “Documents for this site”.',
      },
      {
        kind: 'instruction',
        tomorrow: false,
        body: 'There is a document for this site: “Sheet”. Open it in Flie under “Documents for this site”.',
      },
    ]);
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

  it('can be kept to one site of the project, also after that site left it', async () => {
    const fixture = TestBed.createComponent(ProjectDocumentList);
    const show = async (one: object, sites: object[]): Promise<void> => {
      fixture.componentRef.setInput('projectId', 'p1');
      fixture.componentRef.setInput('stored', {
        documents: [{ ...drawing, part: null, siteAccess: 'crew', ...one }],
        ready: true,
      });
      fixture.componentRef.setInput('sites', sites);
      await settle(fixture);
    };
    const select = (): HTMLSelectElement | null =>
      (fixture.nativeElement as HTMLElement).querySelector(
        '[aria-label="Which site Drawing floor 1 is for"]',
      );
    const options = (): string[] => [...must(select()).options].map(({ text }) => text.trim());
    const told = (): number =>
      (fixture.nativeElement as HTMLElement).querySelectorAll('a[href^="/sites/"]').length;
    const harbour = { id: 's1', label: 'Harbour', state: 'active' };
    const yard = { id: 's2', label: 'Yard', state: 'active' };

    await show({}, [harbour]);
    expect(select()).toBeNull();
    await show({}, [harbour, yard]);
    expect([options(), told()]).toEqual([['Every site of this project', 'Harbour', 'Yard'], 2]);
    must(select()).value = 's2';
    must(select()).dispatchEvent(new Event('change'));
    await settle(fixture);
    const sent = http.expectOne('/api/v1/project-documents/d1/site-access');
    expect(sent.request.body).toEqual({ siteAccess: 'crew', onlyWorksiteId: 's2' });
    sent.flush({ siteAccess: 'crew', onlyWorksiteId: 's2' });
    await settle(fixture);

    // Only that site's crew is offered a message.
    await show({ onlyWorksiteId: 's2' }, [harbour, yard]);
    expect([must(select()).value, told()]).toEqual(['s2', 1]);
    expect((fixture.nativeElement as HTMLElement).querySelector('fieldset')).toBeNull();
    const dock = { id: 's3', label: 'Dock', state: 'active' };
    await show({ onlyWorksiteId: 's2', alsoWorksiteIds: ['s3', 'gone'] }, [harbour, yard, dock]);
    const boxes = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLInputElement>(
        'fieldset input',
      ),
    ];
    expect([boxes.map(({ checked }) => checked), told()]).toEqual([[false, true], 2]);
    const tick = async (status: number): Promise<unknown> => {
      must(boxes[0]).click();
      await settle(fixture);
      const request = http.expectOne('/api/v1/project-documents/d1/site-access');
      request.flush({}, { status, statusText: 'x' });
      await settle(fixture);
      return request.request.body;
    };
    // A refused tick goes off again.
    await tick(422);
    expect(boxes[0]?.checked).toBe(false);
    expect(await tick(200)).toEqual({ siteAccess: 'crew', alsoWorksiteIds: ['s3', 's1'] });
    await show({ onlyWorksiteId: 's2' }, [harbour]);
    expect([options().at(-1), must(select()).value, told()]).toEqual([
      'A site that is no longer in this project',
      's2',
      0,
    ]);
  });
});
