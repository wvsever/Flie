/**
 * What the draft privacy papers say about each kind of record (BC63, ADR 0119), in the paper's
 * language and not the screen's, so the three texts sit together here instead of among the
 * screen's messages. Each line follows `docs/privacy-inventory.md`; change both together.
 *
 * It says what Flie keeps and never a legal basis: only the company can give that.
 */
export type PaperLanguage = 'nl' | 'fr' | 'en';
export const PAPER_LANGUAGES: readonly PaperLanguage[] = ['nl', 'fr', 'en'];
export type Text = Readonly<Record<PaperLanguage, string>>;

export type PrivacySettings = Readonly<Record<string, boolean | number | string | null>>;

/** The groups of people the papers name. */
export type Group = 'own' | 'agency' | 'others' | 'customers' | 'traders' | 'office';

/** A period the company set: the setting that holds the number, and from when it counts. */
export interface Period {
  readonly setting: string;
  readonly unit: 'years' | 'days';
  readonly from: Text;
  /** Named only while this setting is on. */
  readonly when?: string;
}

export interface KindInfo {
  readonly name: Text;
  readonly data: Text;
  readonly purpose: Text;
  readonly groups: readonly Group[];
  /** Listed when one of these settings is on; always listed when empty. */
  readonly when: readonly string[];
  readonly periods: readonly Period[];
  /** What is kept for a time no setting changes. */
  readonly fixed?: Text;
  /** Added to the data while the setting is on. */
  readonly extra?: readonly { readonly when: string; readonly data: Text }[];
}

const years = (setting: string, nl: string, fr: string, en: string): Period => ({
  setting: `period.${setting}`,
  unit: 'years',
  from: { nl, fr, en },
});
const ENDED = years(
  'ended',
  'na het einde van de samenwerking',
  'après la fin de la collaboration',
  'after the working relationship ended',
);
const PLANS = years('plans', 'na de dag zelf', 'après le jour concerné', 'after the day itself');
const WORK_ORDERS = years(
  'workOrders',
  'na de laatste wijziging van een aanvaarde werkbon',
  'après la dernière modification d’un bon de travail accepté',
  'after the last change of an accepted work order',
);
const WORKERS: readonly Group[] = ['own', 'agency', 'others'];

export const KIND_IDS = [
  'members',
  'workers',
  'identifiers',
  'time',
  'planning',
  'work-orders',
  'photos',
  'signatures',
  'acceptances',
  'receipts',
  'purchases',
  'mileage',
  'vehicles',
  'pay-records',
  'safety',
  'accidents',
  'sick-pay',
  'fitness',
  'prevention-contacts',
  'competent-persons',
  'signs',
  'street',
  'driver-cards',
  'dossier',
  'attendance',
  'customers',
  'customer-payments',
  'letter-mails',
  'invoices',
  'installed-devices',
  'counterparties',
  'company-people',
  'bankruptcies',
  'renovation-loans',
  'payment-holds',
  'recall-notices',
  'inspection-visits',
  'messages',
  'agents',
  'privacy-log',
  'audit',
] as const;
/** The same ids as `PRIVACY_KINDS` on the server (`browser-lists.test.ts` compares them). */
export type KindId = (typeof KIND_IDS)[number];

