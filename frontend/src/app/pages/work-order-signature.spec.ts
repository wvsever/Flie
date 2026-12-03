import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { Material, Signature, WorkOrder } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { canonicalSummary, sha256Hex, summaryMaterials } from './signatures';
import { WorkOrderSignature } from './work-order-signature';

const ORDER: WorkOrder = {
  id: 'o1',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12',
  title: 'Replace gutter',
  description: 'North side',
  plannedOn: '2026-12-02',
  assigneeWorkerId: 'w1',
  assigneeName: 'Robin',
  state: 'completed',
  completionNote: 'Fitted and tested',
  version: 4,
  createdAt: '2026-12-01T08:00:00.000Z',
  updatedAt: '2026-12-02T08:00:00.000Z',
};
const BRACKETS: Material = {
  id: 'm1',
  workOrderId: 'o1',
  item: 'Gutter bracket',
  quantityThousandths: 8000,
  unit: 'piece',
  reversesId: null,
  reversedById: null,
  bookedByName: 'Robin',
  bookedAt: '2026-12-02T08:00:00.000Z',
  mine: true,
};
const SIGNED: Signature = {
  id: 's1',
  orderVersion: 2,
  signerName: 'Ann Peeters',
  strokes: '10,20 30,40',
  digest: 'a'.repeat(64),
  signedAt: '2026-12-01T15:00:00.000Z',
  capturedByName: 'Robin',
  current: false,
};

async function render(
  options: { reviewer?: boolean; signatures?: Signature[]; language?: 'nl' } = {},
) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
    ],
  });
  TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
  const i18n = TestBed.inject(I18n);
  if (options.language !== undefined) {
    i18n.choose(options.language);
    TestBed.tick();
    await i18n.loadPages();
    await i18n.ready();
  }
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(WorkOrderSignature);
  fixture.componentRef.setInput('order', ORDER);
  fixture.componentRef.setInput('reviewer', options.reviewer ?? false);
  fixture.detectChanges();
  await settle(fixture);
  http
    .expectOne('/api/v1/work-orders/o1/signatures')
    .flush({ signatures: options.signatures ?? [] });
  http.expectOne('/api/v1/work-orders/o1/materials').flush({ materials: [BRACKETS] });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const button = (name: string) =>
    [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === name);
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  return { fixture, http, root, button, text, outbox: TestBed.inject(Outbox) };
}

describe('WorkOrderSignature', () => {
  it('shows the customer what they confirm and sends the digest of exactly that', async () => {
    const { fixture, http, root, button, text, outbox } = await render();
    button('Ask the customer to sign')?.click();
    await settle(fixture);
    expect(text()).toContain('Replace gutter · Harbour Lane 12');
    expect(text()).toContain('8 pieces · gutter bracket');
    expect(text()).toContain('I confirm this work was completed as described.');
    expect(text()).toContain('The company keeps your name and signature');
    // A name is needed; the drawing is not.
    button('Sign')?.click();
    await settle(fixture);
    expect(text()).toContain('Type the customer’s name.');
    const input = root.querySelector<HTMLInputElement>('input[name=signerName]');
    if (input === null) throw new Error('no name field');
    input.value = ' Ann  Peeters ';
    input.dispatchEvent(new Event('input'));
    button('Sign')?.click();
    // The digest is computed asynchronously; wait for the request rather than for one settle.
    let found = http.match('/api/v1/work-orders/o1/signatures');
    for (let tries = 0; tries < 50 && found.length === 0; tries += 1) {
      await settle(fixture);
      await new Promise((resolve) => setTimeout(resolve, 10));
      found = http.match('/api/v1/work-orders/o1/signatures');
    }
    expect(found).toHaveLength(1);
    const [sent] = found;
    if (sent === undefined) throw new Error('no signature sent');
    expect(sent.request.method).toBe('POST');
    const expected = await sha256Hex(canonicalSummary(ORDER, summaryMaterials([BRACKETS])));
    expect(sent.request.body).toMatchObject({
      version: 4,
      signerName: 'Ann Peeters',
      strokes: '',
      shownDigest: expected,
    });
    // Offline, it waits on the phone.
    sent.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    expect(outbox.pending()).toHaveLength(1);
    expect(text()).toContain('Waiting to send');
    expect(button('Ask the customer to sign')).toBeUndefined();
  });

  it('shows an earlier signature and asks for a new one for the current work', async () => {
    const { root, text, button } = await render({ signatures: [SIGNED] });
    expect(text()).toContain('Signed by Ann Peeters');
    expect(text()).toContain('For an earlier version');
    expect(root.querySelector('svg path')?.getAttribute('d')).toBe('M10 20L30 40');
    expect(button('Ask the customer to sign')).toBeDefined();
  });

  it('offers no new signature while the current work is signed', async () => {
    const { button } = await render({
      signatures: [{ ...SIGNED, orderVersion: 4, current: true }],
    });
    expect(button('Ask the customer to sign')).toBeUndefined();
  });

  it('gives the customer a copy of the current signed work, printed by the browser', async () => {
    const current = { ...SIGNED, orderVersion: 4, current: true, digest: 'b'.repeat(64) };
    const { fixture, root, button, text } = await render({ signatures: [current] });
    button('Copy for the customer')?.click();
    await settle(fixture);
    const copy = root.querySelector('.customer-copy')?.textContent.replace(/\s+/g, ' ') ?? '';
    expect(copy).toContain('Completed work, signed by the customer');
    expect(copy).toContain('Replace gutter · Harbour Lane 12');
    expect(copy).toContain('Note: Fitted and tested');
    expect(copy).toContain('8 pieces · Gutter bracket');
    expect(copy).toContain('Signed by Ann Peeters on');
    expect(copy).toContain('Work order version 4.');
    expect(copy).toContain('b'.repeat(64));
    expect(copy).toContain('Flie makes no claim about its legal effect.');
    let printed = false;
    const print = vi.spyOn(window, 'print').mockImplementation(() => {
      printed = document.body.classList.contains('printing-copy');
    });
    button('Print or save as PDF')?.click();
    print.mockRestore();
    expect(printed).toBe(true);
    window.dispatchEvent(new Event('afterprint'));
    expect(document.body.classList.contains('printing-copy')).toBe(false);
    expect(text()).toContain('Hide the copy');
  });

  it('offers no copy of an earlier version', async () => {
    const { button } = await render({ signatures: [SIGNED] });
    expect(button('Copy for the customer')).toBeUndefined();
  });

  it('speaks Dutch', async () => {
    const { text } = await render({ language: 'nl' });
    expect(text()).toContain('Laat de klant tekenen');
  });
});
