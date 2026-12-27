import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { PHOTO_UPLOADER, PhotoQueue, type UploadResult } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { SiteWasteRemovals } from './site-waste-removals';
import type { RemovalFiles } from './record-files';
import type { WasteInvoice, WasteRemoval } from './waste-rules';

const URL = '/api/v1/worksites/s1/waste-removals';
const FILES = '/api/v1/waste-removal-files';
const line: WasteRemoval = {
  id: 'r1',
  removedOn: '2026-12-01',
  stream: 'wood',
  description: null,
  wasteCode: null,
  kilograms: 1250,
  carrier: 'collector',
  transportMode: null,
  collectorRole: 'collector',
  collectorName: 'Example Containers',
  collectorAddress: 'Example Street 1',
  collectorNumber: '0000000097',
  destinationName: 'Example Sorting',
  destinationAddress: null,
  destinationNumber: null,
  processing: null,
  documentKind: null,
  documentNumber: null,
  paperPlace: null,
  supplierInvoiceId: null,
  hasPhoto: false,
  version: 3,
};
const invoice: WasteInvoice = {
  id: 'i1',
  kind: 'invoice',
  supplierName: 'Example Containers',
  number: 'SYNTH-9',
  issuedOn: '2026-12-05',
};

const uploads: string[] = [];
let uploaded: UploadResult = { status: 201, body: null };

async function render(
  answer: object,
  canManage = false,
  files: RemovalFiles = { files: [], ready: true },
) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      {
        provide: PHOTO_UPLOADER,
        useValue: (url: string) => {
          uploads.push(url);
          return Promise.resolve(uploaded);
        },
      },
    ],
  });
  uploads.length = 0;
  TestBed.inject(Session).user.set({ id: 'sam', displayName: 'Sam', role: 'supervisor' });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteWasteRemovals);
  const shown: boolean[] = [];
  fixture.componentInstance.shown.subscribe((value) => shown.push(value));
  fixture.componentRef.setInput('siteId', 's1');
  fixture.componentRef.setInput('siteLabel', 'Harbour');
  fixture.componentRef.setInput('region', 'flanders');
  fixture.componentRef.setInput('canManage', canManage);
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne(URL).flush(answer);
  await settle(fixture);
  if (canManage) http.expectOne(FILES).flush(files);
  else http.expectNone(FILES);
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const type = (id: string, value: string, event = 'input'): void => {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(`#waste-${id}`);
    if (field === null) throw new Error(id);
    field.value = value;
    field.dispatchEvent(new Event(event));
  };
  return { http, fixture, root, shown, type };
}

