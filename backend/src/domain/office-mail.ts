/**
 * The weekly e-mail about the office's own dates (BC67, ADR 0137), in the company's language: how
 * many papers, yearly tasks, tools, damage files, dossier documents, equipment inspections,
 * recognitions and letters on public works ask for a look, which paperwork is still open (ADR
 * 0171), and where to find them. Counts
 * only: never the name of a paper, a site or a person. Pure functions, no I/O.
 */
import type { MailLanguage } from './signature-mail';

export interface OfficeCounts {
  readonly papers: number;
  readonly tasks: number;
  readonly tools: number;
  readonly damage: number;
  /** Documents of a worker or a subcontractor in the dossier that end soon or have ended. */
  readonly dossier: number;
  /** Equipment whose latest report names a next inspection day that is near or past. */
  readonly inspections: number;
  /** The company's own recognitions that ended, or whose extension must be asked soon. */
  readonly recognitions: number;
  /** Letters still to send about something that happened on a public works contract. */
  readonly publicLetters: number;
  /** Waste removals without a receipt recorded (BC52). */
  readonly receipts: number;
  /** Privacy requests to finish and data incidents to decide about (BC63). */
  readonly privacyLog: number;
  /** 1 when a setting changed since the draft privacy papers (BC63). */
  readonly privacyPapers: number;
  /** Terms given to a subcontractor or supplier that passed (BC86). */
  readonly terms: number;
}

const KINDS = [
  'papers',
  'tasks',
  'tools',
  'damage',
  'dossier',
  'inspections',
  'recognitions',
  'publicLetters',
  'receipts',
  'privacyLog',
  'privacyPapers',
  'terms',
] as const satisfies readonly (keyof OfficeCounts)[];

export const NOTHING_DUE: OfficeCounts = {
  papers: 0,
  tasks: 0,
  tools: 0,
  damage: 0,
  dossier: 0,
  inspections: 0,
  recognitions: 0,
  publicLetters: 0,
  receipts: 0,
  privacyLog: 0,
  privacyPapers: 0,
  terms: 0,
};

/** The open paperwork as the e-mail counts it. */
export const paperworkCounts = (open: {
  readonly wasteReceipts: readonly { readonly count: number }[];
  readonly privacyRequests: readonly unknown[];
  readonly privacyIncidents: readonly unknown[];
  readonly privacySettingsChanged: boolean;
  readonly termsPassed: number;
}): Pick<OfficeCounts, 'receipts' | 'privacyLog' | 'privacyPapers' | 'terms'> => ({
  receipts: open.wasteReceipts.reduce((sum, { count }) => sum + count, 0),
  privacyLog: open.privacyRequests.length + open.privacyIncidents.length,
  privacyPapers: open.privacySettingsChanged ? 1 : 0,
  terms: open.termsPassed,
});

export const officeTotal = (counts: OfficeCounts): number =>
  KINDS.reduce((sum, kind) => sum + counts[kind], 0);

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
      dossier: 'Papers of workers and subcontractors that end or have ended',
      inspections: 'Equipment inspections',
      recognitions: 'Recognitions as a contractor',
      publicLetters: 'Letters still to send on public works',
      receipts: 'Waste removals without a receipt recorded',
      privacyLog: 'Privacy requests and data incidents to answer',
      privacyPapers: 'Privacy papers to look at again, because settings changed',
      terms: 'Terms given to a subcontractor or supplier that have passed',
    },
    next: 'Open Flie as an administrator: the Overview links to the lists. Equipment inspections have their own page. Flie repeats the days the office typed and decides nothing.',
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
      dossier: 'Papieren van werknemers en onderaannemers die aflopen of afgelopen zijn',
      inspections: 'Keuringen van arbeidsmiddelen',
      recognitions: 'Erkenningen als aannemer',
      publicLetters: 'Brieven die nog weg moeten bij overheidsopdrachten',
      receipts: 'Afvalafvoeren zonder geregistreerd ontvangstbewijs',
      privacyLog: 'Privacyvragen en datalekken om te beantwoorden',
      privacyPapers: 'Privacypapieren om opnieuw te bekijken, omdat instellingen wijzigden',
      terms: 'Verstreken termijnen voor een onderaannemer of leverancier',
    },
    next: 'Open Flie als beheerder: het Overzicht verwijst naar de lijsten. Keuringen van arbeidsmiddelen hebben een eigen pagina. Flie herhaalt de dagen die het kantoor intypte en beslist niets.',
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
      dossier: 'Documents de travailleurs et de sous-traitants qui se terminent ou sont expirés',
      inspections: 'Contrôles d’équipements',
      recognitions: 'Agréations comme entrepreneur',
      publicLetters: 'Lettres encore à envoyer pour des marchés publics',
      receipts: 'Évacuations de déchets sans reçu enregistré',
      privacyLog: 'Demandes et incidents liés aux données à traiter',
      privacyPapers: 'Documents de confidentialité à revoir, car des paramètres ont changé',
      terms: 'Délais dépassés donnés à un sous-traitant ou fournisseur',
    },
    next: 'Ouvrez Flie comme administrateur : l’aperçu renvoie aux listes. Les contrôles d’équipements ont leur propre page. Flie reprend les jours que le bureau a saisis et ne décide rien.',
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
      ...KINDS.filter((kind) => counts[kind] > 0).map(
        (kind) => `${words.lines[kind]}${colon} ${String(counts[kind])}`,
      ),
      '',
      words.next,
      '',
      words.why,
    ].join('\n'),
  };
}
