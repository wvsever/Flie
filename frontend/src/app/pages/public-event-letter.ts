/**
 * The draft of the first letter about something on a public works contract (BC43, ADR 0097), in the
 * language the authority works in, not the screen's; so the three texts sit together here instead
 * of among the screen's messages. The office checks it, completes it and sends it itself.
 *
 * Read in the royal decree of 14 January 2013 (`procurement-execution-rules-2013`).
 */
import type { RequestLanguage } from './chain-request-text';
import type { PublicEventKind } from './public-event-rules';

export interface LetterFacts {
  readonly company: string;
  readonly authority: string;
  readonly reference: string | null;
  readonly project: string;
  readonly kind: PublicEventKind;
  /** The day it happened, written out in the letter's language. */
  readonly day: string;
  readonly time: string | null;
  readonly description: string;
  readonly effect: string | null;
}

interface LetterText {
  readonly from: string;
  readonly to: string;
  readonly contract: string;
  readonly sending: string;
  readonly subject: Readonly<Record<PublicEventKind, string>>;
  readonly opening: Readonly<Record<PublicEventKind, (when: string) => string>>;
  readonly at: string;
  /** Art. 80, § 1: the confirmation of an oral order goes to the leading official. */
  readonly official: string;
  /** What the letter must still say when the office recorded no effect. */
  readonly effect: string;
  readonly effectMissing: string;
  readonly closing: Readonly<Record<PublicEventKind, string>>;
  readonly signature: string;
}

const NL_REVISION =
  'Wij vragen de toepassing van de herzieningsclausule. De becijferde rechtvaardiging bezorgen wij u binnen de termijnen van artikel 38/16.';
const FR_REVISION =
  'Nous demandons l’application de la clause de réexamen. Nous vous transmettrons la justification chiffrée dans les délais de l’article 38/16.';
const EN_REVISION =
  'We ask for the review clause to be applied. We will send you the figures within the periods of article 38/16.';

