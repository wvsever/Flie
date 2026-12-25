/**
 * The collective agreements behind Flie's figures and dates (BC30, ADR 0074), joint committee 124.
 *
 * Every fact is read in a text saved in legal-sources/, and `scripts/check-agreements.ts` looks it
 * up there again. Null means that no saved text shows it, and the page says "unknown". Only an
 * agreement whose text or Gazette notice is saved may be added. That script loads this file
 * without a build, so it imports nothing.
 */

/** Changes with every change to an entry, so a quoted list can be told apart. */
export const AGREEMENTS_VERSION = { number: 3, date: '2026-12-24' } as const;

export interface AgreementText {
  readonly en: string;
  readonly nl: string;
  readonly fr: string;
}

/** Where Flie works something out from an agreement. */
export type AgreementUse = 'safety' | 'calendar' | 'economic' | 'travel' | 'allowances';

export interface Agreement {
  /** The registration number, without /CO/124. */
  readonly number: string;
  readonly title: AgreementText;
  readonly concluded: string;
  readonly start: string;
  /** The last day; null for an agreement without an end date. */
  readonly end: string | null;
  /** The Gazette notice of the deposit (Act of 5 December 1968, art. 25). */
  readonly notice: { readonly published: string; readonly source: string } | null;
  /** The royal decree making it generally binding (the same Act, art. 28). */
  readonly decree: {
    readonly signed: string;
    readonly published: string;
    readonly source: string;
  } | null;
  /** The agreement it changes or extends. */
  readonly changes: string | null;
  /** The agreement that follows it; null when no saved text shows one. */
  readonly successor: string | null;
  readonly usedIn: readonly AgreementUse[];
}

