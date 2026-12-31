import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { VehicleView, Worker } from '../api/models';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import type { PaperFiles } from './record-files';
import type { VehiclePaper } from './vehicle-paper-rules';
import { Vehicles } from './vehicles';

const ROBIN: Worker = {
  id: 'w1',
  displayName: 'Robin Worker (demo)',
  userId: 'u1',
  active: true,
  erased: false,
  version: 1,
  engagements: [],
};
const KIM: Worker = { ...ROBIN, id: 'w2', displayName: 'Kim Roofer (demo)', userId: null };
const VAN: VehicleView = {
  id: 'v1',
  label: 'Van 1 (demo)',
  plate: '1-ABC-123',
  unit: 'km',
  state: 'active',
  version: 1,
  fuel: 'diesel',
  category: 'n1',
  euroStandard: 'euro-4',
  n1Class: null,
  firstRegisteredOn: null,
  lastReading: 1042,
  assignments: [
    {
      id: 'a1',
      vehicleId: 'v1',
      workerId: 'w1',
      workerName: 'Robin Worker (demo)',
      startsOn: '2026-11-01',
      endsOn: null,
      version: 1,
    },
  ],
};

describe('Vehicles', () => {
  let fixture: ComponentFixture<Vehicles>;
  let http: HttpTestingController;
  let root: HTMLElement;

  function flushLoad(
    vehicles: VehicleView[],
    papers: VehiclePaper[] = [],
    files: PaperFiles = { files: [], ready: true },
  ): void {
    http.expectOne('/api/v1/vehicles').flush({ vehicles });
    http.expectOne('/api/v1/workers').flush({ workers: [ROBIN, KIM] });
    http.expectOne('/api/v1/vehicle-papers').flush({ papers, reminderDays: 14 });
    http.expectOne('/api/v1/vehicle-paper-files').flush(files);
  }

  async function render(
    vehicles: VehicleView[],
    papers: VehiclePaper[] = [],
    files?: PaperFiles,
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Vehicles);
    fixture.detectChanges();
    flushLoad(vehicles, papers, files);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('lists each vehicle with its unit, last reading and who has it', async () => {
    await render([VAN]);
    expect(root.textContent).toContain('Van 1 (demo)');
    expect(root.textContent).toContain('Kilometres');
    expect(root.textContent).toContain('Last reading 1,042 km');
    expect(root.querySelector('.vehicle-assignments')?.textContent).toContain(
      'Robin Worker (demo)',
    );
  });

  it('shows a reading typed with the costs only when it is higher than the last trip', async () => {
    await render([{ ...VAN, costReading: 2_500 }]);
    expect(root.textContent).toContain('Last reading 1,042 km');
    expect(root.textContent).toContain('2,500 km noted with a cost');
    fixture.destroy();
    TestBed.resetTestingModule();
    await render([{ ...VAN, costReading: 900 }]);
    expect(root.textContent).not.toContain('noted with a cost');
  });

  it('offers the paper itself to download, by paper, and says when the key is missing', async () => {
    const certificate: VehiclePaper = {
      id: 'p1',
      vehicleId: 'v1',
      kind: 'inspection-certificate',
      reference: null,
      category: null,
      validUntil: '2027-04-05',
      version: 1,
    };
    const stored = {
      id: 'f1',
      paperId: 'p1',
      contentType: 'application/pdf',
      sizeBytes: 2048,
      addedAt: '2026-12-01T10:00:00.000Z',
    };
    await render([VAN], [certificate], {
      files: [stored, { ...stored, id: 'f2', paperId: 'other' }],
      ready: true,
    });
    const links = [...root.querySelectorAll<HTMLAnchorElement>('[data-paper-file] a')];
    expect(links.map((one) => one.getAttribute('href'))).toEqual([
      '/api/v1/vehicle-papers/p1/files/f1',
    ]);
    expect(links[0]?.getAttribute('aria-label')).toContain(
      'Inspection certificate of Van 1 (demo), until',
    );
    expect(root.textContent).toContain('Add the paper itself');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    root.querySelector<HTMLButtonElement>('[data-paper-file] button')?.click();
    await settle(fixture);
    http
      .expectOne({ method: 'DELETE', url: '/api/v1/vehicle-papers/p1/files/f1' })
      .flush({ removed: true });
    await settle(fixture);
    flushLoad([VAN], [certificate], { files: [], ready: false });
    await settle(fixture);
    expect(root.querySelector('[data-paper-file]')).toBeNull();
    expect(root.querySelector('input[type="file"]')).toBeNull();
    expect(root.textContent).toContain('must first set the key');
    confirm.mockRestore();
  });

  it('shows and saves the emission facts the zone check reads', async () => {
    await render([VAN]);
    expect(root.textContent).toContain('Emissions: Diesel · Van (N1) · Euro 4');
    type('#euro-v1', 'euro-6d-temp');
    type('#class-v1', 'ii');
    type('#registered-v1', '2020-10-01');
    await settle(fixture);
    root
      .querySelector<HTMLButtonElement>('button[aria-label="Save the emissions of Van 1 (demo)"]')
      ?.click();
    const request = http.expectOne({ method: 'PATCH', url: '/api/v1/vehicles/v1' });
    expect(request.request.body).toEqual({
      fuel: 'diesel',
      category: 'n1',
      euroStandard: 'euro-6d-temp',
      n1Class: 'ii',
      n2Mass: null,
      mobileCrane: false,
      hybridCo2: null,
      firstRegisteredOn: '2020-10-01',
      version: 1,
    });
    request.flush({});
    await settle(fixture);
    expect(root.textContent).toContain('Emissions saved.');
  });

  it('chooses the Euro standard from the code on the papers, and never sends the code', async () => {
    await render([VAN]);
    const code = must(root.querySelector<HTMLInputElement>('#euro-code-v1'));
    const typeCode = async (text: string): Promise<string> => {
      code.value = text;
      code.dispatchEvent(new Event('input'));
      await settle(fixture);
      return must(root.querySelector('[data-euro-code]')).textContent;
    };
    const euro = (): string => must(root.querySelector<HTMLSelectElement>('#euro-v1')).value;
    expect(await typeCode('ZA')).toContain('no Euro standard');
    expect(euro()).toBe('euro-4');
    // One letter counts for a heavy lorry only, also when the category is chosen afterwards.
    expect(await typeCode('D')).toContain('no Euro standard');
    type('#category-v1', 'n3');
    await settle(fixture);
    expect(euro()).toBe('euro-vi-d');
    type('#category-v1', 'n1');
    expect(await typeCode('eb')).toContain('Euro 6e-bis');
    expect(euro()).toBe('euro-6e-bis');
    expect(root.querySelector('[data-euro-6e]')?.textContent).toContain('at least Euro 6d');
    root
      .querySelector<HTMLButtonElement>('button[aria-label="Save the emissions of Van 1 (demo)"]')
      ?.click();
    const request = http.expectOne({ method: 'PATCH', url: '/api/v1/vehicles/v1' });
    expect(request.request.body).toMatchObject({ euroStandard: 'euro-6e-bis' });
    expect(JSON.stringify(request.request.body)).not.toContain('"eb"');
    request.flush({});
    await settle(fixture);
  });

  it('names the Walloon parking disc for a lorry only (ADR 0021)', async () => {
    await render([VAN]);
    const disc = () => root.querySelector('[data-parking-disc]')?.textContent;
    expect(disc()).toBeUndefined();
    type('#category-v1', 'n3');
    await settle(fixture);
    expect(disc()).toContain('from 1 June 2027');
    expect(disc()).toContain('no lawyer checked it');
  });

  // BC45, ADR 0049: the papers' end dates, typed; never a copy.
  it('shows when the inspection certificate ended, and records an authorisation', async () => {
    await render(
      [VAN],
      [
        {
          id: 'p1',
          vehicleId: 'v1',
          kind: 'inspection-certificate',
          reference: 'SYNTH-CERT-0001',
          category: null,
          validUntil: '2020-03-15',
          version: 1,
        },
      ],
    );
    expect(root.textContent).toContain('Papers: inspection certificate ended on');
    expect(root.textContent).toContain('Inspection certificate SYNTH-CERT-0001, until');
    expect(root.querySelector('[data-on-board]')).toBeNull();
    // Each region's official page on the chosen paper (ADR 0049 amendment of 23 December 2026).
    const pages = (): (string | null)[] =>
      [...root.querySelectorAll('[data-regional-pages] a')].map((a) => a.getAttribute('href'));
    const inspection = pages();
    expect(inspection).toHaveLength(3);
    type('#paper-kind-v1', 'exceptional-transport');
    await settle(fixture);
    // The on-board line, as help text only (ADR 0049 amendment of 7 December 2026).
    const onBoard = root.querySelector('[data-on-board]')?.textContent;
    expect(onBoard).toContain('royal decree of 2 June 2010, art. 36');
    expect(onBoard).toContain('decree of 4 April 2019 applies (art. 8, § 2)');
    // When it may not drive, per region, as help text only (ADR 0049 amendment of 29 December 2026).
    const bans = root.querySelectorAll('[data-bans] li');
    expect(bans).toHaveLength(5);
    expect(bans[2]?.textContent).toContain('Saturday 12:00 in Flanders and Brussels');
    expect(pages()).toHaveLength(3);
    expect(pages().some((url) => inspection.includes(url))).toBe(false);
    type('#paper-until-v1', '2027-04-05');
    type('#paper-category-v1', '3');
    await settle(fixture);
    root
      .querySelector<HTMLButtonElement>('button[aria-label="Record a paper for Van 1 (demo)"]')
      ?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/vehicle-papers' });
    expect(request.request.body).toMatchObject({
      vehicleId: 'v1',
      kind: 'exceptional-transport',
      category: 3,
      reference: null,
      validUntil: '2027-04-05',
    });
    request.flush({});
    await settle(fixture);
    expect(root.textContent).toContain('Paper saved.');
  });

  it('asks to download a tachograph before a vehicle leaves, without blocking (BC119)', async () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValue(true);
    await render([VAN]);
    const archive = async (): Promise<void> => {
      root.querySelector<HTMLButtonElement>(`button[aria-label="Archive: ${VAN.label}"]`)?.click();
      await settle(fixture);
      const tachograph = {
        needed: true,
        downloadedOn: '2027-01-04',
        inspectedOn: null,
        version: 1,
      };
      http.expectOne('/api/v1/vehicle-tachographs').flush({
        today: '2027-02-10',
        vehicles: [{ vehicleId: VAN.id, label: VAN.label, plate: null, tachograph }],
      });
      await settle(fixture);
    };
    await archive();
    expect(confirm.mock.calls[0]?.[0]).toContain('was not downloaded today');
    http.expectNone({ method: 'PUT', url: `/api/v1/vehicles/${VAN.id}/state` });
    await archive();
    http.expectOne((request) => request.method !== 'GET').flush({});
    await settle(fixture);
    flushLoad([]);
    await settle(fixture);
    confirm.mockRestore();
  });

  it('adds a vehicle with a fixed unit', async () => {
    await render([]);
    type('#vehicle-label', 'Truck (demo)');
    type('#vehicle-unit', 'mi');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('.col-side button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/vehicles' });
    expect(request.request.body).toEqual({ label: 'Truck (demo)', plate: null, unit: 'mi' });
    request.flush({});
    await settle(fixture);
    flushLoad([]);
    await settle(fixture);
    expect(root.textContent).toContain('Vehicle added.');
  });

  it('says that a vehicle in use can change hands on the last day', async () => {
    await render([VAN]);
    expect(root.querySelector('[data-handover-hint]')?.textContent).toContain('on the same day');
    fixture.destroy();
  });

  it('explains an overlapping assignment of a shared vehicle in words', async () => {
    await render([VAN]);
    type('#assign-worker-v1', 'w2');
    type('#assign-from-v1', '2026-11-30');
    await settle(fixture);
    [...root.querySelectorAll<HTMLButtonElement>('button[type="submit"]')]
      .find((button) => button.textContent.trim() === 'Assign')
      ?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/vehicles/v1/assignments' });
    expect(request.request.body).toEqual({ workerId: 'w2', startsOn: '2026-11-30', endsOn: null });
    request.flush(
      { status: 409, reason: 'overlapping-vehicle-assignment' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    flushLoad([VAN]);
    await settle(fixture);
    expect(root.querySelector('.notice-error')?.textContent).toContain(
      'End their assignment first. It can go to somebody else from that last day on.',
    );
  });
});