export const LETTERS: Readonly<Record<RequestLanguage, LetterText>> = {
  nl: {
    from: 'Van',
    to: 'Aan',
    contract: 'Opdracht',
    sending: 'Aangetekend of met een elektronische zending die de verzenddatum bewijst',
    subject: {
      circumstance: 'Melding van onvoorzienbare omstandigheden (art. 38/9, 38/14 en 38/15)',
      authority: 'Melding van feiten ten laste van de aanbesteder (art. 38/11, 38/14 en 38/15)',
      'oral-order': 'Bevestiging van een mondeling bevel (art. 80, § 1)',
      'failure-record': 'Verweer tegen een proces-verbaal van ingebrekestelling (art. 44, § 2)',
      'diary-entry': 'Opmerkingen bij het dagboek van de werken (art. 83, § 4)',
    },
    opening: {
      circumstance: (when) =>
        `Overeenkomstig de artikelen 38/14 en 38/15 van het koninklijk besluit van 14 januari 2013 melden wij u de volgende omstandigheden van ${when}:`,
      authority: (when) =>
        `Overeenkomstig de artikelen 38/14 en 38/15 van het koninklijk besluit van 14 januari 2013 melden wij u de volgende feiten van ${when}:`,
      'oral-order': (when) =>
        `Op ${when} kregen wij van u mondeling het volgende bevel, dat wij hierbij melden overeenkomstig artikel 80, § 1, van het koninklijk besluit van 14 januari 2013:`,
      'failure-record': (when) =>
        `Wij betwisten de vaststellingen in uw proces-verbaal, verzonden op ${when}. Ons verweer:`,
      'diary-entry': (when) =>
        `Wij gaan niet akkoord met de vermelding van ${when} in het dagboek van de werken. Onze opmerkingen:`,
    },
    at: 'om',
    official: 'Ter attentie van de leidend ambtenaar: [aan te vullen]',
    effect: 'Invloed op het verloop en de kostprijs van de opdracht',
    effectMissing: '[aan te vullen: kort de invloed op termijn en kostprijs]',
    closing: {
      circumstance: NL_REVISION,
      authority: NL_REVISION,
      'oral-order':
        'Gelieve ons te laten weten of u dit bevel weerlegt. Zonder weerlegging binnen drie werkdagen na ontvangst wordt het met een geschreven bevel gelijkgesteld.',
      'failure-record':
        'Wij vragen u dit verweer bij het dossier te voegen en de vaststellingen te herzien.',
      'diary-entry': 'Wij vragen u deze opmerkingen bij het dagboek te voegen.',
    },
    signature: 'Naam, functie, datum en handtekening',
  },
  fr: {
    from: 'De',
    to: 'À',
    contract: 'Marché',
    sending: 'Par envoi recommandé ou envoi électronique qui prouve la date d’envoi',
    subject: {
      circumstance: 'Dénonciation de circonstances imprévisibles (art. 38/9, 38/14 et 38/15)',
      authority: 'Dénonciation de faits de l’adjudicateur (art. 38/11, 38/14 et 38/15)',
      'oral-order': 'Confirmation d’un ordre verbal (art. 80, § 1er)',
      'failure-record': 'Défense contre un procès-verbal de manquement (art. 44, § 2)',
      'diary-entry': 'Remarques sur le journal des travaux (art. 83, § 4)',
    },
    opening: {
      circumstance: (when) =>
        `Conformément aux articles 38/14 et 38/15 de l’arrêté royal du 14 janvier 2013, nous vous dénonçons les circonstances suivantes du ${when} :`,
      authority: (when) =>
        `Conformément aux articles 38/14 et 38/15 de l’arrêté royal du 14 janvier 2013, nous vous dénonçons les faits suivants du ${when} :`,
      'oral-order': (when) =>
        `Le ${when}, vous nous avez donné verbalement l’ordre suivant, dont nous faisons part conformément à l’article 80, § 1er, de l’arrêté royal du 14 janvier 2013 :`,
      'failure-record': (when) =>
        `Nous contestons les constatations de votre procès-verbal envoyé le ${when}. Notre défense :`,
      'diary-entry': (when) =>
        `Nous ne sommes pas d’accord avec la mention du ${when} dans le journal des travaux. Nos remarques :`,
    },
    at: 'à',
    official: 'À l’attention du fonctionnaire dirigeant : [à compléter]',
    effect: 'Influence sur le déroulement et le coût du marché',
    effectMissing: '[à compléter : brièvement, l’influence sur le délai et le coût]',
    closing: {
      circumstance: FR_REVISION,
      authority: FR_REVISION,
      'oral-order':
        'Merci de nous faire savoir si vous réfutez cet ordre. Sans réfutation dans les trois jours ouvrables de la réception, il est assimilé à un ordre écrit.',
      'failure-record':
        'Nous vous demandons de joindre cette défense au dossier et de revoir vos constatations.',
      'diary-entry': 'Nous vous demandons de joindre ces remarques au journal.',
    },
    signature: 'Nom, fonction, date et signature',
  },
  en: {
    from: 'From',
    to: 'To',
    contract: 'Contract',
    sending: 'By registered post or an electronic sending that proves the day it was sent',
    subject: {
      circumstance: 'Report of unforeseeable circumstances (arts. 38/9, 38/14 and 38/15)',
      authority: 'Report of facts attributable to the authority (arts. 38/11, 38/14 and 38/15)',
      'oral-order': 'Confirmation of an oral order (art. 80, § 1)',
      'failure-record': 'Answer to a record of failure (art. 44, § 2)',
      'diary-entry': 'Remarks on the works diary (art. 83, § 4)',
    },
    opening: {
      circumstance: (when) =>
        `Under articles 38/14 and 38/15 of the royal decree of 14 January 2013 we report the following circumstances of ${when}:`,
      authority: (when) =>
        `Under articles 38/14 and 38/15 of the royal decree of 14 January 2013 we report the following facts of ${when}:`,
      'oral-order': (when) =>
        `On ${when} you gave us the following order orally, which we report under article 80, § 1, of the royal decree of 14 January 2013:`,
      'failure-record': (when) =>
        `We contest the findings in your record sent on ${when}. Our answer:`,
      'diary-entry': (when) =>
        `We do not agree with the entry of ${when} in the works diary. Our remarks:`,
    },
    at: 'at',
    official: 'For the attention of the leading official: [to complete]',
    effect: 'Effect on the progress and cost of the contract',
    effectMissing: '[to complete: in brief, the effect on time and cost]',
    closing: {
      circumstance: EN_REVISION,
      authority: EN_REVISION,
      'oral-order':
        'Please tell us whether you refute this order. If it is not refuted within three working days of receipt, it counts as a written order.',
      'failure-record': 'Please add this answer to the file and review your findings.',
      'diary-entry': 'Please add these remarks to the diary.',
    },
    signature: 'Name, position, date and signature',
  },
};

/** Which kinds must also say what the event does to time and cost. */
const needsEffect = (kind: PublicEventKind): boolean =>
  kind === 'circumstance' || kind === 'authority';

/** The letter's paragraphs, the subject first. */
export function letterOf(
  facts: LetterFacts,
  language: RequestLanguage,
): { readonly subject: string; readonly paragraphs: readonly string[] } {
  const text = LETTERS[language];
  const when = facts.time === null ? facts.day : `${facts.day} ${text.at} ${facts.time}`;
  const effect = facts.effect ?? (needsEffect(facts.kind) ? text.effectMissing : null);
  const colon = language === 'fr' ? ' :' : ':';
  return {
    subject: text.subject[facts.kind],
    paragraphs: [
      `${text.from}${colon} ${facts.company}`,
      `${text.to}${colon} ${facts.authority}`,
      ...(facts.kind === 'oral-order' ? [text.official] : []),
      `${text.contract}${colon} ${facts.reference === null ? facts.project : `${facts.project}, ${facts.reference}`}`,
      text.sending,
      text.opening[facts.kind](when),
      facts.description,
      ...(effect === null ? [] : [`${text.effect}${colon} ${effect}`]),
      text.closing[facts.kind],
      `${text.signature}${colon}`,
    ],
  };
}
