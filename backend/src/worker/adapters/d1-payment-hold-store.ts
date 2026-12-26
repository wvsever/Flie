import type { PaymentHold, PaymentHoldStore } from '../../application/payment-holds';
import type { RecordSealer } from '../../application/sealed-records';
import type { PaymentHoldFields } from '../../domain/payment-holds';
import { D1SealedLetters } from './d1-sealed-letters';

/** Letters by which a creditor claims what the company owes (BC82, ADR 0158), encrypted. */
export class D1PaymentHoldStore
  extends D1SealedLetters<PaymentHoldFields, Pick<PaymentHoldFields, 'closedOn'>>
  implements PaymentHoldStore
{
  constructor(db: D1Database, sealer: RecordSealer | null) {
    super(db, sealer, {
      table: 'payment_holds',
      type: 'payment-hold',
      columns: { closedOn: 'closed_on' },
    });
  }

  /** Open letters first, each group by the day received, latest first. */
  async list(open: boolean): Promise<PaymentHold[]> {
    const holds = await this.found(
      this.db.prepare(`SELECT * FROM payment_holds ${open ? 'WHERE closed_on IS NULL' : ''}`),
    );
    const rank = (hold: PaymentHold): string =>
      `${hold.closedOn === null ? '1' : '0'}${hold.receivedOn}${hold.id}`;
    return holds.sort((a, b) => rank(b).localeCompare(rank(a)));
  }
}
