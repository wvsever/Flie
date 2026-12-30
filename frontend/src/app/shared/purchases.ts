import type { MaterialUnit, PurchaseLine, PurchaseOrder, PurchaseRequest } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import type { I18n } from '../i18n/i18n.service';

/**
 * Purchases on the device (BC13, ADR 0086): what still has to be ordered or delivered, the
 * differences per project and the text of an order are made here from what the server let this
 * reader see. Quantities are whole thousandths of the unit.
 */

export const REQUESTS_PATH = '/purchase-requests';
export const ORDERS_PATH = '/purchase-orders';
export const deliveryPath = (orderId: string): string => `${ORDERS_PATH}/${orderId}/deliveries`;

export const damagePath = (deliveryId: string): string =>
  `/purchase-deliveries/${deliveryId}/damage`;

/** Whether an action waiting on this phone reports damage, and on which delivery (BC116). */
export function damagedDelivery(path: string): string | null {
  return /^\/purchase-deliveries\/([^/]+)\/damage$/.exec(path)?.[1] ?? null;
}

/** Whether an action waiting on this phone is a delivery, and of which order. */
export function deliveredOrder(path: string): string | null {
  return /^\/purchase-orders\/([^/]+)\/deliveries$/.exec(path)?.[1] ?? null;
}

export function amountText(i18n: I18n, thousandths: number, unit: MaterialUnit): string {
  const number = new Intl.NumberFormat(i18n.locale(), { maximumFractionDigits: 3 });
  return `${number.format(thousandths / 1000)} ${i18n.t(`materials.unit.${unit}` as MessageKey)}`;
}

export const lineText = (i18n: I18n, line: PurchaseLine): string =>
  `${amountText(i18n, line.quantityThousandths, line.unit)} · ${line.item}`;

/** What arrived of one order line (its position from 1), over the deliveries that count. */
export function receivedOf(order: PurchaseOrder, position: number): number {
  let received = 0;
  for (const delivery of order.deliveries)
    if (delivery.state === 'recorded')
      for (const line of delivery.lines)
        if (line.orderLine === position) received += line.quantityThousandths;
  return received;
}

/** What was ordered of one request line, over the orders that were not cancelled. */
export function orderedOf(
  request: PurchaseRequest,
  position: number,
  orders: readonly PurchaseOrder[],
): number {
  let ordered = 0;
  for (const order of orders)
    if (order.requestId === request.id && order.state !== 'cancelled')
      for (const line of order.lines)
        // Another unit cannot be compared: the office judges that line itself.
        if (line.requestLine === position && line.unit === request.lines[position - 1]?.unit)
          ordered += line.quantityThousandths;
  return ordered;
}

export interface Difference {
  readonly order: PurchaseOrder;
  readonly line: PurchaseLine;
  readonly received: number;
  /** Ordered less received: above zero is short, below zero came extra. */
  readonly missing: number;
}

export interface ProjectDifferences {
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly lines: readonly Difference[];
}

/**
 * The order lines of which more or less arrived than was ordered, per project; projects by name,
 * sites without one last. A cancelled order has none. Nothing arrived yet is no difference while
 * the order is still expected.
 */
export function differences(orders: readonly PurchaseOrder[]): ProjectDifferences[] {
  const byProject = new Map<string | null, { label: string | null; lines: Difference[] }>();
  for (const order of orders) {
    if (order.state === 'cancelled') continue;
    const arrived = order.deliveries.some((delivery) => delivery.state === 'recorded');
    if (order.state === 'ordered' && !arrived) continue;
    order.lines.forEach((line, index) => {
      const received = receivedOf(order, index + 1);
      const missing = line.quantityThousandths - received;
      if (missing === 0) return;
      const group = byProject.get(order.projectId) ?? { label: order.projectLabel, lines: [] };
      group.lines.push({ order, line, received, missing });
      byProject.set(order.projectId, group);
    });
  }
  return [...byProject]
    .map(([projectId, group]) => ({
      projectId,
      projectLabel: group.label,
      lines: group.lines,
    }))
    .sort((a, b) =>
      a.projectLabel === null
        ? 1
        : b.projectLabel === null
          ? -1
          : a.projectLabel.localeCompare(b.projectLabel),
    );
}

/** The order's value without VAT in cents; null while a line has no price (or none may be seen). */
export function orderTotal(order: PurchaseOrder): number | null {
  let total = 0;
  for (const line of order.lines) {
    if (line.unitPriceCents === null) return null;
    total += Math.round((line.quantityThousandths * line.unitPriceCents) / 1000);
  }
  return total;
}

/** What was delivered on one day, a line of text per delivery; for the site diary. */
export function deliveriesOn(orders: readonly PurchaseOrder[], day: string, i18n: I18n): string[] {
  return orders.flatMap((order) =>
    order.deliveries
      .filter((delivery) => delivery.state === 'recorded' && delivery.deliveredOn === day)
      .map((delivery) =>
        i18n.t('diary.delivery', {
          supplier: order.supplierName,
          items: delivery.lines
            .flatMap((entry) => {
              const line = order.lines[entry.orderLine - 1];
              return line === undefined || entry.quantityThousandths === 0
                ? []
                : [lineText(i18n, { ...line, quantityThousandths: entry.quantityThousandths })];
            })
            .join(', '),
        }),
      ),
  );
}

/** The e-mail to the supplier the office starts from (ADR 0190); without prices, like the text. */
export function orderLetter(
  i18n: I18n,
  order: PurchaseOrder,
  company: string,
): { readonly title: string; readonly paragraphs: readonly string[] } {
  return {
    title:
      order.reference === null
        ? i18n.t('purchases.mailSubject', { date: i18n.formatLocalDate(order.orderedOn) })
        : i18n.t('purchases.textReference', { reference: order.reference }),
    paragraphs: [
      i18n.t('purchases.mailOpening'),
      orderText(i18n, order),
      i18n.t('purchases.mailConfirm'),
      `${i18n.t('purchases.mailClosing')}\n${company}`,
    ],
  };
}

/** The order as plain text to paste into a message to the supplier; without prices. */
export function orderText(i18n: I18n, order: PurchaseOrder): string {
  return [
    ...(order.reference === null
      ? []
      : [i18n.t('purchases.textReference', { reference: order.reference })]),
    i18n.t('purchases.textSite', { site: order.worksiteLabel }),
    ...(order.expectedOn === null
      ? []
      : [i18n.t('purchases.textExpected', { date: i18n.formatLocalDate(order.expectedOn) })]),
    '',
    ...order.lines.map((line) => `- ${lineText(i18n, line)}`),
  ].join('\n');
}
