/**
 * The weekly e-mail about the office's own dates (BC67, ADR 0137), in the company's language: how
 * many papers, yearly tasks, tools, damage files, dossier documents, equipment inspections,
 * invoices, quotations, recognitions and letters on public works ask for a look, which paperwork is still open and what
 * is due for tenders, vehicle fines and inspections (ADR 0171), and where to find them. Counts
 * only: never the name of a paper, a site or a person. Pure functions, no I/O.
 */
import type { MailLanguage } from './signature-mail';

export interface OfficeCounts {
  readonly papers: number;
  readonly tasks: number;
  readonly tools: number;
  readonly damage: number;
  /** 1 when the yearly notice about the company doctor is due (BC110). */
  readonly doctorNotice: number;
  /** Work rules (BC108): changes in force without a noted copy, and a look older than a year. */
  readonly workRules: number;
  /** Kinds of dust whose last risk analysis is almost a year old, or older (BC94). */
  readonly dust: number;
  /** Documents of a worker or a subcontractor in the dossier that end soon or have ended. */
  readonly dossier: number;
  /** Equipment whose latest report names a next inspection day that is near or past. */
  readonly inspections: number;
  /** The company's own recognitions that ended, or whose extension must be asked soon. */
  readonly recognitions: number;
  /** Kinds of prevention document that ended or end within 90 days (BC37). */
  readonly prevention: number;
  /** Collective agreements the company added itself that end soon or just ended (BC30). */
  readonly ownAgreements: number;
  /** Letters still to send about something that happened on a public works contract. */
  readonly publicLetters: number;
  /** Advances on public contracts asked for 30 days ago or more, not received (BC81). */
  readonly publicAdvances: number;
  /** Pumping jobs of last year whose return nobody checked, until 14 March (BC88). */
  readonly pumping: number;
  /** Waste removals without a receipt recorded (BC52). */
  readonly receipts: number;
  /** Flemish waste removals of an earlier month with an empty register column (BC52). */
  readonly register: number;
  /** Open snags whose last day has passed (BC19). */
  readonly lateSnags: number;
  /** Privacy requests to finish and data incidents to decide about (BC63). */
  readonly privacyLog: number;
  /** 1 when a setting changed since the draft privacy papers (BC63). */
  readonly privacyPapers: number;
  /** Processors of personal data without a day of an agreement noted (BC63). */
  readonly privacyAgreements: number;
  /** Terms given to a subcontractor or supplier that passed (BC86). */
  readonly terms: number;
  /** Hazardous products in use without a sheet or an answer about diisocyanates (BC49). */
  readonly products: number;
  /** Diisocyanate trainings that end soon or have ended (BC49). */
  readonly trainings: number;
  /** Other safety qualifications that end or ended lately. */
  readonly certificates: number;
  /** Pollution we caused without a report noted (BC84). */
  readonly pollution: number;
  /** Invoices the Peppol provider refused or has not answered about (BC38). */
  readonly notSent: number;
  /** Risk assessments of active sites whose review day has come (BC37). */
  readonly assessments: number;
  /** Notices for own asbestos removal and its trainings (BC48, ADR 0198). */
  readonly asbestos: number;
  /** Dates of public tenders due within two weeks, or just missed (BC58). */
  readonly tenders: number;
  /** Contracts, public or private, whose term ends within 30 days, or has ended (BC97). */
  readonly publicTerms: number;
  /** Public works where the authority pays late, stopped the works or ordered no start (BC117). */
  readonly publicAuthority: number;
  /** Extra days asked of a private customer two weeks ago or more, without an answer (BC97). */
  readonly termRequests: number;
  /** Contracts with private customers with a last day to meet (BC24). */
  readonly contracts: number;
  /** Letters about vehicle fines still to answer or to pay (BC60). */
  readonly letters: number;
  /** Visits by an inspectorate with a last day that is near or past (BC92). */
  readonly visits: number;
  /** Customer invoices past their due day, still open and not disputed (BC66). */
  readonly lateInvoices: number;
  /** Invoices on which a customer paid too much (BC66). */
  readonly overpaidInvoices: number;
  /** Supplier invoices still open and due within a week, or overdue (BC70). */
  readonly supplierInvoices: number;
  /** Quotations without an answer whose day to ask again has come (BC69). */
  readonly quotations: number;
  /** Claims in a bankruptcy to enter within 30 days, or whose last day passed (BC77). */
  readonly claims: number;
  /** Approved receipts nobody recorded a repayment for (BC14). */
  readonly repayments: number;
  /** 1 when nobody looked for a week at the Peppol provider's inbox (BC38). */
  readonly inbox: number;
  /** Letters of a creditor whose declaration is still open (BC82). */
  readonly declarations: number;
  /** Services, leak checks and reports of appliances in service within 30 days or passed (BC57). */
  readonly maintenance: number;
  /** Dates of the categories agreement for workers who may be starting out (BC35). */
  readonly starters: number;
  /** Sites where the plan soon asks for more toilets or urinals (BC80). */
  readonly toilets: number;
  /** Contract guarantees and warranties that end within 60 days (BC65). */
  readonly guarantees: number;
  /** Provisional acceptances of a year ago or more without a final one (BC65). */
  readonly finalAcceptances: number;
  /** Open complaints and repairs whose next step was due (BC64). */
  readonly repairs: number;
  /** Amounts held back to ask for, to chase or whose guarantee ends (BC68). */
  readonly held: number;
  /** Maintenance contracts that renew soon, or whose next visit is not planned (BC76). */
  readonly agreements: number;
  /** Installed devices still to tell the grid operator or energy agency about (BC56). */
  readonly notices: number;
  /** Written requests of workers still to answer (BC91). */
  readonly requests: number;
  /** Active vehicles whose next service is near or passed (BC45). */
  readonly services: number;
  /** Vehicles whose tachograph is due for a download or an inspection (BC119). */
  readonly tachographs: number;
  /** Drivers' cards to download, or that end soon (BC119). */
  readonly driverCards: number;
  /** Claims on a worker's wage still to declare or to pass to the payroll office (BC82). */
  readonly wageClaims: number;
  /** Late site power to claim for, and yearly checks of it near or past (BC112). */
  readonly sitePower: number;
  /** Days that come back at the company's own buildings (BC100, BC120). */
  readonly premises: number;
  /** The company's own pay days, near or late (BC105). */
  readonly payDays: number;
  /** What to look at now the company nears 20 or 50 people (BC115). */
  readonly headcount: number;
  /** Supplier invoices neither approved nor contested for the days the company chose (BC124). */
  readonly unanswered: number;
  /** Projects with finished work of an earlier month that no invoice bills (BC96). */
  readonly uninvoiced: number;
  /** Temporary layers of recycled material to take away before the acceptance (BC104). */
  readonly layers: number;
  /** Energy declarations the company has to file within 60 days, or late (BC101). */
  readonly energyDeclarations: number;
  /** Asbestos roof premiums with a last day near or just passed (BC111). */
  readonly roofPremiums: number;
  /** Temporary contracts to sign, or that end soon (BC121). */
  readonly temporaryContracts: number;
  /** Building holidays whose six-week day is within two weeks (BC109). */
  readonly closures: number;
  /** 1 when the external prevention service has to visit soon, or should have (BC107). */
  readonly serviceVisit: number;
  /** People who reach 15, 25, 30 or 35 years of service within 30 days (BC126). */
  readonly longService: number;
}

