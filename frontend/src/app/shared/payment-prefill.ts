import { Injectable } from '@angular/core';

/** The facts of a supplier's document that the payment steps can start from (BC38, ADR 0080). */
export interface InvoicePrefill {
  readonly companyNumber: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly number: string;
  readonly netCents: number;
  readonly vatCents: number;
  /**
   * What is still to pay of an invoice now, with VAT: without what was settled or is held back.
   * Null when that could not be read; absent for a credit note.
   */
  readonly payCents?: number | null;
}

/** The part without VAT and the VAT of what is paid now. */
export interface PaymentPart {
  readonly netCents: number;
  readonly vatCents: number;
}

/**
 * Divides what is paid now like the whole invoice: VAT in the same proportion. Exact without VAT,
 * as with reverse charge; otherwise a start that the office checks.
 */
export function partOf({ netCents, vatCents, payCents }: InvoicePrefill): PaymentPart {
  const gross = netCents + vatCents;
  if (payCents === undefined || payCents === null || payCents >= gross || gross <= 0)
    return { netCents, vatCents };
  const net = Math.round((Math.max(0, payCents) * netCents) / gross);
  return { netCents: net, vatCents: Math.max(0, payCents) - net };
}

/**
 * Carries one supplier's document to Before a payment. In memory only and used once, so its
 * amounts are never in the address and never fill in a second payment.
 */
@Injectable({ providedIn: 'root' })
export class InvoicePrefills {
  private prefill: InvoicePrefill | null = null;

  put(prefill: InvoicePrefill): void {
    this.prefill = prefill;
  }

  /** The document of this company, if one is waiting; another company's is dropped. */
  take(companyNumber: string): InvoicePrefill | null {
    const { prefill } = this;
    this.prefill = null;
    return prefill?.companyNumber === companyNumber ? prefill : null;
  }
}
