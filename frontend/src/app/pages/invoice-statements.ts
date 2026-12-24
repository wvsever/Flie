/**
 * Words the VAT rules prescribe for an invoice (BC10, BC38), in Dutch and French as the decrees
 * give them; there are no English ones, so an office that works in English gets both. Read in
 * `vat-royal-decree-1-art-5`, `vat-royal-decree-1-art-20`, `vat-rates-table-a-xxxi` and
 * `vat-royal-decrees-fisconet-collection-2026-02`. Pure functions.
 */
import type { InvoiceLine } from '../api/models';
import type { Language } from '../i18n/messages';

interface Words {
  readonly nl: string;
  readonly fr: string;
}

const inLanguage = ({ nl, fr }: Words, language: Language): string[] =>
  language === 'nl' ? [nl] : language === 'fr' ? [fr] : [nl, fr];

/** Royal decree no. 1, art. 5, § 1, 9°bis and 10°quater: what stands in the place of the tax. */
const REPLACEMENTS: readonly {
  readonly id: 'reverse-charge' | 'small-business';
  readonly words: Words;
  readonly known: RegExp;
}[] = [
  {
    id: 'reverse-charge',
    words: { nl: 'Btw verlegd', fr: 'Autoliquidation' },
    known:
      /verlegd|verlegging van (?:de )?(?:heffing|btw)|medecontractant|autoliquidation|co-?contractant|reverse[ -]charge/i,
  },
  {
    id: 'small-business',
    words: {
      nl: 'Bijzondere vrijstellingsregeling van belasting',
      fr: 'Régime particulier de la franchise de taxe',
    },
    known: /bijzondere vrijstellingsregeling|franchise de (?:la )?taxe/i,
  },
];

type TaxedLine = Pick<InvoiceLine, 'taxLabel' | 'taxNote' | 'taxRateBasisPoints'>;

const replacementOf = (line: TaxedLine): (typeof REPLACEMENTS)[number] | undefined =>
  line.taxRateBasisPoints === 0
    ? REPLACEMENTS.find(({ known }) => known.test(`${line.taxLabel}\n${line.taxNote ?? ''}`))
    : undefined;

/**
 * The words that replace the rate and the VAT of a 0% line on paper, when the tax code's own label
 * or statement says that the customer owes the VAT or that the small-business scheme applies. Null
 * for any other line: why it is at 0% is not known. The structured file keeps its 0 rate.
 */
export function inPlaceOfTax(line: TaxedLine, language: Language): string | null {
  const found = replacementOf(line);
  return found === undefined ? null : inLanguage(found.words, language).join(' / ');
}

/** Royal decree no. 1, art. 20, § 3. */
const REVERSE_CHARGE: Words = {
  nl: 'Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.',
  fr: "Autoliquidation : En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de la facture, le client est présumé reconnaître qu'il est un assujetti tenu au dépôt de déclarations périodiques. Si cette condition n'est pas remplie, le client endossera, par rapport à cette condition, la responsabilité quant au paiement de la taxe, des intérêts et des amendes dus.",
};
/** Royal decree no. 20, table A, heading XXXI, § 1, 5°. */
const RENOVATION: Words = {
  nl: 'Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.',
  fr: "Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de la facture, le client est présumé reconnaître que (1) les travaux sont effectués à un bâtiment d'habitation dont la première occupation a eu lieu au cours d'une année civile qui précède d'au moins dix ans la date de la première facture relative à ces travaux, (2) qu'après l'exécution de ces travaux, l'habitation est utilisée, soit exclusivement soit à titre principal comme logement privé et (3) que ces travaux sont fournis et facturés à un consommateur final. Si au moins une de ces conditions n'est pas remplie, le taux normal de T.V.A. de 21 p.c. sera applicable et le client endossera, par rapport à ces conditions, la responsabilité quant au paiement de la taxe, des intérêts et des amendes dus.",
};

export interface Statement {
  readonly id: 'reverse-charge' | 'renovation';
  readonly words: readonly string[];
}

/** The long statements that may belong on this invoice; whether they do, the office decides. */
export function statementsFor(
  lines: readonly TaxedLine[],
  note: string | null,
  language: Language,
): Statement[] {
  const own = [note ?? '', ...lines.map(({ taxNote }) => taxNote ?? '')].join('\n');
  const used = ({ nl, fr }: Words): boolean => own.includes(nl) || own.includes(fr);
  const reverse = lines.some((line) => replacementOf(line)?.id === 'reverse-charge');
  return [
    ...(reverse && !used(REVERSE_CHARGE)
      ? [{ id: 'reverse-charge', words: inLanguage(REVERSE_CHARGE, language) } as const]
      : []),
    ...(lines.some(({ taxRateBasisPoints }) => taxRateBasisPoints === 600) && !used(RENOVATION)
      ? [{ id: 'renovation', words: inLanguage(RENOVATION, language) } as const]
      : []),
  ];
}
