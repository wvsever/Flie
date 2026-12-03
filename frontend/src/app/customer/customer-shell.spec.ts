import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { CustomerSession } from '../session/customer-session';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { CustomerShell } from './customer-shell';

describe('CustomerShell', () => {
  function render() {
    TestBed.configureTestingModule({
      imports: [CustomerShell],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const session = TestBed.inject(CustomerSession);
    session.customer.set({ customerId: 'c1', displayName: 'Dana Homeowner' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(CustomerShell);
    fixture.detectChanges();
    return { http, fixture, session, root: fixture.nativeElement as HTMLElement };
  }

  it('shows the company and the customer, without any staff navigation', () => {
    const { root } = render();
    expect(root.querySelector('.brand-name')?.textContent).toBe('Flie');
    expect(root.textContent).toContain('Dana Homeowner');
    expect(root.textContent).toContain('Signed in as Dana Homeowner');
    expect(root.querySelector('nav')).toBeNull();
    expect(root.querySelector('a[href="/settings"]')).toBeNull();
    expect(root.querySelector('main#main')).not.toBeNull();
  });

  it('signs out and returns to the sign-in page', async () => {
    const { http, fixture, root } = render();
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    must(
      [...root.querySelectorAll('button')].find((b) => b.textContent.includes('Sign out')),
    ).click();
    http
      .expectOne({ method: 'DELETE', url: '/api/v1/customer/session' })
      .flush(null, { status: 204, statusText: 'No Content' });
    await settle(fixture);
    expect(navigate).toHaveBeenCalledWith(['/sign-in'], { queryParams: { signedOut: 1 } });
    expect(TestBed.inject(CustomerSession).customer()).toBeNull();
  });

  it('shows a failed check with a retry instead of the page', async () => {
    const { http, fixture, session, root } = render();
    session.customer.set(null);
    void session.refresh();
    http
      .expectOne('/api/v1/customer/session')
      .flush({ status: 503 }, { status: 503, statusText: 'Service Unavailable' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    must(
      [...root.querySelectorAll('button')].find((b) => b.textContent.includes('Try again')),
    ).click();
    http
      .expectOne('/api/v1/customer/session')
      .flush({ customerId: 'c1', displayName: 'Dana Homeowner' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).toBeNull();
  });
});
