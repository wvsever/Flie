import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Invite } from './invite';
import { settle } from '../testing/settle';

describe('Invite', () => {
  afterEach(() => {
    history.replaceState(null, '', '/');
  });

  it('reads the token from the fragment, removes it from the address bar and sends it in the body', async () => {
    history.replaceState(null, '', '/invite#token=synthetic-token-value-that-is-long-enough-123');
    TestBed.configureTestingModule({
      imports: [Invite],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Invite);
    fixture.detectChanges();
    expect(window.location.hash).toBe('');
    const preview = http.expectOne({ method: 'POST', url: '/api/v1/invitations/preview' });
    expect(preview.request.body).toEqual({
      token: 'synthetic-token-value-that-is-long-enough-123',
    });
    preview.flush({ displayName: 'Casey New', role: 'employee', status: 'pending' });
    await settle(fixture);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Casey New');
  });

  it('explains an invalid link without calling the server', async () => {
    history.replaceState(null, '', '/invite');
    TestBed.configureTestingModule({
      imports: [Invite],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Invite);
    fixture.detectChanges();
    await settle(fixture);
    http.expectNone('/api/v1/invitations/preview');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('not valid');
  });
});