export const KINDS: Readonly<Record<KindId, KindInfo>> = {
  members: {
    name: { nl: 'Aanmelden', fr: 'Connexion', en: 'Signing in' },
    data: {
      nl: 'Naam, rol, status, kenmerk van de aanmelddienst, tijdstip van aanmelden en afmelden',
      fr: 'Nom, rôle, statut, identifiant du service de connexion, moments de connexion et de déconnexion',
      en: 'Name, role, status, identifier from the sign-in service, times of signing in and out',
    },
    purpose: {
      nl: 'Toegang geven volgens ieders rol en die beveiligen',
      fr: 'Donner accès selon le rôle de chacun et sécuriser cet accès',
      en: 'Giving access by role, and securing it',
    },
    groups: ['own', 'agency', 'others', 'office'],
    when: [],
    periods: [],
    fixed: {
      nl: 'Een aanmelding tot 14 dagen; het account zolang het bestaat, ook na uitschakelen',
      fr: 'Une connexion jusqu’à 14 jours ; le compte tant qu’il existe, même désactivé',
      en: 'A sign-in for up to 14 days; the account while it exists, also once deactivated',
    },
  },
  workers: {
    name: {
      nl: 'Werknemers en hun werkgever',
      fr: 'Travailleurs et leur employeur',
      en: 'Workers and their employer',
    },
    data: {
      nl: 'Naam, werkgever, manier van tewerkstelling, arbeider of niet, werven met begin- en einddatum',
      fr: 'Nom, employeur, mode d’occupation, ouvrier ou non, chantiers avec dates de début et de fin',
      en: 'Name, employer, how they are engaged, manual worker or not, sites with first and last day',
    },
    purpose: {
      nl: 'Weten wie waar en voor wie werkt',
      fr: 'Savoir qui travaille où et pour qui',
      en: 'Knowing who works where and for whom',
    },
    groups: WORKERS,
    when: [],
    periods: [ENDED],
    extra: [
      {
        when: 'choice.limosaSeen',
        data: {
          nl: 'de dag waarop het bedrijf het Limosa-bewijs zag',
          fr: 'le jour où l’entreprise a vu l’accusé Limosa',
          en: 'the day the company saw the Limosa receipt',
        },
      },
      {
        when: 'choice.workerItems',
        data: {
          nl: 'wat het bedrijf meegaf, zoals beschermingsmiddelen en sleutels, en wat terugkwam',
          fr: 'ce que l’entreprise a remis, comme des équipements de protection et des clés, et ce qui est revenu',
          en: 'what the company handed over, such as protective equipment and keys, and what came back',
        },
      },
      {
        when: 'choice.apprentices',
        data: {
          nl: 'leerlingen, studenten en jonge werknemers: begeleider, schooldagen, duur van de overeenkomst en de achttiende verjaardag zolang die nog moet komen',
          fr: 'apprentis, étudiants et jeunes travailleurs : tuteur, jours d’école, durée du contrat et dix-huitième anniversaire tant qu’il est à venir',
          en: 'apprentices, students and young workers: mentor, school days, length of the agreement and the eighteenth birthday while it is ahead',
        },
      },
      {
        when: 'choice.flexiJobs',
        data: {
          nl: 'flexi-job: dag van de raamovereenkomst, nagekeken kwartalen en of iemand gepensioneerd is (versleuteld)',
          fr: 'flexi-job : jour du contrat-cadre, trimestres vérifiés et si la personne est pensionnée (chiffré)',
          en: 'flexi-job: day of the framework agreement, quarters checked and whether somebody is a pensioner (encrypted)',
        },
      },
      {
        when: 'choice.studentContracts',
        data: {
          nl: 'studenten: dag van het contract, aangegeven uren per kwartaal, dag van de brief en van het risicogesprek (versleuteld)',
          fr: 'étudiants : jour du contrat, heures déclarées par trimestre, jour de la lettre et de l’analyse des risques (chiffré)',
          en: 'students: day of the contract, declared hours per quarter, day of the letter and of the risk talk (encrypted)',
        },
      },
      {
        when: 'choice.temporaryContracts',
        data: {
          nl: 'soort contract, laatste dag en dag van ondertekening, zonder naam of reden bij een vervanging (versleuteld)',
          fr: 'type de contrat, dernier jour et jour de signature, sans nom ni motif en cas de remplacement (chiffré)',
          en: 'kind of contract, last day and signing day, without a name or reason for a replacement (encrypted)',
        },
      },
      {
        when: 'choice.longService',
        data: {
          nl: 'eerste dag die telt voor de anciënniteit, en voor welke jaren extra verlof is toegevoegd (versleuteld)',
          fr: 'premier jour qui compte pour l’ancienneté, et années pour lesquelles le congé supplémentaire a été ajouté (chiffré)',
          en: 'first day that counts for seniority, and the years for which extra leave was added (encrypted)',
        },
      },
      {
        when: 'choice.workerRequests',
        data: {
          nl: 'schriftelijke vraag over tijdskrediet, voorspelbaarder werk of de redenen van een ontslag: dag, groepsgrootte en dag van het antwoord, zonder motief of reden (versleuteld)',
          fr: 'demande écrite sur le crédit-temps, un travail plus prévisible ou les motifs d’un licenciement : jour, taille de l’entreprise et jour de la réponse, sans motif ni raison (chiffré)',
          en: 'written request about time credit, more predictable work or the reasons of a dismissal: day, size group and day of the answer, without motive or reason (encrypted)',
        },
      },
      {
        when: 'choice.dimonaReferences',
        data: {
          nl: 'kenmerk en dag van de Dimona-aangifte (versleuteld)',
          fr: 'référence et jour de la déclaration Dimona (chiffré)',
          en: 'reference and day of the Dimona declaration (encrypted)',
        },
      },
      {
        when: 'choice.ninePointsAnswers',
        data: {
          nl: 'antwoorden op de negen punten over een zelfstandige in de ploeg, waaronder of die familie is, en welk materiaal die huurt (versleuteld)',
          fr: 'réponses aux neuf critères sur un indépendant dans l’équipe, dont un éventuel lien de famille, et le matériel qu’il loue (chiffré)',
          en: 'answers to the nine points about a self-employed person in the crew, including whether they are family, and what equipment they rent (encrypted)',
        },
      },
      {
        when: 'choice.permitRenewals',
        data: {
          nl: 'dag waarop de verlenging van een arbeidsvergunning is gevraagd en laatste dag van een tijdelijk document (versleuteld)',
          fr: 'jour de la demande de renouvellement d’un permis de travail et dernier jour d’un document temporaire (chiffré)',
          en: 'day the renewal of a work permit was asked for and last day of a temporary paper (encrypted)',
        },
      },
    ],
  },
  identifiers: {
    name: {
      nl: 'Rijksregisternummer of bisnummer',
      fr: 'Numéro de registre national ou numéro bis',
      en: 'National register number or BIS number',
    },
    data: {
      nl: 'Het nummer, versleuteld; op het scherm alleen de laatste vier cijfers',
      fr: 'Le numéro, chiffré ; à l’écran, seulement les quatre derniers chiffres',
      en: 'The number, encrypted; only its last four digits are shown',
    },
    purpose: {
      nl: 'De werknemer aanduiden in een verplichte aanwezigheidsregistratie, en niets anders',
      fr: 'Désigner le travailleur dans un enregistrement obligatoire des présences, et rien d’autre',
      en: 'Naming the worker in a required attendance registration, and nothing else',
    },
    groups: WORKERS,
    when: ['holds.identifiers'],
    periods: [ENDED],
  },
  time: {
    name: { nl: 'Arbeidstijd', fr: 'Temps de travail', en: 'Working time' },
    data: {
      nl: 'Begin, einde, pauzes, gekozen werf, correcties met reden, goedgekeurde weekstaten; geen locatie',
      fr: 'Début, fin, pauses, chantier choisi, corrections motivées, semaines approuvées ; aucune localisation',
      en: 'Start, end, breaks, chosen site, corrections with their reason, approved weeks; no location',
    },
    purpose: {
      nl: 'De arbeidstijd bijhouden, nakijken en aan het loonkantoor bezorgen',
      fr: 'Tenir, vérifier et transmettre le temps de travail au secrétariat social',
      en: 'Keeping and checking working time, and passing it to the payroll office',
    },
    groups: WORKERS,
    when: [],
    periods: [
      years(
        'time',
        'na de goedgekeurde week',
        'après la semaine approuvée',
        'after the approved week',
      ),
    ],
    extra: [
      {
        when: 'choice.teamWork',
        data: {
          nl: 'wie op welke dag samen in ploeg werkte, aan welke taak',
          fr: 'qui a travaillé en équipe, quel jour et à quelle tâche',
          en: 'who worked in a team on which day, and on which task',
        },
      },
    ],
  },
  planning: {
    name: { nl: 'Planning en afwezigheid', fr: 'Planning et absences', en: 'Planning and absence' },
    data: {
      nl: 'Geplande dagen en uren, afwezigheden en verlofaanvragen met een reden uit een vaste lijst; geen medische gegevens gevraagd',
      fr: 'Jours et heures planifiés, absences et demandes de congé avec un motif d’une liste fixe ; aucune donnée médicale demandée',
      en: 'Planned days and hours, absences and time-off requests with a reason from a fixed list; no medical details are asked',
    },
    purpose: {
      nl: 'Het werk plannen en verlof regelen',
      fr: 'Planifier le travail et gérer les congés',
      en: 'Planning work and arranging time off',
    },
    groups: WORKERS,
    when: [],
    periods: [PLANS],
    extra: [
      {
        when: 'choice.partTime',
        data: {
          nl: 'deeltijds contract, uren en afwijkingen van het rooster',
          fr: 'contrat à temps partiel, heures et dérogations à l’horaire',
          en: 'part-time contract, hours and deviations from the schedule',
        },
      },
      {
        when: 'choice.leaveBalance',
        data: {
          nl: 'het aantal verlofdagen van een jaar en een correctie',
          fr: 'le nombre de jours de congé d’une année et une correction',
          en: 'the number of holiday days of a year and a correction',
        },
      },
      {
        when: 'choice.weatherAbsences',
        data: {
          nl: 'dat iemand door slecht weer niet moest komen of niet kon beginnen',
          fr: 'qu’une personne a été décommandée ou n’a pas pu commencer à cause des intempéries',
          en: 'that someone was told not to come, or could not start, because of bad weather',
        },
      },
    ],
  },
  'work-orders': {
    name: {
      nl: 'Werkbonnen en opleverpunten',
      fr: 'Bons de travail et réserves',
      en: 'Work orders and snags',
    },
    data: {
      nl: 'Toegewezen werknemer, opmerkingen bij het werk, gebruikt materiaal, wie wat wijzigde',
      fr: 'Travailleur désigné, remarques sur le travail, matériel utilisé, qui a modifié quoi',
      en: 'Assigned worker, remarks on the work, material used, who changed what',
    },
    purpose: {
      nl: 'Opdrachten geven en tonen wat is uitgevoerd',
      fr: 'Donner des instructions et montrer ce qui a été exécuté',
      en: 'Giving instructions and showing what was done',
    },
    groups: WORKERS,
    when: [],
    periods: [WORK_ORDERS],
    extra: [
      {
        when: 'choice.maintenanceRegister',
        data: {
          nl: 'de technicus die een ketel of koeling onderhield, en het nummer van het certificaat',
          fr: 'le technicien qui a entretenu une chaudière ou un appareil de froid, et le numéro de son certificat',
          en: 'the technician who serviced a boiler or cooling, and the number of their certificate',
        },
      },
    ],
  },
  photos: {
    name: { nl: 'Foto’s van het werk', fr: 'Photos du travail', en: 'Photos of the work' },
    data: {
      nl: 'Foto’s van het werk, waarop mensen of het huis van de klant kunnen staan, wie ze nam en wanneer',
      fr: 'Photos du travail, où des personnes ou l’habitation du client peuvent apparaître, leur auteur et leur date',
      en: 'Photos of the work, which may show people or the customer’s home, who took them and when',
    },
    purpose: {
      nl: 'Bewijzen wat is uitgevoerd of vastgesteld',
      fr: 'Prouver ce qui a été exécuté ou constaté',
      en: 'Evidence of what was done or found',
    },
    groups: [...WORKERS, 'customers'],
    when: ['service.photos', 'holds.photos', 'choice.neighbourPhotos', 'choice.signedPaperPhotos'],
    periods: [
      {
        setting: 'period.photoDays',
        unit: 'days',
        from: {
          nl: 'en tot de werkbon of het opleverpunt is aanvaard',
          fr: 'et jusqu’à l’acceptation du bon de travail ou de la réserve',
          en: 'and until the work order or snag is accepted',
        },
      },
      {
        setting: 'choice.neighbourPhotoYears',
        unit: 'years',
        from: {
          nl: 'na het einde van het jaar van de laatste ronde, voor foto’s van de straat en de buren',
          fr: 'après la fin de l’année de la dernière ronde, pour les photos de la rue et des voisins',
          en: 'after the end of the year of the last round, for photos of the street and the neighbours',
        },
        when: 'choice.neighbourPhotos',
      },
    ],
    extra: [
      {
        when: 'choice.neighbourPhotos',
        data: {
          nl: 'foto’s van de straat en de buren vóór de werken',
          fr: 'photos de la rue et des voisins avant les travaux',
          en: 'photos of the street and the neighbours before the works',
        },
      },
      {
        when: 'choice.signedPaperPhotos',
        data: {
          nl: 'foto’s van een getekende vuurvergunning, met naam en handtekening, versleuteld bewaard; ze blijven zolang als afgesloten dossiers, of vijf jaar',
          fr: 'photos d’un permis de feu signé, avec nom et signature, conservées chiffrées ; elles restent aussi longtemps que les dossiers clos, ou cinq ans',
          en: 'photos of a signed fire permission, with name and signature, stored encrypted; they stay as long as ended records, or five years',
        },
      },
    ],
  },
  signatures: {
    name: {
      nl: 'Handtekening van de klant',
      fr: 'Signature du client',
      en: 'Customer’s signature',
    },
    data: {
      nl: 'Naam, handtekening op het scherm, e-mailadres als de klant een kopie wil',
      fr: 'Nom, signature à l’écran, adresse e-mail si le client souhaite une copie',
      en: 'Name, signature on the screen, e-mail address if the customer wants a copy',
    },
    purpose: {
      nl: 'Bevestigen dat het werk is uitgevoerd zoals beschreven',
      fr: 'Confirmer que le travail a été exécuté comme décrit',
      en: 'Confirming that the work was done as described',
    },
    groups: ['customers'],
    when: ['choice.workerSignature', 'holds.signatures'],
    periods: [WORK_ORDERS],
  },
  acceptances: {
    name: {
      nl: 'Getekende opleveringen',
      fr: 'Réceptions signées',
      en: 'Signed acceptances',
    },
    data: {
      nl: 'Naam en handtekening van de klant en van wie voor het bedrijf tekent',
      fr: 'Nom et signature du client et de la personne qui signe pour l’entreprise',
      en: 'Name and signature of the customer and of who signs for the company',
    },
    purpose: {
      nl: 'De oplevering van de werken bewijzen',
      fr: 'Prouver la réception des travaux',
      en: 'Proving the acceptance of the works',
    },
    groups: ['customers', 'office'],
    when: ['holds.acceptances'],
    periods: [ENDED],
  },
  receipts: {
    name: { nl: 'Onkostenbonnetjes', fr: 'Notes de frais', en: 'Expense receipts' },
    data: {
      nl: 'Foto van het bonnetje, bedrag, dag, soort, werf, opmerking en de beslissing',
      fr: 'Photo du ticket, montant, jour, catégorie, chantier, remarque et décision',
      en: 'Photo of the receipt, amount, day, category, site, remark and the decision',
    },
    purpose: {
      nl: 'Kosten terugbetalen en aan een project toewijzen',
      fr: 'Rembourser les frais et les imputer à un projet',
      en: 'Paying back costs and booking them to a project',
    },
    groups: WORKERS,
    when: ['choice.workerExpenseReceipts', 'holds.receipts'],
    periods: [
      years(
        'receipts',
        'na het jaar van de beslissing',
        'après l’année de la décision',
        'after the year of the decision',
      ),
    ],
    extra: [
      {
        when: 'choice.invoiceArchive',
        data: {
          nl: 'bonnetjes die een factuur zijn, worden zeven jaar bewaard als boekhoudstuk',
          fr: 'les tickets qui sont une facture sont conservés sept ans comme pièce comptable',
          en: 'receipts that are an invoice are kept seven years as an accounting record',
        },
      },
    ],
  },
  purchases: {
    name: {
      nl: 'Aankopen en leveringen',
      fr: 'Achats et livraisons',
      en: 'Purchases and deliveries',
    },
    data: {
      nl: 'Wie iets vroeg, bestelde of ontving, opmerkingen, foto van de leveringsbon',
      fr: 'Qui a demandé, commandé ou reçu, remarques, photo du bon de livraison',
      en: 'Who asked for, ordered or received something, remarks, photo of the delivery note',
    },
    purpose: {
      nl: 'Materiaal bestellen en leveringen nakijken',
      fr: 'Commander du matériel et vérifier les livraisons',
      en: 'Ordering material and checking deliveries',
    },
    groups: WORKERS,
    when: ['choice.workerDeliveries', 'holds.purchases'],
    periods: [
      years(
        'receipts',
        'na het jaar waarin de bestelling is afgesloten',
        'après l’année de clôture de la commande',
        'after the year in which the order was closed',
      ),
    ],
  },
  mileage: {
    name: { nl: 'Ritten en kilometers', fr: 'Trajets et kilomètres', en: 'Trips and kilometres' },
    data: {
      nl: 'Bestuurder, voertuig, dag, kilometerstand, doel van de rit; geen locatie',
      fr: 'Conducteur, véhicule, jour, kilométrage, but du trajet ; aucune localisation',
      en: 'Driver, vehicle, day, odometer readings, purpose of the trip; no location',
    },
    purpose: {
      nl: 'Kilometers per voertuig en per persoon bijhouden voor onderhoud en terugbetaling',
      fr: 'Suivre les kilomètres par véhicule et par personne pour l’entretien et le remboursement',
      en: 'Kilometres per vehicle and per person, for maintenance and paying back',
    },
    groups: WORKERS,
    when: ['choice.workerTrips', 'holds.mileage'],
    periods: [years('mileage', 'na de rit', 'après le trajet', 'after the trip')],
  },
  vehicles: {
    name: { nl: 'Bedrijfsvoertuigen', fr: 'Véhicules de l’entreprise', en: 'Company vehicles' },
    data: {
      nl: 'Welke werknemer welk voertuig heeft, en van wanneer tot wanneer',
      fr: 'Quel travailleur a quel véhicule, et de quand à quand',
      en: 'Which worker has which vehicle, and from when until when',
    },
    purpose: {
      nl: 'Weten wie met welk voertuig rijdt',
      fr: 'Savoir qui conduit quel véhicule',
      en: 'Knowing who drives which vehicle',
    },
    groups: WORKERS,
    when: ['holds.vehicles', 'choice.vehicleLetters'],
    periods: [
      ENDED,
      {
        setting: 'choice.vehicleLetterDays',
        unit: 'days',
        from: {
          nl: 'na het antwoord op een brief over een boete, voor de naam erbij',
          fr: 'après la réponse à une lettre sur une amende, pour le nom qui y figure',
          en: 'after a letter about a fine was answered, for the name with it',
        },
        when: 'choice.vehicleLetters',
      },
      {
        setting: 'choice.vehicleLetterYears',
        unit: 'years',
        from: {
          nl: 'na de feiten, voor de brief zelf',
          fr: 'après les faits, pour la lettre elle-même',
          en: 'after the facts, for the letter itself',
        },
        when: 'choice.vehicleLetters',
      },
    ],
    extra: [
      {
        when: 'choice.vehicleLetters',
        data: {
          nl: 'een brief over een boete of lage-emissiezone, met wie het voertuig had',
          fr: 'une lettre sur une amende ou une zone de basses émissions, avec la personne qui avait le véhicule',
          en: 'a letter about a fine or low-emission zone, with who had the vehicle',
        },
      },
    ],
  },
  'pay-records': {
    name: {
      nl: 'Gegevens voor het loonkantoor',
      fr: 'Données pour le secrétariat social',
      en: 'Facts for the payroll office',
    },
    data: {
      nl: 'Looncategorie, ploegbaas of niet, dagelijkse verplaatsing als rol en kilometers; geen loon en geen adres',
      fr: 'Catégorie salariale, chef d’équipe ou non, déplacement quotidien en rôle et kilomètres ; ni salaire ni adresse',
      en: 'Wage category, crew leader or not, daily travel as role and kilometres; no wage and no address',
    },
    purpose: {
      nl: 'Het loonkantoor de feiten geven voor loon, toeslagen en vergoedingen',
      fr: 'Donner au secrétariat social les faits pour le salaire, les suppléments et les indemnités',
      en: 'Giving the payroll office the facts for pay, supplements and allowances',
    },
    groups: ['own'],
    when: [
      'choice.paySpecialWork',
      'choice.payShiftHours',
      'choice.payOwnTools',
      'choice.awayStays',
      'choice.wageClaims',
      'choice.mobilityCount',
      'holds.payRecords',
    ],
    periods: [
      years(
        'time',
        'na de goedgekeurde week, voor wat per dag is vastgelegd',
        'après la semaine approuvée, pour ce qui est noté par jour',
        'after the approved week, for what is recorded per day',
      ),
      ENDED,
    ],
    extra: [
      {
        when: 'choice.paySpecialWork',
        data: {
          nl: 'uren gevaarlijk, ongezond of zwaar werk',
          fr: 'heures de travail dangereux, insalubre ou pénible',
          en: 'hours of dangerous, unhealthy or heavy work',
        },
      },
      {
        when: 'choice.payShiftHours',
        data: {
          nl: 'uren in ploegen, ’s nachts of volgens het getij',
          fr: 'heures en équipes, de nuit ou selon la marée',
          en: 'hours in shifts, at night or with the tide',
        },
      },
      {
        when: 'choice.awayStays',
        data: {
          nl: 'dagen waarop iemand niet naar huis kon, en of het bedrijf kost en huisvesting gaf of betaalt (versleuteld)',
          fr: 'jours où la personne n’a pas pu rentrer chez elle, et si l’entreprise a fourni ou paie la nourriture et le logement (chiffré)',
          en: 'days on which somebody could not go home, and whether the company gave or pays for board and lodging (encrypted)',
        },
      },
      {
        when: 'choice.wageClaims',
        data: {
          nl: 'dat een schuldeiser het loon van iemand opeist, met alleen de dagen; geen schuldeiser en geen bedrag (versleuteld)',
          fr: 'le fait qu’un créancier réclame le salaire de quelqu’un, avec seulement les jours ; ni créancier ni montant (chiffré)',
          en: 'that a creditor claims somebody’s wage, with the days only; no creditor and no amount (encrypted)',
        },
      },
      {
        when: 'choice.payOwnTools',
        data: {
          nl: 'of iemand eigen gereedschap gebruikt, en voor welk vak',
          fr: 'si la personne utilise ses propres outils, et pour quel métier',
          en: 'whether someone uses their own tools, and for which trade',
        },
      },
      {
        when: 'choice.mobilityCount',
        data: {
          nl: 'het jaartotaal van de kilometers als bestuurder',
          fr: 'le total annuel des kilomètres comme conducteur',
          en: 'the year’s total of kilometres as a driver',
        },
      },
    ],
  },
  safety: {
    name: {
      nl: 'Veiligheidsopleiding en onthaal',
      fr: 'Formation à la sécurité et accueil',
      en: 'Safety training and welcome',
    },
    data: {
      nl: 'Soort attest, nummer, uitgever, geldigheid, dag van onthaal en begeleider, nummer van de werkpostfiche; geen medische uitslag',
      fr: 'Type d’attestation, numéro, émetteur, validité, jour d’accueil et accompagnateur, numéro de la fiche de poste ; aucun résultat médical',
      en: 'Kind of certificate, number, issuer, validity, day of the welcome and companion, number of the workstation sheet; no medical result',
    },
    purpose: {
      nl: 'Nagaan of iemand opgeleid en onthaald is voor het werk',
      fr: 'Vérifier que la personne est formée et accueillie pour le travail',
      en: 'Checking that someone is trained and welcomed for the work',
    },
    groups: WORKERS,
    when: ['holds.safety', 'choice.trainingRecords', 'holds.trainings'],
    periods: [ENDED],
    extra: [
      {
        when: 'choice.trainingRecords',
        data: {
          nl: 'gevolgde opleidingen met dag en uren',
          fr: 'formations suivies avec le jour et les heures',
          en: 'trainings followed, with the day and the hours',
        },
      },
    ],
  },
  accidents: {
    name: {
      nl: 'Ongevallen en eerste hulp (gezondheidsgegevens)',
      fr: 'Accidents et premiers secours (données de santé)',
      en: 'Accidents and first aid (health data)',
    },
    data: {
      nl: 'Dat een werknemer een ongeval of eerste hulp had: plaats, tijdstip, omstandigheden, maatregelen, kenmerk van de verzekeraar; geen letsel of verzorging gevraagd',
      fr: 'Qu’un travailleur a eu un accident ou reçu des premiers secours : lieu, moment, circonstances, mesures, référence de l’assureur ; ni blessure ni soin demandés',
      en: 'That a worker had an accident or first aid: place, time, circumstances, measures, insurer’s reference; no injury or care is asked',
    },
    purpose: {
      nl: 'De aangifte bij de verzekeraar voorbereiden en herhaling voorkomen',
      fr: 'Préparer la déclaration à l’assureur et éviter une répétition',
      en: 'Preparing the declaration to the insurer and preventing it from happening again',
    },
    groups: WORKERS,
    when: ['choice.accidentLog', 'holds.accidents'],
    periods: [
      {
        setting: 'choice.accidentYears',
        unit: 'years',
        from: {
          nl: 'na het jaar van het ongeval',
          fr: 'après l’année de l’accident',
          en: 'after the year of the accident',
        },
      },
    ],
  },
  'sick-pay': {
    name: {
      nl: 'Ziektebriefjes voor de terugbetaling (gezondheidsgegevens)',
      fr: 'Certificats de maladie pour le remboursement (données de santé)',
      en: 'Sick notes for the refund (health data)',
    },
    data: {
      nl: 'Dat een werknemer ziek was vanaf een dag, wanneer het briefje is verstuurd en hoe de vraag om terugbetaling afliep; geen ziekte, duur, arts of bedrag gevraagd',
      fr: 'Qu’un travailleur a été malade à partir d’un jour, quand le certificat a été envoyé et l’issue de la demande de remboursement ; ni maladie, ni durée, ni médecin, ni montant demandés',
      en: 'That a worker was ill from a day, when the certificate was sent and how the refund request ended; no illness, length, doctor or amount is asked',
    },
    purpose: {
      nl: 'Het gewaarborgd loon op tijd terugvragen bij de patronale vereveningsdienst',
      fr: 'Demander à temps le remboursement du salaire garanti à l’office patronal de compensation',
      en: 'Asking the compensation office in time to refund the guaranteed wage',
    },
    groups: ['own'],
    when: ['choice.sickPayList', 'holds.sickPay'],
    periods: [
      {
        setting: 'choice.sickPayListYears',
        unit: 'years',
        from: {
          nl: 'na het jaar van de eerste ziektedag',
          fr: 'après l’année du premier jour de maladie',
          en: 'after the year of the first sick day',
        },
      },
    ],
  },
  fitness: {
    name: {
      nl: 'Besluit na een gezondheidsbeoordeling (gezondheidsgegevens)',
      fr: 'Décision après une évaluation de santé (données de santé)',
      en: 'Decision after a health assessment (health data)',
    },
    data: {
      nl: 'Of een werknemer volgens de preventieadviseur-arbeidsarts geschikt is, met maatregelen of niet, de dag van het besluit en de volgende datum op het formulier; versleuteld bewaard, geen reden, diagnose of kopie gevraagd',
      fr: 'Si un travailleur est apte selon le conseiller en prévention-médecin du travail, avec des mesures ou non, le jour de la décision et la date suivante sur le formulaire ; conservé chiffré, ni motif, ni diagnostic, ni copie demandés',
      en: 'Whether a worker is fit according to the occupational physician, with measures or not, the day of the decision and the next date on the form; stored encrypted, no reason, diagnosis or copy is asked',
    },
    purpose: {
      nl: 'Niemand werk geven dat volgens de arts niet kan, en de volgende beoordeling op tijd vragen',
      fr: 'Ne confier à personne un travail que le médecin exclut, et demander à temps la prochaine évaluation',
      en: 'Giving nobody work the physician rules out, and asking for the next assessment in time',
    },
    groups: ['own'],
    when: ['choice.fitnessDecisions', 'holds.fitness'],
    periods: [ENDED],
  },
  'prevention-contacts': {
    name: {
      nl: 'Contacten voor preventie en gezondheid',
      fr: 'Contacts pour la prévention et la santé',
      en: 'Contacts for prevention and health',
    },
    data: {
      nl: 'Naam, telefoon en e-mail van preventieadviseurs, de externe dienst en een vertrouwenspersoon; versleuteld bewaard, niets over iemands gezondheid',
      fr: 'Nom, téléphone et e-mail des conseillers en prévention, du service externe et d’une personne de confiance ; conservés chiffrés, rien sur la santé de quiconque',
      en: 'Name, phone and e-mail of prevention advisers, the external service and a confidential person; stored encrypted, nothing about anybody’s health',
    },
    purpose: {
      nl: 'Werknemers elk jaar tonen bij wie ze terechtkunnen',
      fr: 'Montrer chaque année aux travailleurs à qui ils peuvent s’adresser',
      en: 'Showing workers each year whom they can turn to',
    },
    groups: ['own', 'office'],
    when: ['choice.preventionContacts', 'holds.preventionContacts'],
    periods: [ENDED],
    fixed: {
      nl: 'Een adviseur die geen eigen werknemer is: tot een beheerder het contact verwijdert',
      fr: 'Un conseiller qui n’est pas un propre travailleur : jusqu’à ce qu’un administrateur supprime le contact',
      en: 'An adviser who is no own worker: until an administrator removes the contact',
    },
  },
  'competent-persons': {
    name: {
      nl: 'Bevoegde personen en nagekeken steigers',
      fr: 'Personnes compétentes et échafaudages inspectés',
      en: 'Competent people and inspected scaffolds',
    },
    data: {
      nl: 'Voor welk werk een werknemer bevoegd is volgens het bedrijf, met de reden; wie een steiger nakeek, wanneer en met welk resultaat; reden en resultaat versleuteld bewaard',
      fr: 'Pour quels travaux un travailleur est compétent selon l’entreprise, avec la raison ; qui a inspecté un échafaudage, quand et avec quel résultat ; raison et résultat conservés chiffrés',
      en: 'For which work a worker is competent according to the company, with the reason; who inspected a scaffold, when and with what result; reason and result stored encrypted',
    },
    purpose: {
      nl: 'Nagaan of er toezicht gepland is bij gevaarlijk werk en of een steiger is nagekeken',
      fr: 'Vérifier qu’une surveillance est prévue pour les travaux dangereux et qu’un échafaudage a été inspecté',
      en: 'Checking that supervision is planned for risky work and that a scaffold was inspected',
    },
    groups: ['own', 'office'],
    when: ['choice.competentPersons', 'holds.competent'],
    periods: [ENDED],
  },
  signs: {
    name: {
      nl: 'Controlerondes van de signalisatie',
      fr: 'Tournées de la signalisation',
      en: 'Rounds along the road signs',
    },
    data: {
      nl: 'Naam en telefoonnummer van wie verantwoordelijk is voor de signalisatie, wie een ronde deed en wanneer, oproepen met een opmerking; versleuteld bewaard, geen locatie',
      fr: 'Nom et numéro de téléphone de la personne responsable de la signalisation, qui a fait une tournée et quand, appels avec une remarque ; conservés chiffrés, aucune localisation',
      en: 'Name and telephone number of who answers for the signs, who made a round and when, calls with a remark; stored encrypted, no location',
    },
    purpose: {
      nl: 'De signalisatie rond het werk veilig houden en kunnen tonen dat ze is nagekeken',
      fr: 'Garder la signalisation des travaux sûre et pouvoir montrer qu’elle a été contrôlée',
      en: 'Keeping the signs around the work safe and being able to show that they were checked',
    },
    groups: ['own', 'others'],
    when: ['choice.signRounds', 'holds.signs'],
    periods: [
      {
        setting: 'choice.signRoundYears',
        unit: 'years',
        from: {
          nl: 'na de ronde, de oproep of de laatste wijziging van de verantwoordelijke',
          fr: 'après la tournée, l’appel ou la dernière modification de la personne responsable',
          en: 'after the round, the call or the last change of the contact',
        },
      },
    ],
  },
  street: {
    name: {
      nl: 'Buurtbrieven en borden voor parkeerplaatsen',
      fr: 'Lettres aux voisins et panneaux de stationnement',
      en: 'Letters to the neighbours and signs for parking places',
    },
    data: {
      nl: 'Naam en telefoonnummer op de buurtbrief, wie de brief of de borden noteerde, en foto’s van borden waarop nummerplaten kunnen staan; versleuteld bewaard, geen namen van buren',
      fr: 'Nom et numéro de téléphone sur la lettre aux voisins, qui a noté la lettre ou les panneaux, et photos de panneaux pouvant montrer des plaques ; conservés chiffrés, aucun nom de voisin',
      en: 'Name and telephone number on the letter to the neighbours, who recorded the letter or the signs, and photos of signs that can show number plates; stored encrypted, no names of neighbours',
    },
    purpose: {
      nl: 'De buren op tijd verwittigen en kunnen tonen wanneer de borden er stonden',
      fr: 'Prévenir les voisins à temps et pouvoir montrer quand les panneaux étaient en place',
      en: 'Telling the neighbours in time and being able to show when the signs stood there',
    },
    groups: ['own', 'others'],
    when: ['choice.neighbourLetters', 'choice.parkingSigns', 'holds.street'],
    periods: [
      {
        setting: 'choice.streetRecordDays',
        unit: 'days',
        from: {
          nl: 'na de laatste dag van de vergunning',
          fr: 'après le dernier jour de l’autorisation',
          en: 'after the permit’s last day',
        },
      },
    ],
  },
  'driver-cards': {
    name: {
      nl: 'Bestuurderskaarten voor de tachograaf',
      fr: 'Cartes de conducteur du tachygraphe',
      en: 'Drivers’ tachograph cards',
    },
    data: {
      nl: 'Welke arbeider een kaart heeft, wanneer ze vervalt en wanneer ze laatst uitgelezen is; versleuteld bewaard, geen kaartnummer en geen rijtijden',
      fr: 'Quel ouvrier a une carte, quand elle expire et quand elle a été téléchargée ; conservé chiffré, ni numéro de carte ni temps de conduite',
      en: 'Which worker has a card, when it ends and when it was last downloaded; stored encrypted, no card number and no driving time',
    },
    purpose: {
      nl: 'De kaarten op tijd uitlezen',
      fr: 'Télécharger les cartes à temps',
      en: 'Downloading the cards in time',
    },
    groups: ['own'],
    when: ['choice.driverCards', 'holds.driverCards'],
    periods: [ENDED],
  },
  dossier: {
    name: {
      nl: 'Papieren van werknemers',
      fr: 'Documents des travailleurs',
      en: 'Workers’ papers',
    },
    data: {
      nl: 'Soort document (Limosa, A1, arbeidsvergunning, kwalificatie), kenmerk, geldigheid, dag van nazicht, terbeschikkingstelling; nooit een kopie',
      fr: 'Type de document (Limosa, A1, permis de travail, qualification), référence, validité, jour de vérification, mise à disposition ; jamais de copie',
      en: 'Kind of document (Limosa, A1, work permit, qualification), reference, validity, day it was checked, lending; never a copy',
    },
    purpose: {
      nl: 'Tonen dat de papieren van wie op de werf werkt zijn nagekeken',
      fr: 'Montrer que les documents des personnes sur chantier ont été vérifiés',
      en: 'Showing that the papers of people working on site were checked',
    },
    groups: WORKERS,
    when: ['holds.dossier'],
    periods: [ENDED],
    extra: [
      {
        when: 'choice.premiumCertificates',
        data: {
          nl: 'het nummer van een attest op de premiefiche van een klant, zonder de naam van de werknemer',
          fr: 'le numéro d’un certificat sur la fiche de prime d’un client, sans le nom du travailleur',
          en: 'the number of a certificate on a customer’s premium sheet, without the worker’s name',
        },
      },
    ],
  },
  attendance: {
    name: {
      nl: 'Officiële aanwezigheidsregistratie',
      fr: 'Enregistrement officiel des présences',
      en: 'Official attendance registration',
    },
    data: {
      nl: 'Werknemer, werf, tijdstip en het antwoord van de overheidsdienst',
      fr: 'Travailleur, chantier, moment et réponse du service public',
      en: 'Worker, site, time and the public service’s answer',
    },
    purpose: {
      nl: 'Tonen wat aan de overheid is gemeld',
      fr: 'Montrer ce qui a été déclaré aux autorités',
      en: 'Showing what was reported to the authorities',
    },
    groups: WORKERS,
    when: ['service.attendance', 'holds.attendance'],
    periods: [
      years('attendance', 'na de melding', 'après la déclaration', 'after the registration'),
    ],
  },
  customers: {
    name: { nl: 'Klanten', fr: 'Clients', en: 'Customers' },
    data: {
      nl: 'Naam, e-mailadres, projecten die de klant kan volgen, bericht over een bezoek dat niet past, wanneer de klant aanmeldde, de dag waarop die meerwerk goedkeurde of weigerde of het opleverdossier ontving',
      fr: 'Nom, adresse e-mail, projets que le client peut suivre, message sur une visite qui ne convient pas, moments de connexion, le jour où il a approuvé ou refusé un travail supplémentaire ou reçu le dossier de livraison',
      en: 'Name, e-mail address, projects the customer can follow, message about a visit that does not suit, when they signed in, the day they approved or refused extra work or received the handover file',
    },
    purpose: {
      nl: 'De klant het eigen project laten volgen',
      fr: 'Permettre au client de suivre son projet',
      en: 'Letting the customer follow their own project',
    },
    groups: ['customers'],
    when: ['holds.customers', 'choice.afterSales', 'choice.maintenanceRegister'],
    periods: [
      years(
        'ended',
        'na het afsluiten van de toegang',
        'après la fin de l’accès',
        'after access was closed',
      ),
      {
        setting: 'choice.afterSalesYears',
        unit: 'years',
        from: {
          nl: 'na het sluiten van een klacht over een oplevering',
          fr: 'après la clôture d’une plainte après réception',
          en: 'after a complaint about handed-over work was closed',
        },
        when: 'choice.afterSales',
      },
    ],
    extra: [
      {
        when: 'choice.afterSales',
        data: {
          nl: 'klachten na oplevering, met wie ze meldde, foto’s en de afspraken over de herstelling',
          fr: 'plaintes après réception, avec la personne qui les a signalées, photos et suivi de la réparation',
          en: 'complaints after handover, with who reported them, photos and how the repair was followed',
        },
      },
      {
        when: 'choice.customerDefects',
        data: {
          nl: 'gebreken die een klant zelf meldt, in eigen woorden',
          fr: 'défauts signalés par un client, dans ses propres mots',
          en: 'defects a customer reports, in their own words',
        },
      },
      {
        when: 'choice.customerDefectPhotos',
        data: {
          nl: 'foto’s die een klant bij een gebrek stuurt, versleuteld bewaard',
          fr: 'photos qu’un client joint à un défaut, conservées chiffrées',
          en: 'photos a customer sends with a defect, stored encrypted',
        },
      },
      {
        when: 'choice.maintenanceRegister',
        data: {
          nl: 'naam op een onderhoudscontract, looptijd en opzegdagen',
          fr: 'nom sur un contrat d’entretien, durée et jours de résiliation',
          en: 'name on a maintenance contract, its term and the days to object',
        },
      },
    ],
  },
  'customer-payments': {
    name: {
      nl: 'Betalingen van klanten',
      fr: 'Paiements des clients',
      en: 'Payments by customers',
    },
    data: {
      nl: 'Per factuur de dag en het bedrag van elke betaling, verstuurde herinneringen, particulier of niet, en of de klant de factuur betwist',
      fr: 'Par facture, le jour et le montant de chaque paiement, les rappels envoyés, particulier ou non, et une éventuelle contestation',
      en: 'Per invoice the day and amount of each payment, reminders sent, private person or not, and whether the customer disputes it',
    },
    purpose: {
      nl: 'Opvolgen welke facturen betaald of te laat zijn',
      fr: 'Suivre les factures payées ou en retard',
      en: 'Following which invoices are paid or late',
    },
    groups: ['customers'],
    when: ['choice.customerPayments'],
    periods: [
      {
        setting: 'choice.paymentYears',
        unit: 'years',
        from: {
          nl: 'na de factuur en de laatste notitie',
          fr: 'après la facture et la dernière note',
          en: 'after the invoice and its last entry',
        },
      },
    ],
  },
  'letter-mails': {
    name: { nl: 'Brieven per e-mail', fr: 'Lettres par e-mail', en: 'Letters by e-mail' },
    data: {
      nl: 'E-mailadres, de brief zoals hij vertrok, de dag en of hij verstuurd is',
      fr: 'Adresse e-mail, la lettre telle qu’elle est partie, le jour et si elle a été envoyée',
      en: 'E-mail address, the letter as it went, the day and whether it was sent',
    },
    purpose: {
      nl: 'Klanten, buren, aannemers en leveranciers schrijven, en kunnen tonen wat verstuurd is',
      fr: 'Écrire aux clients, voisins, entrepreneurs et fournisseurs, et pouvoir montrer ce qui a été envoyé',
      en: 'Writing to customers, neighbours, contractors and suppliers, and showing what was sent',
    },
    groups: ['customers', 'traders'],
    when: ['choice.letterMails'],
    periods: [
      {
        setting: 'choice.paymentYears',
        unit: 'years',
        from: {
          nl: 'na de dag van een herinnering',
          fr: 'après le jour d’un rappel',
          en: 'after the day of a reminder',
        },
      },
      {
        setting: 'choice.neighbourPhotoYears',
        unit: 'years',
        from: {
          nl: 'na het einde van het jaar van een uitnodiging aan de buren',
          fr: 'après la fin de l’année d’une invitation aux voisins',
          en: 'after the end of the year of an invitation to the neighbours',
        },
        when: 'choice.neighbourPhotos',
      },
    ],
    fixed: {
      nl: 'Andere brieven zolang de klacht, de offerte of het onderhoudscontract waarover ze gaan, bewaard wordt',
      fr: 'Les autres lettres aussi longtemps que la plainte, le devis ou le contrat d’entretien dont elles parlent',
      en: 'Other letters as long as the complaint, quotation or maintenance contract they are about is kept',
    },
  },
  counterparties: {
    name: {
      nl: 'Aannemers en leveranciers',
      fr: 'Entrepreneurs et fournisseurs',
      en: 'Contractors and suppliers',
    },
    data: {
      nl: 'Naam en ondernemingsnummer, controles op de inhoudingsplicht, betalingen en facturen',
      fr: 'Nom et numéro d’entreprise, contrôles de l’obligation de retenue, paiements et factures',
      en: 'Name and company number, checks of the duty to withhold, payments and invoices',
    },
    purpose: {
      nl: 'De inhoudingsplicht nakijken voor een betaling en facturen opvolgen',
      fr: 'Vérifier l’obligation de retenue avant un paiement et suivre les factures',
      en: 'Checking the duty to withhold before a payment, and following invoices',
    },
    groups: ['traders'],
    when: ['holds.counterparties'],
    periods: [
      {
        setting: 'choice.withholdingYears',
        unit: 'years',
        from: {
          nl: 'na het jaar van de controle',
          fr: 'après l’année du contrôle',
          en: 'after the year of the check',
        },
      },
      {
        setting: 'choice.paymentYears',
        unit: 'years',
        from: {
          nl: 'na het jaar van de betaling of factuur',
          fr: 'après l’année du paiement ou de la facture',
          en: 'after the year of the payment or invoice',
        },
      },
    ],
  },
  'company-people': {
    name: {
      nl: 'Mensen bij een bedrijf',
      fr: 'Personnes au sein d’une entreprise',
      en: 'People at a company',
    },
    data: {
      nl: 'Werkende vennoten en helpers: naam, rol, begin, einde en dag van inschrijving in de KBO; contactpersonen: naam, functie, telefoon en e-mail; alles versleuteld',
      fr: 'Associés actifs et aidants : nom, rôle, début, fin et jour d’inscription à la BCE ; personnes de contact : nom, fonction, téléphone et e-mail ; le tout chiffré',
      en: 'Working partners and helpers: name, role, start, end and day of registration in the KBO; contact persons: name, role, phone and e-mail; all encrypted',
    },
    purpose: {
      nl: 'Nakijken of wie meewerkt is ingeschreven, en weten wie te bereiken is',
      fr: 'Vérifier que les personnes qui collaborent sont inscrites, et savoir qui joindre',
      en: 'Checking that whoever works along is registered, and knowing whom to reach',
    },
    groups: ['traders', 'office'],
    when: ['choice.workingPartners', 'choice.companyContacts'],
    periods: [ENDED],
  },
  bankruptcies: {
    name: {
      nl: 'Dossiers bij een faillissement',
      fr: 'Dossiers en cas de faillite',
      en: 'Files for a bankruptcy',
    },
    data: {
      nl: 'Naam en ondernemingsnummer van de failliete klant of onderaannemer, dagen uit het vonnis, naam en adres van de curator, wat nog openstaat',
      fr: 'Nom et numéro d’entreprise du client ou sous-traitant en faillite, dates du jugement, nom et adresse du curateur, ce qui reste dû',
      en: 'Name and company number of the bankrupt customer or subcontractor, days in the judgment, name and address of the trustee, what is still owed',
    },
    purpose: {
      nl: 'Een schuldvordering op tijd voorbereiden',
      fr: 'Préparer une déclaration de créance à temps',
      en: 'Preparing a claim in time',
    },
    groups: ['customers', 'traders'],
    when: ['choice.bankruptcyFiles'],
    periods: [
      {
        setting: 'choice.paymentYears',
        unit: 'years',
        from: {
          nl: 'na het afsluiten van het dossier',
          fr: 'après la clôture du dossier',
          en: 'after the file was closed',
        },
      },
    ],
  },
  'renovation-loans': {
    name: {
      nl: 'Verbouwleningen van klanten',
      fr: 'Prêts à la rénovation des clients',
      en: 'Customers’ renovation loans',
    },
    data: {
      nl: 'Per offerte bij welke kredietgever de klant een verbouwlening aanvraagt, en de dagen van aanvraag, goedkeuring, ondertekening en een voorschot zonder factuur; nooit een inkomen of bedrag. Versleuteld bewaard',
      fr: 'Par devis, le prêteur auprès duquel le client demande un prêt à la rénovation et les dates de demande, d’accord, de signature et d’un acompte sans facture ; jamais un revenu ni un montant. Conservé chiffré',
      en: 'Per quotation, the lender the customer applies to for a renovation loan, and the days of application, approval, signing and a deposit without an invoice; never an income or an amount. Stored encrypted',
    },
    purpose: {
      nl: 'De klant niet te vroeg laten tekenen of betalen',
      fr: 'Ne pas faire signer ou payer le client trop tôt',
      en: 'Not letting the customer sign or pay too early',
    },
    groups: ['customers'],
    when: ['choice.renovationLoans'],
    periods: [],
    fixed: {
      nl: 'Drie volledige kalenderjaren na de laatste wijziging',
      fr: 'Trois années civiles complètes après la dernière modification',
      en: 'Three whole calendar years after the last change',
    },
  },
  'recall-notices': {
    name: {
      nl: 'Wie u verwittigde over een product met een gebrek',
      fr: 'Qui a été averti d’un produit défectueux',
      en: 'Who was told about a faulty product',
    },
    data: {
      nl: 'Per werf de naam van de klant, het product, de leverancier, de dag waarop de klant verwittigd werd en wanneer het opgelost was; versleuteld bewaard',
      fr: 'Par chantier, le nom du client, le produit, le fournisseur, le jour où le client a été averti et celui où c’était résolu ; conservés chiffrés',
      en: 'Per site the customer’s name, the product, the supplier, the day the customer was told and when it was solved; stored encrypted',
    },
    purpose: {
      nl: 'Klanten verwittigen over een product met een gebrek en het oplossen',
      fr: 'Avertir les clients d’un produit défectueux et y remédier',
      en: 'Telling customers about a faulty product and solving it',
    },
    groups: ['customers'],
    when: ['choice.productRecalls'],
    periods: [
      {
        setting: 'choice.productRecallYears',
        unit: 'years',
        from: {
          nl: 'nadat het opgelost was',
          fr: 'après la résolution',
          en: 'after it was solved',
        },
      },
    ],
  },
  'payment-holds': {
    name: {
      nl: 'Brieven dat een schuldeiser beslag legt',
      fr: 'Lettres d’un créancier qui saisit',
      en: 'Letters that a creditor claims what we owe',
    },
    data: {
      nl: 'Naam en ondernemingsnummer van de onderaannemer of leverancier, wie beslag legt, referentie, bedrag en dagen; versleuteld bewaard',
      fr: 'Nom et numéro d’entreprise du sous-traitant ou fournisseur, qui saisit, référence, montant et jours ; conservés chiffrés',
      en: 'Name and company number of the subcontractor or supplier, who claims, reference, amount and days; stored encrypted',
    },
    purpose: {
      nl: 'Niet betalen wat beslagen is, en op tijd aangifte doen',
      fr: 'Ne pas payer ce qui est saisi et faire la déclaration à temps',
      en: 'Not paying what is claimed, and declaring it in time',
    },
    groups: ['traders'],
    when: ['choice.paymentHolds'],
    periods: [
      {
        setting: 'choice.paymentHoldYears',
        unit: 'years',
        from: {
          nl: 'na het afsluiten van de brief',
          fr: 'après la clôture de la lettre',
          en: 'after the letter was closed',
        },
      },
    ],
  },
  invoices: {
    name: { nl: 'Facturen', fr: 'Factures', en: 'Invoices' },
    data: {
      nl: 'Naam, adres, btw-nummer en referentie van de klant, wat gefactureerd is en de bedragen',
      fr: 'Nom, adresse, numéro de TVA et référence du client, ce qui est facturé et les montants',
      en: 'The customer’s name, address, VAT number and reference, what was invoiced and the amounts',
    },
    purpose: {
      nl: 'Het werk aanrekenen en de boekhouding staven',
      fr: 'Facturer le travail et justifier la comptabilité',
      en: 'Charging for the work and supporting the accounts',
    },
    groups: ['customers'],
    when: ['holds.invoices'],
    periods: [],
    fixed: {
      nl: 'Flie verwijdert ze niet zelf; facturen moeten zeven jaar bewaard worden (Btw-Wetboek, art. 60)',
      fr: 'Flie ne les supprime pas de lui-même ; les factures se conservent sept ans (Code de la TVA, art. 60)',
      en: 'Flie does not delete them itself; invoices must be kept for seven years (VAT Code, art. 60)',
    },
  },
  'installed-devices': {
    name: {
      nl: 'Geplaatste toestellen bij klanten',
      fr: 'Appareils installés chez des clients',
      en: 'Devices installed at customers',
    },
    data: {
      nl: 'Naam, e-mailadres, telefoon- en btw-nummer van de klant, EAN-code van de aansluiting, het toestel en de keuring',
      fr: 'Nom, adresse e-mail, numéros de téléphone et de TVA du client, code EAN du raccordement, l’appareil et son contrôle',
      en: 'The customer’s name, e-mail address, phone and VAT number, the EAN code of the connection, the device and its inspection',
    },
    purpose: {
      nl: 'De meldingen als installateur en de aangifte van de klant voorbereiden',
      fr: 'Préparer les déclarations de l’installateur et celle du client',
      en: 'Preparing the installer’s notices and the customer’s own declaration',
    },
    groups: ['customers'],
    when: ['choice.installerNotices', 'holds.installedDevices'],
    periods: [
      {
        setting: 'choice.installerNoticeYears',
        unit: 'years',
        from: {
          nl: 'na het einde van het jaar van plaatsing',
          fr: 'après la fin de l’année d’installation',
          en: 'after the end of the year of installation',
        },
      },
    ],
  },
  'inspection-visits': {
    name: {
      nl: 'Bezoeken van een inspecteur',
      fr: 'Visites d’un inspecteur',
      en: 'Visits by an inspector',
    },
    data: {
      nl: 'Het bezoek, wat gevraagd is, brieven aan het bedrijf en hun dagen, een bevel om het werk stil te leggen, foto’s van herstellingen; geen namen van werknemers gevraagd; tekst en foto’s versleuteld bewaard',
      fr: 'La visite, ce qui est demandé, lettres à l’entreprise et leurs jours, un ordre d’arrêter le travail, photos de réparations ; aucun nom de travailleur demandé ; texte et photos conservés chiffrés',
      en: 'The visit, what was asked, letters to the company and their days, a stop order, photos of repairs; no workers’ names are asked; text and photos are stored encrypted',
    },
    purpose: {
      nl: 'Een inspectie op tijd beantwoorden en gebreken herstellen',
      fr: 'Répondre à temps à une inspection et réparer les défauts',
      en: 'Answering an inspection in time and repairing what is wrong',
    },
    groups: ['own', 'office'],
    when: ['choice.inspectionVisits'],
    periods: [
      {
        setting: 'choice.inspectionVisitYears',
        unit: 'years',
        from: {
          nl: 'na het afsluiten van het bezoek',
          fr: 'après la clôture de la visite',
          en: 'after the visit was closed',
        },
      },
    ],
  },
  messages: {
    name: { nl: 'Berichten aan de ploeg', fr: 'Messages à l’équipe', en: 'Messages to the crew' },
    data: {
      nl: 'Het bericht, wie het kreeg, wie het bevestigde en in welke taal',
      fr: 'Le message, ses destinataires, qui l’a confirmé et dans quelle langue',
      en: 'The message, who received it, who confirmed it and in which language',
    },
    purpose: {
      nl: 'Instructies en veiligheidsberichten doorgeven',
      fr: 'Transmettre des instructions et des messages de sécurité',
      en: 'Passing on instructions and safety messages',
    },
    groups: WORKERS,
    when: ['holds.messages'],
    periods: [PLANS],
  },
  agents: {
    name: {
      nl: 'Toegang voor een AI-assistent',
      fr: 'Accès pour un assistant IA',
      en: 'Access for an AI assistant',
    },
    data: {
      nl: 'Wat de assistent van het bedrijf mag lezen, zoals namen, werkgever en papieren van werknemers als dat is toegestaan',
      fr: 'Ce que l’assistant de l’entreprise peut lire, comme les noms, l’employeur et les documents des travailleurs si cela est autorisé',
      en: 'What the company’s assistant may read, such as workers’ names, employer and papers where that is allowed',
    },
    purpose: {
      nl: 'Administratief werk laten voorbereiden; een beheerder beslist',
      fr: 'Faire préparer du travail administratif ; un administrateur décide',
      en: 'Having office work prepared; an administrator decides',
    },
    groups: WORKERS,
    when: ['holds.agents'],
    periods: [],
    fixed: {
      nl: 'Voorstellen hoogstens 30 dagen in Flie; bij de aanbieder van de assistent volgens diens voorwaarden',
      fr: 'Propositions au plus 30 jours dans Flie ; chez le fournisseur de l’assistant selon ses conditions',
      en: 'Proposals at most 30 days in Flie; with the assistant’s provider under its own terms',
    },
  },
  'privacy-log': {
    name: {
      nl: 'Privacyvragen en incidenten',
      fr: 'Demandes et incidents liés aux données',
      en: 'Privacy requests and incidents',
    },
    data: {
      nl: 'Wie iets vroeg, wanneer, wat is beslist; bij een incident wat er gebeurde en wie is ingelicht',
      fr: 'Qui a demandé quoi, quand et la décision ; pour un incident, les faits et qui a été informé',
      en: 'Who asked what, when and what was decided; for an incident, what happened and who was told',
    },
    purpose: {
      nl: 'Op tijd antwoorden en elk incident documenteren',
      fr: 'Répondre à temps et documenter chaque incident',
      en: 'Answering in time and documenting every incident',
    },
    groups: ['own', 'agency', 'others', 'customers', 'traders'],
    when: ['choice.privacyLog', 'holds.privacyLog'],
    periods: [
      {
        setting: 'choice.privacyLogYears',
        unit: 'years',
        from: {
          nl: 'na het afsluiten',
          fr: 'après la clôture',
          en: 'after it was closed',
        },
      },
    ],
  },
  audit: {
    name: { nl: 'Wijzigingslogboek', fr: 'Journal des modifications', en: 'Audit trail' },
    data: {
      nl: 'Wie wat wanneer deed, en in welk onderdeel',
      fr: 'Qui a fait quoi, quand et sur quel élément',
      en: 'Who did what, when, and on which record',
    },
    purpose: {
      nl: 'Beveiliging en kunnen aantonen wat is gebeurd',
      fr: 'Sécurité et preuve de ce qui s’est passé',
      en: 'Security, and being able to show what happened',
    },
    groups: ['own', 'agency', 'others', 'office'],
    when: [],
    periods: [
      years(
        'audit',
        'voor aanmeldingen en voor gegevens die niet meer bestaan',
        'pour les connexions et pour les données qui n’existent plus',
        'for sign-ins and for records that no longer exist',
      ),
    ],
  },
};

