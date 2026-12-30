import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { extensionHorizon } from '../shared/derogations-ending';
import { settle } from '../testing/settle';
import { VehiclePaperReminder } from './vehicle-paper-reminder';

// BC45: the Overview names a service that is due, also when no paper is recorded. Synthetic data.
describe('VehiclePaperReminder', () => {
  let fixture: ComponentFixture<VehiclePaperReminder>;
  let http: HttpTestingController;
  const today = localToday('Europe/Brussels');

  async function answer(vehicle: object, derogations: object[] = []): Promise<HTMLElement> {
    http.expectOne('/api/v1/vehicle-papers').flush({ papers: [], reminderDays: 14 });
    await settle(fixture);
    http
      .expectOne(`/api/v1/low-emission-derogations?from=${today}&to=${extensionHorizon(today, 14)}`)
      .flush({ derogations });
    await settle(fixture);
    if (derogations.length > 0)
      http.expectOne('/api/v1/low-emission-zones').flush({
        zones: [
          { id: 'bru', name: 'Brussels (demo)', region: 'brussels' },
          { id: 'bru2', name: 'Brussels, second record (demo)', region: 'brussels' },
          { id: 'ghent', name: 'Ghent (demo)', region: 'flanders' },
        ],
      });
    http.expectOne('/api/v1/vehicles').flush({
      vehicles: [
        {
          id: 'v1',
          label: 'Van 1 (demo)',
          state: 'active',
          unit: 'km',
          lastReading: 49_500,
          ...vehicle,
        },
      ],
    });
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(VehiclePaperReminder);
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('names a vehicle whose service is due by its reading', async () => {
    const root = await answer({ serviceDueReading: 50_000 });
    expect(root.querySelector('[data-service-reminder]')?.textContent).toContain(
      'Van 1 (demo): 50,000 km.',
    );
  });

  it('says nothing when no service is near', async () => {
    const root = await answer({ serviceDueOn: shiftDays(today, 60), serviceDueReading: 90_000 });
    expect(root.textContent.trim()).toBe('');
  });

  // BC21: in Brussels an extension must be asked three months before the derogation ends.
  it('names the day to ask for an extension in Brussels, once', async () => {
    const derogation = { vehicleId: 'v1', firstDay: shiftDays(today, -900), reference: null };
    const root = await answer({}, [
      { ...derogation, id: 'd1', zoneId: 'bru', lastDay: shiftDays(today, 95) },
      { ...derogation, id: 'd2', zoneId: 'bru2', lastDay: shiftDays(today, 10) },
      { ...derogation, id: 'd3', zoneId: 'ghent', lastDay: shiftDays(today, 95) },
    ]);
    const notice = root.querySelector('[data-extension-reminder]');
    expect(notice?.querySelectorAll('li')).toHaveLength(2);
    expect(notice?.textContent).toContain('An extension had to be asked by');
    expect(notice?.textContent).toContain('Ask for the extension by');
    expect(root.querySelectorAll('.notice')).toHaveLength(1);
  });
});
