/**
 * Drafts for a data incident (BC63, ADR 0119): what the authority must be told (GDPR art. 33(3))
 * and what the people concerned must be told (art. 34(2)). Only what the log and the company's own
 * answers hold is filled in; the rest stays a marked blank. Flie sends nothing and judges no risk.
 */
import type { PaperLanguage } from '../pages/privacy-papers-data';
import { notifyBy, type IncidentLine } from './privacy-log';
import type { Block, Paper, Part, PrivacyAnswers } from './privacy-papers';

export const INCIDENT_PAPERS = ['authority', 'people'] as const;
export type IncidentPaperId = (typeof INCIDENT_PAPERS)[number];

interface IncidentText {
  readonly titles: Readonly<Record<IncidentPaperId, string>>;
  readonly intro: Readonly<Record<IncidentPaperId, string>>;
  readonly foot: Readonly<Record<IncidentPaperId, string>>;
  readonly draft: string;
  readonly company: string;
  readonly when: string;
  readonly noticed: (at: string) => string;
  readonly limit: (at: string) => string;
  readonly delay: string;
  readonly what: string;
  readonly whatTodo: string;
  readonly plainTodo: string;
  readonly people: string;
  readonly records: string;
  readonly contact: string;
  readonly contactTodo: string;
  readonly officer: (who: string) => string;
  readonly consequences: string;
  readonly consequencesTodo: string;
  readonly measures: string;
  readonly measuresTodo: string;
  readonly told: string;
  readonly toldOn: (day: string) => string;
  readonly toldTodo: string;
}

const TEXT: Readonly<Record<PaperLanguage, IncidentText>> = {
  nl: {
    titles: {
      authority: 'Melding van een inbreuk in verband met persoonsgegevens',
      people: 'Bericht over een incident met uw gegevens',
    },
    intro: {
      authority:
        'Wat de Gegevensbeschermingsautoriteit ten minste moet weten (AVG, art. 33, lid 3).',
      people: 'Wij laten u weten wat er met uw gegevens is gebeurd (AVG, art. 34).',
    },
    foot: {
      authority:
        'Ontwerp uit het logboek in Flie. Wat nog niet bekend is, mag later volgen, zonder onredelijke vertraging (art. 33, lid 4). Flie verstuurt niets. Vraagt de autoriteit een eigen formulier, gebruik dan dat formulier.',
      people:
        'Ontwerp uit het logboek in Flie. Schrijf in duidelijke en eenvoudige taal (art. 34, lid 2). Flie verstuurt niets.',
    },
    draft: 'Ontwerp',
    company: 'Verwerkingsverantwoordelijke',
    when: 'Wanneer',
    noticed: (at) => `Wij merkten het op ${at}.`,
    limit: (at) => `72 uur later is ${at}.`,
    delay: 'waarom de melding later komt dan 72 uur: in te vullen',
    what: 'Wat er is gebeurd',
    whatTodo: 'aard van de inbreuk: in te vullen',
    plainTodo: 'wat er is gebeurd, in eenvoudige taal: in te vullen',
    people: 'over welke groepen mensen het gaat, en over hoeveel ongeveer: in te vullen',
    records: 'om welke soorten gegevens het gaat, en om hoeveel ongeveer: in te vullen',
    contact: 'Bij wie u meer informatie krijgt',
    contactTodo: 'naam en contactgegevens: in te vullen',
    officer: (who) => `Functionaris voor gegevensbescherming: ${who}`,
    consequences: 'Waarschijnlijke gevolgen',
    consequencesTodo: 'waarschijnlijke gevolgen: in te vullen',
    measures: 'Maatregelen',
    measuresTodo: 'wat het bedrijf deed of voorstelt, ook om de gevolgen te beperken: in te vullen',
    told: 'De betrokken mensen',
    toldOn: (day) => `Ingelicht op ${day}.`,
    toldTodo: 'of en wanneer zij zijn ingelicht: in te vullen',
  },
  fr: {
    titles: {
      authority: 'Notification d’une violation de données à caractère personnel',
      people: 'Message au sujet d’un incident touchant vos données',
    },
    intro: {
      authority:
        'Ce que l’Autorité de protection des données doit au moins savoir (RGPD, art. 33, § 3).',
      people: 'Nous vous informons de ce qui est arrivé à vos données (RGPD, art. 34).',
    },
    foot: {
      authority:
        'Projet tiré du registre dans Flie. Ce qui n’est pas encore connu peut suivre plus tard, sans retard indu (art. 33, § 4). Flie n’envoie rien. Si l’autorité demande son propre formulaire, utilisez celui-ci.',
      people:
        'Projet tiré du registre dans Flie. Écrivez en des termes clairs et simples (art. 34, § 2). Flie n’envoie rien.',
    },
    draft: 'Projet',
    company: 'Responsable du traitement',
    when: 'Quand',
    noticed: (at) => `Nous l’avons constaté le ${at}.`,
    limit: (at) => `72 heures plus tard : ${at}.`,
    delay: 'pourquoi la notification arrive après 72 heures : à compléter',
    what: 'Ce qui s’est passé',
    whatTodo: 'nature de la violation : à compléter',
    plainTodo: 'ce qui s’est passé, en termes simples : à compléter',
    people: 'quelles catégories de personnes, et combien environ : à compléter',
    records: 'quelles catégories de données, et combien environ : à compléter',
    contact: 'Où obtenir plus d’informations',
    contactTodo: 'nom et coordonnées : à compléter',
    officer: (who) => `Délégué à la protection des données : ${who}`,
    consequences: 'Conséquences probables',
    consequencesTodo: 'conséquences probables : à compléter',
    measures: 'Mesures',
    measuresTodo:
      'ce que l’entreprise a fait ou propose, aussi pour limiter les conséquences : à compléter',
    told: 'Les personnes concernées',
    toldOn: (day) => `Informées le ${day}.`,
    toldTodo: 'si et quand elles ont été informées : à compléter',
  },
  en: {
    titles: {
      authority: 'Notification of a personal data breach',
      people: 'Message about an incident with your data',
    },
    intro: {
      authority: 'What the Data Protection Authority must be told at the least (GDPR, art. 33(3)).',
      people: 'We are telling you what happened to your data (GDPR, art. 34).',
    },
    foot: {
      authority:
        'Draft from the log in Flie. What is not known yet may follow later, without undue delay (art. 33(4)). Flie sends nothing. If the authority asks for its own form, use that form.',
      people:
        'Draft from the log in Flie. Write in clear and plain language (art. 34(2)). Flie sends nothing.',
    },
    draft: 'Draft',
    company: 'Controller',
    when: 'When',
    noticed: (at) => `We noticed it on ${at}.`,
    limit: (at) => `72 hours later is ${at}.`,
    delay: 'why the notification comes later than 72 hours: to complete',
    what: 'What happened',
    whatTodo: 'nature of the breach: to complete',
    plainTodo: 'what happened, in plain language: to complete',
    people: 'which groups of people, and about how many: to complete',
    records: 'which kinds of data, and about how many records: to complete',
    contact: 'Where to get more information',
    contactTodo: 'name and contact details: to complete',
    officer: (who) => `Data protection officer: ${who}`,
    consequences: 'Likely consequences',
    consequencesTodo: 'likely consequences: to complete',
    measures: 'Measures',
    measuresTodo: 'what the company did or proposes, also to limit the consequences: to complete',
    told: 'The people concerned',
    toldOn: (day) => `Told on ${day}.`,
    toldTodo: 'whether and when they were told: to complete',
  },
};

