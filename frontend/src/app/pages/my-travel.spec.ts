import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { MyTravel } from './my-travel';

// BC35, ADR 0077 amendment of 26 December 2026: a worker's own travel; synthetic data.
describe('MyTravel (BC35)', () => {
  let fixture: ComponentFixture<MyTravel>;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MyTravel);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const request = () => http.expectOne('/api/v1/me/travel');
  const days = [
    { date: '2026-11-03', role: 'driver-staff', kilometres: 0.2 },
    { date: '2026-10-30', role: 'own', kilometres: 6.4 },
    { date: '2026-10-30', role: 'train', kilometres: 58.1 },
  ];

  it('adds up each month and lists its days', async () => {
    request().flush({ enabled: true, days, year: null });
    await settle(fixture);
    const months = [...root().querySelectorAll('[data-month]')].map((one) => one.textContent);
    expect(months).toHaveLength(2);
    expect(months[0]).toContain('November 2026: 0.2 km');
    expect(months[1]).toContain('October 2026: 64.5 km');
    expect(months[1]).toContain('Train, 58.1 km');
    expect(root().querySelector('[data-year]')).toBeNull();
  });

  it('shows the year, and the mobility day only from the threshold on', async () => {
    const year = { year: 2026, kilometres: 28_499.9, thresholdKilometres: 28_500 };
    request().flush({ enabled: true, days, year });
    await settle(fixture);
    const line = () => root().querySelector('[data-year]')?.textContent;
    expect(line()).toContain('28,499.9 of 28,500 km');
    expect(line()).not.toContain('right to a mobility day');

    fixture = TestBed.createComponent(MyTravel);
    fixture.detectChanges();
    request().flush({ enabled: true, days, year: { ...year, kilometres: 28_500 } });
    await settle(fixture);
    expect(line()).toContain('right to a mobility day');
    expect(line()).toContain('31 March 2027');
  });

  it('stays hidden while there is nothing, or no connection', async () => {
    request().flush({ enabled: false, days: [], year: null });
    await settle(fixture);
    expect(root().textContent.trim()).toBe('');
    fixture = TestBed.createComponent(MyTravel);
    fixture.detectChanges();
    request().error(new ProgressEvent('error'));
    await settle(fixture);
    expect(root().textContent.trim()).toBe('');
  });
});