const KINDS = [
  'papers',
  'tasks',
  'tools',
  'damage',
  'doctorNotice',
  'workRules',
  'dust',
  'dossier',
  'inspections',
  'recognitions',
  'prevention',
  'ownAgreements',
  'publicLetters',
  'publicAdvances',
  'publicTerms',
  'termRequests',
  'publicAuthority',
  'pumping',
  'receipts',
  'register',
  'lateSnags',
  'privacyLog',
  'privacyPapers',
  'privacyAgreements',
  'terms',
  'contracts',
  'products',
  'trainings',
  'certificates',
  'pollution',
  'notSent',
  'assessments',
  'asbestos',
  'tenders',
  'letters',
  'visits',
  'lateInvoices',
  'overpaidInvoices',
  'supplierInvoices',
  'quotations',
  'claims',
  'repayments',
  'inbox',
  'declarations',
  'maintenance',
  'starters',
  'toilets',
  'guarantees',
  'finalAcceptances',
  'repairs',
  'held',
  'agreements',
  'notices',
  'requests',
  'services',
  'tachographs',
  'driverCards',
  'wageClaims',
  'sitePower',
  'premises',
  'payDays',
  'headcount',
  'unanswered',
  'uninvoiced',
  'layers',
  'energyDeclarations',
  'roofPremiums',
  'temporaryContracts',
  'closures',
  'serviceVisit',
  'longService',
] as const satisfies readonly (keyof OfficeCounts)[];

