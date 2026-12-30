/**
 * The letters about the term of a public works contract (BC97 and BC117, ADRs 0221 and 0222), in
 * the language the authority works in, not the screen's, so the three texts sit together here. The
 * office completes, signs and sends them; Flie sends and stores none.
 */
import type { RequestLanguage } from './chain-request-text';

export const TERM_LETTERS = [
  'weather',
  'more-time',
  'fine-back',
  'slow',
  'late-time',
  'stop',
  'part-payment',
  'end',
] as const;
export type TermLetterKind = (typeof TERM_LETTERS)[number];

export interface TermLetter {
  readonly kind: TermLetterKind;
  readonly company: string;
  readonly authority: string;
  readonly reference: string | null;
  readonly project: string;
  /** Written out in the letter's language, as every other day here. */
  readonly day: string;
  /** The days, claims or stops the letter is about, one per line. */
  readonly items: readonly string[];
  /** The day the letter turns on: the end of the term, or from when the works slow down. */
  readonly on: string | null;
  /** The number of days asked for. */
  readonly count: number | null;
}

interface Letter {
  readonly subject: string;
  readonly text: (on: string, count: string) => string;
  readonly law: string;
}
interface Text {
  readonly from: string;
  readonly to: string;
  readonly contract: string;
  readonly date: string;
  readonly blank: string;
  readonly decree: string;
  readonly signature: string;
  readonly registered: string;
  readonly letters: Readonly<Record<TermLetterKind, Letter>>;
}

