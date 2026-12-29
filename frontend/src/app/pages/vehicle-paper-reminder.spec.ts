import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { VehiclePaperReminder } from './vehicle-paper-reminder';

// BC45: the Overview names a service that is due, also when no paper is recorded. Synthetic data.
describe('VehiclePaperReminder', () => {
  let fixture: ComponentFixture<VehiclePaperReminder>;
  let http: HttpTestingController;
  const today = localToday('Europe/Brussels');

  async function answer(vehicle: object): Promise<HTMLElement> {
    http.expectOne('/api/v1/vehicle-papers').flush({ papers: [], reminderDays: 14 });
    await settle(fixture);
    http
      .expectOne(`/api/v1/low-emission-derogations?from=${today}&to=${shiftDays(today, 15)}`)
      .flush({ derogations: [] });
    await settle(fixture);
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
});
