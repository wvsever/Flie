import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HealthService, toApiHealth } from './health.service';

describe('toApiHealth', () => {
  it('maps status ok to available', () => {
    expect(toApiHealth({ status: 'ok', checks: { database: 'ok' } })).toEqual({
      state: 'available',
    });
  });

  it.each([{ status: 'unavailable' }, { status: 'OK' }, {}, null, 'ok', '<!doctype html>'])(
    'maps %j to unavailable',
    (body) => {
      expect(toApiHealth(body)).toEqual({ state: 'unavailable' });
    },
  );
});

describe('HealthService', () => {
  let service: HealthService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(HealthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('reports available for a healthy API', async () => {
    const result = service.check();
    http.expectOne({ method: 'GET', url: '/api/v1/health' }).flush({ status: 'ok' });
    expect(await result).toEqual({ state: 'available' });
  });

  it('reports unavailable when the API answers 503', async () => {
    const result = service.check();
    http
      .expectOne('/api/v1/health')
      .flush({ status: 'unavailable' }, { status: 503, statusText: 'Service Unavailable' });
    expect(await result).toEqual({ state: 'unavailable' });
  });

  it('reports unavailable when the service worker answers 504 offline', async () => {
    const result = service.check();
    http.expectOne('/api/v1/health').flush('', { status: 504, statusText: 'Gateway Timeout' });
    expect(await result).toEqual({ state: 'unavailable' });
  });

  it('reports unavailable when the network fails', async () => {
    const result = service.check();
    http.expectOne('/api/v1/health').error(new ProgressEvent('error'));
    expect(await result).toEqual({ state: 'unavailable' });
  });
});