const LOCALES: Readonly<Record<PaperLanguage, string>> = { nl: 'nl-BE', fr: 'fr-BE', en: 'en-GB' };

export function incidentPaper(
  id: IncidentPaperId,
  language: PaperLanguage,
  company: string,
  timeZone: string,
  line: IncidentLine,
  answers: Pick<PrivacyAnswers, 'contact' | 'officer'>,
  now: string,
): Paper {
  const text = TEXT[language];
  const moment = (iso: string): string =>
    new Intl.DateTimeFormat(LOCALES[language], {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone,
    }).format(new Date(iso));
  const lines = (heading: string, ...parts: readonly Part[]): Block => ({
    type: 'lines',
    heading,
    lines: parts,
  });
  const todo = (blank: string): Part => ({ text: blank, todo: true });
  const contact = answers.contact.trim();
  const officer = answers.officer.trim();
  const authority = id === 'authority';
  const limit = notifyBy(line.noticedAt);
  return {
    language,
    title: text.titles[id],
    draft: text.draft,
    intro: text.intro[id],
    foot: text.foot[id],
    blocks: [
      lines(text.company, { text: company }),
      lines(
        text.when,
        { text: text.noticed(moment(line.noticedAt)) },
        ...(authority ? [{ text: text.limit(moment(limit)) }] : []),
        ...(authority && (line.authorityAt ?? now) > limit ? [todo(text.delay)] : []),
      ),
      // The office's note can hold remarks of its own, so it never goes to the people by itself.
      lines(
        text.what,
        !authority
          ? todo(text.plainTodo)
          : line.note === null
            ? todo(text.whatTodo)
            : { text: line.note },
        ...(authority ? [todo(text.people), todo(text.records)] : []),
      ),
      lines(
        text.contact,
        contact === '' ? todo(text.contactTodo) : { text: contact },
        ...(officer === '' ? [] : [{ text: text.officer(officer) }]),
      ),
      lines(text.consequences, todo(text.consequencesTodo)),
      lines(text.measures, todo(text.measuresTodo)),
      ...(authority
        ? [
            lines(
              text.told,
              line.peopleToldOn === null
                ? todo(text.toldTodo)
                : {
                    text: text.toldOn(
                      new Intl.DateTimeFormat(LOCALES[language], {
                        dateStyle: 'long',
                        timeZone: 'UTC',
                      }).format(new Date(`${line.peopleToldOn}T00:00:00Z`)),
                    ),
                  },
            ),
          ]
        : []),
    ],
  };
}
