import { Injectable } from '@angular/core';

/** The facts of a supplier's document that the payment steps can start from (BC38, ADR 0080). */
export interface InvoicePrefill {
  readonly companyNumber: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly number: string;
  readonly netCents: number;
  readonly vatCents: number;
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