export const GROUP_NAMES: Readonly<Record<Group, Text>> = {
  own: {
    nl: 'eigen werknemers',
    fr: 'travailleurs de l’entreprise',
    en: 'the company’s own workers',
  },
  agency: { nl: 'uitzendkrachten', fr: 'intérimaires', en: 'agency workers' },
  others: {
    nl: 'werknemers van onderaannemers en andere bedrijven',
    fr: 'travailleurs de sous-traitants et d’autres entreprises',
    en: 'workers of subcontractors and other companies',
  },
  customers: { nl: 'klanten', fr: 'clients', en: 'customers' },
  traders: {
    nl: 'zelfstandige aannemers en leveranciers',
    fr: 'entrepreneurs et fournisseurs indépendants',
    en: 'self-employed contractors and suppliers',
  },
  office: { nl: 'kantoormedewerkers', fr: 'personnel de bureau', en: 'office staff' },
};

/** Who receives data outside the company, by the setting that says the service is in use. */
export const RECIPIENTS: readonly {
  readonly when: string | null;
  /** Receives nothing about a customer. */
  readonly workersOnly?: boolean;
  readonly name: Text;
}[] = [
  {
    when: null,
    name: {
      nl: 'de hostingdienst waarop deze installatie draait',
      fr: 'le service d’hébergement de cette installation',
      en: 'the hosting service this installation runs on',
    },
  },
  {
    when: 'service.signIn',
    name: { nl: 'de aanmelddienst', fr: 'le service de connexion', en: 'the sign-in service' },
  },
  {
    when: 'service.mail',
    name: { nl: 'de e-maildienst', fr: 'le service d’e-mail', en: 'the e-mail service' },
  },
  {
    when: 'service.attendance',
    workersOnly: true,
    name: {
      nl: 'de RSZ, voor de aanwezigheidsregistratie',
      fr: 'l’ONSS, pour l’enregistrement des présences',
      en: 'the National Social Security Office (RSZ/ONSS), for attendance registration',
    },
  },
  {
    when: 'service.billRetainment',
    workersOnly: true,
    name: {
      nl: 'de RSZ, voor de controle van de inhoudingsplicht',
      fr: 'l’ONSS, pour le contrôle de l’obligation de retenue',
      en: 'the National Social Security Office (RSZ/ONSS), for checking the duty to withhold',
    },
  },
  {
    when: 'service.catena',
    name: {
      nl: 'de RSZ, voor werfmeldingen en de keten',
      fr: 'l’ONSS, pour les déclarations de chantier et la chaîne',
      en: 'the National Social Security Office (RSZ/ONSS), for site declarations and the chain',
    },
  },
  {
    when: 'holds.agents',
    name: {
      nl: 'de aanbieder van de AI-assistent die het bedrijf koos',
      fr: 'le fournisseur de l’assistant IA choisi par l’entreprise',
      en: 'the provider of the AI assistant the company chose',
    },
  },
];

