/**
 * Words the VAT rules prescribe for an invoice (BC10, BC38), in Dutch and French as the decrees
 * give them; there are no English ones, so an office that works in English gets both. Read in
 * `vat-royal-decree-1-art-5`, `vat-royal-decree-1-art-20`, `vat-rates-table-a-xxxi`,
 * `vat-rates-royal-decree-20-coordinated` and `vat-royal-decrees-fisconet-collection-2026-02`. Pure functions.
 */
import type { InvoiceLine, VatTreatment } from '../api/models';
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

type TaxedLine = Pick<InvoiceLine, 'taxLabel' | 'taxNote' | 'taxRateBasisPoints' | 'vat'>;

const replacementOf = (line: TaxedLine): (typeof REPLACEMENTS)[number] | undefined =>
  line.taxRateBasisPoints === 0
    ? REPLACEMENTS.find(
        ({ id, known }) =>
          (id === 'reverse-charge' && line.vat?.treatment === id) ||
          known.test(`${line.taxLabel}\n${line.taxNote ?? ''}`),
      )
    : undefined;

/**
 * The words that replace the rate and the VAT of a 0% line on paper, when the treatment the office
 * confirmed (ADR 0165), or the tax code's own label or statement, says that the customer owes the
 * VAT or that the small-business scheme applies. Null for any other line: why it is at 0% is not
 * known. The structured file keeps its 0 rate.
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

/** Royal decree no. 20, art. 1quater/1, § 2, 5°: only conditions 2 and 3 fall on the customer. */
const HEAT_PUMP: Words = {
  nl: 'Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat minder dan tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van de onder (2) en (3) bedoelde voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.',
  fr: "Taux de T.V.A. : En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de la facture, le client est présumé reconnaître (1) que les travaux sont effectués à un bâtiment d'habitation dont la première occupation a eu lieu au cours d'une année civile qui précède de moins de dix ans la date de la première facture relative à ces travaux, (2) qu'après l'exécution de ces travaux, l'habitation est utilisée, soit exclusivement, soit à titre principal, comme logement privé et (3) que ces travaux sont fournis et facturés à un consommateur final. Si au moins une de ces conditions reprises sous (2) ou (3) n'est pas remplie, le taux normal de T.V.A. de 21 p.c. sera applicable et le client endossera, par rapport à ces conditions, la responsabilité quant au paiement de la taxe, des intérêts et des amendes dus.",
};

/** Royal decree no. 20, table A, heading XXXII, § 1, 4°. */
const ADAPTED_HOME: Words = {
  nl: 'Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning die, in ieder geval na de uitvoering ervan, specifiek aangepast is om door een gehandicapte als privéwoning te worden gebruikt, (2) die woning bestemd is om te worden verhuurd, door één van de personen bedoeld in rubriek XXXII, § 1, 1°, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven en (3) die werken worden verstrekt en gefactureerd aan één van de personen bedoeld in rubriek XXXII, § 1, 1°, van tabel A van de bijlage bij het voormelde koninklijk besluit nr. 20 van 20 juli 1970. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.',
  fr: "Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de la facture, le client est présumé reconnaître que (1) les travaux sont effectués à un bâtiment d'habitation qui, après l'exécution de ces travaux, est spécialement adapté au logement privé d'une personne handicapée, (2) que ce bâtiment d'habitation est destiné à être donné en location par une des personnes visées à la rubrique XXXII, § 1er, 1°, du tableau A de l'annexe à l'arrêté royal n° 20, du 20 juillet 1970, fixant les taux de la taxe sur la valeur ajoutée et déterminant la répartition des biens et des services selon ces taux et (3) que ces travaux sont fournis et facturés à une des personnes visées à la rubrique XXXII, § 1er, 1°, du tableau A de l'annexe à l'arrêté royal n° 20, du 20 juillet 1970 précité. Si au moins une de ces conditions n'est pas remplie, le taux normal de T.V.A. de 21 p.c. sera applicable et le client endossera, par rapport à ces conditions, la responsabilité quant au paiement de la taxe, des intérêts et des amendes dus.",
};
/** Royal decree no. 20, table A, heading XXXIII, § 1, 3°. */
const DISABILITY_HOUSING: Words = {
  nl: 'Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat de werken (1) worden verricht aan woningcomplexen bestemd om te worden gebruikt voor huisvesting van gehandicapten en (2) worden verstrekt en gefactureerd aan een publiekrechtelijke of privaatrechtelijke persoon die een instelling beheert die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, personen met een handicap huisvest en die om deze reden een tegemoetkoming geniet van een fonds of een agentschap voor personen met een handicap dat door de bevoegde overheid is erkend. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.',
  fr: "Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de la facture, le client est présumé reconnaître que (1) les travaux sont effectués à des complexes d'habitation destinés à être utilisés pour l'hébergement des personnes handicapées et (2) sont fournis et facturés à une personne de droit public ou de droit privé qui gère une institution qui héberge des personnes handicapées de manière durable, en séjour de jour, de nuit ou de jour et de nuit, et qui bénéficie pour cette raison d'une intervention d'un fonds ou d'une agence pour personnes handicapées qui est reconnue par cette autorité. Si au moins une de ces conditions n'est pas remplie, le taux normal de T.V.A. de 21 p.c. sera applicable et le client endossera, par rapport à ces conditions, la responsabilité quant au paiement de la taxe, des intérêts et des amendes dus.",
};

export interface Statement {
  readonly id:
    'reverse-charge' | 'renovation' | 'heat-pump' | 'adapted-home' | 'disability-housing';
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
  // A 6% line without a confirmed treatment may be a renovation; a rebuild, a school and social
  // housing have no text.
  const renovation = lines.some(
    ({ taxRateBasisPoints, vat }) =>
      taxRateBasisPoints === 600 && (vat === null || vat.treatment === 'renovation'),
  );
  const has = (treatment: VatTreatment): boolean =>
    lines.some(({ vat }) => vat?.treatment === treatment);
  return [
    ...(reverse && !used(REVERSE_CHARGE)
      ? [{ id: 'reverse-charge', words: inLanguage(REVERSE_CHARGE, language) } as const]
      : []),
    ...(renovation && !used(RENOVATION)
      ? [{ id: 'renovation', words: inLanguage(RENOVATION, language) } as const]
      : []),
    ...(has('heat-pump') && !used(HEAT_PUMP)
      ? [{ id: 'heat-pump', words: inLanguage(HEAT_PUMP, language) } as const]
      : []),
    ...(has('adapted-home') && !used(ADAPTED_HOME)
      ? [{ id: 'adapted-home', words: inLanguage(ADAPTED_HOME, language) } as const]
      : []),
    ...(has('disability-housing') && !used(DISABILITY_HOUSING)
      ? [{ id: 'disability-housing', words: inLanguage(DISABILITY_HOUSING, language) } as const]
      : []),
  ];
}
