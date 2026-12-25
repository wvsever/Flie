import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { PHOTO_UPLOADER, PhotoQueue } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import { localToday } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import ServiceJob, { type JobPage } from './service-job';

// The technician's page (BC57, BC64, ADR 0176). Every site, appliance and number is invented.
const TODAY = localToday('Europe/Brussels');
const URL = '/api/v1/work-orders/o1/job';
const PAGE: JobPage = {
  enabled: true,
  siteLabel: 'Harbour Lane (demo)',
  address: 'Example Street 1',
  region: 'flanders',
  country: 'BE',
  today: TODAY,
  title: 'Look at the boiler (demo)',
  appliance: {
    id: 'b1',
    kind: 'boiler',
    label: 'Gas boiler (demo)',
    identifier: 'SYNTH-B-1',
    buildYear: 2020,
    fuel: 'gas',
    powerWatts: 24_000,
    refrigerant: null,
    gasGroup: null,
    chargeGrams: null,
    co2eKg: null,
    sealed: null,
    residential: null,
    leakDetection: null,
    visits: [],
    workerNumber: 'SYNTH-T-1',
    companyNumber: 'SYNTH-F-1',
  },
  complaint: {
    reportedOn: TODAY,
    description: 'Water at the window (demo)',
    nextStep: null,
    photos: ['p1'],
    repairs: [],
  },
};

describe('ServiceJob', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<ServiceJob>;
  let root: HTMLElement;
  const uploads: string[] = [];

  function setUp(): void {
    uploads.length = 0;
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
        {
          provide: PHOTO_UPLOADER,
          useValue: (url: string) => {
            uploads.push(url);
            return Promise.resolve({ status: 201, body: null });
          },
        },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    http = TestBed.inject(HttpTestingController);
  }
  async function mount(page: JobPage | null): Promise<void> {
    fixture = TestBed.createComponent(ServiceJob);
    fixture.componentRef.setInput('id', 'o1');
    fixture.detectChanges();
    await settle(fixture);
    read(page);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }
  function read(page: JobPage | null): void {
    const request = http.expectOne({ method: 'GET', url: URL });
    if (page === null) request.error(new ProgressEvent('error'), { status: 0 });
    else request.flush(page);
  }
  const type = (id: string, value: string, event = 'input'): void => {
    const field = must(root.querySelector<HTMLInputElement>(id));
    field.value = value;
    field.dispatchEvent(new Event(event));
    fixture.detectChanges();
  };
  const submit = async (n: number): Promise<void> => {
    must(root.querySelectorAll('form')[n]).dispatchEvent(new Event('submit'));
    await settle(fixture);
  };

  afterEach(() => {
    fixture.destroy();
    http.verify();
  });

  it('shows the plate and the complaint, offers the last numbers, and asks for no worker', async () => {
    setUp();
    await mount(PAGE);
    expect(root.textContent).toContain('SYNTH-B-1');
    expect(root.textContent).toContain('Water at the window (demo)');
    expect(root.querySelector('#visit-worker')).toBeNull();
    expect(root.querySelector<HTMLInputElement>('#visit-workerNumber')?.value).toBe('SYNTH-T-1');
    expect(root.querySelector<HTMLInputElement>('#visit-companyNumber')?.value).toBe('SYNTH-F-1');
    // The office removes photos, not the technician.
    expect(root.querySelector('.thumbs button')).toBeNull();
    expect(root.querySelector('.back-link')?.getAttribute('href')).toBe('/');
  });

  it('keeps a visit and a repair without a signal, shows them, and sends each once', async () => {
    setUp();
    await mount(PAGE);
    type('#visit-findings', 'Burner cleaned (demo)');
    type('#visit-parts', 'Ignition electrode (demo)');
    await submit(0);
    http
      .expectOne({ method: 'POST', url: `${URL}/visits` })
      .error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    read(null);
    await settle(fixture);
    expect(root.querySelector('[data-visit]')?.textContent).toContain('waiting to be sent');
    type('#field-repair-outcome', 'come-back', 'change');
    type('#field-repair-note', 'Seal replaced (demo)');
    await submit(1);
    http
      .expectOne({ method: 'POST', url: `${URL}/visits` })
      .error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    read(null);
    await settle(fixture);
    expect(root.querySelector('[data-repair]')?.textContent).toContain('Somebody must come back');

    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    const visit = http.expectOne({ method: 'POST', url: `${URL}/visits` });
    expect(visit.request.body).toMatchObject({
      findings: 'Burner cleaned (demo)',
      parts: 'Ignition electrode (demo)',
      workerNumber: 'SYNTH-T-1',
    });
    visit.flush({});
    await settle(fixture);
    const repair = http.expectOne({ method: 'POST', url: `${URL}/repairs` });
    expect(repair.request.body).toMatchObject({
      outcome: 'come-back',
      note: 'Seal replaced (demo)',
      doneOn: TODAY,
    });
    repair.flush({});
    await settle(fixture);
    read(PAGE);
    await settle(fixture);
    expect(root.textContent).not.toContain('waiting to be sent');
  });

  it('opens from what the phone kept, and keeps what is typed when the signal returns', async () => {
    setUp();
    await mount(PAGE);
    fixture.destroy();
    await mount(null);
    expect(root.textContent).toContain('No signal');
    expect(root.textContent).toContain('SYNTH-B-1');
    type('#visit-findings', 'Half a sentence');
    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    read({ ...PAGE });
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('#visit-findings')?.value).toBe('Half a sentence');
  });

  it('still sends a photo after the company stopped showing the page', async () => {
    setUp();
    const queue = TestBed.inject(PhotoQueue);
    const owner = '/work-orders/o1/job';
    const photo = await queue.add('', new Blob(['x']), undefined, undefined, undefined, owner);
    await mount({ ...PAGE, enabled: false, appliance: null, complaint: null });
    expect(uploads).toEqual([`${URL}/photos/${photo === 'full' ? '' : photo.id}`]);
    read({ ...PAGE, enabled: false, appliance: null, complaint: null });
    await settle(fixture);
    expect(root.querySelector('[data-off]')?.textContent).toContain('nothing to show here');
    expect(root.querySelector('form')).toBeNull();
  });
});