/** What changed since the last draft, in words; a kind of record names itself. */
export const SETTING_NAMES: Readonly<Record<string, Text>> = {
  'choice.withholdingYears': {
    nl: 'Bewaartermijn van controles op de inhoudingsplicht',
    fr: 'Conservation des contrôles de l’obligation de retenue',
    en: 'How long withholding checks are kept',
  },
  'choice.customerDefects': {
    nl: 'Klanten melden zelf een gebrek',
    fr: 'Les clients signalent eux-mêmes un défaut',
    en: 'Customers report a defect themselves',
  },
  'choice.customerDefectPhotos': {
    nl: 'Klanten voegen foto’s toe aan een gebrek',
    fr: 'Les clients ajoutent des photos à un défaut',
    en: 'Customers add photos to a defect',
  },
  'choice.paymentYears': {
    nl: 'Bewaartermijn van betalingen',
    fr: 'Conservation des paiements',
    en: 'How long payments are kept',
  },
  'choice.invoiceArchive': {
    nl: 'Bonnetjes die een factuur zijn langer bewaren',
    fr: 'Conservation plus longue des tickets qui sont une facture',
    en: 'Keeping receipts that are an invoice longer',
  },
  'choice.workerExpenseReceipts': {
    nl: 'Bonnetjes op de telefoon',
    fr: 'Notes de frais sur le téléphone',
    en: 'Receipts on the phone',
  },
  'choice.workerTrips': {
    nl: 'Ritten op de telefoon',
    fr: 'Trajets sur le téléphone',
    en: 'Trips on the phone',
  },
  'choice.workerSignature': {
    nl: 'Handtekening van de klant op de telefoon',
    fr: 'Signature du client sur le téléphone',
    en: 'Customer’s signature on the phone',
  },
  'choice.workerDeliveries': {
    nl: 'Leveringen op de telefoon',
    fr: 'Livraisons sur le téléphone',
    en: 'Deliveries on the phone',
  },
  'choice.mobilityCount': {
    nl: 'Jaartotaal van de kilometers als bestuurder',
    fr: 'Total annuel des kilomètres comme conducteur',
    en: 'Year’s total of kilometres as a driver',
  },
  'choice.accidentLog': {
    nl: 'Logboek van ongevallen',
    fr: 'Registre des accidents',
    en: 'Accident log',
  },
  'choice.accidentYears': {
    nl: 'Bewaartermijn van ongevallen',
    fr: 'Conservation des accidents',
    en: 'How long accidents are kept',
  },
  'choice.sickPayList': {
    nl: 'Lijst van ziektebriefjes',
    fr: 'Liste des certificats de maladie',
    en: 'List of sick notes',
  },
  'choice.sickPayListYears': {
    nl: 'Bewaartermijn van ziektebriefjes',
    fr: 'Conservation des certificats de maladie',
    en: 'How long sick notes are kept',
  },
  'choice.leaveBalance': {
    nl: 'Verlofdagen per jaar',
    fr: 'Jours de congé par année',
    en: 'Holiday days per year',
  },
  'choice.trainingRecords': {
    nl: 'Opleidingen',
    fr: 'Formations',
    en: 'Trainings',
  },
  'choice.apprentices': {
    nl: 'Leerlingen en jonge werknemers',
    fr: 'Apprentis et jeunes travailleurs',
    en: 'Apprentices and young workers',
  },
  'choice.apprenticeSiteNotes': {
    nl: 'Meldingen over leerlingen voor werfleiders',
    fr: 'Remarques sur les apprentis pour les chefs de chantier',
    en: 'Notes about apprentices for supervisors',
  },
  'choice.siteAccidentEntry': {
    nl: 'Ongevallen gemeld op de werf',
    fr: 'Accidents signalés sur chantier',
    en: 'Accidents entered on site',
  },
  'choice.siteDamageEntry': {
    nl: 'Schade en diefstal gemeld op de werf',
    fr: 'Dommages et vols signalés sur chantier',
    en: 'Damage and theft entered on site',
  },
  'choice.siteSupplementEntry': {
    nl: 'Uren met een toeslag gemeld op de werf',
    fr: 'Heures avec un supplément signalées sur chantier',
    en: 'Hours with a supplement entered on site',
  },
  'choice.siteTravelEntry': {
    nl: 'Dagelijks vervoer gemeld op de werf',
    fr: 'Trajets quotidiens signalés sur chantier',
    en: 'Daily travel entered on site',
  },
  'choice.flexiJobs': {
    nl: 'Flexi-jobbers',
    fr: 'Travailleurs en flexi-job',
    en: 'Flexi-job workers',
  },
  'choice.studentContracts': {
    nl: 'Studentencontracten',
    fr: 'Contrats d’étudiant',
    en: 'Student contracts',
  },
  'choice.temporaryContracts': {
    nl: 'Tijdelijke contracten',
    fr: 'Contrats temporaires',
    en: 'Temporary contracts',
  },
  'choice.longService': {
    nl: 'Lange dienst: extra verlof en premie',
    fr: 'Longue ancienneté : congé supplémentaire et prime',
    en: 'Long service: extra leave and bonus',
  },
  'choice.workerRequests': {
    nl: 'Schriftelijke vragen van werknemers',
    fr: 'Demandes écrites des travailleurs',
    en: 'Written requests of workers',
  },
  'choice.dimonaReferences': {
    nl: 'Kenmerk van de Dimona-aangifte',
    fr: 'Référence de la déclaration Dimona',
    en: 'Reference of the Dimona declaration',
  },
  'choice.ninePointsAnswers': {
    nl: 'Antwoorden op de negen punten',
    fr: 'Réponses aux neuf critères',
    en: 'Answers to the nine points',
  },
  'choice.permitRenewals': {
    nl: 'Verlenging van arbeidsvergunningen',
    fr: 'Renouvellement des permis de travail',
    en: 'Renewal of work permits',
  },
  'choice.fitnessDecisions': {
    nl: 'Besluit na een gezondheidsbeoordeling',
    fr: 'Décision après une évaluation de santé',
    en: 'Decision after a health assessment',
  },
  'choice.premiumCertificates': {
    nl: 'Attestnummer van een werknemer op de premiefiche',
    fr: 'Numéro de certificat d’un travailleur sur la fiche de prime',
    en: 'Worker’s certificate number on the premium sheet',
  },
  'choice.workingPartners': {
    nl: 'Werkende vennoten en helpers',
    fr: 'Associés actifs et aidants',
    en: 'Working partners and helpers',
  },
  'choice.companyContacts': {
    nl: 'Contactpersonen bij andere bedrijven',
    fr: 'Personnes de contact d’autres entreprises',
    en: 'Contact persons at other companies',
  },
  'choice.signRounds': {
    nl: 'Verantwoordelijke, controlerondes en oproepen over signalisatie',
    fr: 'Responsable, tournées et appels sur la signalisation',
    en: 'Contact, rounds and calls about road signs',
  },
  'choice.signRoundYears': {
    nl: 'Bewaartermijn van controlerondes van signalisatie',
    fr: 'Conservation des tournées de signalisation',
    en: 'How long rounds of road signs are kept',
  },
  'choice.neighbourLetters': {
    nl: 'Brieven aan de buren',
    fr: 'Lettres aux voisins',
    en: 'Letters to the neighbours',
  },
  'choice.parkingSigns': {
    nl: 'Borden die parkeerplaatsen vrijhouden',
    fr: 'Panneaux qui libèrent des places de stationnement',
    en: 'Signs that keep parking places free',
  },
  'choice.streetRecordDays': {
    nl: 'Bewaartermijn van buurtbrieven en parkeerborden',
    fr: 'Conservation des lettres aux voisins et panneaux de stationnement',
    en: 'How long letters to the neighbours and parking signs are kept',
  },
  'choice.sitePower': {
    nl: 'Werfstroom en werfwater',
    fr: 'Électricité et eau du chantier',
    en: 'Site power and water',
  },
  'choice.driverCards': {
    nl: 'Bestuurderskaarten voor de tachograaf',
    fr: 'Cartes de conducteur du tachygraphe',
    en: 'Drivers’ tachograph cards',
  },
  'choice.limosaSeen': {
    nl: 'Dag waarop het Limosa-bewijs is gezien',
    fr: 'Jour où l’accusé Limosa a été vu',
    en: 'Day the Limosa receipt was seen',
  },
  'choice.weatherAbsences': {
    nl: 'Werknemers die door het weer niet konden werken',
    fr: 'Travailleurs empêchés par les intempéries',
    en: 'Workers who could not work because of the weather',
  },
  'choice.paySpecialWork': {
    nl: 'Uren gevaarlijk, ongezond of zwaar werk',
    fr: 'Heures de travail dangereux, insalubre ou pénible',
    en: 'Hours of dangerous, unhealthy or heavy work',
  },
  'choice.payShiftHours': {
    nl: 'Uren in ploegen, ’s nachts of volgens het getij',
    fr: 'Heures en équipes, de nuit ou selon la marée',
    en: 'Hours in shifts, at night or with the tide',
  },
  'choice.preventionContacts': {
    nl: 'Jaarlijks bericht over de arbeidsarts',
    fr: 'Avis annuel sur le médecin du travail',
    en: 'Yearly notice about the company doctor',
  },
  'choice.competentPersons': {
    nl: 'Bevoegde persoon voor gevaarlijk werk',
    fr: 'Personne compétente pour les travaux dangereux',
    en: 'Competent person for risky work',
  },
  'choice.awayStays': {
    nl: 'Werk ver van huis',
    fr: 'Travail loin du domicile',
    en: 'Work away from home',
  },
  'choice.wageClaims': {
    nl: 'Brieven die het loon van een arbeider opeisen',
    fr: 'Lettres qui réclament le salaire d’un ouvrier',
    en: 'Letters that claim a worker’s wage',
  },
  'choice.payOwnTools': { nl: 'Eigen gereedschap', fr: 'Outils personnels', en: 'Own tools' },
  'choice.partTime': {
    nl: 'Deeltijdse contracten en afwijkingen van het rooster',
    fr: 'Contrats à temps partiel et dérogations à l’horaire',
    en: 'Part-time contracts and deviations from the schedule',
  },
  'choice.teamWork': {
    nl: 'Lijst van ploegwerk op de werf',
    fr: 'Liste du travail en équipe sur chantier',
    en: 'List of team work on site',
  },
  'choice.signedPaperPhotos': {
    nl: 'Foto’s van een getekende vuurvergunning',
    fr: 'Photos d’un permis de feu signé',
    en: 'Photos of a signed fire permission',
  },
  'choice.neighbourPhotos': {
    nl: 'Foto’s van de straat en de buren',
    fr: 'Photos de la rue et des voisins',
    en: 'Photos of the street and neighbours',
  },
  'choice.neighbourPhotoYears': {
    nl: 'Bewaartermijn van foto’s van de straat en de buren',
    fr: 'Conservation des photos de la rue et des voisins',
    en: 'How long photos of the street and neighbours are kept',
  },
  'choice.neighbourInteriors': {
    nl: 'Foto’s binnen bij de buren',
    fr: 'Photos à l’intérieur chez les voisins',
    en: 'Photos inside neighbours’ homes',
  },
  'choice.vehicleLetters': {
    nl: 'Brieven over boetes en lage-emissiezones',
    fr: 'Lettres sur les amendes et zones de basses émissions',
    en: 'Letters about fines and low-emission zones',
  },
  'choice.vehicleLetterDays': {
    nl: 'Bewaartermijn van de naam in een brief over een boete',
    fr: 'Conservation du nom dans une lettre sur une amende',
    en: 'How long the name in a letter about a fine is kept',
  },
  'choice.vehicleLetterYears': {
    nl: 'Bewaartermijn van brieven over boetes',
    fr: 'Conservation des lettres sur les amendes',
    en: 'How long letters about fines are kept',
  },
  'choice.installerNotices': {
    nl: 'Meldingen als installateur',
    fr: 'Déclarations de l’installateur',
    en: 'Installer’s notices',
  },
  'choice.installerNoticeYears': {
    nl: 'Bewaartermijn van geplaatste toestellen',
    fr: 'Conservation des appareils installés',
    en: 'How long installed devices are kept',
  },
  'choice.workerItems': {
    nl: 'Materiaal aan werknemers',
    fr: 'Matériel remis aux travailleurs',
    en: 'Things handed to workers',
  },
  'choice.maintenanceRegister': {
    nl: 'Onderhoud van ketels en koeling, met wie het deed',
    fr: 'Entretien des chaudières et du froid, avec qui l’a fait',
    en: 'Maintenance of boilers and cooling, with who did it',
  },
  'choice.customerPayments': {
    nl: 'Betalingen van klanten en herinneringen',
    fr: 'Paiements des clients et rappels',
    en: 'Payments by customers and reminders',
  },
  'choice.letterMails': {
    nl: 'Brieven versturen per e-mail',
    fr: 'Envoi de lettres par e-mail',
    en: 'Sending letters by e-mail',
  },
  'choice.bankruptcyFiles': {
    nl: 'Dossiers bij een faillissement',
    fr: 'Dossiers en cas de faillite',
    en: 'Files for a bankruptcy',
  },
  'choice.renovationLoans': {
    nl: 'Verbouwleningen van klanten op offertes',
    fr: 'Prêts à la rénovation des clients sur les devis',
    en: 'Customers’ renovation loans on quotations',
  },
  'choice.productRecalls': {
    nl: 'Wie u verwittigde over een product met een gebrek',
    fr: 'Qui a été averti d’un produit défectueux',
    en: 'Who was told about a faulty product',
  },
  'choice.productRecallYears': {
    nl: 'Bewaartermijn van verwittigingen over een product',
    fr: 'Conservation des avertissements sur un produit',
    en: 'How long notes on a faulty product are kept',
  },
  'choice.paymentHolds': {
    nl: 'Brieven dat een schuldeiser beslag legt',
    fr: 'Lettres d’un créancier qui saisit',
    en: 'Letters that a creditor claims what we owe',
  },
  'choice.paymentHoldYears': {
    nl: 'Bewaartermijn van brieven over beslag',
    fr: 'Conservation des lettres de saisie',
    en: 'How long letters of a claim are kept',
  },
  'choice.inspectionVisits': {
    nl: 'Bezoeken van een inspecteur',
    fr: 'Visites d’un inspecteur',
    en: 'Visits by an inspector',
  },
  'choice.inspectionVisitYears': {
    nl: 'Bewaartermijn van bezoeken van een inspecteur',
    fr: 'Conservation des visites d’un inspecteur',
    en: 'How long visits by an inspector are kept',
  },
  'choice.afterSales': {
    nl: 'Klachten en herstellingen na oplevering',
    fr: 'Plaintes et réparations après réception',
    en: 'Complaints and repairs after handover',
  },
  'choice.afterSalesYears': {
    nl: 'Bewaartermijn van gesloten klachten na oplevering',
    fr: 'Conservation des plaintes clôturées après réception',
    en: 'How long closed complaints after handover are kept',
  },
  'choice.workerEnergyPhoto': {
    nl: 'Foto van de isolatie op de telefoon',
    fr: 'Photo de l’isolation sur le téléphone',
    en: 'Photo of the insulation on the phone',
  },
  'choice.privacyLog': {
    nl: 'Logboek van privacyvragen en incidenten',
    fr: 'Registre des demandes et incidents',
    en: 'Log of privacy requests and incidents',
  },
  'choice.privacyLogYears': {
    nl: 'Bewaartermijn van privacyvragen en incidenten',
    fr: 'Conservation des demandes et incidents',
    en: 'How long privacy requests and incidents are kept',
  },
  'period.time': {
    nl: 'Bewaartermijn van arbeidstijd',
    fr: 'Conservation du temps de travail',
    en: 'How long working time is kept',
  },
  'period.plans': {
    nl: 'Bewaartermijn van de planning',
    fr: 'Conservation du planning',
    en: 'How long plans are kept',
  },
  'period.workOrders': {
    nl: 'Bewaartermijn van werkbonnen',
    fr: 'Conservation des bons de travail',
    en: 'How long work orders are kept',
  },
  'period.audit': {
    nl: 'Bewaartermijn van het wijzigingslogboek',
    fr: 'Conservation du journal des modifications',
    en: 'How long the audit trail is kept',
  },
  'period.ended': {
    nl: 'Bewaartermijn na het einde van de samenwerking',
    fr: 'Conservation après la fin de la collaboration',
    en: 'How long ended records are kept',
  },
  'period.attendance': {
    nl: 'Bewaartermijn van officiële registraties',
    fr: 'Conservation des enregistrements officiels',
    en: 'How long official registrations are kept',
  },
  'period.mileage': {
    nl: 'Bewaartermijn van ritten',
    fr: 'Conservation des trajets',
    en: 'How long trips are kept',
  },
  'period.receipts': {
    nl: 'Bewaartermijn van bonnetjes',
    fr: 'Conservation des notes de frais',
    en: 'How long receipts are kept',
  },
  'period.photoDays': {
    nl: 'Bewaartermijn van foto’s',
    fr: 'Conservation des photos',
    en: 'How long photos are kept',
  },
  'holds.otherWorkers': {
    nl: 'Werknemers van andere bedrijven',
    fr: 'Travailleurs d’autres entreprises',
    en: 'Workers of other companies',
  },
  'holds.agencyWorkers': { nl: 'Uitzendkrachten', fr: 'Intérimaires', en: 'Agency workers' },
  'service.photos': { nl: 'Opslag van foto’s', fr: 'Stockage de photos', en: 'Photo storage' },
  'service.mail': { nl: 'E-maildienst', fr: 'Service d’e-mail', en: 'E-mail service' },
  'service.signIn': { nl: 'Aanmelddienst', fr: 'Service de connexion', en: 'Sign-in service' },
  'service.attendance': {
    nl: 'Officiële aanwezigheidsregistratie',
    fr: 'Enregistrement officiel des présences',
    en: 'Official attendance registration',
  },
  'service.catena': {
    nl: 'Werfmeldingen bij de RSZ',
    fr: 'Déclarations de chantier à l’ONSS',
    en: 'Site declarations to the RSZ/ONSS',
  },
  'service.billRetainment': {
    nl: 'Controle van de inhoudingsplicht bij de RSZ',
    fr: 'Contrôle de l’obligation de retenue à l’ONSS',
    en: 'Withholding check with the RSZ/ONSS',
  },
};