export const AGREEMENTS: readonly Agreement[] = [
  {
    number: '125614',
    title: {
      en: 'Agency work in construction',
      nl: 'Uitzendarbeid in het bouwbedrijf',
      fr: 'Travail intérimaire dans la construction',
    },
    concluded: '2014-12-04',
    start: '2014-10-01',
    end: null,
    notice: null,
    decree: {
      signed: '2015-10-26',
      published: '2015-11-24',
      source: 'pc124-agency-work-binding-2015-10-26',
    },
    changes: null,
    successor: null,
    usedIn: ['safety'],
  },
  {
    number: '174204',
    title: {
      en: 'Basic safety training',
      nl: 'Basisveiligheidsopleidingen',
      fr: 'Formations de base à la sécurité',
    },
    concluded: '2022-05-12',
    start: '2022-04-01',
    end: null,
    notice: { published: '2022-08-05', source: 'cao-deposit-notice-2022-08-05' },
    decree: {
      signed: '2023-02-17',
      published: '2023-04-24',
      source: 'pc124-basic-safety-cao-binding-2023-02-17',
    },
    changes: null,
    successor: null,
    usedIn: ['safety'],
  },
  {
    number: '183496',
    title: {
      en: 'Basic safety training: change of 2023',
      nl: 'Basisveiligheidsopleidingen: wijziging van 2023',
      fr: 'Formations de base à la sécurité : modification de 2023',
    },
    concluded: '2023-09-14',
    start: '2023-04-15',
    end: null,
    notice: { published: '2023-12-15', source: 'cao-deposit-notice-2023-12-15' },
    decree: {
      signed: '2024-02-21',
      published: '2024-03-06',
      source: 'pc124-basic-safety-cao-binding-2024-02-21',
    },
    changes: '174204',
    successor: null,
    usedIn: ['safety'],
  },
  {
    number: '199090',
    title: {
      en: 'Basic safety training: the ten-year refresher',
      nl: 'Basisveiligheidsopleidingen: de tienjaarlijkse opfrissing',
      fr: 'Formations de base à la sécurité : le recyclage tous les dix ans',
    },
    concluded: '2026-03-19',
    start: '2026-04-01',
    end: null,
    notice: { published: '2026-04-23', source: 'cao-deposit-notice-2026-04-23' },
    decree: {
      signed: '2026-09-03',
      published: '2026-09-28',
      source: 'pc124-safety-cao-binding-2026-09-03',
    },
    changes: '174204',
    successor: null,
    usedIn: ['safety'],
  },
  {
    number: '172954',
    title: {
      en: 'Rest days 2023 to 2026',
      nl: 'Rustdagen 2023 tot 2026',
      fr: 'Jours de repos 2023 à 2026',
    },
    concluded: '2022-02-10',
    start: '2023-01-01',
    end: '2026-12-31',
    notice: null,
    decree: {
      signed: '2023-01-08',
      published: '2023-03-30',
      source: 'pc124-rest-days-cao-binding-2023-01-08',
    },
    changes: null,
    successor: '200903',
    usedIn: ['calendar'],
  },
  {
    number: '196413',
    title: {
      en: 'Rest days 2026: the dates',
      nl: 'Rustdagen 2026: de data',
      fr: 'Jours de repos 2026 : les dates',
    },
    concluded: '2025-10-28',
    start: '2026-01-01',
    end: '2026-12-31',
    notice: null,
    decree: {
      signed: '2026-03-05',
      published: '2026-03-17',
      source: 'pc124-rest-days-cao-binding-2026-03-05',
    },
    changes: '172954',
    successor: '200903',
    usedIn: ['calendar'],
  },
  {
    number: '200903',
    title: {
      en: 'Rest days 2027 and 2028',
      nl: 'Rustdagen 2027 en 2028',
      fr: 'Jours de repos 2027 et 2028',
    },
    concluded: '2026-07-02',
    start: '2026-11-01',
    end: '2028-12-31',
    notice: { published: '2026-08-17', source: 'cao-deposit-notice-2026-08-17' },
    decree: null,
    changes: null,
    successor: null,
    usedIn: ['calendar'],
  },
  {
    number: '199120',
    title: {
      en: 'Supplementary unemployment allowances',
      nl: 'Aanvullende werkloosheidsuitkeringen',
      fr: 'Allocations complémentaires de chômage',
    },
    concluded: '2026-02-05',
    start: '2025-10-01',
    end: '2027-09-30',
    notice: { published: '2026-04-23', source: 'cao-deposit-notice-2026-04-23' },
    decree: {
      signed: '2026-10-22',
      published: '2026-11-12',
      source: 'pc124-supplementary-unemployment-cao-binding-2026-10-22',
    },
    changes: null,
    successor: null,
    usedIn: ['economic'],
  },
  {
    number: '199118',
    title: {
      en: 'Special frost allowance',
      nl: 'Bijzondere aanvullende vorstvergoeding',
      fr: 'Allocation complémentaire spéciale de gel',
    },
    concluded: '2026-02-05',
    start: '2025-10-01',
    end: '2027-09-30',
    notice: { published: '2026-04-23', source: 'cao-deposit-notice-2026-04-23' },
    decree: {
      signed: '2026-10-22',
      published: '2026-11-12',
      source: 'pc124-frost-allowance-cao-binding-2026-10-22',
    },
    changes: null,
    successor: null,
    usedIn: [],
  },
  {
    number: '156421',
    title: {
      en: 'Travel costs and mobility allowance',
      nl: 'Reiskosten en mobiliteitsvergoeding',
      fr: 'Frais de déplacement et indemnité de mobilité',
    },
    concluded: '2019-09-30',
    start: '2019-12-01',
    end: null,
    notice: null,
    decree: {
      signed: '2020-09-06',
      published: '2020-10-07',
      source: 'pc124-travel-cao-2019-binding-2020-09-06',
    },
    changes: null,
    successor: null,
    usedIn: ['travel'],
  },
  {
    number: '181686',
    title: {
      en: 'Travel costs: change of 2023',
      nl: 'Reiskosten: wijziging van 2023',
      fr: 'Frais de déplacement : modification de 2023',
    },
    concluded: '2023-06-26',
    start: '2023-09-01',
    end: null,
    notice: null,
    decree: {
      signed: '2024-09-01',
      published: '2025-01-07',
      source: 'pc124-travel-cao-binding-2024-09-01',
    },
    changes: '156421',
    successor: null,
    usedIn: ['travel'],
  },
  {
    number: '198496',
    title: {
      en: 'Travel costs: change of 2026',
      nl: 'Reiskosten: wijziging van 2026',
      fr: 'Frais de déplacement : modification de 2026',
    },
    concluded: '2026-02-05',
    start: '2026-01-01',
    end: null,
    notice: { published: '2026-04-01', source: 'pc124-deposit-notice-2026-04-01' },
    decree: null,
    changes: '156421',
    successor: null,
    usedIn: ['travel'],
  },
  {
    number: '123027',
    title: {
      en: 'Sector wage scales',
      nl: 'Sectorale loonschalen',
      fr: 'Barèmes de salaires du secteur',
    },
    concluded: '2014-06-12',
    start: '2014-07-01',
    end: null,
    notice: null,
    decree: {
      signed: '2015-04-10',
      published: '2015-05-06',
      source: 'pc124-wage-scales-cao-binding-2015-04-10',
    },
    changes: null,
    successor: null,
    usedIn: [],
  },
  {
    number: '132262',
    title: {
      en: 'Sector wage scales: change of 2015',
      nl: 'Sectorale loonschalen: wijziging van 2015',
      fr: 'Barèmes de salaires du secteur : modification de 2015',
    },
    concluded: '2015-12-10',
    start: '2016-01-01',
    end: null,
    notice: null,
    decree: {
      signed: '2016-12-12',
      published: '2017-01-25',
      source: 'pc124-wage-scales-cao-binding-2016-12-12',
    },
    changes: '123027',
    successor: null,
    usedIn: [],
  },
  {
    number: '140759',
    title: {
      en: 'Sector wage scales: change of 2017',
      nl: 'Sectorale loonschalen: wijziging van 2017',
      fr: 'Barèmes de salaires du secteur : modification de 2017',
    },
    concluded: '2017-06-29',
    start: '2017-07-01',
    end: null,
    notice: null,
    decree: {
      signed: '2018-01-31',
      published: '2018-02-23',
      source: 'pc124-wage-scales-cao-binding-2018-01-31',
    },
    changes: '123027',
    successor: null,
    usedIn: [],
  },
  {
    number: '153140',
    title: {
      en: 'Sector wage scales: change of 2019',
      nl: 'Sectorale loonschalen: wijziging van 2019',
      fr: 'Barèmes de salaires du secteur : modification de 2019',
    },
    concluded: '2019-07-09',
    start: '2019-07-01',
    end: null,
    notice: null,
    decree: {
      signed: '2019-12-03',
      published: '2019-12-19',
      source: 'pc124-wage-scales-cao-binding-2019-12-03',
    },
    changes: '123027',
    successor: null,
    usedIn: [],
  },
  {
    number: '170263',
    title: {
      en: 'Sector wage scales: change of 2021',
      nl: 'Sectorale loonschalen: wijziging van 2021',
      fr: 'Barèmes de salaires du secteur : modification de 2021',
    },
    concluded: '2021-12-01',
    start: '2021-12-01',
    end: null,
    notice: null,
    decree: {
      signed: '2022-06-26',
      published: '2022-11-23',
      source: 'pc124-wage-scales-cao-binding-2022-06-26',
    },
    changes: '123027',
    successor: null,
    usedIn: [],
  },
  {
    number: '181685',
    title: {
      en: 'Sector wage scales: change of 2023',
      nl: 'Sectorale loonschalen: wijziging van 2023',
      fr: 'Barèmes de salaires du secteur : modification de 2023',
    },
    concluded: '2023-06-26',
    start: '2023-07-01',
    end: null,
    notice: null,
    decree: {
      signed: '2024-01-08',
      published: '2024-01-29',
      source: 'pc124-wage-scales-cao-binding-2024-01-08',
    },
    changes: '123027',
    successor: null,
    usedIn: [],
  },
  {
    number: '199089',
    title: {
      en: 'Sector wage scales: change of 2026',
      nl: 'Sectorale loonschalen: wijziging van 2026',
      fr: 'Barèmes de salaires du secteur : modification de 2026',
    },
    concluded: '2026-03-19',
    start: '2026-04-01',
    end: null,
    notice: { published: '2026-04-23', source: 'cao-deposit-notice-2026-04-23' },
    decree: {
      signed: '2026-09-15',
      published: '2026-10-07',
      source: 'pc124-wage-scales-cao-binding-2026-09-15',
    },
    changes: '123027',
    successor: null,
    usedIn: [],
  },
  {
    number: '198497',
    title: {
      en: 'Training and employment: extension to the end of 2026',
      nl: 'Opleiding en tewerkstelling: verlenging tot eind 2026',
      fr: 'Formation et emploi : prolongation jusque fin 2026',
    },
    concluded: '2026-02-05',
    start: '2026-04-01',
    end: '2026-12-31',
    notice: { published: '2026-04-01', source: 'pc124-deposit-notice-2026-04-01' },
    decree: {
      signed: '2026-08-27',
      published: '2026-09-21',
      source: 'pc124-training-extension-cao-2026-02-05-binding-2026-08-27',
    },
    changes: '181689',
    successor: null,
    usedIn: [],
  },
  {
    number: '123049',
    title: { en: 'Wage supplements', nl: 'Loontoeslagen', fr: 'Suppléments de salaires' },
    concluded: '2014-06-12',
    start: '2014-07-01',
    end: null,
    notice: null,
    decree: {
      signed: '2015-04-10',
      published: '2015-05-06',
      source: 'pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10',
    },
    changes: null,
    successor: null,
    usedIn: ['allowances'],
  },
  {
    number: '199088',
    title: {
      en: 'Meal vouchers, and the end of the sector eco-vouchers',
      nl: 'Maaltijdcheques, en het einde van de sectorale ecocheques',
      fr: 'Chèques-repas, et la fin des écochèques sectoriels',
    },
    concluded: '2026-03-19',
    start: '2026-04-01',
    end: null,
    notice: { published: '2026-04-23', source: 'cao-deposit-notice-2026-04-23' },
    decree: null,
    changes: '181687',
    successor: null,
    usedIn: ['allowances'],
  },
  {
    number: '200904',
    title: {
      en: 'Meal vouchers: the higher employer share',
      nl: 'Maaltijdcheques: de hogere werkgeversbijdrage',
      fr: 'Chèques-repas : l’intervention patronale plus élevée',
    },
    concluded: '2026-07-02',
    start: '2026-07-01',
    end: null,
    notice: { published: '2026-08-17', source: 'cao-deposit-notice-2026-08-17' },
    decree: null,
    changes: '199088',
    successor: null,
    usedIn: ['allowances'],
  },
];
