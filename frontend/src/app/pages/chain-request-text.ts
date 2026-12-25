/**
 * The letter that asks a direct subcontractor for its written statement and, for works under the
 * declaration of works, for the documents about third-country nationals (BC36 with BC4, ADR 0031
 * amendment of 23 December 2026). In the subcontractor's language, not the screen's, so the three
 * texts sit together here instead of among the screen's messages.
 *
 * Read in the Act of 30 April 1999 (`foreign-workers-act-1999`), Flemish art. 12/4, § 1, and the
 * Flemish government decree of 7 December 2018 (`flemish-foreign-workers-government-decree-2018`),
 * arts. 79/1 (version of 16 October 2026) and 79/2. The article asks for no passport since then.
 */
export type RequestLanguage = 'nl' | 'fr' | 'en';
export const REQUEST_LANGUAGES: readonly RequestLanguage[] = ['nl', 'fr', 'en'];

export interface RequestText {
  readonly title: string;
  readonly from: string;
  readonly to: string;
  readonly project: string;
  readonly sites: string;
  readonly start: string;
  readonly statementAsk: string;
  readonly statement: string;
  readonly documentsAsk: string;
  readonly posted: string;
  readonly postedItems: readonly string[];
  readonly authorised: string;
  readonly authorisedItems: readonly string[];
  readonly documentsNote: string;
  readonly signature: string;
  readonly source: string;
}

export const REQUEST_TEXT: Readonly<Record<RequestLanguage, RequestText>> = {
  nl: {
    title: 'Vraag om een schriftelijke verklaring',
    from: 'Van',
    to: 'Aan',
    project: 'Project',
    sites: 'Werven in het Vlaamse Gewest',
    start: 'Start van uw werken',
    statementAsk: 'Wij vragen u de volgende verklaring te ondertekenen en terug te bezorgen:',
    statement:
      'Wij verklaren dat wij geen illegaal verblijvende onderdanen van derde landen tewerkstellen en zullen tewerkstellen, en geen zelfstandige beroepsactiviteit uitoefenen zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België.',
    documentsAsk:
      'Werken er op deze werven onderdanen van derde landen voor u, bezorg ons dan ook de documenten van hun situatie, vóór de werken starten:',
    posted: 'Gedetacheerd vanuit een andere lidstaat van de EER of Zwitserland:',
    postedItems: [
      'bewijs van het verblijfsrecht of de verblijfsvergunning van meer dan drie maanden in die staat;',
      'bewijs van de Limosa-melding, als die verplicht is;',
      'bewijs dat de sociale zekerheid van die staat blijft gelden (A1), of het ontvangstbewijs van de aanvraag.',
    ],
    authorised: 'Met een Belgische toelating tot arbeid of beroepskaart:',
    authorisedItems: [
      'bewijs van het wettig verblijf;',
      'bewijs van de geldige toelating tot arbeid of beroepskaart;',
      'bewijs van de Dimona-aangifte of, bij detachering, van de Limosa-melding, als die verplicht is.',
    ],
    documentsNote: 'Bezorg geen andere persoonsgegevens dan wat hierboven staat.',
    signature: 'Naam, functie, datum en handtekening',
    source:
      'Wet van 30 april 1999, art. 12/4, § 1 (Vlaamse versie); besluit van de Vlaamse Regering van 7 december 2018, art. 79/1 en 79/2.',
  },
  fr: {
    title: 'Demande de déclaration écrite',
    from: 'De',
    to: 'À',
    project: 'Projet',
    sites: 'Chantiers en Région flamande',
    start: 'Début de vos travaux',
    statementAsk: 'Nous vous demandons de signer et de nous renvoyer la déclaration suivante :',
    statement:
      'Nous déclarons que nous n’occupons pas et n’occuperons pas de ressortissants de pays tiers en séjour illégal, et que nous n’exerçons pas d’activité professionnelle indépendante sans être admis ou autorisés à séjourner plus de trois mois ou à nous établir en Belgique.',
    documentsAsk:
      'Si des ressortissants de pays tiers travaillent pour vous sur ces chantiers, transmettez-nous aussi les documents de leur situation, avant le début des travaux :',
    posted: 'Détachés depuis un autre État de l’EEE ou la Suisse :',
    postedItems: [
      'preuve du droit de séjour ou du permis de séjour de plus de trois mois dans cet État ;',
      'preuve de la déclaration Limosa, si elle est obligatoire ;',
      'preuve que la sécurité sociale de cet État reste applicable (A1), ou l’accusé de réception de la demande.',
    ],
    authorised: 'Avec une autorisation de travail ou une carte professionnelle belge :',
    authorisedItems: [
      'preuve du séjour légal ;',
      'preuve de l’autorisation de travail ou de la carte professionnelle valable ;',
      'preuve de la déclaration Dimona ou, en cas de détachement, de la déclaration Limosa, si elle est obligatoire.',
    ],
    documentsNote:
      'Ne transmettez pas d’autres données personnelles que celles indiquées ci-dessus.',
    signature: 'Nom, fonction, date et signature',
    source:
      'Loi du 30 avril 1999, art. 12/4, § 1er (version flamande) ; arrêté du Gouvernement flamand du 7 décembre 2018, art. 79/1 et 79/2.',
  },
  en: {
    title: 'Request for a written statement',
    from: 'From',
    to: 'To',
    project: 'Project',
    sites: 'Sites in the Flemish Region',
    start: 'Start of your works',
    statementAsk: 'Please sign and return the following statement:',
    statement:
      'We declare that we do not and will not employ illegally staying third-country nationals, and that we do not carry on a self-employed activity without being admitted or authorised to stay for more than three months or to settle in Belgium.',
    documentsAsk:
      'If third-country nationals work for you on these sites, please also send us the documents for their situation, before the works start:',
    posted: 'Posted from another EEA state or Switzerland:',
    postedItems: [
      'proof of the right of residence or residence permit of more than three months in that state;',
      'proof of the Limosa declaration, where one is required;',
      'proof that the social security of that state still applies (A1), or the receipt of the application.',
    ],
    authorised: 'With a Belgian work authorisation or professional card:',
    authorisedItems: [
      'proof of legal residence;',
      'proof of the valid work authorisation or professional card;',
      'proof of the Dimona declaration or, for a posting, of the Limosa declaration, where one is required.',
    ],
    documentsNote: 'Please send no other personal data than what is listed above.',
    signature: 'Name, position, date and signature',
    source:
      'Act of 30 April 1999, art. 12/4, § 1 (Flemish version); Flemish government decree of 7 December 2018, arts. 79/1 and 79/2.',
  },
};