const TEXT: Readonly<Record<RequestLanguage, Text>> = {
  nl: {
    from: 'Van',
    to: 'Aan',
    contract: 'Opdracht',
    date: 'Datum',
    blank: '[aan te vullen]',
    decree: 'Koninklijk besluit van 14 januari 2013',
    signature: 'Naam, functie en handtekening',
    registered: 'Aangetekend, of elektronisch op een wijze die de datum van verzending waarborgt',
    letters: {
      weather: {
        subject: 'Verzoek om dagen slecht weer te aanvaarden',
        text: () =>
          'Op de volgende dagen was werken minstens vier uur onmogelijk door het weer of de gevolgen ervan. Wij vragen u te aanvaarden dat deze dagen niet als werkdagen van de uitvoeringstermijn tellen.',
        law: 'art. 76, § 4, 4°',
      },
      'more-time': {
        subject: 'Verzoek om verlenging van de uitvoeringstermijn',
        text: (on, count) =>
          `De uitvoeringstermijn eindigt volgens onze telling op ${on}. Wij vragen u de termijn met ${count} dagen te verlengen. Reden en cijfers:`,
        law: 'art. 38/14 tot 38/16',
      },
      'fine-back': {
        subject: 'Verzoek om teruggave van vertragingsboetes',
        text: () =>
          'U hield vertragingsboetes in op deze opdracht. Wij vragen u die geheel of gedeeltelijk terug te geven. Bedrag en reden:',
        law: 'art. 50',
      },
      slow: {
        subject:
          'Kennisgeving: vertraging of onderbreking van de werken wegens laattijdige betaling',
        text: (on) =>
          `De volgende schuldvorderingen zijn meer dan dertig dagen na de behandelingstermijn nog niet betaald, buiten onze schuld. Daarom vertragen of onderbreken wij de werken vanaf ${on}, zolang de betaling uitblijft.`,
        law: 'art. 70',
      },
      'late-time': {
        subject: 'Verzoek om termijnverlenging wegens laattijdige betaling',
        text: (_on, count) =>
          `De volgende schuldvorderingen werden niet betaald binnen dertig dagen na de behandelingstermijn. Wij vragen u de uitvoeringstermijn met ${count} kalenderdagen te verlengen.`,
        law: 'art. 70',
      },
      stop: {
        subject: 'Schorsing op uw bevel: verzoek om schadevergoeding en termijnverlenging',
        text: (_on, count) =>
          `Op uw bevel lagen de werken stil, samen ${count} dagen binnen de uitvoeringstermijn. Wij vragen u de schade te vergoeden en de termijn met de vertraging te verlengen. De becijferde rechtvaardiging van onze schade volgt binnen de termijn van art. 38/16. Schorsingen:`,
        law: 'art. 38/12 en 38/14 tot 38/16',
      },
      'part-payment': {
        subject: 'Verzoek om betaling in mindering na een onderbreking',
        text: () =>
          'De werken lagen op uw bevel of door uw toedoen minstens dertig dagen stil. Wij vragen u de tot dan uitgevoerde werken bij de volgende betaling in mindering te betalen. Onderbreking:',
        law: 'art. 66, § 2',
      },
      end: {
        subject: 'Verzoek om verbreking van de opdracht',
        text: (on) =>
          `U hebt de aanvangsdatum van de werken niet uiterlijk op ${on} vastgesteld. Wij eisen daarom de verbreking van de opdracht.`,
        law: 'art. 76, § 3',
      },
    },
  },
  fr: {
    from: 'De',
    to: 'À',
    contract: 'Marché',
    date: 'Date',
    blank: '[à compléter]',
    decree: 'Arrêté royal du 14 janvier 2013',
    signature: 'Nom, fonction et signature',
    registered:
      'Par envoi recommandé, ou par envoi électronique qui assure la date exacte de l’envoi',
    letters: {
      weather: {
        subject: 'Demande d’accepter des jours d’intempéries',
        text: () =>
          'Les jours suivants, le travail a été impossible pendant quatre heures au moins à cause du temps ou de ses suites. Nous vous demandons d’accepter que ces jours ne comptent pas comme jours ouvrables du délai d’exécution.',
        law: 'art. 76, § 4, 4°',
      },
      'more-time': {
        subject: 'Demande de prolongation du délai d’exécution',
        text: (on, count) =>
          `Selon notre décompte, le délai d’exécution se termine le ${on}. Nous vous demandons de le prolonger de ${count} jours. Motif et chiffres :`,
        law: 'art. 38/14 à 38/16',
      },
      'fine-back': {
        subject: 'Demande de remise d’amendes pour retard',
        text: () =>
          'Vous avez retenu des amendes pour retard sur ce marché. Nous vous en demandons la remise totale ou partielle. Montant et motif :',
        law: 'art. 50',
      },
      slow: {
        subject: 'Avis : ralentissement ou interruption des travaux pour retard de paiement',
        text: (on) =>
          `Plus de trente jours après le délai de traitement, les déclarations de créance suivantes ne sont pas payées, sans faute de notre part. Nous ralentissons ou interrompons donc les travaux à partir du ${on}, tant que le paiement manque.`,
        law: 'art. 70',
      },
      'late-time': {
        subject: 'Demande de prolongation du délai pour retard de paiement',
        text: (_on, count) =>
          `Les déclarations de créance suivantes n’ont pas été payées dans les trente jours après le délai de traitement. Nous vous demandons de prolonger le délai d’exécution de ${count} jours de calendrier.`,
        law: 'art. 70',
      },
      stop: {
        subject:
          'Suspension ordonnée par vous : demande de dommages et intérêts et de prolongation',
        text: (_on, count) =>
          `Sur votre ordre, les travaux ont été arrêtés, au total ${count} jours dans le délai d’exécution. Nous vous demandons de réparer le dommage et de prolonger le délai du retard causé. La justification chiffrée de notre dommage suivra dans le délai de l’art. 38/16. Suspensions :`,
        law: 'art. 38/12 et 38/14 à 38/16',
      },
      'part-payment': {
        subject: 'Demande d’acompte après une interruption',
        text: () =>
          'Sur votre ordre ou de votre fait, les travaux ont été interrompus pendant trente jours au moins. Nous vous demandons de payer, lors du prochain acompte, les travaux exécutés jusque-là. Interruption :',
        law: 'art. 66, § 2',
      },
      end: {
        subject: 'Demande de résiliation du marché',
        text: (on) =>
          `Vous n’avez pas fixé la date de commencement des travaux au plus tard le ${on}. Nous exigeons donc la résiliation du marché.`,
        law: 'art. 76, § 3',
      },
    },
  },
  en: {
    from: 'From',
    to: 'To',
    contract: 'Contract',
    date: 'Date',
    blank: '[to complete]',
    decree: 'Royal decree of 14 January 2013',
    signature: 'Name, position and signature',
    registered: 'By registered post, or electronically in a way that proves the day of sending',
    letters: {
      weather: {
        subject: 'Request to accept bad-weather days',
        text: () =>
          'On the following days work was impossible for at least four hours because of the weather or its effects. We ask you to accept that these days do not count as working days of the contract term.',
        law: 'art. 76, § 4, 4°',
      },
      'more-time': {
        subject: 'Request for a longer contract term',
        text: (on, count) =>
          `By our count the contract term ends on ${on}. We ask you to extend it by ${count} days. Reason and figures:`,
        law: 'arts. 38/14 to 38/16',
      },
      'fine-back': {
        subject: 'Request to return fines for delay',
        text: () =>
          'You kept back fines for delay on this contract. We ask you to return them in full or in part. Amount and reason:',
        law: 'art. 50',
      },
      slow: {
        subject: 'Notice: works slowed down or stopped because of late payment',
        text: (on) =>
          `The following claims are still unpaid more than thirty days after the processing period, through no fault of ours. We therefore slow down or stop the works from ${on}, for as long as payment is missing.`,
        law: 'art. 70',
      },
      'late-time': {
        subject: 'Request for extra time because of late payment',
        text: (_on, count) =>
          `The following claims were not paid within thirty days after the processing period. We ask you to extend the contract term by ${count} calendar days.`,
        law: 'art. 70',
      },
      stop: {
        subject: 'Works stopped on your order: request for damages and extra time',
        text: (_on, count) =>
          `The works were stopped on your order, ${count} days in all within the contract term. We ask you to pay the damage and to extend the term by the delay. The figures behind our damage will follow within the period of art. 38/16. Stops:`,
        law: 'arts. 38/12 and 38/14 to 38/16',
      },
      'part-payment': {
        subject: 'Request for a part payment after an interruption',
        text: () =>
          'The works were stopped on your order or by your doing for at least thirty days. We ask you to pay the works done until then with the next part payment. Interruption:',
        law: 'art. 66, § 2',
      },
      end: {
        subject: 'Request to end the contract',
        text: (on) =>
          `You did not set the start day of the works by ${on} at the latest. We therefore ask for the end of the contract.`,
        law: 'art. 76, § 3',
      },
    },
  },
};

/** Those the decree wants sent in a way that proves the day (arts. 70 and 76, § 3). */
const REGISTERED: readonly TermLetterKind[] = ['slow', 'end'];

/** The letter's paragraphs, the subject first. */
export function termLetter(facts: TermLetter, language: RequestLanguage): readonly string[] {
  const text = TEXT[language];
  const letter = text.letters[facts.kind];
  const colon = language === 'fr' ? ' :' : ':';
  const contract =
    facts.reference === null ? facts.project : `${facts.project}, ${facts.reference}`;
  return [
    letter.subject,
    ...(REGISTERED.includes(facts.kind) ? [text.registered] : []),
    `${text.from}${colon} ${facts.company}\n${text.to}${colon} ${facts.authority}\n${text.contract}${colon} ${contract}\n${text.date}${colon} ${facts.day}`,
    letter.text(facts.on ?? text.blank, facts.count === null ? text.blank : String(facts.count)),
    ...(facts.kind === 'end'
      ? []
      : [facts.items.length === 0 ? text.blank : facts.items.map((one) => `- ${one}`).join('\n')]),
    `${text.decree}, ${letter.law}.`,
    `${text.signature}${colon}`,
  ];
}
