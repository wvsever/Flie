import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import SuppliedProductForFile from './supplied-product';
import {
  hoursText,
  materialsTotal,
  minutesOf,
  productLines,
  promisesYear,
  type SuppliedProduct,
  type SuppliedProductPage,
} from './supplied-product-rules';

// BC95, ADR 0220. The synthetic heat pump boiler of the ticket's acceptance evidence.
const product = (over: Partial<SuppliedProduct> = {}): SuppliedProduct => ({
  version: 1,
  buyer: 'private',
  job: 'sale',
  product: 'Heat pump boiler (synthetic)',
  serial: 'SN-77-X',
  supplier: 'Supplier (synthetic)',
  orderReference: 'PO-9',
  deliveryNote: 'DN-4',
  deliveredOn: '2026-10-12',
  foundOn: '2027-12-01',
  toldOn: null,
  remedy: null,
  remedyOn: null,
  earlierRepairOn: null,
  ownMinutes: null,
  ownWorkCents: null,
  materialsCents: null,
  ...over,
});
const REPORTED = '2027-12-06';
const lines = (over: Partial<SuppliedProduct>) => productLines(product(over), REPORTED);
const notes = (over: Partial<SuppliedProduct>): string[] => lines(over).map(({ note }) => note);

describe('what follows from the days', () => {
  it('gives the two years and the days between finding and reporting', () => {
    expect(lines({})).toEqual([
      { note: 'twoYears', date: '2028-10-12' },
      { note: 'reported', days: 5 },
      { note: 'reportBy', date: '2028-02-01' },
      { note: 'claimBy', date: '2028-12-01' },
      { note: 'foundWithin', date: '2028-10-12' },
      { note: 'tell', warn: true },
    ]);
    expect(notes({ foundOn: '2027-12-05' })).toContain('reportedOne');
    expect(lines({ foundOn: '2027-10-05' })).toContainEqual({
      note: 'reportLate',
      date: '2027-12-05',
      warn: true,
    });
    expect(notes({ foundOn: REPORTED })).toContain('reportedSame');
  });

  it('adds one year for a repair chosen since 3 October 2026, once', () => {
    const repair = { remedy: 'repair', remedyOn: '2027-12-08' } as const;
    expect(lines(repair)).toContainEqual({ note: 'extended', date: '2029-10-12' });
    const second = lines({ ...repair, foundOn: '2027-12-01', earlierRepairOn: '2027-03-01' });
    expect(second).toContainEqual({ note: 'extendedBefore', date: '2029-10-12' });
    expect(second.map(({ note }) => note)).not.toContain('extended');
    expect(second).toContainEqual({ note: 'foundWithin', date: '2029-10-12' });
    expect(notes({ remedy: 'replacement', remedyOn: '2027-12-08' })).toContain('replacement');
    expect(notes({ remedy: 'repair' })).toContain('noRemedyDay');
  });

  it('promises no extra year once the two years are over or the year was used', () => {
    const late = { foundOn: '2028-11-01', remedy: 'repair', remedyOn: '2028-12-01' } as const;
    expect(notes(late)).toContain('extendedIf');
    expect(notes(late)).not.toContain('extended');
    expect(promisesYear(product())).toBe(true);
    for (const over of [
      { foundOn: '2028-11-01' },
      { deliveredOn: '2026-10-02' },
      { deliveredOn: null },
      { earlierRepairOn: '2027-03-01' },
    ])
      expect(promisesYear(product(over))).toBe(false);
  });

  it('starts on 3 October 2026, and says what is not known for an older delivery', () => {
    const old = { deliveredOn: '2025-05-01', foundOn: '2026-09-30', remedy: 'repair' } as const;
    expect(notes({ ...old, remedyOn: '2026-10-02' })).toContain('repairBefore');
    expect(notes({ ...old, remedyOn: '2026-10-02' })).not.toContain('tell');
    expect(notes({ ...old, remedyOn: '2026-10-03' })).toEqual(
      expect.arrayContaining(['tell', 'extended', 'soldBefore']),
    );
  });

  it('shows no dates for a business, for contracting work or without a delivery day', () => {
    expect(lines({ buyer: 'business' })).toEqual([{ note: 'business' }]);
    expect(lines({ job: 'contracting' })).toEqual([{ note: 'contracting' }]);
    expect(notes({ buyer: null, job: null })).toEqual(['askBuyer', 'askJob']);
    expect(lines({ deliveredOn: null, remedy: 'repair', remedyOn: '2027-12-08' })).toEqual([
      { note: 'noDelivery', warn: true },
      { note: 'reported', days: 5 },
      { note: 'reportBy', date: '2028-02-01' },
      { note: 'claimBy', date: '2028-12-01' },
      { note: 'tell', warn: true },
    ]);
    expect(notes({ foundOn: '2028-10-13' })).toContain('foundAfter');
    expect(notes({ foundOn: '2028-10-12' })).toContain('foundWithin');
  });

  it('reads hours as typed', () => {
    expect([minutesOf('1,5'), minutesOf('0.25'), minutesOf('x'), minutesOf('')]).toEqual([
      90,
      15,
      null,
      null,
    ]);
    expect(hoursText(100)).toBe('1.67');
    expect(minutesOf(hoursText(100))).toBe(100);
  });
});

