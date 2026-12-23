import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { Obligations } from './obligations';

describe('Obligations', () => {
  it('shows the whole obligations card under the page heading that names it', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Sam', role: 'supervisor' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Obligations);
    fixture.detectChanges();
    http.expectOne('/api/v1/compliance').flush({
      date: '2026-06-10',
      evaluatedAt: '2026-06-10T08:15:00.000Z',
      rules: [],
      sites: [],
      contractValueShown: false,
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const heading = root.querySelector('h1');
    expect(heading?.textContent.trim()).toBe('Obligations');
    const card = root.querySelector('flie-compliance-card section[aria-labelledby]');
    expect(card?.getAttribute('aria-labelledby')).toBe(heading?.id);
    expect(root.textContent).toContain('No active sites to check.');
    // A supervisor's ready-to-start check for their own sites, closed until opened (BC11).
    const ready = root.querySelector('flie-ready-check section');
    expect(ready?.getAttribute('aria-labelledby')).toBe('ready-heading');
    expect(ready?.querySelector('details')?.open).toBe(false);
    expect(root.querySelector('a[href="/obligations/inventory"]')).toBeNull();
    http.verify();
  });

  it('leaves the ready-to-start check to the Plan page for administrators', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Alex', role: 'admin' });
    const fixture = TestBed.createComponent(Obligations);
    fixture.detectChanges();
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('flie-ready-check')).toBeNull();
    // Only administrators get the link to the obligation inventory (BC32).
    expect(root.querySelector('a[href="/obligations/inventory"]')).not.toBeNull();
  });
});
