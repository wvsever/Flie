/**
 * The weekly e-mail about the office's own dates (BC67, ADR 0137), in the company's language: how
 * many papers, yearly tasks, tools and damage files ask for a look, and where to find them. Counts
 * only: never the name of a paper, a site or a person. Pure functions, no I/O.
 */
import type { MailLanguage } from './signature-mail';

export interface OfficeCounts {
  readonly papers: number;
  readonly tasks: number;
  readonly tools: number;
  readonly damage: number;
}

export const officeTotal = (counts: OfficeCounts): number =>
  counts.papers + counts.tasks + counts.tools + counts.damage;

const WORDS: Readonly<
  Record<
    MailLanguage,
    {
      readonly subject: (company: string, total: number) => string;
      readonly intro: (company: string) => string;
      readonly lines: Readonly<Record<keyof OfficeCounts, string>>;
      readonly next: string;
      readonly why: string;
    }
  >
> = {
  en: {
    subject: (company, total) => `${company}: ${String(total)} office dates to look at`,
    intro: (company) => `The weekly reminder from Flie for the office of ${company}.`,
    lines: {
      papers: 'Company papers that end or need notice',
      tasks: 'Yearly tasks not ticked',
      tools: 'Tools and hired machines',
      damage: 'Damage and theft files',
    },
    next: 'Open Flie as an administrator: the Overview links to each list. Flie repeats the days the office typed and decides nothing.',
    why: 'You receive this at most once a week because an administrator turned it on under Settings → Company choices.',
  },
  nl: {
    subject: (company, total) => `${company}: ${String(total)} kantoordata om na te kijken`,
    intro: (company) => `De wekelijkse herinnering van Flie voor het kantoor van ${company}.`,
    lines: {
      papers: 'Bedrijfspapieren die aflopen of opgezegd moeten worden',
      tasks: 'Jaarlijkse taken die niet afgevinkt zijn',
      tools: 'Gereedschap en gehuurde machines',
      damage: 'Schade- en diefstaldossiers',
    },
    next: 'Open Flie als beheerder: het Overzicht verwijst naar elke lijst. Flie herhaalt de dagen die het kantoor intypte en beslist niets.',
    why: 'U krijgt dit hoogstens één keer per week omdat een beheerder het aanzette onder Instellingen → Keuzes van het bedrijf.',
  },
  fr: {
    subject: (company, total) => `${company} : ${String(total)} échéances du bureau à vérifier`,
    intro: (company) => `Le rappel hebdomadaire de Flie pour le bureau de ${company}.`,
    lines: {
      papers: 'Documents de l’entreprise qui se terminent ou à résilier',
      tasks: 'Tâches annuelles non cochées',
      tools: 'Outils et machines louées',
      damage: 'Dossiers de dommage et de vol',
    },
    next: 'Ouvrez Flie comme administrateur : l’aperçu renvoie à chaque liste. Flie reprend les jours que le bureau a saisis et ne décide rien.',
    why: 'Vous recevez ce message au plus une fois par semaine parce qu’un administrateur l’a activé sous Paramètres → Choix de l’entreprise.',
  },
};

export function composeOfficeMail(
  language: MailLanguage,
  company: string,
  counts: OfficeCounts,
): { readonly subject: string; readonly text: string } {
  const words = WORDS[language];
  const colon = language === 'fr' ? ' :' : ':';
  return {
    subject: words.subject(company, officeTotal(counts)),
    text: [
      words.intro(company),
      '',
      ...(['papers', 'tasks', 'tools', 'damage'] as const)
        .filter((kind) => counts[kind] > 0)
        .map((kind) => `${words.lines[kind]}${colon} ${String(counts[kind])}`),
      '',
      words.next,
      '',
      words.why,
    ].join('\n'),
  };
}
