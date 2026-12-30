/**
 * The request for a certificate of good completion (BC114, ADR 0224), in the client's language, not
 * the screen's, so the three texts sit together here. The certificate itself is below it, ready to
 * sign. The contact's name is typed for the letter alone and not stored.
 */
import type { RequestLanguage } from './chain-request-text';

export interface CertificateRequest {
  readonly company: string;
  readonly client: string | null;
  readonly contact: string;
  /** Written out in the letter's language, as every other day and amount here. */
  readonly day: string;
  readonly title: string;
  readonly amount: string;
  /** The company's part in a partnership, as a percentage; null for the whole work. */
  readonly share: string | null;
  readonly startedOn: string | null;
  readonly endedOn: string;
}

interface Text {
  readonly from: string;
  readonly to: string;
  readonly attention: string;
  readonly date: string;
  readonly blank: string;
  readonly subject: string;
  readonly ask: string;
  readonly name: string;
  readonly certificate: string;
  readonly states: (company: string) => string;
  readonly work: string;
  readonly amount: string;
  readonly share: string;
  readonly period: string;
  readonly good: string;
  readonly signature: string;
}

const TEXT: Readonly<Record<RequestLanguage, Text>> = {
  nl: {
    from: 'Van',
    to: 'Aan',
    attention: 'Ter attentie van',
    date: 'Datum',
    blank: '[aan te vullen]',
    subject: 'Vraag om een attest van goede uitvoering',
    ask: 'Wij voerden het werk hieronder voor u uit. Wilt u bevestigen dat het naar behoren is uitgevoerd? U kunt het attest onder deze brief ondertekenen of uw eigen model gebruiken.',
    name: 'Mogen wij u als opdrachtgever noemen in een offerte of een aanvraag tot erkenning? ☐ ja  ☐ nee',
    certificate: 'Attest van goede uitvoering',
    states: (company) =>
      `De ondergetekende verklaart dat ${company} het volgende werk naar behoren heeft uitgevoerd en regelmatig tot een goed einde heeft gebracht.`,
    work: 'Werk',
    amount: 'Bedrag zonder btw',
    share: 'Aandeel van de aannemer',
    period: 'Uitgevoerd van – tot',
    good: 'Opmerkingen',
    signature: 'Naam, functie, datum en handtekening',
  },
  fr: {
    from: 'De',
    to: 'À',
    attention: 'À l’attention de',
    date: 'Date',
    blank: '[à compléter]',
    subject: 'Demande d’un certificat de bonne exécution',
    ask: 'Nous avons exécuté pour vous les travaux ci-dessous. Voulez-vous confirmer qu’ils ont été exécutés correctement ? Vous pouvez signer le certificat au bas de cette lettre ou utiliser votre propre modèle.',
    name: 'Pouvons-nous vous citer comme maître d’ouvrage dans une offre ou une demande d’agréation ? ☐ oui  ☐ non',
    certificate: 'Certificat de bonne exécution',
    states: (company) =>
      `Le soussigné déclare que ${company} a exécuté correctement les travaux suivants et les a menés régulièrement à bonne fin.`,
    work: 'Travaux',
    amount: 'Montant hors TVA',
    share: 'Part de l’entrepreneur',
    period: 'Exécutés de – à',
    good: 'Remarques',
    signature: 'Nom, fonction, date et signature',
  },
  en: {
    from: 'From',
    to: 'To',
    attention: 'For the attention of',
    date: 'Date',
    blank: '[to complete]',
    subject: 'Request for a certificate of good completion',
    ask: 'We carried out the work below for you. Would you confirm that it was done properly? You can sign the certificate under this letter or use your own form.',
    name: 'May we name you as client in a tender or an application for recognition? ☐ yes  ☐ no',
    certificate: 'Certificate of good completion',
    states: (company) =>
      `The undersigned states that ${company} carried out the following work properly and brought it to a good end.`,
    work: 'Work',
    amount: 'Amount without VAT',
    share: 'The contractor’s share',
    period: 'Carried out from – to',
    good: 'Remarks',
    signature: 'Name, position, date and signature',
  },
};

/** The letter's paragraphs, the subject first and the certificate to sign last. */
export function certificateRequest(
  facts: CertificateRequest,
  language: RequestLanguage,
): readonly string[] {
  const text = TEXT[language];
  const line = (label: string, value: string): string =>
    `${label}${language === 'fr' ? ' :' : ':'} ${value}`;
  const contact = facts.contact.trim();
  return [
    text.subject,
    [
      line(text.from, facts.company),
      line(text.to, facts.client ?? text.blank),
      ...(contact === '' ? [] : [line(text.attention, contact)]),
      line(text.date, facts.day),
    ].join('\n'),
    text.ask,
    text.name,
    text.certificate,
    text.states(facts.company),
    [
      line(text.work, facts.title),
      line(text.amount, facts.amount),
      ...(facts.share === null ? [] : [line(text.share, facts.share)]),
      line(text.period, `${facts.startedOn ?? '…'} – ${facts.endedOn}`),
      line(text.good, '…'),
    ].join('\n'),
    line(text.signature, ''),
  ];
}
