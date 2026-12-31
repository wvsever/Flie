import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import {
  loadNotes,
  removeBy,
  sharedAcceptance,
  type RecycledFacts,
  type RecycledLoad,
} from './recycled-load-rules';
import RecycledLoads from './recycled-loads';

/** 60 tonnes for a temporary road in Ghent, acceptance planned on 30 June 2027; invented. */
const facts = (over: Partial<RecycledFacts> = {}): RecycledFacts => ({
  paper: 'delivery-note',
  paperReference: null,
  usedFor: 'access',
  temporary: true,
  place: 'North fence (demo)',
  laidOn: '2027-02-10',
  acceptanceOn: '2027-06-30',
  outcome: null,
  outcomeOn: null,
  ...over,
});
const load = (over: Partial<RecycledLoad> = {}): RecycledLoad => ({
  id: 'd1',
  version: 1,
  facts: facts(),
  supplierName: 'Example Crushing (demo)',
  worksiteId: 's1',
  worksiteLabel: 'Canal Road, Ghent (demo)',
  region: 'flanders',
  deliveredOn: '2027-02-10',
  noteNumber: 'BN-1',
  hasImage: true,
  items: [{ item: 'Granulate', quantityThousandths: 60_000, unit: 'tonne' }],
  ...over,
});

describe('what a region asks of recycled material (BC104)', () => {
  const on = (region: RecycledLoad['region'], over: Partial<RecycledFacts> = {}) => ({
    region,
    facts: facts(over),
  });

  it('names a temporary layer in Flanders until it is removed or used on the site', () => {
    expect(loadNotes(on('flanders'), '2027-06-01')).toEqual(['lyingBy']);
    expect(loadNotes(on('flanders'), '2027-07-01')).toEqual(['lyingPassed']);
    expect(loadNotes(on('flanders', { acceptanceOn: null }), '2027-06-01')).toEqual(['lying']);
    for (const outcome of ['removed', 'reused'] as const)
      expect(loadNotes(on('flanders', { outcome, outcomeOn: '2027-06-21' }), '2027-07-01')).toEqual(
        [],
      );
  });

  it('asks to check the declaration for filling and raising, and for a missing paper', () => {
    const fill = on('flanders', { usedFor: 'fill', temporary: false, paper: null });
    expect(loadNotes(fill, '2027-06-01')).toEqual(['noPaper', 'checkUse']);
    expect(loadNotes({ ...fill, region: 'brussels' }, '2027-06-01')).toEqual(['noPaperBrussels']);
  });

  it('takes three years or the end of the site in Brussels, whichever is first', () => {
    expect(removeBy(on('brussels', { acceptanceOn: null }))).toBe('2030-02-10');
    expect(removeBy(on('brussels', { acceptanceOn: '2031-01-01' }))).toBe('2030-02-10');
    expect(removeBy(on('brussels'))).toBe('2027-06-30');
    expect(removeBy(on('brussels', { laidOn: '2028-02-29', acceptanceOn: null }))).toBe(
      '2031-02-28',
    );
  });

  it('keeps a layer used again open in Brussels, whose text has no such exception', () => {
    const reused = on('brussels', { outcome: 'reused', outcomeOn: '2027-05-01' });
    expect(loadNotes(reused, '2027-06-01')).toEqual(['lyingUntil']);
    const removed = on('brussels', { outcome: 'removed', outcomeOn: '2027-05-01' });
    expect(loadNotes(removed, '2027-06-01')).toEqual([]);
  });

  it('names no rule in Wallonia or without a region', () => {
    expect(loadNotes(on('wallonia'), '2027-07-01')).toEqual(['noText']);
    expect(loadNotes(on(null), '2027-07-01')).toEqual(['noRegion']);
  });
});

