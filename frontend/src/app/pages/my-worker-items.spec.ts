import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { MyWorkerItems } from './my-worker-items';

// BC72, ADR 0138 amendment of 26 December 2026: what the company handed to a worker; synthetic data.
describe('MyWorkerItems (BC72)', () => {
  let fixture: ComponentFixture<MyWorkerItems>;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MyWorkerItems);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const request = () => http.expectOne('/api/v1/me/worker-items');

  it('lists each thing with its kind, number and day', async () => {
    const line = { identifier: null, quantity: 1, givenOn: '2026-10-05' };
    request().flush({
      enabled: true,
      items: [
        { ...line, id: 'a', kind: 'key', name: 'Site key (demo)', identifier: 'SYNTH-K7' },
        { ...line, id: 'b', kind: 'clothing', name: 'Work trousers (demo)', quantity: 3 },
      ],
    });
    await settle(fixture);
    const rows = [...root().querySelectorAll('[data-item]')].map((row) => row.textContent);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toContain('Site key (demo)');
    expect(rows[0]).toContain('Key · number SYNTH-K7 · handed over on');
    expect(rows[1]).toContain('3 × Work trousers (demo)');
    expect(rows[1]).not.toContain('number');
    expect(root().textContent).toContain('Tell the office');
  });

  it('stays hidden while the company does not show it', async () => {
    request().flush({ enabled: false, items: [] });
    await settle(fixture);
    expect(root().textContent.trim()).toBe('');
  });

  it('stays hidden without a connection', async () => {
    request().error(new ProgressEvent('error'));
    await settle(fixture);
    expect(root().textContent.trim()).toBe('');
  });
});
