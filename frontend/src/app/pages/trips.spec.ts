import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { Trip, TripList } from '../api/models';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { Trips } from './trips';

const TRIP: Trip = {
  id: 't1',
  vehicleId: 'v1',
  vehicleLabel: 'Van 1 (demo)',
  plate: null,
  unit: 'km',
  workerId: 'w1',
  workerName: 'Robin Worker (demo)',
  tripDate: '2026-11-30',
  startReading: 1000,
  endReading: 1500,
  recordedStartReading: 1000,
  recordedEndReading: 1500,
  purpose: 'site',
  worksiteId: null,
  worksiteLabel: null,
  recordedBy: 'u1',
  recordedAt: '2026-11-30T16:00:00.000Z',
  version: 1,
  corrections: [],
};

describe('Trips', () => {
  let fixture: ComponentFixture<Trips>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(role: 'admin' | 'employee', list: TripList): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Someone', role });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Trips);
    fixture.detectChanges();
    http.expectOne((request) => request.url.startsWith('/api/v1/trips?from=')).flush(list);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('lists a worker’s own trips with totals, and offers no correction', async () => {
    await render('employee', {
      from: '2026-11-01',
      to: '2026-11-30',
      complete: false,
      trips: [TRIP],
    });
    expect(root.textContent).toContain('Your own trips.');
    expect(root.querySelector('.trip-totals')?.textContent).toContain('500 km');
    expect(root.textContent).toContain('Site travel');
    expect(root.textContent).not.toContain('Correct readings');
  });

  it('builds the CSV on the device from what was shown', async () => {
    await render('employee', {
      from: '2026-11-01',
      to: '2026-11-30',
      complete: false,
      trips: [TRIP],
    });
    const created: Blob[] = [];
    const original = URL.createObjectURL.bind(URL);
    URL.createObjectURL = (blob: Blob | MediaSource) => {
      if (blob instanceof Blob) created.push(blob);
      return 'blob:trips';
    };
    // The test browser cannot follow a download link; count the click instead.
    const click = Object.getOwnPropertyDescriptor(HTMLAnchorElement.prototype, 'click');
    const downloads: string[] = [];
    Object.defineProperty(HTMLAnchorElement.prototype, 'click', {
      configurable: true,
      value(this: HTMLAnchorElement) {
        downloads.push(this.download);
      },
    });
    try {
      const download = [...root.querySelectorAll<HTMLButtonElement>('button')].find((button) =>
        button.textContent.includes('Download CSV'),
      );
      download?.click();
      await settle(fixture);
    } finally {
      URL.createObjectURL = original;
      if (click === undefined) delete (HTMLAnchorElement.prototype as { click?: unknown }).click;
      else Object.defineProperty(HTMLAnchorElement.prototype, 'click', click);
    }
    expect(downloads).toEqual(['flie-trips-2026-11-01-2026-11-30.csv']);
    expect(created).toHaveLength(1);
    const text = await created[0]?.text();
    expect(text).toContain('"tripDate","workerReference"');
    expect(text).toContain('"2026-11-30","w1","Robin Worker (demo)","Van 1 (demo)"');
    expect(root.textContent).toContain('made on this device');
  });

  it('lets an administrator correct readings with a reason, keeping the version read', async () => {
    await render('admin', { from: '2026-11-01', to: '2026-11-30', complete: true, trips: [TRIP] });
    expect(root.textContent).toContain('Every trip recorded in the company.');
    root.querySelector<HTMLButtonElement>('button[aria-label^="Correct the readings"]')?.click();
    await settle(fixture);
    const end = root.querySelector<HTMLInputElement>('#fix-end-t1');
    const reason = root.querySelector<HTMLInputElement>('#fix-reason-t1');
    if (end === null || reason === null) throw new Error('no correction form');
    end.value = '1050';
    end.dispatchEvent(new Event('input'));
    reason.value = 'Extra digit in the end reading';
    reason.dispatchEvent(new Event('input'));
    await settle(fixture);
    const save = [...root.querySelectorAll<HTMLButtonElement>('button[type="submit"]')].find(
      (button) => button.textContent.includes('Save correction'),
    );
    save?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/trips/t1/corrections' });
    expect(request.request.body).toMatchObject({
      version: 1,
      startReading: 1000,
      endReading: 1050,
      reason: 'Extra digit in the end reading',
    });
    request.flush({ trip: TRIP, replayed: false });
    await settle(fixture);
    http
      .expectOne((r) => r.url.startsWith('/api/v1/trips?from='))
      .flush({
        from: '2026-11-01',
        to: '2026-11-30',
        complete: true,
        trips: [
          {
            ...TRIP,
            endReading: 1050,
            version: 2,
            corrections: [
              {
                id: 'c1',
                tripId: 't1',
                previousStartReading: 1000,
                previousEndReading: 1500,
                startReading: 1000,
                endReading: 1050,
                reason: 'Extra digit in the end reading',
                correctedBy: 'u',
                correctedByName: 'Alex Admin (demo)',
                correctedAt: '2026-12-01T08:00:00.000Z',
              },
            ],
          },
        ],
      });
    await settle(fixture);
    expect(root.textContent).toContain('Correction saved.');
    expect(root.textContent).toContain('Recorded as 1,000 to 1,500');
    expect(root.textContent).toContain('Corrected by Alex Admin (demo): Extra digit');
  });
});