export interface PaperText {
  readonly titles: Readonly<Record<PaperId, string>>;
  readonly draft: string;
  readonly intro: Readonly<Record<PaperId, string>>;
  readonly controller: string;
  readonly contact: string;
  readonly officer: string;
  readonly people: string;
  readonly kinds: string;
  readonly data: string;
  readonly purpose: string;
  readonly basis: string;
  readonly kept: string;
  readonly recipients: string;
  readonly recipientsNote: string;
  /** Handles the data on the company's behalf (art. 28). */
  readonly processor: string;
  readonly ownPurposes: string;
  readonly agreement: (day: string) => string;
  readonly agreementTodo: (name: string) => string;
  readonly roleTodo: (name: string) => string;
  readonly customerRecipientsNote: string;
  readonly transfers: string;
  readonly duty: string;
  readonly measures: string;
  /** What the software itself does; the company adds its own. */
  readonly measuresFlie: string;
  readonly source: string;
  readonly sourceText: string;
  readonly customerSource: string;
  readonly rights: string;
  readonly rightsText: readonly string[];
  readonly automated: string;
  readonly years: (n: number) => string;
  readonly days: (n: number) => string;
  readonly unset: string;
  readonly todo: Readonly<
    Record<
      'contact' | 'officer' | 'transfers' | 'duty' | 'measures' | 'basis' | 'recipients',
      string
    >
  >;
  readonly nobody: string;
  readonly foot: string;
}

