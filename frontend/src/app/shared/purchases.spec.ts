import { TestBed } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { purchaseDelivery, purchaseOrder, purchaseRequest } from '../testing/purchases';
import {
  deliveredOrder,
  deliveryPath,
  differences,
  orderedOf,
  orderText,
  orderTotal,
  receivedOf,
} from './purchases';

const line = purchaseOrder().lines[0];
if (line === undefined) throw new Error('The order fixture has a line.');

describe('purchases (BC13)', () => {
  it('counts what arrived without withdrawn deliveries', () => {
    const order = purchaseOrder({
      deliveries: [
        purchaseDelivery(),
        purchaseDelivery({ id: 'd2', lines: [{ orderLine: 1, quantityThousandths: 1_500 }] }),
        purchaseDelivery({ id: 'd3', state: 'withdrawn' }),
      ],
    });
    expect(receivedOf(order, 1)).toBe(9_500);
    expect(receivedOf(order, 2)).toBe(0);
  });

  it('counts what was ordered of a request without cancelled orders or another unit', () => {
    const request = purchaseRequest();
    const orders = [
      purchaseOrder({ lines: [{ ...line, quantityThousandths: 4_000 }] }),
      purchaseOrder({ id: 'o2', state: 'cancelled' }),
      purchaseOrder({ id: 'o3', lines: [{ ...line, unit: 'metre' }] }),
      purchaseOrder({ id: 'o4', requestId: 'another' }),
    ];
    expect(orderedOf(request, 1, orders)).toBe(4_000);
  });

  it('shows the shortfall per project, sites without a project last', () => {
    const short = purchaseOrder({ deliveries: [purchaseDelivery()] });
    const extra = purchaseOrder({
      id: 'o2',
      projectId: null,
      projectLabel: null,
      deliveries: [purchaseDelivery({ lines: [{ orderLine: 1, quantityThousandths: 11_000 }] })],
    });
    const groups = differences([extra, short]);
    expect(groups.map((group) => group.projectLabel)).toEqual([
      'Harbour Lane renovation (demo)',
      null,
    ]);
    expect(groups.map((group) => group.lines[0]?.missing)).toEqual([2_000, -1_000]);
  });

  it('sees no difference while nothing arrived, but does once such an order is closed', () => {
    expect(differences([purchaseOrder()])).toEqual([]);
    expect(differences([purchaseOrder({ state: 'cancelled' })])).toEqual([]);
    expect(differences([purchaseOrder({ state: 'closed' })])[0]?.lines[0]?.missing).toBe(10_000);
  });

  it('gives a total only when every line has a price', () => {
    const priced = { ...line, quantityThousandths: 2_500, unitPriceCents: 333 };
    expect(orderTotal(purchaseOrder({ lines: [priced] }))).toBe(833);
    expect(orderTotal(purchaseOrder({ lines: [priced, line] }))).toBeNull();
  });

  it('writes the order for the supplier without prices', () => {
    const i18n = TestBed.inject(I18n);
    const text = orderText(
      i18n,
      purchaseOrder({ reference: 'PO-7', lines: [{ ...line, unitPriceCents: 1_234 }] }),
    );
    expect(text).toContain('Order PO-7');
    expect(text).toContain('Deliver to: Harbour Lane 12 (demo)');
    expect(text).toContain('· Plasterboard');
    expect(text).not.toMatch(/12[.,]34|€/);
  });

  it('recognises a delivery waiting on the phone', () => {
    expect(deliveredOrder(deliveryPath('o1'))).toBe('o1');
    expect(deliveredOrder('/purchase-orders')).toBeNull();
  });
});
