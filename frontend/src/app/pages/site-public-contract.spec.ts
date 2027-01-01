import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { SitePublicContractCard, type SitePublicContract } from './site-public-contract';

// BC25, ADR 0082: a supervisor sees the days of a public contract, without amounts; synthetic data.
const PATH = '/api/v1/worksites/s1/public-contract';
const FOUND: SitePublicContract = {
  contract: {
    authority: 'Town (synthetic)',
    category: 'D13',
    processingDays: 30,
    warrantyMonths: 12,
    completedOn: '2026-08-20',
    provisionalOn: null,
    finalOn: null,
    verificationDays: null,
    buyer: 'authority',
    decree: 'yes',
  },
  claims: [
    {
      label: '1',
      receivedOn: '2026-03-02',
      recordOn: '2026-03-20',
      invoiceOn: '2026-03-27',
      suspendedDays: 0,
      slowNoticeOn: null,
      paidOn: '2026-04-04',
    },
  ],
  recordsEvents: true,
  term: null,
  privateTerm: null,
  subcontractors: [
    { name: 'Roofing (synthetic)', level: 1, recognition: 'recorded' },
    { name: 'Painting (synthetic)', level: 3, recognition: 'not-recorded' },
    { name: 'Unknown (synthetic)', level: null, recognition: 'ended' },
  ],
};

describe('SitePublicContractCard (BC25)', () => {
  let fixture: ComponentFixture<SitePublicContractCard>;
  let http: HttpTestingController;
  const text = (): string =>
    (fixture.nativeElement as HTMLElement).textContent.replace(/\s+/g, ' ').trim();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SitePublicContractCard);
    fixture.componentRef.setInput('siteId', 's1');
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('says when the payment days are not the decree’s own', async () => {
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    const { contract } = FOUND;
    http.expectOne(PATH).flush({ ...FOUND, contract: { ...contract, buyer: 'undertaking' } });
    await settle(fixture);
    expect(text()).toContain('the payment days here count only if the contract documents set them');
    expect(text()).not.toContain('art. 69');
  });

  it('shows the acceptance and claim days', async () => {
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    http.expectOne(PATH).flush(FOUND);
    await settle(fixture);
    expect(text()).toContain('Town (synthetic)');
    expect(text()).toContain('due by 4 Sept 2026');
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('a[href="/sites/s1/public-events"]'),
    ).not.toBeNull();
    expect(text()).toContain('Claim 1 Late');
    expect(text()).toContain('Payment due by 3 Apr 2026.');
    expect(text()).toContain('Late by (days): 1.');
    const parties = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll('[data-subcontractor]'),
    ].map((item) => item.textContent.replace(/\s+/g, ' ').trim());
    expect(parties[0]).toBe('Roofing (synthetic) · level 1 · recognition recorded');
    // A subcategory allows two levels.
    expect(parties[1]).toMatch(/level 3 · recognition not recorded .*2 levels/);
    expect(parties[2]).toContain('level not recorded · recorded recognition ended');
  });

  it('shows where the term stands and the authority’s own stop, in days', async () => {
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    const term = {
      termCount: 20,
      termUnit: 'calendar',
      saturdays: false,
      startOn: '2026-01-05',
      extraDays: 0,
      acceptedDays: [],
      stoppages: [{ from: '2026-01-06', restartedOn: '2026-01-10' }],
    } as const;
    const unpaid = FOUND.claims.map((claim) => ({ ...claim, paidOn: null }));
    http
      .expectOne(PATH)
      .flush({ ...FOUND, claims: unpaid, term: { term, weather: [], daysOff: [] } });
    await settle(fixture);
    expect(text()).toContain('Day 20 of 20 calendar days.');
    expect(text()).toContain('The term ended on 24 Jan 2026.');
    expect(text()).toContain('4 calendar days within a term of 20');
    expect(text()).toContain('Claim 1 should have been paid by 3 Apr 2026.');
    expect(text()).not.toContain('Estimated fine');
  });

  it('says when the royal decree does not apply by itself, and leaves its art. 69 out', async () => {
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    const { contract } = FOUND;
    if (contract === null) throw new Error('no contract');
    http.expectOne(PATH).flush({ ...FOUND, contract: { ...contract, decree: 'no' } });
    await settle(fixture);
    expect(text()).toContain('does not apply to this contract by itself');
    expect(text()).toContain('Late by (days): 1.');
    expect(text()).not.toContain('interest and €40 are due');
  });

  it('shows only the days of the term for a private customer', async () => {
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    const term = {
      termCount: 20,
      termUnit: 'calendar',
      saturdays: false,
      startOn: '2026-01-05',
      extraDays: 0,
      completedOn: '2026-01-26',
      acceptedDays: [],
    } as const;
    http.expectOne(PATH).flush({
      contract: null,
      claims: [],
      term: null,
      privateTerm: { term, weather: [], daysOff: [] },
      subcontractors: [],
      recordsEvents: false,
    });
    await settle(fixture);
    expect(text()).toContain('Days of the contract term');
    expect(text()).toContain('The works were completed on 26 Jan 2026.');
    expect(text()).toContain('24 Jan 2026');
    expect(text()).not.toContain('decree');
  });

  it('shows nothing for another contract, and asks nothing without a project', async () => {
    fixture.detectChanges();
    http.expectNone(PATH);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    http
      .expectOne(PATH)
      .flush({ contract: null, claims: [], subcontractors: [], recordsEvents: false });
    await settle(fixture);
    expect(text()).toBe('');
  });
});
