import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { QuotationHolds } from './quotation-holds';

// BC69, ADR 0172: the last day a price holds, on the customer's copy.
describe('QuotationHolds', () => {
  it('prints the day, and saves another one without touching the rest', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(QuotationHolds);
    const root = fixture.nativeElement as HTMLElement;
    fixture.componentRef.setInput('revisionId', 'r1');
    await settle(fixture);
    const url = '/api/v1/quotation-revisions/r1/follow-up';
    const stored = { askAgainOn: '2027-01-08', lostReason: null, version: 2 };
    http.expectOne(url).flush({ ...stored, validUntil: null });
    await settle(fixture);
    expect(root.querySelector('strong')).toBeNull();
    const day = root.querySelector<HTMLInputElement>('#field-holds-until');
    if (day === null) throw new Error('no day');
    day.value = '2027-01-31';
    day.dispatchEvent(new Event('input'));
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const put = http.expectOne({ method: 'PUT', url });
    expect(put.request.body).toEqual({ ...stored, validUntil: '2027-01-31' });
    put.flush({});
    await settle(fixture);
    http.expectOne(url).flush({ ...stored, validUntil: '2027-01-31', version: 3 });
    await settle(fixture);
    expect(root.querySelector('strong')?.textContent).toContain('up to and including 31 Jan 2027');
    // Only the sentence is printed.
    expect(root.querySelector('form')?.classList).toContain('no-print');
    http.verify();
  });
});