describe('the page', () => {
  const page = (over: Partial<SuppliedProductPage> = {}): SuppliedProductPage => ({
    enabled: true,
    recorded: true,
    reportedOn: REPORTED,
    supplier: null,
    supplierReference: null,
    description: 'It leaks (synthetic)',
    product: product(),
    suggestions: { orders: [], devices: [], materials: [] },
    ...over,
  });
  async function open(first: SuppliedProductPage) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SuppliedProductForFile);
    fixture.componentRef.setInput('id', 'f1');
    await settle(fixture);
    http.expectOne('/api/v1/after-sales/f1/product').flush(first);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const field = (name: string) =>
      must(root.querySelector<HTMLInputElement | HTMLSelectElement>(`#field-${name}`));
    const type = (name: string, value: string): void => {
      field(name).value = value;
      field(name).dispatchEvent(
        new Event(name.startsWith('from') || name === 'paper' ? 'change' : 'input'),
      );
      fixture.detectChanges();
    };
    return { http, fixture, root, field, type };
  }

  it('shows the days, and prints the choice and the letter with the costs', async () => {
    const { root, type } = await open(
      page({ product: product({ ownMinutes: 90, ownWorkCents: 7500, materialsCents: 12_500 }) }),
    );
    expect(root.querySelector('[data-advice]')?.textContent).toContain(
      'Reported 5 days after it was found.',
    );
    const paper = () => root.querySelector('.paper-doc')?.textContent ?? '';
    expect(paper()).toContain('I choose repair.');
    expect(paper()).not.toContain('PO-9');
    type('paper', 'letter');
    for (const part of ['PO-9', 'DN-4', 'SN-77-X', '1.5 hours', '€200.00', 'art. 1649sexies'])
      expect(paper()).toContain(part);
  });

  it('offers the material of the work order, and fills it in only when asked', async () => {
    const line = { id: 'm1', item: 'Valve', quantityThousandths: 1500, unit: 'piece' };
    const materials = [
      { ...line, priceCents: 4001 },
      { ...line, id: 'm2', item: 'Glue', priceCents: null },
    ];
    expect(materialsTotal(materials)).toBe(6002);
    expect(materialsTotal(materials.slice(1))).toBeNull();
    const { root, field, fixture } = await open(
      page({ suggestions: { orders: [], devices: [], materials } }),
    );
    const list = must(root.querySelector('[data-materials]')).textContent;
    expect(list).toContain('Valve: 1.5 pieces, €60.02');
    expect(list).toContain('Glue: 1.5 pieces, no price known');
    expect(field('materialsCents').value).toBe('');
    must(
      [...root.querySelectorAll('button')].find((one) => one.textContent.includes('Take over')),
    ).click();
    await settle(fixture);
    expect(field('materialsCents').value).toBe('60.02');
  });

  it('gives no choice paper for a business, and names no consumer to the supplier', async () => {
    const { root, type } = await open(page({ product: product({ buyer: 'business' }) }));
    expect(root.querySelector('.paper-doc')).toBeNull();
    type('paper', 'letter');
    const paper = root.querySelector('.paper-doc')?.textContent ?? '';
    expect(paper).toContain('Our customer reported');
    expect(paper).not.toContain('1649sexies');
  });

  it('takes an order and an appliance over, and saves what was typed', async () => {
    const { http, fixture, root, field, type } = await open(
      page({
        recorded: false,
        product: null,
        supplier: 'Named on the complaint',
        suggestions: {
          orders: [
            {
              id: 'o1',
              supplier: 'Supplier (synthetic)',
              reference: 'PO-9',
              orderedOn: '2026-10-01',
              items: 'Boiler',
              deliveryNote: 'DN-4',
            },
          ],
          devices: [{ id: 'd1', name: 'Boiler in the cellar', serial: 'SN-1' }],
          materials: [],
        },
      }),
    );
    expect(field('supplier').value).toBe('Named on the complaint');
    type('fromOrder', 'o1');
    type('fromDevice', 'd1');
    await settle(fixture);
    expect(field('supplier').value).toBe('Supplier (synthetic)');
    expect(field('product').value).toBe('Boiler in the cellar');
    // The order says nothing about the day the customer got it.
    expect(field('deliveredOn').value).toBe('');
    type('ownHours', 'many');
    const form = must(root.querySelector('form'));
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Your own hours');
    type('ownHours', '1,5');
    type('materialsCents', '125');
    form.dispatchEvent(new Event('submit'));
    const sent = http.expectOne({ method: 'PUT', url: '/api/v1/after-sales/f1/product' });
    expect(sent.request.body).toMatchObject({
      version: 0,
      buyer: null,
      orderReference: 'PO-9',
      deliveryNote: 'DN-4',
      serial: 'SN-1',
      deliveredOn: null,
      ownMinutes: 90,
      ownWorkCents: null,
      materialsCents: 12_500,
    });
    sent.flush({ product: product() });
    await settle(fixture);
    http.expectOne('/api/v1/after-sales/f1/product').flush(page());
    await settle(fixture);
    expect(field('deliveredOn').value).toBe('2026-10-12');
  });

  it('only removes while the company keeps no complaint files', async () => {
    const { root } = await open({ enabled: false, recorded: true });
    expect(root.querySelector('form')).toBeNull();
    expect(root.textContent).toContain('Remove what is recorded');
  });
});
