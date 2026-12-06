import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Settings } from './settings';
import { settle } from '../testing/settle';

describe('Settings', () => {
  it('shows the saved language and time zone, and saves them unchanged (regression: first option shown)', async () => {
    TestBed.configureTestingModule({
      imports: [Settings],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Settings);
    fixture.detectChanges();
    http.expectOne('/api/v1/company').flush({
      displayName: 'Example Construction (demo)',
      locale: 'nl',
      timezone: 'Europe/Brussels',
      version: 4,
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector<HTMLSelectElement>('#company-locale')?.value).toBe('nl');
    expect(root.querySelector<HTMLSelectElement>('#company-timezone')?.value).toBe(
      'Europe/Brussels',
    );

    root.querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    const save = http.expectOne({ method: 'PATCH', url: '/api/v1/company' });
    expect(save.request.body).toEqual({
      displayName: 'Example Construction (demo)',
      locale: 'nl',
      timezone: 'Europe/Brussels',
      version: 4,
    });
  });
});
