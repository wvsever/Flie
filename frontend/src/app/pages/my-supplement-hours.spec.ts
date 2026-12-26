import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { MySupplementHours } from './my-supplement-hours';

// BC35, ADR 0118 amendment of 26 December 2026: a worker's own hours; synthetic data.
describe('MySupplementHours (BC35)', () => {
  let fixture: ComponentFixture<MySupplementHours>;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MySupplementHours);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const request = () => http.expectOne('/api/v1/me/supplement-hours');

  it('lists each day once, with the kind of work, its percentage and the time', async () => {
    request().flush({
      enabled: true,
      hours: [
        { date: '2026-11-03', supplement: 'breakers', caseNo: 0, minutes: 90 },
        { date: '2026-11-03', supplement: 'sandblasting', caseNo: 0, minutes: 60 },
        { date: '2026-10-30', supplement: 'night', caseNo: 0, minutes: 120 },
      ],
    });
    await vi.waitFor(async () => {
      await settle(fixture);
      expect(root().querySelectorAll('li')).toHaveLength(2);
    });
    const [first, second] = [...root().querySelectorAll('li')].map((one) => one.textContent);
    expect(first).toContain('3 Nov 2026');
    expect(first).toMatch(/1:30 hours, \+\d+(\.\d)?%: /);
    expect(first).toMatch(/1:00 hours, \+\d+(\.\d)?%: /);
    expect(second).toContain('2:00 hours, +');
    expect(root().textContent).not.toContain('€');
  });

  it('stays hidden while there is nothing, or no connection', async () => {
    request().flush({ enabled: false, hours: [] });
    await settle(fixture);
    expect(root().textContent.trim()).toBe('');
    fixture = TestBed.createComponent(MySupplementHours);
    fixture.detectChanges();
    request().error(new ProgressEvent('error'));
    await settle(fixture);
    expect(root().textContent.trim()).toBe('');
  });
});