/** The papers: GDPR art. 30(1), art. 13 and art. 14; customers get what both articles ask. */
export const PAPER_IDS = ['record', 'workers', 'others', 'customers'] as const;
export type PaperId = (typeof PAPER_IDS)[number];

export const PAPER_TEXT: Readonly<Record<PaperLanguage, PaperText>> = {
  nl: {
    titles: {
      record: 'Register van de verwerkingen',
      workers: 'Privacyverklaring voor werknemers',
      others: 'Privacyverklaring voor mensen van wie wij gegevens via anderen kregen',
      customers: 'Privacyverklaring voor klanten',
    },
    draft: 'Ontwerp',
    intro: {
      record: 'Persoonsgegevens die het bedrijf in Flie bewaart (AVG, art. 30, lid 1).',
      workers: 'Welke gegevens wij in Flie over u bewaren, waarom en hoe lang (AVG, art. 13).',
      others:
        'Welke gegevens wij in Flie over u bewaren, van wie wij ze kregen, waarom en hoe lang (AVG, art. 14).',
      customers:
        'Welke gegevens wij in Flie over u bewaren, van wie wij ze kregen, waarom en hoe lang (AVG, art. 13 en 14).',
    },
    controller: 'Verwerkingsverantwoordelijke',
    contact: 'Contactpersoon',
    officer: 'Functionaris voor gegevensbescherming',
    people: 'Over wie',
    kinds: 'Welke gegevens, waarom en hoe lang',
    data: 'Gegevens',
    purpose: 'Doel',
    basis: 'Rechtsgrond',
    kept: 'Bewaard',
    recipients: 'Wie de gegevens ontvangt',
    recipientsNote: 'Het loonkantoor en andere ontvangers buiten Flie:',
    processor: 'verwerker in onze opdracht',
    ownPurposes: 'voor eigen doeleinden',
    agreement: (day) => `overeenkomst van ${day}`,
    agreementTodo: (name) => `overeenkomst met ${name}: datum in te vullen`,
    roleTodo: (name) => `${name}, in onze opdracht of voor eigen doeleinden: in te vullen`,
    customerRecipientsNote: 'De boekhouder en andere ontvangers buiten Flie:',
    transfers: 'Doorgifte buiten de Europese Economische Ruimte',
    duty: 'Moet u deze gegevens geven, en wat als u dat niet doet',
    measures: 'Beveiliging',
    measuresFlie:
      'In Flie: aanmelden via een aanmelddienst, toegang per rol en per werf, een logboek van wijzigingen, versleutelde rijksregisternummers.',
    source: 'Van wie wij de gegevens kregen',
    sourceText:
      'Van uw werkgever, het uitzendkantoor of het bedrijf waarvoor u werkt, of uit openbare registers van ondernemingen.',
    customerSource:
      'Van uzelf, of van wie het werk voor u aanvroeg of opvolgt, zoals een architect, een syndicus of een familielid.',
    rights: 'Uw rechten',
    rightsText: [
      'U kunt ons vragen uw gegevens in te zien, te verbeteren, te wissen, de verwerking te beperken of de gegevens over te dragen. U kunt bezwaar maken. Of een recht geldt, hangt af van de rechtsgrond.',
      'Steunt een verwerking op uw toestemming, dan kunt u die altijd intrekken.',
      'U kunt een klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel.',
    ],
    automated: 'Flie neemt geen geautomatiseerde beslissingen over u en volgt uw locatie niet.',
    years: (n) => (n === 1 ? '1 jaar' : `${String(n)} jaar`),
    days: (n) => (n === 1 ? '1 dag' : `${String(n)} dagen`),
    unset: 'nog geen termijn ingesteld; wordt bewaard tot er een is',
    todo: {
      contact: 'contactgegevens: in te vullen',
      officer: 'functionaris voor gegevensbescherming, of geen: in te vullen',
      transfers: 'doorgifte: in te vullen',
      duty: 'verplichting: in te vullen',
      measures: 'eigen maatregelen: in te vullen',
      basis: 'rechtsgrond: in te vullen',
      recipients: 'andere ontvangers: in te vullen',
    },
    nobody: 'Flie bewaart nu geen gegevens over zulke mensen.',
    foot: 'Ontwerp uit de instellingen van Flie. Alleen wat Flie bewaart staat erin. Het bedrijf vult aan, kijkt na en keurt goed.',
  },
  fr: {
    titles: {
      record: 'Registre des activités de traitement',
      workers: 'Déclaration de confidentialité pour les travailleurs',
      others:
        'Déclaration de confidentialité pour les personnes dont les données nous viennent d’autres',
      customers: 'Déclaration de confidentialité pour les clients',
    },
    draft: 'Projet',
    intro: {
      record: 'Données personnelles que l’entreprise conserve dans Flie (RGPD, art. 30, § 1).',
      workers:
        'Quelles données nous conservons sur vous dans Flie, pourquoi et combien de temps (RGPD, art. 13).',
      others:
        'Quelles données nous conservons sur vous dans Flie, de qui nous les tenons, pourquoi et combien de temps (RGPD, art. 14).',
      customers:
        'Quelles données nous conservons sur vous dans Flie, de qui nous les tenons, pourquoi et combien de temps (RGPD, art. 13 et 14).',
    },
    controller: 'Responsable du traitement',
    contact: 'Personne de contact',
    officer: 'Délégué à la protection des données',
    people: 'Personnes concernées',
    kinds: 'Quelles données, pourquoi et combien de temps',
    data: 'Données',
    purpose: 'Finalité',
    basis: 'Base juridique',
    kept: 'Conservation',
    recipients: 'Destinataires des données',
    recipientsNote: 'Le secrétariat social et les autres destinataires hors de Flie :',
    processor: 'sous-traitant pour notre compte',
    ownPurposes: 'pour ses propres finalités',
    agreement: (day) => `contrat du ${day}`,
    agreementTodo: (name) => `contrat avec ${name} : date à compléter`,
    roleTodo: (name) => `${name}, pour notre compte ou pour ses propres finalités : à compléter`,
    customerRecipientsNote: 'Le comptable et les autres destinataires hors de Flie :',
    transfers: 'Transferts hors de l’Espace économique européen',
    duty: 'Devez-vous donner ces données, et que se passe-t-il sinon',
    measures: 'Sécurité',
    measuresFlie:
      'Dans Flie : connexion par un service de connexion, accès par rôle et par chantier, journal des modifications, numéros de registre national chiffrés.',
    source: 'De qui nous tenons les données',
    sourceText:
      'De votre employeur, de l’agence d’intérim ou de l’entreprise pour laquelle vous travaillez, ou de registres publics d’entreprises.',
    customerSource:
      'De vous-même, ou de la personne qui a demandé ou suit les travaux pour vous, comme un architecte, un syndic ou un membre de votre famille.',
    rights: 'Vos droits',
    rightsText: [
      'Vous pouvez nous demander d’accéder à vos données, de les rectifier, de les effacer, d’en limiter le traitement ou de les transférer. Vous pouvez vous opposer au traitement. L’existence d’un droit dépend de la base juridique.',
      'Si un traitement repose sur votre consentement, vous pouvez toujours le retirer.',
      'Vous pouvez introduire une réclamation auprès de l’Autorité de protection des données, rue de la Presse 35, 1000 Bruxelles.',
    ],
    automated:
      'Flie ne prend aucune décision automatisée à votre sujet et ne suit pas votre localisation.',
    years: (n) => (n === 1 ? '1 an' : `${String(n)} ans`),
    days: (n) => (n === 1 ? '1 jour' : `${String(n)} jours`),
    unset: 'aucune durée fixée ; conservé jusqu’à ce qu’il y en ait une',
    todo: {
      contact: 'coordonnées : à compléter',
      officer: 'délégué à la protection des données, ou aucun : à compléter',
      transfers: 'transferts : à compléter',
      duty: 'obligation : à compléter',
      measures: 'mesures propres : à compléter',
      basis: 'base juridique : à compléter',
      recipients: 'autres destinataires : à compléter',
    },
    nobody: 'Flie ne conserve actuellement aucune donnée sur ces personnes.',
    foot: 'Projet établi à partir des paramètres de Flie. Il ne reprend que ce que Flie conserve. L’entreprise complète, vérifie et approuve.',
  },
  en: {
    titles: {
      record: 'Record of processing activities',
      workers: 'Privacy notice for workers',
      others: 'Privacy notice for people whose data came to us from others',
      customers: 'Privacy notice for customers',
    },
    draft: 'Draft',
    intro: {
      record: 'Personal data the company keeps in Flie (GDPR, art. 30(1)).',
      workers: 'What we keep about you in Flie, why and for how long (GDPR, art. 13).',
      others:
        'What we keep about you in Flie, who gave it to us, why and for how long (GDPR, art. 14).',
      customers:
        'What we keep about you in Flie, who gave it to us, why and for how long (GDPR, arts. 13 and 14).',
    },
    controller: 'Controller',
    contact: 'Contact person',
    officer: 'Data protection officer',
    people: 'About whom',
    kinds: 'Which data, why and for how long',
    data: 'Data',
    purpose: 'Purpose',
    basis: 'Legal basis',
    kept: 'Kept',
    recipients: 'Who receives the data',
    recipientsNote: 'The payroll office and other recipients outside Flie:',
    processor: 'processor on our behalf',
    ownPurposes: 'for its own purposes',
    agreement: (day) => `agreement of ${day}`,
    agreementTodo: (name) => `agreement with ${name}: day to complete`,
    roleTodo: (name) => `${name}, on our behalf or for its own purposes: to complete`,
    customerRecipientsNote: 'The accountant and other recipients outside Flie:',
    transfers: 'Transfers outside the European Economic Area',
    duty: 'Whether you must give this data, and what happens if you do not',
    measures: 'Security',
    measuresFlie:
      'In Flie: signing in through a sign-in service, access by role and by site, an audit trail of changes, encrypted national register numbers.',
    source: 'Who gave us the data',
    sourceText:
      'Your employer, the temporary work agency or the company you work for, or public registers of companies.',
    customerSource:
      'You, or whoever asked for or follows the work on your behalf, such as an architect, a property manager or a relative.',
    rights: 'Your rights',
    rightsText: [
      'You can ask us to see, correct, erase, restrict or transfer your data. You can object. Whether a right applies depends on the legal basis.',
      'Where processing rests on your consent, you can withdraw it at any time.',
      'You can complain to the Belgian Data Protection Authority, Drukpersstraat 35 / rue de la Presse 35, 1000 Brussels.',
    ],
    automated: 'Flie makes no automated decisions about you and does not track your location.',
    years: (n) => (n === 1 ? '1 year' : `${String(n)} years`),
    days: (n) => (n === 1 ? '1 day' : `${String(n)} days`),
    unset: 'no period set yet; kept until there is one',
    todo: {
      contact: 'contact details: to complete',
      officer: 'data protection officer, or none: to complete',
      transfers: 'transfers: to complete',
      duty: 'obligation: to complete',
      measures: 'own measures: to complete',
      basis: 'legal basis: to complete',
      recipients: 'other recipients: to complete',
    },
    nobody: 'Flie keeps no data about such people now.',
    foot: 'Draft made from Flie’s settings. It lists only what Flie keeps. The company completes, checks and approves it.',
  },
};
