/**
 * The statement a credit note carries when it gives VAT back (BC10, ADR 0068): royal decree no. 4,
 * art. 4, § 1, 3°. Both are the decree's own words: the French as saved in
 * `vat-royal-decrees-fisconet-collection-2026-02`, the Dutch as a review read them on FisconetPlus
 * on 24 December 2026 (document 78a784be-1c34-497c-90e0-330c2ae62768, not saved here yet).
 */
import type { InvoiceDetail } from '../api/models';
import type { Language } from '../i18n/messages';

const DUTCH =
  'Btw terug te storten aan de Staat in de mate waarin ze oorspronkelijk in aftrek werd gebracht';
const FRENCH = "T.V.A. à reverser à l'Etat dans la mesure où elle a été initialement déduite";

/**
 * Null for an invoice, and for a credit note without VAT. The decree gives no English words, so an
 * office that works in English gets both. Whether the customer deducted the VAT is not known to
 * Flie; the statement itself says "in so far as".
 */
export function vatPaybackStatement(
  detail: Pick<InvoiceDetail, 'invoice' | 'lines'>,
  language: Language,
): string | null {
  if (detail.invoice.kind !== 'credit-note') return null;
  if (!detail.lines.some((line) => line.taxRateBasisPoints !== 0 && line.netCents !== 0))
    return null;
  return language === 'nl' ? DUTCH : language === 'fr' ? FRENCH : `${DUTCH} / ${FRENCH}`;
}
