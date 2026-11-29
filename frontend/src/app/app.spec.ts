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
    await settle(fixture);
    expect(document.documentElement.lang).toBe('fr');
  });
});
