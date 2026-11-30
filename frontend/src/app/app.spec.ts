import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { settle } from './testing/settle';

describe('App', () => {
  it('loads the public company profile and applies its default language', async () => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    http.expectOne('/api/v1/company').flush({
      displayName: 'Example Construction (demo)',
      locale: 'fr',
      timezone: 'Europe/Brussels',
      version: 1,
    });
    http.expectOne('/api/v1/auth/methods').flush({
      oidc: true,
      providers: [{ id: 'default', name: null }],
      development: false,
      demo: false,
    });
    await settle(fixture);
    expect(document.documentElement.lang).toBe('fr');
    expect((fixture.nativeElement as HTMLElement).querySelector('.demo-banner')).toBeNull();
  });

  it('shows the public demo banner on every screen of a demo installation', async () => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    http.expectOne('/api/v1/company').flush({
      displayName: 'Example Construction (demo)',
      locale: 'en',
      timezone: 'Europe/Brussels',
      version: 1,
    });
    http
      .expectOne('/api/v1/auth/methods')
      .flush({ oidc: false, providers: [], development: false, demo: true });
    await settle(fixture);
    const banner = (fixture.nativeElement as HTMLElement).querySelector('aside.demo-banner');
    expect(banner?.getAttribute('aria-label')).toBe('Public demo');
    expect(banner?.textContent).toContain('reset every night');
  });
});