export const NOTHING_DUE: OfficeCounts = {
  papers: 0,
  tasks: 0,
  tools: 0,
  damage: 0,
  doctorNotice: 0,
  workRules: 0,
  dust: 0,
  dossier: 0,
  inspections: 0,
  recognitions: 0,
  prevention: 0,
  ownAgreements: 0,
  publicLetters: 0,
  publicAdvances: 0,
  publicTerms: 0,
  termRequests: 0,
  publicAuthority: 0,
  pumping: 0,
  receipts: 0,
  register: 0,
  lateSnags: 0,
  privacyLog: 0,
  privacyPapers: 0,
  privacyAgreements: 0,
  terms: 0,
  contracts: 0,
  products: 0,
  trainings: 0,
  certificates: 0,
  pollution: 0,
  notSent: 0,
  assessments: 0,
  asbestos: 0,
  tenders: 0,
  letters: 0,
  visits: 0,
  lateInvoices: 0,
  overpaidInvoices: 0,
  supplierInvoices: 0,
  quotations: 0,
  claims: 0,
  repayments: 0,
  inbox: 0,
  declarations: 0,
  maintenance: 0,
  starters: 0,
  toilets: 0,
  guarantees: 0,
  finalAcceptances: 0,
  repairs: 0,
  held: 0,
  agreements: 0,
  notices: 0,
  requests: 0,
  services: 0,
  tachographs: 0,
  driverCards: 0,
  wageClaims: 0,
  sitePower: 0,
  premises: 0,
  payDays: 0,
  headcount: 0,
  unanswered: 0,
  uninvoiced: 0,
  layers: 0,
  energyDeclarations: 0,
  roofPremiums: 0,
  temporaryContracts: 0,
  closures: 0,
  serviceVisit: 0,
  longService: 0,
};

/** The open paperwork as the e-mail counts it. */
export const paperworkCounts = (open: {
  readonly wasteReceipts: readonly { readonly count: number }[];
  readonly wasteRegister: readonly { readonly count: number }[];
  readonly lateSnags: readonly { readonly count: number }[];
  readonly privacyRequests: readonly unknown[];
  readonly privacyIncidents: readonly unknown[];
  readonly privacySettingsChanged: boolean;
  readonly agreementsMissing: number;
  readonly termsPassed: number;
  readonly contractDates: number;
  readonly productsToComplete: number;
  readonly trainingsEnding: number;
  readonly certificatesEnding: number;
  readonly pollution: readonly unknown[];
  readonly invoicesNotSent: number;
  readonly assessmentsToReview: readonly { readonly count: number }[];
  readonly asbestosNotices: readonly unknown[];
  readonly asbestosTrainings: number;
}): Pick<
  OfficeCounts,
  | 'receipts'
  | 'register'
  | 'lateSnags'
  | 'privacyLog'
  | 'privacyPapers'
  | 'privacyAgreements'
  | 'terms'
  | 'contracts'
  | 'products'
  | 'trainings'
  | 'certificates'
  | 'pollution'
  | 'notSent'
  | 'assessments'
  | 'asbestos'
