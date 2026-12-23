import { Injectable } from '@angular/core';

/** The amounts withheld from a payment, per debt, in euro cents (BC34, ADR 0073 amendment). */
export interface WithheldAmounts {
  readonly rszCents: number;
  readonly taxCents: number;
  readonly rsvzCents: number;
}

export interface PaymentDraft {
  readonly companyNumber: string;
  readonly paidOn: string;
  readonly amountCents: number;
  readonly invoiceReference: string;
  readonly withheld: WithheldAmounts;
}

/**
 * Carries the confirmed amounts from Before a payment to Payments to companies. In memory only and
 * read once, so a reload or the back button never fills in the same payment again.
 */
@Injectable({ providedIn: 'root' })
export class PaymentDrafts {
  private draft: PaymentDraft | null = null;

  put(draft: PaymentDraft): void {
    this.draft = draft;
  }

  take(): PaymentDraft | null {
    const { draft } = this;
    this.draft = null;
    return draft;
  }
}
