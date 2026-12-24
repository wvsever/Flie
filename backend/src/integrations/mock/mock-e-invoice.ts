import type {
  EInvoiceDocument,
  EInvoiceProvider,
  SendAnswer,
  StatusAnswer,
} from '../../application/e-invoice-ports';

/** Sends that got no answer the first time; the second try succeeds, as after an outage. */
const interrupted = new Set<string>();

/**
 * A Peppol provider that sends nothing (BC38, ADR 0184), for local development and tests only. A
 * word in the buyer's reference picks the answer: MOCK-REJECT, MOCK-UNKNOWN (the customer is not
 * on the network), MOCK-OUTAGE (no answer the first time) or MOCK-RETURNED (taken, then refused).
 */
export const mockEInvoiceProvider: EInvoiceProvider = {
  name: 'mock',
  send({ idempotencyKey, xml }: EInvoiceDocument): Promise<SendAnswer> {
    const reference = /<cbc:BuyerReference>([^<]*)</.exec(xml)?.[1] ?? '';
    if (reference.includes('MOCK-REJECT'))
      return Promise.resolve({ ok: false, reason: 'rejected' });
    if (reference.includes('MOCK-UNKNOWN'))
      return Promise.resolve({ ok: false, reason: 'unknown-receiver' });
    if (reference.includes('MOCK-OUTAGE') && !interrupted.has(idempotencyKey)) {
      interrupted.add(idempotencyKey);
      return Promise.resolve({ ok: false, reason: 'unavailable' });
    }
    const outcome = reference.includes('MOCK-RETURNED') ? 'returned' : 'delivered';
    return Promise.resolve({ ok: true, reference: `mock-${outcome}-${idempotencyKey}` });
  },
  status(reference: string): Promise<StatusAnswer> {
    return Promise.resolve({
      ok: true,
      state: reference.startsWith('mock-returned-') ? 'refused' : 'delivered',
    });
  },
};
