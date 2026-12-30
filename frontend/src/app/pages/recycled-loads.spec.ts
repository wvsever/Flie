import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { loadNotes, removeBy, type RecycledFacts, type RecycledLoad } from './recycled-load-rules';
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
    await settle(fixture);
    expect(root.querySelector('form')).toBeNull();
    const site = must(root.querySelector('[data-site]')).textContent;
    expect(site).toContain('Canal Road, Ghent (demo)');
    expect(site).toContain('Loads without a paper: 1. Temporary layers still there: 1.');
    expect(site).toContain('Check whether the declaration allows this');
    http.verify();
  });
});
