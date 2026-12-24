/**
 * The one-page sheet for work in a customer's business that stays in use (BC61, ADR 0121): the
 * contractor's part filled in, the customer's part and the signatures left empty. In the customer's
 * language, not the screen's, so the three texts sit together here instead of among the screen's
 * messages.
 *
 * Read in the Code of well-being at work (`wellbeing-at-work-code-2017`), arts. III.3-27 and
 * III.3-28, and the Well-being Act of 4 August 1996 (`welfare-act-1996`), art. 10, § 1. They set no
 * period of validity and no watching time, so both are empty lines.
 */
import type { FireKind } from './fire-permission-rules';

export type SheetLanguage = 'nl' | 'fr' | 'en';
export const SHEET_LANGUAGES: readonly SheetLanguage[] = ['nl', 'fr', 'en'];

export interface SheetText {
  readonly fireTitle: string;
  readonly infoTitle: string;
  readonly contractorPart: string;
  readonly contractor: string;
  readonly place: string;
  readonly work: string;
  readonly day: string;
  readonly kind: string;
  readonly kinds: Readonly<Record<FireKind, string>>;
  readonly risks: string;
  readonly measures: string;
  readonly customerPart: string;
  readonly customerItems: readonly string[];
  readonly permission: string;
  readonly permissionText: string;
  readonly extra: string;
  readonly validFrom: string;
  readonly validUntil: string;
  readonly watch: string;
  readonly signFire: readonly string[];
  readonly signInfo: readonly string[];
  readonly signature: string;
  readonly otherContractors: string;
  readonly source: string;
}

export const SHEET_TEXT: Readonly<Record<SheetLanguage, SheetText>> = {
  nl: {
    fireTitle: 'Vuurvergunning en veiligheidsinformatie',
    infoTitle: 'Veiligheidsinformatie over werken in uw bedrijf',
    contractorPart: '1. Ingevuld door de aannemer',
    contractor: 'Aannemer',
    place: 'Plaats van de werken',
    work: 'Werken',
    day: 'Geplande dag',
    kind: 'Werk dat brand kan veroorzaken',
    kinds: {
      welding: 'lassen',
      cutting: 'snijbranden',
      grinding: 'slijpen',
      soldering: 'solderen',
      'open-flame': 'open vlam',
      other: 'andere',
    },
    risks: 'Risico’s die onze werken meebrengen',
    measures: 'Maatregelen die wij nemen',
    customerPart: '2. In te vullen door de klant',
    customerItems: [
      'Risico’s door de inrichting van de lokalen',
      'Stoffen die er opgeslagen of behandeld worden',
      'Gevaarlijke installaties in de buurt',
      'Activiteiten in de onmiddellijke omgeving',
      'Brandpreventie, alarm en evacuatie',
    ],
    permission: '3. Voorafgaande toestemming van de klant',
    permissionText: 'De klant geeft toestemming voor de werken hierboven, met deze maatregelen:',
    extra: 'Bijkomende maatregelen',
    validFrom: 'Geldig van',
    validUntil: 'tot en met',
    watch: 'Toezicht na het werk, tot',
    signFire: ['Klant (werkgever)', 'Preventieadviseur van de klant', 'Aannemer'],
    signInfo: ['Klant (werkgever)', 'Aannemer'],
    signature: 'Naam, datum en handtekening',
    otherContractors:
      'Er werken ook andere aannemers op dit project: misschien gelden de regels voor bouwplaatsen in plaats van deze. Vraag het aan uw preventieadviseur.',
    source:
      'Codex over het welzijn op het werk, art. III.3-27 en III.3-28; wet van 4 augustus 1996, art. 10, § 1. De Codex legt geen geldigheidsduur of toezichttijd vast.',
  },
  fr: {
    fireTitle: 'Permis de feu et informations de sécurité',
    infoTitle: 'Informations de sécurité sur des travaux dans votre entreprise',
    contractorPart: '1. Rempli par l’entrepreneur',
    contractor: 'Entrepreneur',
    place: 'Lieu des travaux',
    work: 'Travaux',
    day: 'Jour prévu',
    kind: 'Travail pouvant causer un incendie',
    kinds: {
      welding: 'soudage',
      cutting: 'oxycoupage',
      grinding: 'meulage',
      soldering: 'brasage',
      'open-flame': 'flamme nue',
      other: 'autre',
    },
    risks: 'Risques propres à nos travaux',
    measures: 'Mesures que nous prenons',
    customerPart: '2. À remplir par le client',
    customerItems: [
      'Risques liés à l’aménagement des locaux',
      'Substances stockées ou traitées sur place',
      'Installations dangereuses à proximité',
      'Activités à proximité immédiate',
      'Prévention incendie, alarme et évacuation',
    ],
    permission: '3. Autorisation préalable du client',
    permissionText: 'Le client autorise les travaux ci-dessus, avec les mesures suivantes :',
    extra: 'Mesures supplémentaires',
    validFrom: 'Valable du',
    validUntil: 'au',
    watch: 'Surveillance après le travail, jusqu’à',
    signFire: ['Client (employeur)', 'Conseiller en prévention du client', 'Entrepreneur'],
    signInfo: ['Client (employeur)', 'Entrepreneur'],
    signature: 'Nom, date et signature',
    otherContractors:
      'D’autres entrepreneurs travaillent aussi sur ce projet : les règles des chantiers s’appliquent peut-être à la place de celles-ci. Demandez-le à votre conseiller en prévention.',
    source:
      'Code du bien-être au travail, art. III.3-27 et III.3-28 ; loi du 4 août 1996, art. 10, § 1er. Le Code ne fixe ni durée de validité ni durée de surveillance.',
  },
  en: {
    fireTitle: 'Fire permission and safety information',
    infoTitle: 'Safety information about works in your business',
    contractorPart: '1. Filled in by the contractor',
    contractor: 'Contractor',
    place: 'Place of the works',
    work: 'Works',
    day: 'Planned day',
    kind: 'Work that can cause fire',
    kinds: {
      welding: 'welding',
      cutting: 'flame cutting',
      grinding: 'grinding',
      soldering: 'soldering',
      'open-flame': 'open flame',
      other: 'other',
    },
    risks: 'Risks our works bring',
    measures: 'Measures we take',
    customerPart: '2. To be filled in by the customer',
    customerItems: [
      'Risks from the layout of the rooms',
      'Substances stored or handled there',
      'Dangerous installations nearby',
      'Activities right around the works',
      'Fire prevention, alarm and evacuation',
    ],
    permission: '3. The customer’s permission beforehand',
    permissionText: 'The customer permits the works above, with these measures:',
    extra: 'Extra measures',
    validFrom: 'Valid from',
    validUntil: 'until',
    watch: 'Watching after the work, until',
    signFire: ['Customer (employer)', 'The customer’s prevention adviser', 'Contractor'],
    signInfo: ['Customer (employer)', 'Contractor'],
    signature: 'Name, date and signature',
    otherContractors:
      'Other contractors work on this project too: the site rules may apply instead of these. Ask your prevention adviser.',
    source:
      'Code of well-being at work, arts. III.3-27 and III.3-28; Act of 4 August 1996, art. 10, § 1. The Code sets no period of validity and no watching time.',
  },
};
