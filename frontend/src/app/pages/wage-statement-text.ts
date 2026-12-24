/**
 * The statement on wages due that the company and a contractor it hired directly both sign (BC36,
 * ADR 0031 amendment of 24 December 2026). In the contractor's language, not the screen's, so the
 * three texts sit together here instead of among the screen's messages.
 *
 * Read in the Wage Protection Act of 12 April 1965 (`wage-protection-act-1965`), art. 35/6/3: the
 * statement gives the address of the federal employment service's website on wages due, and the
 * contractor confirms that it pays and will pay them.
 */
import type { RequestLanguage } from './chain-request-text';

/** The website the federal employment service names for this statement, read 24 December 2026. */
export const WAGE_SITE = 'https://www.minimumlonen.be';

export interface WageStatementText {
  readonly title: string;
  readonly project: string;
  readonly between: (own: string, other: string) => string;
  readonly informs: (own: string, other: string) => string;
  readonly confirms: (other: string) => string;
  readonly signature: string;
  readonly source: string;
}

export const WAGE_STATEMENT: Readonly<Record<RequestLanguage, WageStatementText>> = {
  nl: {
    title: 'Verklaring over het verschuldigd loon',
    project: 'Project',
    between: (own, other) =>
      `Tussen ${own}, die de werken toevertrouwt, en ${other}, die ze uitvoert of laat uitvoeren.`,
    informs: (own, other) =>
      `${own} deelt ${other} mee dat de inlichtingen over het verschuldigd loon op deze website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg staan:`,
    confirms: (other) =>
      `${other} bevestigt dat hij het verschuldigd loon aan zijn werknemers betaalt en zal betalen.`,
    signature: 'Naam, functie, datum en handtekening voor',
    source:
      'Wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, art. 35/6/3.',
  },
  fr: {
    title: 'Déclaration relative à la rémunération due',
    project: 'Projet',
    between: (own, other) =>
      `Entre ${own}, qui confie les travaux, et ${other}, qui les exécute ou les fait exécuter.`,
    informs: (own, other) =>
      `${own} communique à ${other} que les informations relatives à la rémunération due se trouvent sur ce site du Service public fédéral Emploi, Travail et Concertation sociale :`,
    confirms: (other) =>
      `${other} confirme qu’il paie et paiera la rémunération due à ses travailleurs.`,
    signature: 'Nom, fonction, date et signature pour',
    source:
      'Loi du 12 avril 1965 concernant la protection de la rémunération des travailleurs, art. 35/6/3.',
  },
  en: {
    title: 'Statement on wages due',
    project: 'Project',
    between: (own, other) =>
      `Between ${own}, which entrusts the works, and ${other}, which carries them out or has them carried out.`,
    informs: (own, other) =>
      `${own} informs ${other} that the information on wages due is on this website of the Federal Public Service Employment, Labour and Social Dialogue:`,
    confirms: (other) => `${other} confirms that it pays and will pay its workers the wages due.`,
    signature: 'Name, position, date and signature for',
    source: 'Act of 12 April 1965 on the protection of workers’ wages, art. 35/6/3.',
  },
};
