import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { SitePublicContractCard, type SitePublicContract } from './site-public-contract';

// BC25, ADR 0082: a supervisor sees the days of a public contract, without amounts; synthetic data.
const PATH = '/api/v1/worksites/s1/public-contract';
const FOUND: SitePublicContract = {
  contract: {
    authority: 'Town (synthetic)',
    processingDays: 30,
    warrantyMonths: 12,
    completedOn: '2026-08-20',
    provisionalOn: null,
    finalOn: null,
  },
  claims: [
    {
      label: '1',
      receivedOn: '2026-03-02',
      recordOn: '2026-03-20',
      invoiceOn: '2026-03-27',
      suspendedDays: 0,
      paidOn: '2026-04-04',
    },
  ],
};

describe('SitePublicContractCard (BC25)', () => {
  let fixture: ComponentFixture<SitePublicContractCard>;
  let http: HttpTestingController;
  const text = (): string =>
    (fixture.nativeElement as HTMLElement).textContent.replace(/\s+/g, ' ').trim();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SitePublicContractCard);
    fixture.componentRef.setInput('siteId', 's1');
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows the acceptance and claim days', async () => {
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    http.expectOne(PATH).flush(FOUND);
    await settle(fixture);
    expect(text()).toContain('Town (synthetic)');
    expect(text()).toContain('due by 4 Sept 2026');
    expect(text()).toContain('Claim 1 Late');
    expect(text()).toContain('Payment due by 3 Apr 2026.');
    expect(text()).toContain('Late by (days): 1.');
  });

  it('shows nothing for another contract, and asks nothing without a project', async () => {
    fixture.detectChanges();
    http.expectNone(PATH);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    http.expectOne(PATH).flush({ contract: null, claims: [] });
    await settle(fixture);
    expect(text()).toBe('');
  });
});