describe('SiteWasteRemovals', () => {
  it('shows nothing while the company does not keep the register', async () => {
    const { root, shown } = await render({ enabled: false, removals: [] });
    expect(root.querySelector('section')).toBeNull();
    expect(shown).toEqual([false]);
  });

  it('counts missing receipts and names the empty columns, with no delete for a supervisor', async () => {
    const { root, shown } = await render({ enabled: true, removals: [line] });
    expect(shown).toEqual([true]);
    expect(root.querySelector('[role="note"]')?.textContent).toContain('recorded: 1.');
    const row = root.querySelector('li')?.textContent ?? '';
    expect(row).toContain('Receipt not recorded');
    expect(row).toContain('waste code');
    expect(row).not.toContain('name of the collector');
    expect(row).not.toContain('Remove');
    expect(root.textContent).not.toContain('Waste invoices');
  });

  it('shows the office a linked invoice until a line names it', async () => {
    const open = await render({ enabled: true, removals: [line], invoices: [invoice] }, true);
    expect(open.root.textContent).toContain('that no line names');
    TestBed.resetTestingModule();
    const named = { ...line, supplierInvoiceId: 'i1' };
    const done = await render({ enabled: true, removals: [named], invoices: [invoice] }, true);
    expect(done.root.textContent).not.toContain('that no line names');
  });

  it('offers the office the receipt itself, by line, and a supervisor only the photo', async () => {
    const stored = {
      id: 'f1',
      removalId: 'r1',
      contentType: 'application/pdf',
      sizeBytes: 2048,
      addedAt: '2026-12-05T10:00:00.000Z',
    };
    const files = { files: [stored, { ...stored, id: 'f2', removalId: 'other' }], ready: true };
    const answer = { enabled: true, removals: [line] };
    const office = await render(answer, true, files);
    const links = [...office.root.querySelectorAll<HTMLAnchorElement>('[data-paper-file] a')];
    expect(links.map((one) => one.getAttribute('href'))).toEqual([
      '/api/v1/waste-removals/r1/files/f1',
    ]);
    expect(links[0]?.getAttribute('aria-label')).toContain('Wood');
    expect(office.root.textContent).toContain('Add the receipt as a PDF or scan');
    TestBed.resetTestingModule();
    const noKey = await render(answer, true, { files: [], ready: false });
    expect(noKey.root.textContent).toContain('must first set the key');
    expect(noKey.root.textContent).not.toContain('Add the receipt as a PDF or scan');
    TestBed.resetTestingModule();
    const supervisor = await render(answer);
    expect(supervisor.root.textContent).toContain('Add a photo of the receipt');
    expect(supervisor.root.textContent).not.toContain('Add the receipt as a PDF or scan');
  });

  it('fills in a known collector, and keeps the id when a failed line is sent again', async () => {
    const { http, fixture, root, type } = await render({ enabled: true, removals: [line] });
    type('removedOn', '2026-12-02');
    type('kilograms', '800');
    type('collectorName', 'example containers');
    type('collectorName', 'example containers', 'change');
    const send = async () => {
      root.querySelector('form')?.dispatchEvent(new Event('submit'));
      await settle(fixture);
      return http.expectOne({ method: 'POST', url: URL });
    };
    const first = await send();
    expect(first.request.body).toMatchObject({
      kilograms: 800,
      collectorAddress: 'Example Street 1',
      collectorNumber: '0000000097',
      documentKind: null,
    });
    first.flush({ reason: 'site-archived' }, { status: 409, statusText: 'x' });
    await settle(fixture);
    expect(root.textContent).toContain('This site is archived');
    const second = await send();
    expect(second.request.body).toEqual(first.request.body);
    second.flush({});
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, removals: [line] });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Removal saved.');
  });

  it('asks which paper a number is on, and sends nothing yet', async () => {
    const { http, fixture, root, type } = await render({ enabled: true, removals: [] });
    type('documentNumber', 'SYNTH-1');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    expect(root.textContent).toContain('Choose which paper the number is on.');
    http.verify();
  });

  it('changes a line with the version it was read at', async () => {
    const { http, fixture, root, type } = await render({ enabled: true, removals: [line] });
    [...root.querySelectorAll('button')]
      .find((button) => button.textContent.trim() === 'Change')
      ?.click();
    await settle(fixture);
    type('documentKind', 'receipt', 'change');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const sent = http.expectOne({ method: 'PUT', url: '/api/v1/waste-removals/r1' });
    expect(sent.request.body).toMatchObject({
      version: 3,
      documentKind: 'receipt',
      stream: 'wood',
    });
  });

  it('keeps a line and its photo without a signal, and sends the photo after the line (ADR 0175)', async () => {
    const { http, fixture, root, type } = await render({ enabled: true, removals: [line] });
    const row = () => root.querySelector<HTMLElement>('[data-removal]');
    const lost = (method: string) => {
      http.expectOne({ method, url: URL }).error(new ProgressEvent('error'), { status: 0 });
    };
    type('stream', 'rubble', 'change');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    lost('POST');
    await settle(fixture);
    lost('GET');
    await settle(fixture);
    expect(root.querySelector('[data-offline]')).not.toBeNull();
    expect(row()?.textContent).toContain('waiting to be sent');
    expect(row()?.querySelector('.row-actions')).toBeNull();
    // The photo waits for its line.
    const queue = TestBed.inject(PhotoQueue);
    const id = row()?.querySelector('input')?.getAttribute('data-for') ?? '';
    await queue.add(
      '',
      new Blob(['x']),
      undefined,
      undefined,
      undefined,
      `/waste-removals/${id}/photo`,
    );
    await settle(fixture);
    expect(row()?.querySelector('[data-waiting-photo]')).not.toBeNull();
    expect(uploads).toEqual([]);

    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    const sent = http.expectOne({ method: 'POST', url: URL });
    expect(sent.request.body).toMatchObject({ id, stream: 'rubble' });
    sent.flush({});
    await settle(fixture);
    const stored = { ...line, id, stream: 'rubble' };
    http.expectOne(URL).flush({ enabled: true, removals: [stored, line] });
    await settle(fixture);
    expect(uploads).toEqual([`/api/v1/waste-removals/${id}/photo`]);
    http.expectOne(URL).flush({ enabled: true, removals: [{ ...stored, hasPhoto: true }, line] });
    await settle(fixture);
    expect(root.querySelectorAll('[data-removal]')).toHaveLength(2);
    expect(root.querySelector('[data-waiting-photo]')).toBeNull();
    fixture.destroy();
    http.verify();
  });

  it('shows a line that was refused later, and puts it back in the form', async () => {
    const { http, fixture, root, type } = await render({ enabled: true, removals: [] });
    type('kilograms', '700');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    for (const method of ['POST', 'GET']) {
      http.expectOne({ method, url: URL }).error(new ProgressEvent('error'), { status: 0 });
      await settle(fixture);
    }
    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    http
      .expectOne({ method: 'POST', url: URL })
      .flush({ reason: 'range', field: 'kilograms' }, { status: 422, statusText: 'x' });
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, removals: [] });
    await settle(fixture);
    expect(root.querySelector('[data-refused]')?.textContent).toContain('whole kilograms');
    [...root.querySelectorAll('button')]
      .find((b) => b.textContent.trim() === 'Correct it')
      ?.click();
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('#waste-kilograms')?.value).toBe('700');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    http.expectOne({ method: 'POST', url: URL }).flush({});
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, removals: [line] });
    await settle(fixture);
    expect(root.querySelector('[data-refused]')).toBeNull();
    fixture.destroy();
  });

  it('says why a photo was refused', async () => {
    const { http, fixture, root } = await render({ enabled: true, removals: [line] });
    uploaded = { status: 409, body: { reason: 'storage-budget' } };
    await TestBed.inject(PhotoQueue).add(
      '',
      new Blob(['x']),
      undefined,
      undefined,
      undefined,
      '/waste-removals/r1/photo',
    );
    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, removals: [line] });
    await settle(fixture);
    uploaded = { status: 201, body: null };
    expect(uploads).toHaveLength(1);
    expect(root.querySelector('[data-waiting-photo]')?.textContent).not.toContain('waiting');
    fixture.destroy();
  });
});
