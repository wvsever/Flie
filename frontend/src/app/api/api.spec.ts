import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Api, ApiError } from './api';

describe('Api errors', () => {
  it('reads a 429 as rate limited, with the wait the server asked for', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const api = TestBed.inject(Api);
    const http = TestBed.inject(HttpTestingController);
    const sent = api.send('POST', '/invitations/preview', { token: 't' });
    http
      .expectOne('/api/v1/invitations/preview')
      .flush(
        { status: 429, reason: 'rate-limited' },
        { status: 429, statusText: 'Too Many Requests', headers: { 'retry-after': '60' } },
      );
    const error = await sent.catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).retryAfterSeconds).toBe(60);
    expect((error as ApiError).messageKey()).toBe('error.rate-limited');
  });

  it('shows the rate-limit message even without a reason or a wait', () => {
    const error = new ApiError(429, null, null);
    expect(error.retryAfterSeconds).toBeNull();
    expect(error.messageKey()).toBe('error.rate-limited');
  });
});