> => ({
  receipts: open.wasteReceipts.reduce((sum, { count }) => sum + count, 0),
  register: open.wasteRegister.reduce((sum, { count }) => sum + count, 0),
  lateSnags: open.lateSnags.reduce((sum, { count }) => sum + count, 0),
  privacyLog: open.privacyRequests.length + open.privacyIncidents.length,
  privacyPapers: open.privacySettingsChanged ? 1 : 0,
  privacyAgreements: open.agreementsMissing,
  terms: open.termsPassed,
  contracts: open.contractDates,
  products: open.productsToComplete,
  trainings: open.trainingsEnding,
  certificates: open.certificatesEnding,
  pollution: open.pollution.length,
  notSent: open.invoicesNotSent,
  assessments: open.assessmentsToReview.reduce((sum, { count }) => sum + count, 0),
  asbestos: open.asbestosNotices.length + open.asbestosTrainings,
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
      doctorNotice: 'Yearly notice about the company doctor to print',
      workRules: 'Work rules to send or to look at again',
      dust: 'Yearly risk analysis for dust to repeat',
      dossier: 'Papers of workers and subcontractors that end or have ended',
      inspections: 'Equipment inspections',
      recognitions: 'Recognitions as a contractor',
      prevention: 'Prevention plans, or the external prevention service, that end soon or ended',
      ownAgreements: 'Collective agreements your company added that end soon or just ended',
      publicLetters: 'Letters still to send on public works',
      publicAdvances: 'Advances on public contracts asked for and not received',
      pumping: 'Yearly returns for pumped groundwater to look at, before 15 March',
      receipts: 'Waste removals without a receipt recorded',
      register: 'Waste removals in Flanders with empty register columns',
      lateSnags: 'Open snags whose last day has passed',
      privacyLog: 'Privacy requests and data incidents to answer',
      privacyPapers: 'Privacy papers to look at again, because settings changed',
      privacyAgreements: 'Processors of personal data without an agreement noted',
      terms: 'Terms given to a subcontractor or supplier that have passed',
      contracts: 'Contracts with private customers with a last day to meet',
      products: 'Hazardous products in use without a sheet or an answer about diisocyanates',
      trainings: 'Diisocyanate trainings that end or have ended',
      certificates: 'Other safety certificates that end or ended lately',
      pollution: 'Pollution we caused without a report noted',
      notSent: 'Invoices refused or not confirmed by the Peppol provider',
      assessments: 'Risk assessments to look at again',
      asbestos: 'Notices and trainings for our own asbestos removal',
      tenders: 'Dates of public tenders',
      letters: 'Letters about vehicle fines to answer or pay',
      visits: 'Inspection visits with something still to do',
      lateInvoices: 'Customer invoices past their due day',
      overpaidInvoices: 'Customers who paid too much',
      supplierInvoices: 'Supplier invoices to pay within a week or overdue',
      quotations: 'Quotations to ask the customer about',
      claims: 'Claims to enter in a bankruptcy',
      repayments: 'Approved receipts to pay back',
      inbox: 'Peppol inbox nobody looked at for a week',
      declarations: 'Claims on what the company owes, with a declaration still to send',
      maintenance: 'Maintenance, leak checks and reports for appliances at customers',
      starters: 'Wage category dates of workers who may be starting out',
      toilets: 'Sites where the plan soon asks for more toilets or urinals',
      guarantees: 'Contract guarantees and warranties that end soon',
      finalAcceptances: 'Final acceptances to ask for, a year after the provisional one',
      repairs: 'Complaints and repairs with a step overdue',
      held: 'Amounts held back that need attention',
      agreements: 'Maintenance contracts that renew soon or need a visit planned',
      notices: 'Installed devices to notify to the grid operator or energy agency',
      requests: 'Written requests from workers still to answer',
      services: 'Vehicles due for a service',
      tachographs: 'Tachographs to download or have inspected',
      driverCards: 'Drivers’ tachograph cards to download or renew',
      wageClaims: 'Claims on a wage, still to declare or to pass to the payroll office',
      sitePower: 'Site power that came late, or needs its yearly check',
      premises: 'Checks and exercises for our own buildings',
      payDays: 'Our own pay days for social security, stamps, VAT or a payment plan',
      headcount: 'What may change now the company nears 20 or 50 people',
      unanswered: 'Supplier invoices still to approve or contest',
      uninvoiced: 'Projects with finished work not invoiced yet',
      layers: 'Temporary layers of recycled material that must go soon',
      energyDeclarations: 'Energy declarations the company must file soon, or that are late',
      roofPremiums: 'Asbestos roof premiums with a last day near or just passed',
      temporaryContracts: 'Temporary contracts to sign, or that end soon',
      closures: 'Building holidays to check: who has too few holiday days',
      serviceVisit: 'Visit of the external prevention service due soon, or not recorded in time',
      publicTerms: 'Contracts whose term ends soon, or has ended',
      termRequests: 'Extra days asked for, without an answer for two weeks',
      publicAuthority:
        'Public works where the authority pays late, stopped the works or ordered no start',
      longService: 'Workers who reach 15, 25, 30 or 35 years of service soon',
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
      doctorNotice: 'Jaarlijks bericht over de arbeidsarts, nog af te drukken',
      workRules: 'Arbeidsreglement te verzenden of opnieuw na te kijken',
      dust: 'Jaarlijkse risicoanalyse voor stof te herhalen',
      dossier: 'Papieren van werknemers en onderaannemers die aflopen of afgelopen zijn',
      inspections: 'Keuringen van arbeidsmiddelen',
      recognitions: 'Erkenningen als aannemer',
      prevention:
        'Preventieplannen, of de externe preventiedienst, die binnenkort aflopen of voorbij zijn',
      ownAgreements: 'Cao’s die je bedrijf toevoegde en die binnenkort aflopen of net voorbij zijn',
      publicLetters: 'Brieven die nog weg moeten bij overheidsopdrachten',
      publicAdvances: 'Gevraagde voorschotten op overheidsopdrachten die nog niet betaald zijn',
      pumping: 'Jaarlijkse aangiften voor opgepompt grondwater om na te kijken, vóór 15 maart',
      receipts: 'Afvalafvoeren zonder geregistreerd ontvangstbewijs',
      register: 'Afvalafvoeren in Vlaanderen met lege kolommen in het register',
      lateSnags: 'Open opleverpunten waarvan de uiterste dag voorbij is',
      privacyLog: 'Privacyvragen en datalekken om te beantwoorden',
      privacyPapers: 'Privacypapieren om opnieuw te bekijken, omdat instellingen wijzigden',
      privacyAgreements: 'Verwerkers van persoonsgegevens zonder genoteerde overeenkomst',
      terms: 'Verstreken termijnen voor een onderaannemer of leverancier',
      contracts: 'Contracten met particuliere klanten met een uiterste dag',
      products:
        'Gevaarlijke producten in gebruik zonder blad of zonder antwoord over diisocyanaten',
      trainings: 'Opleidingen diisocyanaten die aflopen of afgelopen zijn',
      certificates: 'Andere veiligheidsattesten die aflopen of pas afgelopen zijn',
      pollution: 'Verontreiniging door ons zonder genoteerde melding',
      notSent: 'Facturen die de Peppol-provider weigerde of niet bevestigde',
      assessments: 'Risicoanalyses om opnieuw te bekijken',
      asbestos: 'Meldingen en opleidingen voor eigen asbestverwijdering',
      tenders: 'Data van offertes voor overheidsopdrachten',
      letters: 'Brieven over verkeersboetes om te beantwoorden of te betalen',
      visits: 'Inspectiebezoeken waarvoor nog iets moet gebeuren',
      lateInvoices: 'Klantenfacturen voorbij hun vervaldag',
      overpaidInvoices: 'Klanten die te veel betaalden',
      supplierInvoices: 'Leveranciersfacturen om binnen een week te betalen of al vervallen',
      quotations: 'Offertes om bij de klant na te vragen',
      claims: 'Schuldvorderingen om in een faillissement in te dienen',
      repayments: 'Goedgekeurde bonnetjes om terug te betalen',
      inbox: 'Peppol-inbox waar al een week niemand naar keek',
      declarations:
        'Beslagen op wat het bedrijf verschuldigd is, met een verklaring die nog weg moet',
      maintenance: 'Onderhoud, lekcontroles en meldingen voor toestellen bij klanten',
      starters: 'Data voor de looncategorie van werknemers die misschien starters zijn',
      toilets: 'Werven waar de planning binnenkort meer toiletten of urinoirs vraagt',
      guarantees: 'Contractuele waarborgen en garanties die binnenkort aflopen',
      finalAcceptances: 'Definitieve opleveringen om te vragen, een jaar na de voorlopige',
      repairs: 'Klachten en herstellingen met een stap die te laat is',
      held: 'Ingehouden bedragen die aandacht vragen',
      agreements: 'Onderhoudscontracten die binnenkort verlengen of een bezoek nodig hebben',
      notices: 'Geplaatste toestellen om te melden aan de netbeheerder of het energieagentschap',
      requests: 'Schriftelijke vragen van werknemers om te beantwoorden',
      services: 'Voertuigen die onderhoud nodig hebben',
      tachographs: 'Tachografen om uit te lezen of te laten inspecteren',
      driverCards: 'Bestuurderskaarten om uit te lezen of te vernieuwen',
      wageClaims: 'Loonbeslagen, nog aan te geven of aan het loonkantoor te bezorgen',
      sitePower: 'Werfstroom die te laat kwam, of een jaarlijkse keuring nodig heeft',
      premises: 'Controles en oefeningen voor onze eigen gebouwen',
      payDays: 'Onze eigen betaaldagen voor RSZ, zegels, btw of een afbetalingsplan',
      headcount: 'Wat kan veranderen nu het bedrijf 20 of 50 mensen nadert',
      unanswered: 'Leveranciersfacturen om goed te keuren of te betwisten',
      uninvoiced: 'Projecten met afgewerkt werk dat nog niet gefactureerd is',
      layers: 'Tijdelijke lagen van gerecycleerd materiaal die binnenkort weg moeten',
      energyDeclarations:
        'EPB-aangiften die het bedrijf binnenkort moet indienen, of die te laat zijn',
      roofPremiums: 'Premies voor een asbestdak met een laatste dag dichtbij of net voorbij',
      temporaryContracts: 'Tijdelijke contracten om te tekenen, of die binnenkort eindigen',
      closures: 'Bouwverlof om na te kijken: wie heeft te weinig verlofdagen',
      serviceVisit:
        'Bezoek van de externe preventiedienst dat binnenkort moet gebeuren, of niet op tijd genoteerd is',
      publicTerms: 'Contracten waarvan de termijn binnenkort eindigt, of voorbij is',
      termRequests: 'Extra dagen gevraagd, al twee weken zonder antwoord',
      publicAuthority:
        'Overheidsopdrachten waar het bestuur te laat betaalt, het werk stillegde of geen start beval',
      longService: 'Werknemers die binnenkort 15, 25, 30 of 35 jaar in dienst zijn',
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
      doctorNotice: 'Avis annuel sur le médecin du travail à imprimer',
      workRules: 'Règlement de travail à envoyer ou à relire',
      dust: 'Analyse des risques annuelle pour les poussières à refaire',
      dossier: 'Documents de travailleurs et de sous-traitants qui se terminent ou sont expirés',
      inspections: 'Contrôles d’équipements',
      recognitions: 'Agréations comme entrepreneur',
      prevention:
        'Plans de prévention, ou service externe de prévention, qui se terminent bientôt ou sont terminés',
      ownAgreements:
        'CCT ajoutées par votre entreprise qui se terminent bientôt ou viennent de se terminer',
      publicLetters: 'Lettres encore à envoyer pour des marchés publics',
      publicAdvances: 'Avances demandées sur des marchés publics et non reçues',
      pumping: 'Déclarations annuelles d’eau souterraine pompée à vérifier, avant le 15 mars',
      receipts: 'Évacuations de déchets sans reçu enregistré',
      register: 'Évacuations de déchets en Flandre avec des colonnes vides dans le registre',
      lateSnags: 'Réserves ouvertes dont le dernier jour est passé',
      privacyLog: 'Demandes et incidents liés aux données à traiter',
      privacyPapers: 'Documents de confidentialité à revoir, car des paramètres ont changé',
      privacyAgreements: 'Sous-traitants de données personnelles sans contrat noté',
      terms: 'Délais dépassés donnés à un sous-traitant ou fournisseur',
      contracts: 'Contrats avec des clients particuliers avec un dernier jour à respecter',
      products: 'Produits dangereux utilisés sans fiche ou sans réponse sur les diisocyanates',
      trainings: 'Formations aux diisocyanates qui se terminent ou sont expirées',
      certificates: 'Autres attestations de sécurité qui se terminent ou viennent d’expirer',
      pollution: 'Pollutions causées par nous sans signalement noté',
      notSent: 'Factures refusées ou non confirmées par le prestataire Peppol',
      assessments: 'Analyses des risques à revoir',
      asbestos: 'Notifications et formations pour nos propres retraits d’amiante',
      tenders: 'Échéances d’offres pour des marchés publics',
      letters: 'Lettres sur des amendes de véhicules à traiter ou à payer',
      visits: 'Visites d’inspection avec quelque chose encore à faire',
      lateInvoices: 'Factures clients dont l’échéance est dépassée',
      overpaidInvoices: 'Clients qui ont payé trop',
      supplierInvoices: 'Factures fournisseurs à payer dans la semaine ou échues',
      quotations: 'Devis à relancer auprès du client',
      claims: 'Créances à déclarer dans une faillite',
      repayments: 'Tickets approuvés à rembourser',
      inbox: 'Boîte Peppol que personne n’a consultée depuis une semaine',
      declarations: 'Saisies sur ce que l’entreprise doit, avec une déclaration encore à envoyer',
      maintenance:
        'Entretiens, contrôles d’étanchéité et rapports pour des appareils chez des clients',
      starters: 'Dates de catégorie salariale de travailleurs peut-être débutants',
      toilets: 'Chantiers où le planning demande bientôt plus de toilettes ou d’urinoirs',
      guarantees: 'Garanties contractuelles et commerciales qui se terminent bientôt',
      finalAcceptances: 'Réceptions définitives à demander, un an après la provisoire',
      repairs: 'Plaintes et réparations avec une étape en retard',
      held: 'Retenues à suivre',
      agreements: 'Contrats d’entretien bientôt reconduits ou avec une visite à planifier',
      notices:
        'Appareils installés à signaler au gestionnaire de réseau ou à l’agence de l’énergie',
      requests: 'Demandes écrites de travailleurs auxquelles répondre',
      services: 'Véhicules à faire entretenir',
      tachographs: 'Tachygraphes à télécharger ou à faire inspecter',
      driverCards: 'Cartes de conducteur à télécharger ou à renouveler',
      wageClaims: 'Saisies sur salaire encore à déclarer ou à transmettre au secrétariat social',
      sitePower:
        'Électricité de chantier raccordée en retard, ou dont le contrôle annuel est à faire',
      premises: 'Contrôles et exercices pour nos propres bâtiments',
      payDays: 'Nos échéances ONSS, timbres, TVA ou plan de paiement',
      headcount: 'Ce qui peut changer quand l’entreprise approche de 20 ou 50 personnes',
      unanswered: 'Factures de fournisseurs à approuver ou à contester',
      uninvoiced: 'Projets avec du travail terminé pas encore facturé',
      layers: 'Couches temporaires de matériaux recyclés à enlever bientôt',
      energyDeclarations: 'Déclarations PEB que l’entreprise doit bientôt introduire, ou en retard',
      roofPremiums:
        'Primes pour un toit en amiante dont un dernier jour approche ou vient de passer',
      temporaryContracts: 'Contrats temporaires à signer, ou qui se terminent bientôt',
      closures: 'Congés du bâtiment à vérifier : qui a trop peu de jours de congé',
      serviceVisit: 'Visite du service externe de prévention à faire bientôt, ou pas notée à temps',
      publicTerms: 'Contrats dont le délai se termine bientôt, ou est dépassé',
      termRequests: 'Jours supplémentaires demandés, sans réponse depuis deux semaines',
      publicAuthority:
        'Marchés publics où l’administration paie en retard, a arrêté le chantier ou n’a pas ordonné le début',
      longService: 'Travailleurs qui atteignent bientôt 15, 25, 30 ou 35 ans de service',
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
