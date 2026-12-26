/**
 * The dated written request for the advance on a public works contract (BC81, ADR 0157; royal
 * decree of 14 January 2013, art. 67, § 2), in the language the authority works in, not the
 * screen's, so the three texts sit together here. The office checks, signs and sends it.
 */
import type { RequestLanguage } from './chain-request-text';

export interface AdvanceRequest {
  readonly company: string;
  readonly authority: string;
  readonly reference: string | null;
  readonly project: string;
  /** Today, written out in the letter's language. */
  readonly day: string;
  /** The amount and percentage, written out; null while Flie cannot work them out. */
  readonly amount: string | null;
  readonly percentage: string | null;
  /** Whether the Act itself makes it due, only the contract documents, or the authority gave more. */
  readonly ground: 'act' | 'documents' | 'higher';
}

interface Text {
  readonly from: string;
  readonly to: string;
  readonly contract: string;
  readonly date: string;
  readonly subject: string;
  readonly act: string;
  readonly documents: string;
  readonly higher: string;
  readonly amount: (amount: string, percentage: string) => string;
  readonly higherAmount: (amount: string, percentage: string) => string;
  readonly amountMissing: string;
  readonly account: string;
  readonly signature: string;
}

const TEXT: Readonly<Record<RequestLanguage, Text>> = {
  nl: {
    from: 'Van',
    to: 'Aan',
    contract: 'Opdracht',
    date: 'Datum',
    subject: 'Verzoek om betaling van het voorschot',
    act: 'Wij vragen u het voorschot te betalen waarop wij recht hebben volgens de artikelen 12/1 tot 12/5 van de wet van 17 juni 2016 inzake overheidsopdrachten. Dit is ons schriftelijk en gedateerd verzoek (koninklijk besluit van 14 januari 2013, art. 67, § 2).',
    documents:
      'Wij vragen u het voorschot te betalen dat de opdrachtdocumenten bepalen. Dit is ons schriftelijk en gedateerd verzoek (koninklijk besluit van 14 januari 2013, art. 67, § 2).',
    higher:
      'Wij vragen u het hogere voorschot te betalen dat u ons hebt toegekend (wet van 17 juni 2016 inzake overheidsopdrachten, art. 12/4, § 2, 4°). Dit is ons schriftelijk en gedateerd verzoek (koninklijk besluit van 14 januari 2013, art. 67, § 2).',
    higherAmount: (amount, percentage) =>
      `Volgens onze berekening bedraagt het ${amount}, dat is ${percentage} van het oorspronkelijke opdrachtbedrag zonder btw.`,
    amount: (amount, percentage) =>
      `Volgens onze berekening bedraagt het ${amount}, dat is ${percentage} van de referentiewaarde.`,
    amountMissing: 'Bedrag: [aan te vullen]',
    account: 'Gelieve te betalen op rekening: [aan te vullen]',
    signature: 'Naam, functie en handtekening',
  },
  fr: {
    from: 'De',
    to: 'À',
    contract: 'Marché',
    date: 'Date',
    subject: 'Demande de paiement de l’avance',
    act: 'Nous vous demandons de payer l’avance à laquelle nous avons droit en vertu des articles 12/1 à 12/5 de la loi du 17 juin 2016 relative aux marchés publics. Ceci est notre demande écrite et datée (arrêté royal du 14 janvier 2013, art. 67, § 2).',
    documents:
      'Nous vous demandons de payer l’avance prévue par les documents du marché. Ceci est notre demande écrite et datée (arrêté royal du 14 janvier 2013, art. 67, § 2).',
    higher:
      'Nous vous demandons de payer l’avance plus élevée que vous nous avez accordée (loi du 17 juin 2016 relative aux marchés publics, art. 12/4, § 2, 4°). Ceci est notre demande écrite et datée (arrêté royal du 14 janvier 2013, art. 67, § 2).',
    higherAmount: (amount, percentage) =>
      `Selon notre calcul, elle s’élève à ${amount}, soit ${percentage} du montant initial du marché hors TVA.`,
    amount: (amount, percentage) =>
      `Selon notre calcul, elle s’élève à ${amount}, soit ${percentage} de la valeur de référence.`,
    amountMissing: 'Montant : [à compléter]',
    account: 'Merci de payer sur le compte : [à compléter]',
    signature: 'Nom, fonction et signature',
  },
  en: {
    from: 'From',
    to: 'To',
    contract: 'Contract',
    date: 'Date',
    subject: 'Request for payment of the advance',
    act: 'We ask you to pay the advance due to us under articles 12/1 to 12/5 of the Public Procurement Act of 17 June 2016. This is our written and dated request (royal decree of 14 January 2013, art. 67, § 2).',
    documents:
      'We ask you to pay the advance that the contract documents provide for. This is our written and dated request (royal decree of 14 January 2013, art. 67, § 2).',
    higher:
      'We ask you to pay the higher advance you granted us (Public Procurement Act of 17 June 2016, art. 12/4, § 2, 4°). This is our written and dated request (royal decree of 14 January 2013, art. 67, § 2).',
    higherAmount: (amount, percentage) =>
      `By our calculation it is ${amount}, which is ${percentage} of the original contract amount without VAT.`,
    amount: (amount, percentage) =>
      `By our calculation it is ${amount}, which is ${percentage} of the reference value.`,
    amountMissing: 'Amount: [to complete]',
    account: 'Please pay to account: [to complete]',
    signature: 'Name, position and signature',
  },
};

/** The letter's paragraphs, the subject first. */
export function advanceLetter(facts: AdvanceRequest, language: RequestLanguage): readonly string[] {
  const text = TEXT[language];
  const colon = language === 'fr' ? ' :' : ':';
  const contract =
    facts.reference === null ? facts.project : `${facts.project}, ${facts.reference}`;
  return [
    text.subject,
    `${text.from}${colon} ${facts.company}\n${text.to}${colon} ${facts.authority}\n${text.contract}${colon} ${contract}\n${text.date}${colon} ${facts.day}`,
    text[facts.ground],
    facts.amount === null || facts.percentage === null
      ? text.amountMissing
      : text[facts.ground === 'higher' ? 'higherAmount' : 'amount'](facts.amount, facts.percentage),
    text.account,
    `${text.signature}${colon}`,
  ];
}
