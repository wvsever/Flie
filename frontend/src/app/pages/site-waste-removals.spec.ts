import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { SiteWasteRemovals } from './site-waste-removals';
import type { WasteInvoice, WasteRemoval } from './waste-rules';

const URL = '/api/v1/worksites/s1/waste-removals';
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

async function render(answer: object, canManage = false) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteWasteRemovals);
  const shown: boolean[] = [];
  fixture.componentInstance.shown.subscribe((value) => shown.push(value));
  fixture.componentRef.setInput('siteId', 's1');
  fixture.componentRef.setInput('siteLabel', 'Harbour');
  fixture.componentRef.setInput('region', 'flanders');
  fixture.componentRef.setInput('canManage', canManage);
  fixture.detectChanges();
  http.expectOne(URL).flush(answer);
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

  it('fills in a known collector, and keeps the id when a failed line is sent again', async () => {
    const { http, fixture, root, type } = await render({ enabled: true, removals: [line] });
    type('removedOn', '2026-12-02');
    type('kilograms', '800');
    type('collectorName', 'example containers');
    type('collectorName', 'example containers', 'change');
    const send = () => {
      root.querySelector('form')?.dispatchEvent(new Event('submit'));
      return http.expectOne({ method: 'POST', url: URL });
    };
    const first = send();
    expect(first.request.body).toMatchObject({
      kilograms: 800,
      collectorAddress: 'Example Street 1',
      collectorNumber: '0000000097',
      documentKind: null,
    });
    first.flush({ reason: 'site-archived' }, { status: 409, statusText: 'x' });
    await settle(fixture);
    expect(root.textContent).toContain('This site is archived');
    const second = send();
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
});