describe('RecycledLoads (BC104)', () => {
  /** Every reading of the page also asks for the papers. */
  const papers = (http: HttpTestingController, deliveries: readonly string[] = []): void => {
    http.expectOne('/api/v1/recycled-load-files').flush({
      files: deliveries.map((deliveryId) => ({
        id: `file-${deliveryId}`,
        deliveryId,
        contentType: 'application/pdf',
        sizeBytes: 2048,
        addedAt: '2027-02-10T10:00:00.000Z',
      })),
      ready: true,
    });
  };

  it('opens the delivery it came from, marks it and lists it under its site', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
    const fixture = TestBed.createComponent(RecycledLoads);
    fixture.componentRef.setInput('delivery', 'd1');
    fixture.detectChanges();
    await settle(fixture);
    http
      .expectOne('/api/v1/recycled-loads?delivery=d1')
      .flush({ loads: [], chosen: load({ version: 0, facts: null }) });
    papers(http);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const pick = (id: string, value: string): void => {
      const field = must(root.querySelector<HTMLSelectElement>(`#recycled-${id}`));
      field.value = value;
      field.dispatchEvent(new Event('change'));
    };
    pick('usedFor', 'fill');
    pick('temporary', 'yes');
    fixture.detectChanges();
    must(root.querySelector('form')).dispatchEvent(new Event('submit'));
    await settle(fixture);
    const sent = http.expectOne({ method: 'PUT', url: '/api/v1/recycled-loads/d1' });
    expect(sent.request.body).toMatchObject({
      usedFor: 'fill',
      temporary: true,
      paper: null,
      laidOn: '2027-02-10',
      version: 0,
    });
    sent.flush({});
    await settle(fixture);
    http.expectOne('/api/v1/recycled-loads').flush({
      loads: [load({ facts: facts({ usedFor: 'fill', paper: null }) })],
      chosen: null,
    });
    papers(http, ['d1', 'other']);
    await settle(fixture);
    expect(root.querySelector('form')).toBeNull();
    const site = must(root.querySelector('[data-site]')).textContent;
    expect(site).toContain('Canal Road, Ghent (demo)');
    expect(site).toContain('Loads without a paper: 1. Temporary layers still there: 1.');
    expect(site).toContain('Check whether the declaration allows this');
    // Only the papers of this delivery.
    expect(
      [...root.querySelectorAll('flie-record-files a')].map((link) => link.getAttribute('href')),
    ).toEqual(['/api/v1/recycled-loads/d1/files/file-d1']);
    http.verify();
  });

  it('plans one acceptance for all layers of a site, and leaves the others alone', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
    const fixture = TestBed.createComponent(RecycledLoads);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/recycled-loads').flush({
      loads: [
        load(),
        load({ id: 'd2', version: 3, facts: facts({ acceptanceOn: null, place: 'Gate (demo)' }) }),
        load({ id: 'd3', facts: facts({ acceptanceOn: '2027-08-31' }) }),
        load({ id: 'gone', facts: facts({ outcome: 'removed', outcomeOn: '2027-03-01' }) }),
        // Another site with the same name.
        load({ id: 'd4', worksiteId: 's2' }),
      ],
      chosen: null,
    });
    papers(http);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('[data-site]')).toHaveLength(2);
    expect(root.querySelectorAll('[data-acceptance]')).toHaveLength(1);
    const day = must(root.querySelector<HTMLInputElement>('#field-recycled-all-s1'));
    expect(day.value).toBe(''); // The days differ.
    day.value = '2027-08-31';
    day.dispatchEvent(new Event('input'));
    await settle(fixture);
    must(root.querySelector('[data-acceptance]')).dispatchEvent(new Event('submit'));
    await settle(fixture);
    for (const [id, version, place] of [
      ['d1', 1, 'North fence (demo)'],
      ['d2', 3, 'Gate (demo)'],
    ] as const) {
      const sent = http.expectOne({ method: 'PUT', url: `/api/v1/recycled-loads/${id}` });
      expect(sent.request.body).toMatchObject({ acceptanceOn: '2027-08-31', version, place });
      sent.flush({});
      await settle(fixture);
    }
    http.expectOne('/api/v1/recycled-loads').flush({ loads: [], chosen: null });
    papers(http);
    await settle(fixture);
    http.verify();
  });

  it('shares a day only when all layers have it', () => {
    const on = (acceptanceOn: string | null) => ({
      region: 'flanders' as const,
      facts: facts({ acceptanceOn }),
    });
    expect(sharedAcceptance([on('2027-06-30'), on('2027-06-30')])).toBe('2027-06-30');
    expect(sharedAcceptance([on('2027-06-30'), on(null)])).toBe('');
    expect(sharedAcceptance([on(null)])).toBe('');
    expect(sharedAcceptance([])).toBe('');
  });
});
