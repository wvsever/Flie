/**
 * Fixtures for the demonstration company built by scripts/demo-data.ts.
 *
 * Realistic but not real (decision D-2f33b6d2-09bb-4cec-aae9-b4063cc223c2):
 * - People get a common Belgian first name paired at random with a common
 *   Belgian surname. No name is chosen to refer to anyone.
 * - Every site address is a real street placed in a real Belgian city where
 *   no street of that name exists. Each pair was checked against
 *   OpenStreetMap (Nominatim) on 30 November 2026: the street was found in
 *   its home city and not in the target city. Streets whose names exist in
 *   many towns (Kerkstraat, Stationsstraat, Rue Neuve) are never used.
 * - Company names are invented and marked as a demo.
 * To add a site, repeat the check and record it in the decision details.
 */

export type DemoLanguage = 'nl' | 'fr';

export const FIRST_NAMES: Record<DemoLanguage, readonly string[]> = {
  nl: [
    'Jan',
    'Pieter',
    'Tom',
    'Bart',
    'Wim',
    'Kristof',
    'Jens',
    'Ruben',
    'Stijn',
    'Dries',
    'Sofie',
    'Lien',
    'Annelies',
    'Wout',
    'Joris',
    'Elke',
  ],
  fr: [
    'Julien',
    'Maxime',
    'Nicolas',
    'Mathieu',
    'Olivier',
    'Céline',
    'Thomas',
    'Romain',
    'Sébastien',
    'Laurence',
    'Kevin',
    'Benoît',
    'Aurélie',
    'Quentin',
    'Damien',
    'Nathalie',
  ],
};

export const SURNAMES: Record<DemoLanguage, readonly string[]> = {
  nl: [
    'Peeters',
    'Janssens',
    'Maes',
    'Jacobs',
    'Mertens',
    'Willems',
    'Claes',
    'Goossens',
    'Wouters',
    'De Smet',
    'Hermans',
    'Michiels',
    'Vermeulen',
    'Aerts',
    'Pauwels',
    'Van Damme',
  ],
  fr: [
    'Dubois',
    'Lambert',
    'Dupont',
    'Martin',
    'Simon',
    'Laurent',
    'Leclercq',
    'Lejeune',
    'Renard',
    'Collignon',
    'Denis',
    'Lemaire',
    'Gérard',
    'François',
    'Mathieu',
    'Bodart',
  ],
};

export type SiteKey = 'bruges' | 'mechelen' | 'ghent' | 'leuven' | 'namur' | 'mons' | 'yard';

export interface SiteFixture {
  readonly key: SiteKey;
  /** A real street from `homeCity`, which does not exist in `city`. */
  readonly street: string;
  readonly houseNumber: string;
  readonly postcode: string;
  readonly city: string;
  readonly homeCity: string;
  /** Roughly the centre of `city`, for on-device site suggestions only. */
  readonly latitude: number;
  readonly longitude: number;
}

export const SITES: readonly SiteFixture[] = [
  {
    key: 'bruges',
    street: 'Kapucijnenvoer',
    houseNumber: '41',
    postcode: '8000',
    city: 'Brugge',
    homeCity: 'Leuven',
    latitude: 51.2089,
    longitude: 3.2242,
  },
  {
    key: 'mechelen',
    street: 'Graslei',
    houseNumber: '9',
    postcode: '2800',
    city: 'Mechelen',
    homeCity: 'Gent',
    latitude: 51.0281,
    longitude: 4.4803,
  },
  {
    key: 'ghent',
    street: 'Leopold De Waelplaats',
    houseNumber: '22',
    postcode: '9000',
    city: 'Gent',
    homeCity: 'Antwerpen',
    latitude: 51.0536,
    longitude: 3.7253,
  },
  {
    key: 'leuven',
    street: 'Meir',
    houseNumber: '118',
    postcode: '3000',
    city: 'Leuven',
    homeCity: 'Antwerpen',
    latitude: 50.8794,
    longitude: 4.7009,
  },
  {
    key: 'namur',
    street: "Boulevard d'Avroy",
    houseNumber: '57',
    postcode: '5000',
    city: 'Namur',
    homeCity: 'Liège',
    latitude: 50.4669,
    longitude: 4.8675,
  },
  {
    key: 'mons',
    street: 'Rue des Croisiers',
    houseNumber: '14',
    postcode: '7000',
    city: 'Mons',
    homeCity: 'Liège',
    latitude: 50.4542,
    longitude: 3.9523,
  },
  {
    key: 'yard',
    street: 'Steenhouwersdijk',
    houseNumber: '3',
    postcode: '8500',
    city: 'Kortrijk',
    homeCity: 'Brugge',
    latitude: 50.828,
    longitude: 3.2649,
  },
];

/** Material booked on demo work orders (E1, ADR 0026). */
export type MaterialKey =
  'rubbleBags' | 'gutterBracket' | 'zincGutter' | 'insulationBoard' | 'screed';

export interface DemoText {
  readonly materials: Record<MaterialKey, string>;
  /** The customer who signs a completed order (E1, ADR 0027); invented. */
  readonly customer: string;
  /** The client of the flats project, at the head of its chain (BC2, ADR 0030); invented. */
  readonly flatsClient: string;
  /**
   * The school's chain, recorded without the company yet, so the Plan page asks whether its
   * workers there are lent (BC26, ADR 0047); invented.
   */
  readonly schoolClient: string;
  readonly schoolBuilder: string;
  /** The town hall's authority and the companies below the roofer (BC25, BC31). */
  readonly town: string;
  readonly preventionService: string;
  readonly companyAgreement: string;
  readonly gutters: string;
  /** The lines of the town hall's claims (BC25). */
  /** The invented compensation office of the sick-pay refund page (BC50). */
  readonly sickPayOffice: string;
  /** What the two at the house did together (BC51). */
  readonly teamTask: string;
  readonly agencyTeamTask: string;
  readonly publicEvents: {
    readonly pipe: string;
    readonly pipeEffect: string;
    readonly order: string;
    readonly record: string;
    readonly school: string;
  };
  /** Finished works kept as references, from before the company used Flie (BC114). */
  readonly references: { readonly roof: string; readonly gutters: string; readonly hall: string };
  /** Two trainings: one followed, with its refund asked, and one to come (BC74). */
  readonly trainings: {
    readonly formwork: string;
    readonly formworkBy: string;
    readonly proof: string;
    readonly ladders: string;
  };
  /** A spill on a site and groundwater pumped for a basement (BC80, BC84, BC88); invented. */
  readonly siteLogs: {
    readonly binder: string;
    readonly place: string;
    readonly product: string;
    readonly measures: string;
    readonly pumping: string;
    readonly holder: string;
  };
  readonly claimLines: {
    readonly gutter: string;
    readonly scaffold: string;
    readonly roof: string;
    readonly order: string;
  };
  readonly zinc: string;
  /** A qualification in the dossier and why one engagement is exempt (BC4, ADR 0031); invented. */
  readonly qualification: string;
  /** A qualification that ended last week, for the ready-to-start check (BC11); invented. */
  readonly endedQualification: string;
  readonly exemptNote: string;
  /**
   * A roofer who starts with the roofing subcontractor within a fortnight, so the dossier lists
   * him before his first day (ADR 0031 amendment of 4 December 2026); an invented pairing.
   */
  readonly upcomingWorker: string;
  /**
   * New workers to welcome (BC44, ADR 0065): one of the company's own who starts today and an
   * agency worker who starts today, with an invented workstation sheet number. Outside the name
   * lists above.
   */
  readonly welcome: {
    readonly newcomer: string;
    readonly agencyWorker: string;
    readonly sheetNumber: string;
  };
  /** What the first-aid card on the worker's phone says (BC44); invented, no phone number. */
  readonly firstAid: {
    readonly reach: string;
    readonly boxPlace: string;
    readonly prevention: string;
    readonly workRulesPlace: string;
  };
  /**
   * A site in a Dutch town and two of the company's own workers planned there (BC28, ADR 0048);
   * an invented street with an example postcode, and invented names.
   */
  /** A Walloon site that starts in a few weeks (BC11). */
  readonly comingSite: { readonly label: string; readonly address: string };
  readonly abroad: {
    readonly site: string;
    readonly address: string;
    readonly workers: readonly [string, string];
    /** An own worker planned there only before the second one came (ADR 0048, 23 December 2026). */
    readonly earlier: string;
    /** Why the office entered the hours worked there in the last two weeks (ADR 0048 amendment). */
    readonly sheet: string;
  };
  /**
   * Safety qualifications (BC8, ADR 0039): who issued the demo's training and why one roofer is
   * exempt from basic safety training, one of the decree's reasons (art. 50bis, § 2); invented,
   * like the references.
   */
  readonly safety: { readonly issuer: string; readonly exemption: string };
  /**
   * The same homeowner as a customer who follows the house renovation (BC18, ADR 0029): an
   * example.invalid address, and the notes on her visits. No note names a date.
   */
  readonly homeowner: {
    readonly email: string;
    readonly prepare: string;
    readonly planned: string;
    readonly done: string;
    readonly cantBeThere: string;
  };
  /**
   * A former customer whose access to the house renovation ended (BC18, ADR 0029 amendment):
   * deactivated, so an administrator can try the export and erasure. Invented.
   */
  readonly formerCustomer: { readonly name: string; readonly email: string };
  readonly company: string;
  readonly roofer: string;
  readonly electrician: string;
  readonly projects: {
    readonly house: string;
    readonly flats: string;
    readonly school: string;
    readonly offices: string;
    readonly townHall: string;
    readonly finished: string;
  };
  readonly siteLabels: Record<SiteKey, string>;
  readonly workOrders: Record<
    | 'tiles'
    | 'gutter'
    | 'pipes'
    | 'windows'
    | 'slab'
    | 'conduits'
    | 'formwork'
    | 'scaffold'
    | 'insulation'
    | 'masonry'
    | 'screed'
    | 'ceilings',
    { readonly title: string; readonly description: string }
  >;
  readonly completionNotes: {
    readonly tiles: string;
    readonly gutter: string;
    readonly conduits: string;
    readonly insulation: string;
    readonly slab: string;
    readonly screed: string;
  };
  readonly returnNote: string;
  readonly paperSheet: string;
  /** The reason of a planned catch-up rest day (BC22). */
  readonly catchUpRest: string;
  /** The reason on the planned days of economic unemployment (BC42 Part B). */
  readonly economicReason: string;
  /** The same for the days planned for a whole crew in one action (BC42). */
  readonly crewEconomicReason: string;
  /** Saturday work entered from the week sheet, and where the agreements are kept (BC22). */
  readonly saturdaySheet: string;
  readonly saturdayAgreementKept: string;
  /** Where the work rules are kept, for the hours they state (BC41). */
  readonly workRulesKept: string;
  /** A letter on Saturday work (BC22), to an invented inspection office. */
  readonly weekendNotice: { readonly to: string; readonly ground: string };
  readonly overtimeAgreementKept: string;
  readonly noPhone: string;
  readonly reopenReason: string;
  readonly addBreak: string;
  readonly lateStop: string;
  readonly absence: string;
  readonly leave: string;
  readonly training: string;
  readonly concreteNote: string;
  readonly helpNote: string;
  /** The company's days off (BC12): invented, never a real sector calendar. */
  readonly calendar: {
    readonly origin: string;
    readonly restDay: string;
    readonly closure: string;
    /** A day on which only one site is closed. */
    readonly siteClosed: string;
    readonly dayOffReason: string;
  };
  readonly vehicles: { readonly van1: string; readonly van2: string; readonly pickup: string };
  /** An invented low-emission zone and rule (BC21): never a real city's rule. */
  readonly zone: {
    readonly name: string;
    readonly source: string;
    readonly kept: string;
    /** The reference of an invented day pass (ADR 0035 amendment of 5 December 2026). */
    readonly passReference: string;
    readonly derogationReference: string;
  };
  readonly tripTypo: string;
  readonly payrollFormat: string;
  /**
   * A temporary work agency, the worker it placed for two weeks and the reference its invoices
   * carry (BC15, ADR 0038). Invented; the worker's name is outside the name lists above.
   */
  readonly agency: {
    readonly name: string;
    readonly worker: string;
    readonly reference: string;
    readonly sheet: string;
  };
  /** Site permits (BC16): an invented road authority and conditions, never a real permit. */
  readonly sitePermits: {
    readonly authority: string;
    readonly containerConditions: string;
    readonly scaffoldConditions: string;
    /** What the crew must keep in mind for the parking ban, shown on their Today. */
    readonly parkingConditions: string;
    /** A planning permit recorded as another kind, with the office's follow-up dates. */
    readonly planningLabel: string;
    readonly planningConditions: string;
    /** A signalling authorisation for the parking-ban street (ADR 0036 update of 6 December 2026). */
    readonly signallingConditions: string;
  };
  /** The execution coordinator's company at a site with a recorded appointment (BC23, ADR 0046). */
  readonly coordinatorCompany: string;
  /** Risk assessments and toolbox talks at Bruges and Mechelen (BC37, ADR 0089). */
  readonly safetyRecords: {
    readonly roof: string;
    readonly stairs: string;
    readonly ladders: string;
  };
  /** Inspected equipment and an invented inspection company (BC37, ADR 0111). */
  readonly equipment: {
    readonly hoist: string;
    readonly forklift: string;
    readonly inspector: string;
  };
  /** Two invented appliances in service (BC57, ADR 0116) and a product (BC62, ADR 0117). */
  readonly maintenance: {
    readonly boiler: string;
    readonly boilerParts: string;
    readonly heatPump: string;
    readonly job: string;
    readonly product: string;
  };
  /** A house handed over, a leak reported later and a contract that renews (BC64, 65, 68, 76). */
  readonly afterHandover: {
    readonly reservation: string;
    readonly phase: string;
    readonly buyer: string;
    readonly customer: string;
    readonly leak: string;
    readonly nextStep: string;
    readonly contract: string;
  };
  /** A party who did not deliver (BC86, ADR 0146). */
  readonly shortcoming: { readonly agreed: string; readonly missing: string };
  /** Lines in the office's registers (ADRs 0137 to 0140); every company named is invented. */
  readonly office: {
    readonly policy: string;
    readonly architect: string;
    readonly bank: string;
    readonly insurer: string;
    readonly lease: string;
    readonly lessor: string;
    /** An own yard with its fire file (BC100, BC120). */
    readonly yard: string;
    readonly notification: string;
    readonly drillFindings: string;
    readonly noDerogation: string;
    readonly binder: string;
    readonly task: string;
    readonly digger: string;
    readonly hirer: string;
    readonly drill: string;
    readonly harness: string;
    readonly key: string;
    readonly place: string;
    readonly theft: string;
    readonly transportLine: string;
    /** Which work makes quartz dust (BC94), and a change of the work rules (BC108). */
    readonly dustWork: string;
    readonly rulesChange: string;
  };
  /** Two invented hazardous products (BC49, ADR 0114). */
  readonly products: {
    readonly foam: string;
    readonly primer: string;
    readonly supplier: string;
  };
  /** Waste removals with an invented collector and sorting centre (BC52, ADR 0115). */
  readonly waste: {
    readonly rubble: string;
    readonly timber: string;
    readonly collector: string;
    readonly address: string;
    readonly destination: string;
    readonly paperPlace: string;
  };
  /** The street and a neighbouring house before the work, and a scaffold there (BC54, ADR 0127). */
  readonly condition: {
    readonly remarks: string;
    readonly places: readonly { readonly place: string; readonly remark: string | null }[];
    readonly address: string;
    readonly purpose: string;
    readonly area: string;
    readonly protection: string;
  };
  /** A company paid without a project chain, for withholding checks (BC3, ADR 0041); invented. */
  readonly withholdingFacades: string;
  /**
   * An itemised quotation for the house renovation (B1, ADR 0067): its title, the company's own
   * tax code labels (the rates are the demo company's own entries, not law) and the lines'
   * descriptions. Invented.
   */
  readonly quotation: {
    readonly title: string;
    readonly standardTax: string;
    readonly renovationTax: string;
    readonly tiler: string;
    readonly tiles: string;
    readonly adhesive: string;
    readonly excavator: string;
    readonly skip: string;
    readonly extraWall: string;
    /** Extra work the customer approved on paper, and extra work waiting for an answer (ADR 0163). */
    readonly extraApproved: string;
    readonly extraWaiting: string;
    readonly extraPaper: string;
    /** The company's invented ten-year liability insurer (BC24, ADR 0087). */
    readonly insurer: string;
    /** A quotation that answers a safety and health plan (BC59, ADR 0120). */
    readonly planTitle: string;
    readonly planParts: string;
    readonly planApproach: string;
    readonly scaffold: string;
    readonly edgeProtection: string;
    readonly roofing: string;
    /** A quotation for a public tender that is still open (BC58, ADR 0126). */
    readonly tenderTitle: string;
    readonly tenderAuthority: string;
  };
  /** Notes on expense receipts and a rejection's reason (BC14, ADR 0037); invented, no dates. */
  readonly receipts: {
    readonly parking: string;
    readonly fuel: string;
    readonly material: string;
    readonly toll: string;
    readonly ticket: string;
    readonly rejected: string;
    /** A receipt rejected for its amount and sent again corrected (ADR 0037 amendment). */
    readonly meal: string;
    readonly wrongAmount: string;
    /**
     * Invented suppliers the office fills in at approval (ADR 0037 amendment of 6 December 2026);
     * no real company.
     */
    readonly parkingSupplier: string;
    readonly materialSupplier: string;
  };
}

export const TEXT: Record<DemoLanguage, DemoText> = {
  nl: {
    company: 'Flie Demo',
    roofer: 'Dakwerken Voorbeeld (demo, onderaannemer)',
    electrician: 'Elektro Voorbeeld (demo, onderaannemer)',
    projects: {
      house: 'Renovatie rijwoning',
      flats: 'Nieuwbouw appartementen',
      school: 'Uitbreiding basisschool',
      offices: 'Inrichting kantoren',
      townHall: 'Renovatie gemeentehuis',
      finished: 'Herstelling dak sporthal (afgewerkt)',
    },
    siteLabels: {
      bruges: 'Rijwoning Brugge',
      mechelen: 'Appartementen Mechelen',
      ghent: 'Appartementen Gent',
      leuven: 'Basisschool Leuven',
      namur: 'Kantoren Namen',
      mons: 'Sporthal Bergen',
      yard: 'Stapelplaats Kortrijk',
    },
    workOrders: {
      tiles: {
        title: 'Oude vloertegels uitbreken',
        description: 'Keuken en living, ondergrond vrijmaken voor nieuwe chape.',
      },
      gutter: {
        title: 'Dakgoot achtergevel vervangen',
        description: 'Zinken goot, 9 m. Oude goot afvoeren naar de container.',
      },
      pipes: {
        title: 'Badkamer: leidingen plaatsen',
        description: 'Aan- en afvoer voor douche en lavabo volgens plan van de klant.',
      },
      windows: {
        title: 'Ramen achtergevel afkitten',
        description: 'Drie ramen, kleur RAL 7016.',
      },
      slab: {
        title: 'Funderingsplaat storten',
        description: 'Betonlevering bevestigd door de werfleider.',
      },
      conduits: {
        title: 'Elektrische wachtbuizen leggen',
        description: 'Gelijkvloers, volgens elektriciteitsplan versie 2.',
      },
      formwork: {
        title: 'Bekisting verdieping 1',
        description: 'Wanden en kolommen, kraan voorzien vanaf 8 uur.',
      },
      scaffold: {
        title: 'Steigers afbreken',
        description: 'Na oplevering van de gevel. Nog niet toegewezen.',
      },
      insulation: {
        title: 'Gevelisolatie plaatsen',
        description: 'PIR-platen 12 cm, voorgevel.',
      },
      masonry: {
        title: 'Metselwerk klaslokaal 3',
        description: 'Binnenmuren in snelbouw.',
      },
      screed: {
        title: 'Chape gieten refter',
        description: 'Vloerverwarming eerst laten nakijken.',
      },
      ceilings: {
        title: 'Verlaagde plafonds kantoorzone',
        description: 'Tweede verdieping, zone B.',
      },
    },
    completionNotes: {
      tiles: 'Alles uitgebroken, puin afgevoerd.',
      gutter: 'Nieuwe goot geplaatst en getest met water.',
      conduits: 'Wachtbuizen gelegd op het gelijkvloers.',
      insulation: 'Voorgevel volledig geïsoleerd.',
      slab: 'Plaat gestort, nabehandeling gestart.',
      screed: 'Chape gegoten, niet betreden tot maandag.',
    },
    returnNote: 'Wachtbuis voor de kookplaat ontbreekt. Graag nog aanvullen.',
    materials: {
      rubbleBags: 'Puinzakken',
      gutterBracket: 'Goothaak zink',
      zincGutter: 'Zinken bakgoot',
      insulationBoard: 'PIR-isolatieplaat 120 mm',
      screed: 'Zandcementchape',
    },
    customer: 'Els Maes (klant, demo)',
    flatsClient: 'Woonproject Voorbeeld nv (demo, opdrachtgever)',
    schoolClient: 'Schoolbestuur Voorbeeld vzw (demo, opdrachtgever)',
    schoolBuilder: 'Bouwbedrijf Voorbeeld nv (demo, hoofdaannemer)',
    town: 'Gemeente Voorbeeld (demo)',
    preventionService: 'Externe preventiedienst Voorbeeld (demo)',
    companyAgreement: 'Eigen cao over het gereedschap van arbeiders (demo)',
    sickPayOffice: 'Vereveningsdienst Voorbeeld (demo)',
    teamTask: 'Samen de dakgoot vernieuwd',
    agencyTeamTask: 'Samen de gipswanden geplaatst',
    publicEvents: {
      pipe: 'Onder de gevel ligt een niet getekende leiding (demo)',
      pipeEffect: 'De steiger kan drie dagen later geplaatst worden',
      order: 'Extra regenafvoer aan de achtergevel (demo)',
      record:
        'Volgens het proces-verbaal ontbrak een veiligheidsnet; het hing er sinds de ochtend (demo)',
      school: 'De toezichter vroeg ter plaatse een extra deur naar de speelplaats (demo)',
    },
    references: {
      roof: 'Dakrenovatie bibliotheek (demo)',
      gutters: 'Zinken goten sporthal (demo)',
      hall: 'Nieuw dak gemeentelijke loods (demo)',
    },
    trainings: {
      formwork: 'Veilig bekisten (demo)',
      formworkBy: 'Opleidingscentrum Voorbeeld (demo)',
      proof: 'Map opleidingen, tabblad 3 (demo)',
      ladders: 'Werken op ladders en steigers (demo)',
    },
    siteLogs: {
      binder: 'Werfmap, tabblad 2 (demo)',
      place: 'Naast de kraan, aan de inrit (demo)',
      product: 'hydraulische olie',
      measures: 'Kraan stilgelegd, slang afgeklemd, korrels gestrooid (demo)',
      pumping: 'Kelder achterbouw (demo)',
      holder: 'Bouwheer Voorbeeld (demo)',
    },
    claimLines: {
      gutter: 'Zinken dakgoot plaatsen',
      scaffold: 'Steiger plaatsen en verwijderen',
      roof: 'Dakpannen vernieuwen',
      order: 'Bevel 1: extra regenafvoer',
    },
    gutters: 'Dakgoten Voorbeeld bv (demo)',
    zinc: 'Zinkwerk Voorbeeld bv (demo)',
    qualification: 'Basisveiligheid (demo)',
    endedQualification: 'Hoogwerker (demo)',
    exemptNote: 'Adviseur: korte montage, zie dossier (demo)',
    upcomingWorker: 'Dries Hermans',
    welcome: {
      newcomer: 'Lotte Baert',
      agencyWorker: 'Senne Coppens',
      sheetNumber: 'DEMO-WPF-0001',
    },
    firstAid: {
      reach: 'Vraag de werfleider of bel het kantoor.',
      boxPlace: 'In elke bestelwagen, achter de bestuurdersstoel, en in de werfkeet.',
      prevention: 'Externe dienst (verzonnen): preventie@example.invalid',
      workRulesPlace: 'Op kantoor en in de werfkeet.',
    },
    comingSite: {
      label: 'Schuur Waver (demo)',
      address: 'Voorbeeldstraat 7, 1300 Waver',
    },
    abroad: {
      site: 'Werf Breda (demo, Nederland)',
      address: 'Voorbeeldstraat 1, 4811 Breda, Nederland',
      workers: ['Jens Verhoeven', 'Wout De Smet'],
      earlier: 'Bram Claes',
      sheet: 'Uren van het papieren blad op de werf in Breda (demo)',
    },
    safety: {
      issuer: 'Opleidingscentrum Voorbeeld (demo)',
      exemption:
        'Attest van een andere opleiding met dezelfde inhoud (art. 50bis § 2), bewijs nodig (demo)',
    },
    homeowner: {
      email: 'els.maes@example.invalid',
      prepare: 'Oprit vrijhouden voor de containerwagen en de keuken leegmaken.',
      planned: 'Plaatsing badkamermeubel.',
      done: 'Keuze van de vloertegels ter plaatse.',
      cantBeThere: 'Ik moet die namiddag werken. Kan het een dag later?',
    },
    formerCustomer: {
      name: 'Jan Peeters (vroegere klant, demo)',
      email: 'jan.peeters@example.invalid',
    },
    paperSheet: 'Ingevoerd van het papieren weekblad van de onderaannemer.',
    catchUpRest: 'Inhaalrust voor de zondag van de dakherstelling',
    economicReason: 'Geen materiaal geleverd: werf Leuven stilgelegd',
    crewEconomicReason: 'Te weinig werk: werf Mechelen twee dagen stil',
    saturdaySheet: 'Zaterdagvoormiddag, ingevoerd van het weekblad.',
    saturdayAgreementKept: 'Getekend exemplaar in de werfkeet in Gent',
    workRulesKept: 'Arbeidsreglement op kantoor en in elke werfkeet',
    weekendNotice: {
      to: 'Sociale inspectie (demo)\nVoorbeeldstraat 1\n9000 Gent',
      ground:
        'Koninklijk besluit nr. 213 van 26 september 1983, art. 7, § 2: zaterdaguren in de bouw',
    },
    overtimeAgreementKept: 'Personeelsdossier, map op kantoor',
    noPhone: 'Werkt zonder smartphone; ingegeven door de werfleider.',
    reopenReason: 'Middagpauze op vrijdag ontbreekt.',
    addBreak: 'Middagpauze vergeten te registreren; bevestigd door de werknemer.',
    lateStop:
      'Stop pas ’s avonds getikt; de werf sloot om de gewone tijd, bevestigd door de werknemer.',
    absence: 'Doktersbezoek',
    leave: 'Verlof',
    training: 'Opleiding veiligheid (VCA)',
    concreteNote: 'Betonlevering om 10 uur.',
    helpNote: 'Later starten: levering isolatieplaten om 9 uur.',
    calendar: {
      origin: 'Verzonnen voor de demo, geen echte sectorkalender',
      restDay: 'Collectieve rustdag (demo)',
      closure: 'Bouwverlof (demo)',
      siteClosed: 'School gesloten voor leveringen (demo)',
      dayOffReason: 'Dringende herstelling van een dak na storm',
    },
    vehicles: {
      van1: 'Bestelwagen 1 (demo)',
      van2: 'Bestelwagen 2 (demo)',
      pickup: 'Pick-up met laadbak (demo)',
    },
    zone: {
      name: 'Voorbeeldzone (demo, verzonnen regel)',
      source: 'Verzonnen regel voor de demo, niet de regel van een stad',
      kept: 'Dagpas aangevraagd voor de levering (demo).',
      passReference: 'DP-0001 (demo, verzonnen)',
      derogationReference: 'LEZ-0001 (demo, verzonnen)',
    },
    tripTypo: 'Eindstand met een cijfer te veel ingetikt.',
    payrollFormat: 'Voorbeeld loonbestand (demo)',
    agency: {
      name: 'Interim Voorbeeld (demo, uitzendkantoor)',
      worker: 'Arne Verhaegen',
      reference: 'DEMO-UITZ',
      sheet: 'Ingevoerd van het papieren weekblad van het uitzendkantoor.',
    },
    sitePermits: {
      authority: 'Wegbeheerder van de gemeente (demo)',
      containerConditions: 'Alleen op werkdagen. Voetpad vrijhouden en signalisatie plaatsen.',
      scaffoldConditions: 'Doorgang van 1,5 m voor voetgangers. Verlichting bij duisternis.',
      parkingConditions:
        'Borden 48 uur vooraf plaatsen. Alleen laden en lossen tussen 7 en 16 uur.',
      planningLabel: 'Omgevingsvergunning (demo)',
      planningConditions: 'Werfafsluiting langs de straatkant. Geen werken op zon- en feestdagen.',
      signallingConditions: 'Borden C3 en F45 aan beide kanten van de werf (demo).',
    },
    coordinatorCompany: 'Veiligheidscoördinatie Voorbeeld (demo)',
    safetyRecords: {
      roof: 'Werken op het hellende dak (demo)',
      stairs: 'Tilwerk in het trappenhuis (demo)',
      ladders: 'Ladders veilig opstellen (demo)',
    },
    equipment: {
      hoist: 'Bouwlift (demo)',
      forklift: 'Heftruck magazijn (demo)',
      inspector: 'Keuringen Voorbeeld (demo)',
    },
    maintenance: {
      boiler: 'Gasketel stookplaats (demo)',
      boilerParts: 'Ontstekingselektrode, dichting brander (demo)',
      heatPump: 'Warmtepomp dak (demo)',
      job: 'Warmtepomp op het dak nakijken (demo)',
      product: 'Isolatieplaat Voorbeeld 100 (demo)',
    },
    afterHandover: {
      reservation: 'Voegwerk aan de achtergevel nog af te werken (demo)',
      phase: 'Fase 2: tuin en oprit (demo)',
      buyer: 'Koper woning (demo)',
      customer: 'Klant Voorbeeld (demo)',
      leak: 'Water aan het dakraam na hevige regen (demo)',
      nextStep: 'Dakwerker laten kijken',
      contract: 'Jaarlijks onderhoud gasketel (demo)',
    },
    shortcoming: {
      agreed: 'Dakwerken klaar tegen het einde van vorige week (demo)',
      missing: 'De dakrand is niet afgewerkt en niemand kwam terug (demo)',
    },
    office: {
      policy: 'Polis materiaal op de werf (demo)',
      architect: 'Voorbeeld Architecten (demo)',
      bank: 'Voorbeeld Bank (demo)',
      insurer: 'Voorbeeld Verzekeringen (demo)',
      lease: 'Huur van de loods (demo)',
      lessor: 'Voorbeeld Vastgoed (demo)',
      yard: 'Magazijn Aalst (demo)',
      notification: 'Melding van het magazijn (demo)',
      drillFindings: 'De achterdeur ging moeilijk open.',
      noDerogation: 'We hebben nooit een afwijking gevraagd.',
      binder: 'Groene map op kantoor',
      task: 'Jaarrekening klaarmaken',
      digger: 'Minigraver (demo)',
      hirer: 'Voorbeeld Verhuur (demo)',
      drill: 'Kernboor (demo)',
      harness: 'Valharnas (demo)',
      key: 'Sleutel van de loods (demo)',
      place: 'Werfkeet in Mechelen (demo)',
      theft: 'Twee boormachines weg uit de werfkeet. Het slot was geforceerd.',
      transportLine: 'UN 1950, spuitbussen, klasse 2.1 (demo)',
      dustWork: 'Beton zagen en tegels slijpen (demo)',
      rulesChange: 'Uurroosters van de zomer (demo)',
    },
    products: {
      foam: 'PU-schuim Voorbeeld (demo)',
      primer: 'Primer Voorbeeld (demo)',
      supplier: 'Bouwstoffen Voorbeeld (demo)',
    },
    waste: {
      rubble: 'Afgekapte bezetting en baksteen (demo)',
      timber: 'Bekistingshout (demo)',
      collector: 'Containers Voorbeeld (demo)',
      address: 'Voorbeeldstraat 1, 0000 Voorbeeld',
      destination: 'Sorteercentrum Voorbeeld (demo)',
      paperPlace: 'Map werf Mechelen (demo)',
    },
    condition: {
      remarks: 'Droog weer, straat vrij (demo)',
      places: [
        {
          place: 'Voorbeeldstraat 14, voorgevel (demo)',
          remark: 'Haarscheur boven de deur (demo)',
        },
        { place: 'Voetpad en boordsteen (demo)', remark: null },
      ],
      address: 'Voorbeeldstraat 14, Mechelen (demo)',
      purpose: 'Stelling voor de zijgevel (demo)',
      area: 'Strook van 1,5 m langs de gevel (demo)',
      protection: 'Platen op het gras (demo)',
    },
    withholdingFacades: 'Gevelwerken Voorbeeld (demo)',
    quotation: {
      title: 'Badkamer en keuken vernieuwen (demo)',
      standardTax: 'Normaal tarief (demo)',
      renovationTax: 'Renovatietarief (demo)',
      tiler: 'Tegelzetter, per uur (demo)',
      tiles: 'Vloertegels 60 × 60 (demo)',
      adhesive: 'Tegellijm, zakken van 25 kg (demo)',
      excavator: 'Minigraver met bestuurder (demo)',
      skip: 'Container puin, forfait (demo)',
      extraWall: 'Extra wand betegelen (demo)',
      extraApproved: 'Meerwerk: nis in de douche (demo)',
      extraWaiting: 'Meerwerk: elektrische handdoekdroger (demo)',
      extraPaper: 'Projectmap, tabblad 3 (demo)',
      insurer: 'Verzekeraar Voorbeeld (demo)',
      planTitle: 'Dakwerken, val van 9 m (demo)',
      planParts: 'Aanpak en afzonderlijke prijs voor de randbeveiliging',
      planApproach:
        'Volgorde van de werken:\nEerst de steiger en de randbeveiliging, dan pas het dak.\n\nToegang tot de werf:\nLeveringen alleen via de noordpoort.',
      scaffold: 'Gevelsteiger plaatsen en weghalen (demo)',
      edgeProtection: 'Randbeveiliging dak, per week (demo)',
      roofing: 'Dakdichting plaatsen (demo)',
      tenderTitle: 'Refter vernieuwen (demo)',
      tenderAuthority: 'Scholengroep Voorbeeld (demo)',
    },
    receipts: {
      parking: 'Parkeren bij de werf (demo)',
      fuel: 'Tanken met de eigen wagen (demo)',
      material: 'Siliconenkit en schroeven (demo)',
      toll: 'Tunneltol op weg naar de werf (demo)',
      ticket: 'Trein naar de werf (demo)',
      rejected: 'Tanken met de eigen wagen wordt via de kilometervergoeding betaald.',
      meal: 'Broodjes voor de ploeg tijdens de stortdag (demo)',
      wrongAmount: 'Het bedrag klopt niet met het bonnetje op de foto.',
      parkingSupplier: 'Parking Voorbeeldkaai (demo)',
      materialSupplier: 'Bouwmarkt Voorbeeld (demo)',
    },
  },
  fr: {
    company: 'Flie Demo',
    roofer: 'Toitures Exemple (démo, sous-traitant)',
    electrician: 'Électricité Exemple (démo, sous-traitant)',
    projects: {
      house: 'Rénovation maison mitoyenne',
      flats: 'Construction appartements',
      school: 'Extension école primaire',
      offices: 'Aménagement bureaux',
      townHall: 'Rénovation maison communale',
      finished: 'Réparation toiture salle de sport (terminé)',
    },
    siteLabels: {
      bruges: 'Maison Bruges',
      mechelen: 'Appartements Malines',
      ghent: 'Appartements Gand',
      leuven: 'École Louvain',
      namur: 'Bureaux Namur',
      mons: 'Salle de sport Mons',
      yard: 'Dépôt Courtrai',
    },
    workOrders: {
      tiles: {
        title: 'Démolir l’ancien carrelage',
        description: 'Cuisine et séjour, dégager le support pour la nouvelle chape.',
      },
      gutter: {
        title: 'Remplacer la gouttière arrière',
        description: 'Gouttière en zinc, 9 m. Évacuer l’ancienne au conteneur.',
      },
      pipes: {
        title: 'Salle de bain : poser les conduites',
        description: 'Alimentation et évacuation douche et lavabo selon le plan du client.',
      },
      windows: {
        title: 'Joints des fenêtres façade arrière',
        description: 'Trois fenêtres, couleur RAL 7016.',
      },
      slab: {
        title: 'Couler le radier',
        description: 'Livraison de béton confirmée par le chef de chantier.',
      },
      conduits: {
        title: 'Poser les gaines électriques',
        description: 'Rez-de-chaussée, selon le plan électrique version 2.',
      },
      formwork: {
        title: 'Coffrage étage 1',
        description: 'Murs et colonnes, grue prévue dès 8 h.',
      },
      scaffold: {
        title: 'Démonter l’échafaudage',
        description: 'Après réception de la façade. Pas encore attribué.',
      },
      insulation: {
        title: 'Isolation de façade',
        description: 'Panneaux PIR 12 cm, façade avant.',
      },
      masonry: {
        title: 'Maçonnerie classe 3',
        description: 'Murs intérieurs en blocs.',
      },
      screed: {
        title: 'Couler la chape du réfectoire',
        description: 'Faire contrôler le chauffage par le sol avant.',
      },
      ceilings: {
        title: 'Faux plafonds zone bureaux',
        description: 'Deuxième étage, zone B.',
      },
    },
    completionNotes: {
      tiles: 'Tout est démoli, gravats évacués.',
      gutter: 'Nouvelle gouttière posée et testée à l’eau.',
      conduits: 'Gaines posées au rez-de-chaussée.',
      insulation: 'Façade avant entièrement isolée.',
      slab: 'Radier coulé, cure commencée.',
      screed: 'Chape coulée, ne pas marcher dessus avant lundi.',
    },
    returnNote: 'Il manque la gaine pour la plaque de cuisson. Merci de compléter.',
    materials: {
      rubbleBags: 'Sacs à gravats',
      gutterBracket: 'Crochet de gouttière zinc',
      zincGutter: 'Gouttière en zinc',
      insulationBoard: 'Panneau isolant PIR 120 mm',
      screed: 'Chape sable-ciment',
    },
    customer: 'Claire Dubois (cliente, démo)',
    flatsClient: 'Projet Résidentiel Exemple sa (démo, maître d’ouvrage)',
    schoolClient: 'Pouvoir organisateur Exemple asbl (démo, maître d’ouvrage)',
    schoolBuilder: 'Construction Exemple sa (démo, entrepreneur principal)',
    town: 'Commune d’Exemple (démo)',
    preventionService: 'Service externe de prévention Exemple (démo)',
    companyAgreement: 'Convention d’entreprise sur l’outillage des ouvriers (démo)',
    sickPayOffice: 'Service de péréquation Exemple (démo)',
    teamTask: 'Remplacé ensemble la gouttière',
    agencyTeamTask: 'Posé ensemble les cloisons en plâtre',
    publicEvents: {
      pipe: 'Une conduite non dessinée passe sous la façade (démo)',
      pipeEffect: 'L’échafaudage peut être monté trois jours plus tard',
      order: 'Descente d’eau supplémentaire à l’arrière (démo)',
      record:
        'Selon le procès-verbal, un filet de sécurité manquait ; il était en place depuis le matin (démo)',
      school: 'Le surveillant a demandé sur place une porte de plus vers la cour (démo)',
    },
    references: {
      roof: 'Rénovation du toit de la bibliothèque (démo)',
      gutters: 'Gouttières en zinc de la salle de sport (démo)',
      hall: 'Nouveau toit du hangar communal (démo)',
    },
    trainings: {
      formwork: 'Coffrage en sécurité (démo)',
      formworkBy: 'Centre de formation Exemple (démo)',
      proof: 'Dossier formations, onglet 3 (démo)',
      ladders: 'Travail sur échelles et échafaudages (démo)',
    },
    siteLogs: {
      binder: 'Classeur de chantier, onglet 2 (démo)',
      place: 'À côté de la grue, près de l’entrée (démo)',
      product: 'huile hydraulique',
      measures: 'Grue arrêtée, flexible pincé, absorbant répandu (démo)',
      pumping: 'Cave de l’annexe (démo)',
      holder: 'Maître d’ouvrage Exemple (démo)',
    },
    claimLines: {
      gutter: 'Pose de gouttières en zinc',
      scaffold: 'Montage et démontage de l’échafaudage',
      roof: 'Remplacement des tuiles',
      order: 'Ordre 1 : descente d’eau supplémentaire',
    },
    gutters: 'Gouttières Exemple srl (démo)',
    zinc: 'Zinguerie Exemple srl (démo)',
    qualification: 'Sécurité de base (démo)',
    endedQualification: 'Nacelle élévatrice (démo)',
    exemptNote: 'Conseiller : montage court, voir dossier (démo)',
    upcomingWorker: 'Quentin Lemaire',
    welcome: {
      newcomer: 'Manon Fontaine',
      agencyWorker: 'Hugo Marchal',
      sheetNumber: 'DEMO-FPT-0001',
    },
    firstAid: {
      reach: 'Demandez au chef de chantier ou appelez le bureau.',
      boxPlace: 'Dans chaque camionnette, derrière le siège du conducteur, et dans la baraque.',
      prevention: 'Service externe (inventé) : prevention@example.invalid',
      workRulesPlace: 'Au bureau et dans la baraque de chantier.',
    },
    comingSite: {
      label: 'Grange Wavre (démo)',
      address: 'Rue de l’Exemple 7, 1300 Wavre',
    },
    abroad: {
      site: 'Chantier Breda (démo, Pays-Bas)',
      address: 'Voorbeeldstraat 1, 4811 Breda, Pays-Bas',
      workers: ['Julien Lambert', 'Arnaud Simon'],
      earlier: 'Maxime Renard',
      sheet: 'Heures de la feuille papier du chantier de Breda (démo)',
    },
    safety: {
      issuer: 'Centre de formation Exemple (démo)',
      exemption:
        'Attestation d’une autre formation au contenu identique (art. 50bis, § 2), preuve nécessaire (démo)',
    },
    homeowner: {
      email: 'claire.dubois@example.invalid',
      prepare: 'Libérer l’allée pour le camion conteneur et vider la cuisine.',
      planned: 'Pose du meuble de salle de bain.',
      done: 'Choix du carrelage sur place.',
      cantBeThere: 'Je travaille cet après-midi-là. Un jour plus tard, est-ce possible ?',
    },
    formerCustomer: {
      name: 'Luc Lambert (ancien client, démo)',
      email: 'luc.lambert@example.invalid',
    },
    paperSheet: 'Encodé depuis la feuille de semaine papier du sous-traitant.',
    catchUpRest: 'Repos compensatoire pour le dimanche de la réparation du toit',
    economicReason: 'Matériaux non livrés : chantier de Louvain à l’arrêt',
    crewEconomicReason: 'Trop peu de travail : chantier de Malines arrêté deux jours',
    saturdaySheet: 'Samedi matin, encodé depuis la feuille de semaine.',
    saturdayAgreementKept: 'Exemplaire signé dans la baraque de chantier à Gand',
    workRulesKept: 'Règlement de travail au bureau et dans chaque baraque de chantier',
    weekendNotice: {
      to: 'Inspection sociale (démo)\nRue de l’Exemple 1\n9000 Gand',
      ground:
        'Arrêté royal n° 213 du 26 septembre 1983, art. 7, § 2 : heures du samedi dans la construction',
    },
    overtimeAgreementKept: 'Dossier du personnel, classeur au bureau',
    noPhone: 'Travaille sans smartphone ; encodé par le chef de chantier.',
    reopenReason: 'La pause de midi du vendredi manque.',
    addBreak: 'Pause de midi oubliée ; confirmée par l’ouvrier.',
    lateStop:
      'Fin pointée seulement le soir ; le chantier a fermé à l’heure habituelle, confirmé par l’ouvrier.',
    absence: 'Rendez-vous médical',
    leave: 'Congé',
    training: 'Formation sécurité (VCA)',
    concreteNote: 'Livraison de béton à 10 h.',
    helpNote: 'Début plus tard : livraison des panneaux isolants à 9 h.',
    calendar: {
      origin: 'Inventé pour la démo, pas un vrai calendrier sectoriel',
      restDay: 'Jour de repos collectif (démo)',
      closure: 'Congés du bâtiment (démo)',
      siteClosed: 'École fermée aux livraisons (démo)',
      dayOffReason: 'Réparation urgente d’une toiture après une tempête',
    },
    vehicles: {
      van1: 'Camionnette 1 (démo)',
      van2: 'Camionnette 2 (démo)',
      pickup: 'Pick-up à benne (démo)',
    },
    zone: {
      name: 'Zone exemple (démo, règle inventée)',
      source: 'Règle inventée pour la démo, pas la règle d’une ville',
      kept: 'Pass journalier demandé pour la livraison (démo).',
      passReference: 'DP-0001 (démo, inventé)',
      derogationReference: 'LEZ-0001 (démo, inventé)',
    },
    tripTypo: 'Relevé de fin tapé avec un chiffre de trop.',
    payrollFormat: 'Fichier de paie exemple (démo)',
    agency: {
      name: 'Intérim Exemple (démo, agence d’intérim)',
      worker: 'Yannick Delvaux',
      reference: 'DEMO-INTERIM',
      sheet: 'Encodé depuis la feuille de semaine papier de l’agence d’intérim.',
    },
    sitePermits: {
      authority: 'Gestionnaire de voirie de la commune (démo)',
      containerConditions:
        'Uniquement en semaine. Laisser le trottoir libre et placer la signalisation.',
      scaffoldConditions: 'Passage de 1,5 m pour les piétons. Éclairage la nuit.',
      parkingConditions:
        'Placer les panneaux 48 heures avant. Chargement et déchargement de 7 à 16 heures.',
      planningLabel: 'Permis d’urbanisme (démo)',
      planningConditions:
        'Clôture de chantier côté rue. Pas de travaux les dimanches et jours fériés.',
      signallingConditions: 'Panneaux C3 et F45 des deux côtés du chantier (démo).',
    },
    coordinatorCompany: 'Coordination Sécurité Exemple (démo)',
    safetyRecords: {
      roof: 'Travaux sur le toit en pente (démo)',
      stairs: 'Levage dans la cage d’escalier (démo)',
      ladders: 'Installer une échelle en sécurité (démo)',
    },
    equipment: {
      hoist: 'Monte-charge (démo)',
      forklift: 'Chariot élévateur du dépôt (démo)',
      inspector: 'Contrôles Exemple (démo)',
    },
    maintenance: {
      boiler: 'Chaudière gaz, chaufferie (démo)',
      boilerParts: 'Électrode d’allumage, joint du brûleur (démo)',
      heatPump: 'Pompe à chaleur, toit (démo)',
      job: 'Contrôler la pompe à chaleur du toit (démo)',
      product: 'Panneau isolant Exemple 100 (démo)',
    },
    afterHandover: {
      reservation: 'Joints de la façade arrière à terminer (démo)',
      phase: 'Phase 2 : jardin et allée (démo)',
      buyer: 'Acquéreur de la maison (démo)',
      customer: 'Client Exemple (démo)',
      leak: 'Infiltration au châssis de toit après de fortes pluies (démo)',
      nextStep: 'Faire venir le couvreur',
      contract: 'Entretien annuel de la chaudière gaz (démo)',
    },
    shortcoming: {
      agreed: 'Toiture terminée pour la fin de la semaine passée (démo)',
      missing: 'La rive de toit n’est pas finie et personne n’est revenu (démo)',
    },
    office: {
      policy: 'Police matériel de chantier (demo)',
      architect: 'Exemple Architectes (demo)',
      bank: 'Exemple Banque (demo)',
      insurer: 'Exemple Assurances (demo)',
      lease: 'Bail du hangar (demo)',
      lessor: 'Exemple Immobilier (demo)',
      yard: 'Dépôt d’Alost (démo)',
      notification: 'Déclaration du dépôt (démo)',
      drillFindings: 'La porte arrière s’ouvrait difficilement.',
      noDerogation: 'Nous n’avons jamais demandé de dérogation.',
      binder: 'Classeur vert au bureau',
      task: 'Préparer les comptes annuels',
      digger: 'Mini-pelle (demo)',
      hirer: 'Exemple Location (demo)',
      drill: 'Carotteuse (demo)',
      harness: 'Harnais antichute (demo)',
      key: 'Clé du hangar (demo)',
      place: 'Baraque de chantier à Malines (demo)',
      theft: 'Deux foreuses disparues de la baraque. La serrure était forcée.',
      transportLine: 'UN 1950, aérosols, classe 2.1 (demo)',
      dustWork: 'Scier du béton et meuler des carreaux (demo)',
      rulesChange: 'Horaires d’été (demo)',
    },
    products: {
      foam: 'Mousse PU Exemple (démo)',
      primer: 'Primaire Exemple (démo)',
      supplier: 'Matériaux Exemple (démo)',
    },
    waste: {
      rubble: 'Enduit et briques démolis (démo)',
      timber: 'Bois de coffrage (démo)',
      collector: 'Conteneurs Exemple (démo)',
      address: 'Rue de l’Exemple 1, 0000 Exemple',
      destination: 'Centre de tri Exemple (démo)',
      paperPlace: 'Classeur chantier de Malines (démo)',
    },
    condition: {
      remarks: 'Temps sec, rue dégagée (démo)',
      places: [
        {
          place: 'Rue de l’Exemple 14, façade avant (démo)',
          remark: 'Microfissure au-dessus de la porte (démo)',
        },
        { place: 'Trottoir et bordure (démo)', remark: null },
      ],
      address: 'Rue de l’Exemple 14, Malines (démo)',
      purpose: 'Échafaudage pour la façade latérale (démo)',
      area: 'Bande de 1,5 m le long de la façade (démo)',
      protection: 'Plaques sur la pelouse (démo)',
    },
    withholdingFacades: 'Façades Exemple (démo)',
    quotation: {
      title: 'Rénovation salle de bains et cuisine (démo)',
      standardTax: 'Taux normal (démo)',
      renovationTax: 'Taux rénovation (démo)',
      tiler: 'Carreleur, à l’heure (démo)',
      tiles: 'Carrelage de sol 60 × 60 (démo)',
      adhesive: 'Colle à carrelage, sacs de 25 kg (démo)',
      excavator: 'Mini-pelle avec conducteur (démo)',
      skip: 'Conteneur gravats, forfait (démo)',
      extraWall: 'Carreler un mur supplémentaire (démo)',
      extraApproved: 'Supplément : niche dans la douche (démo)',
      extraWaiting: 'Supplément : sèche-serviettes électrique (démo)',
      extraPaper: 'Classeur du projet, onglet 3 (démo)',
      insurer: 'Assureur Exemple (démo)',
      planTitle: 'Travaux de toiture, chute de 9 m (démo)',
      planParts: 'Approche et prix séparé pour les garde-corps',
      planApproach:
        'Ordre des travaux :\nD’abord l’échafaudage et les garde-corps, ensuite la toiture.\n\nAccès au chantier :\nLivraisons uniquement par la porte nord.',
      scaffold: 'Montage et démontage de l’échafaudage (démo)',
      edgeProtection: 'Garde-corps de toiture, par semaine (démo)',
      roofing: 'Pose de l’étanchéité (démo)',
      tenderTitle: 'Rénovation du réfectoire (démo)',
      tenderAuthority: 'Groupe scolaire Exemple (démo)',
    },
    receipts: {
      parking: 'Parking près du chantier (démo)',
      fuel: 'Plein avec la voiture personnelle (démo)',
      material: 'Mastic silicone et vis (démo)',
      toll: 'Péage du tunnel vers le chantier (démo)',
      ticket: 'Train vers le chantier (démo)',
      rejected: 'Le carburant de la voiture personnelle passe par l’indemnité kilométrique.',
      meal: 'Sandwichs pour l’équipe le jour du coulage (démo)',
      wrongAmount: 'Le montant ne correspond pas au ticket sur la photo.',
      parkingSupplier: 'Parking Quai Exemple (démo)',
      materialSupplier: 'Brico Exemple (démo)',
    },
  },
};

/** Material asked for, ordered and delivered (BC13, ADR 0086), per demo language. Invented. */
export const PURCHASES: Record<
  DemoLanguage,
  {
    readonly boards: string;
    readonly screws: string;
    readonly pipe: string;
    readonly insulation: string;
    readonly boardSupplier: string;
    readonly pipeSupplier: string;
    readonly granulate: string;
    readonly crusher: string;
    readonly track: string;
    readonly contest: string;
    readonly damaged: string;
    readonly needed: string;
  }
> = {
  nl: {
    boards: 'Gipsplaat 260 x 120 (demo)',
    screws: 'Doos gipsplaatschroeven (demo)',
    pipe: 'Afvoerbuis 110 mm (demo)',
    insulation: 'Isolatieplaat 10 cm (demo)',
    boardSupplier: 'Bouwmaterialen Voorbeeld (demo)',
    pipeSupplier: 'Sanitair Voorbeeld (demo)',
    granulate: 'Gerecycleerd menggranulaat 0/40 (demo)',
    crusher: 'Breekwerf Voorbeeld (demo)',
    track: 'Werfweg aan de noordkant (demo)',
    contest:
      'Wij betwisten uw factuur gedeeltelijk: twee van de tien platen kwamen gebroken aan en gingen terug mee. Wij vragen een creditnota voor die twee platen. (demo)',
    damaged: 'Twee platen gebroken, teruggegeven aan de chauffeur (demo)',
    needed: 'Voor de wanden op de tweede verdieping (demo)',
  },
  fr: {
    boards: 'Plaque de plâtre 260 x 120 (démo)',
    screws: 'Boîte de vis pour plaques (démo)',
    pipe: 'Tuyau d’évacuation 110 mm (démo)',
    insulation: 'Panneau isolant 10 cm (démo)',
    boardSupplier: 'Matériaux Exemple (démo)',
    pipeSupplier: 'Sanitaire Exemple (démo)',
    granulate: 'Granulat mixte recyclé 0/40 (démo)',
    crusher: 'Concassage Exemple (démo)',
    track: 'Voie de chantier côté nord (démo)',
    contest:
      'Nous contestons votre facture en partie : deux des dix plaques sont arrivées cassées et sont reparties. Nous demandons une note de crédit pour ces deux plaques. (démo)',
    damaged: 'Deux plaques cassées, rendues au chauffeur (démo)',
    needed: 'Pour les cloisons du deuxième étage (démo)',
  },
};

/**
 * A safety note a supervisor sends to the school site's crew (BC20, ADR 0034), in each demo
 * language. The demo sends it in its own language with a version in the other one, as a person
 * would type it; Flie translates nothing. Invented.
 */
export const CREW_MESSAGES: Record<
  DemoLanguage,
  { readonly safety: string; readonly instruction: string }
> = {
  nl: {
    safety:
      'Vanaf vandaag staat de stelling aan de oostgevel tot op niveau 4. Draag boven niveau 2 altijd je harnas en haak aan.',
    instruction: 'De kraan komt morgen om 10 uur. Houd de toegang aan de oostpoort vrij.',
  },
  fr: {
    safety:
      'À partir d’aujourd’hui, l’échafaudage de la façade côté est monte jusqu’au niveau 4. Au-dessus du niveau 2, portez toujours votre harnais et accrochez-vous.',
    instruction: 'La grue arrive demain à 10 heures. Laissez l’accès de la porte est dégagé.',
  },
};

/** Snags at the Bruges house's handover (BC19): the first is for the roofer. */
export const SNAGS: Record<
  DemoLanguage,
  readonly { readonly location: string; readonly description: string }[]
> = {
  nl: [
    { location: 'Dak, achtergevel', description: 'Loodslab aan de schouw ligt los.' },
    { location: 'Badkamer', description: 'Silicone voeg langs het bad ontbreekt.' },
    { location: 'Inkomhal', description: 'Plint naast de voordeur is beschadigd.' },
  ],
  fr: [
    { location: 'Toiture, façade arrière', description: 'Le solin de la cheminée est décollé.' },
    {
      location: 'Salle de bains',
      description: 'Le joint silicone le long de la baignoire manque.',
    },
    { location: 'Hall d’entrée', description: 'La plinthe près de la porte d’entrée est abîmée.' },
  ],
};

/**
 * Ground works at the Bruges house (BC27, ADR 0066): a drain trench to the street, the office's
 * plan request reference, the worker's notes on two cables and pipes, and the organisation the
 * office told. Invented: the reference has no real KLIP format and the network is fictitious.
 */
export const GROUND_WORKS: Record<
  DemoLanguage,
  {
    readonly title: string;
    readonly description: string;
    readonly reference: string;
    readonly waterNote: string;
    readonly telecomNote: string;
    readonly toldWhom: string;
    /** ADR 0069: an order at the Gent flats planned for tomorrow, plans requested, not received. */
    readonly klipTitle: string;
    /** ADR 0069: an order at the Namur offices, with a finding the office sees the 24-hour note on. */
    readonly walloonTitle: string;
    readonly walloonNote: string;
    /** ADR 0090: an order at the Gent flats near a transport pipeline, planned for tomorrow. */
    readonly pipelineTitle: string;
  }
> = {
  nl: {
    title: 'Sleuf voor de afvoer naar de straat',
    description: 'Met de minigraver, 60 cm diep, van de achtergevel tot de rooilijn.',
    reference: 'DEMO-KLIP-0001',
    waterNote: 'Waterleiding 40 cm naast de plaats op het plan. Met de hand vrijgelegd.',
    telecomNote: 'Oranje mantelbuis op 50 cm diepte, niet op de plannen.',
    toldWhom: 'Voorbeeld Waternet (demo), storingslijn',
    klipTitle: 'Sleuf voor de nieuwe elektriciteitsaansluiting',
    walloonTitle: 'Uitgraving voor de regenwaterput',
    walloonNote: 'Gasleiding op 70 cm diepte, niet op de plannen. Werk stilgelegd.',
    pipelineTitle: 'Rioolaansluiting graven langs de leidingstrook',
  },
  fr: {
    title: 'Tranchée pour l’évacuation vers la rue',
    description: 'À la mini-pelle, 60 cm de profondeur, de la façade arrière à l’alignement.',
    reference: 'DEMO-KLIP-0001',
    waterNote: 'Conduite d’eau à 40 cm de l’endroit indiqué sur le plan. Dégagée à la main.',
    telecomNote: 'Gaine orange à 50 cm de profondeur, absente des plans.',
    toldWhom: 'Réseau d’eau Exemple (démo), ligne de dépannage',
    klipTitle: 'Tranchée pour le nouveau raccordement électrique',
    walloonTitle: 'Fouille pour la citerne d’eau de pluie',
    walloonNote: 'Conduite de gaz à 70 cm de profondeur, absente des plans. Travail arrêté.',
    pipelineTitle: 'Raccordement à l’égout le long de la canalisation de transport',
  },
};

/** The asbestos check (BC48, ADR 0096): a roof order nobody answered, and a kitchen with a find. */
export const ASBESTOS: Record<
  DemoLanguage,
  {
    readonly openTitle: string;
    /** Own removal work, weeks ahead (ADR 0198). */
    readonly removalTitle: string;
    readonly title: string;
    readonly description: string;
    readonly note: string;
    readonly toldWhom: string;
    readonly reference: string;
  }
> = {
  nl: {
    openTitle: 'Dakbedekking van het bijgebouw vernieuwen',
    removalTitle: 'Asbestcement golfplaten van de berging wegnemen',
    title: 'Oude keuken en ketelkast uitbreken',
    description: 'Kasten, tegels en de plaat achter de ketel. Bouwjaar van de woning: 1968.',
    note: 'Grijze plaat achter de ketel, aan één hoek gebroken. Werk in de keuken stilgelegd.',
    toldWhom: 'Voorbeeld Wonen (demo), beheerder',
    reference: 'DEMO-LAB-0001',
  },
  fr: {
    openTitle: 'Renouveler la couverture de l’annexe',
    removalTitle: 'Enlever les plaques ondulées en amiante-ciment de la remise',
    title: 'Démonter l’ancienne cuisine et le placard de la chaudière',
    description: 'Armoires, carrelage et la plaque derrière la chaudière. Maison de 1968.',
    note: 'Plaque grise derrière la chaudière, cassée à un coin. Travail arrêté dans la cuisine.',
    toldWhom: 'Logement Exemple (démo), gérant',
    reference: 'DEMO-LAB-0001',
  },
};

/** BC61, ADR 0121: welding tomorrow at the Namur offices, which stay in use. Invented. */
export const FIRE_WORK: Record<
  DemoLanguage,
  { readonly title: string; readonly risks: string; readonly measures: string }
> = {
  nl: {
    title: 'Leuning lassen in de trapzaal',
    risks: 'Vonken en rook in de trapzaal, warme delen tot een uur na het werk.',
    measures: 'Lasdekens op de treden, twee brandblussers, iemand houdt toezicht.',
  },
  fr: {
    title: 'Souder la rampe dans la cage d’escalier',
    risks: 'Étincelles et fumée dans la cage d’escalier, pièces chaudes jusqu’à une heure après.',
    measures: 'Couvertures anti-feu sur les marches, deux extincteurs, une personne surveille.',
  },
};

/** Devices placed last month for the installer's lists (BC56, ADR 0122). */
export const INSTALLED_WORK: Record<
  DemoLanguage,
  { readonly solar: string; readonly boiler: string; readonly customer: string }
> = {
  nl: {
    solar: 'Zonnepanelen en batterij plaatsen',
    boiler: 'Stookolieketel vervangen',
    customer: 'Voorbeeldklant',
  },
  fr: {
    solar: 'Placer des panneaux solaires et une batterie',
    boiler: 'Remplacer la chaudière au mazout',
    customer: 'Client exemple',
  },
};

/** The office's note on the read-only snag link it sent the roofer (BC19 second slice). */
export const SNAG_LINK_LABEL: Record<DemoLanguage, string> = {
  nl: 'Gestuurd naar de dakwerker',
  fr: 'Envoyé au couvreur',
};

/**
 * The site diary (BC7, ADR 0051): the supervisor's notes on the two last working days at the
 * Mechelen flats, latest first, with the weather picked from the diary's list. Invented; no
 * person is named.
 */
export const DIARY_NOTES: Record<
  DemoLanguage,
  readonly { readonly weather: 'rain' | 'frost'; readonly note: string }[]
> = {
  nl: [
    {
      weather: 'rain',
      note: 'Bekisting van de oostgevel afgewerkt. Na de middag regen: metselwerk buiten stilgelegd, binnen verder aan de leidingen.',
    },
    {
      weather: 'frost',
      note: 'Ochtendvorst: betonstort uitgesteld tot morgen. Leveringsbon van de stenen nog niet ontvangen.',
    },
  ],
  fr: [
    {
      weather: 'rain',
      note: 'Coffrage de la façade est terminé. Pluie l’après-midi : maçonnerie extérieure arrêtée, suite des conduites à l’intérieur.',
    },
    {
      weather: 'frost',
      note: 'Gel le matin : coulage du béton reporté à demain. Bon de livraison des briques pas encore reçu.',
    },
  ],
};

/**
 * Invoices to the house's homeowner (B3, ADR 0068): the company's own seller details and tax
 * codes, typed as an office would, and the wording of its lines. Invented: an example address,
 * a placeholder VAT number and bank account, and tax codes that are the demo company's entries,
 * not a statement of Belgian VAT law.
 */
export const INVOICE_TEXT: Record<
  DemoLanguage,
  {
    readonly sellerAddress: string;
    readonly vatNumber: string;
    readonly bankAccount: string;
    readonly customerAddress: string;
    readonly reducedNote: string;
    readonly progress: readonly [string, string, string];
    readonly labour: string;
    readonly skip: string;
    readonly creditNote: string;
    /** The insulated wall of the renovation premium sheet, and an invented brand (BC17). */
    readonly wallInsulation: string;
    readonly insulationBrand: string;
    /** An invented bankrupt customer and what they still owe (BC77). */
    readonly bankruptCustomer: string;
    readonly trustee: string;
    readonly bankruptWork: string;
    readonly bankruptMaterial: string;
  }
> = {
  nl: {
    sellerAddress: 'Voorbeeldstraat 1\n9999 Voorbeeldstad (demo)',
    vatNumber: 'BE0000000000 (demo)',
    bankAccount: 'BE00 0000 0000 0000 (demo)',
    customerAddress: 'Klantenlaan 2\n9999 Voorbeeldstad (demo)',
    reducedNote: 'Verlaagd tarief voor renovatie: voorwaarden nakijken met de boekhouder (demo).',
    progress: ['Vorderingsstaat 1', 'Vorderingsstaat 2', 'Vorderingsstaat 3'],
    labour: 'Regiewerk dakherstelling',
    skip: 'Container afval, één lediging',
    creditNote: 'Vorderingsstaat 2 te hoog ingediend; vervangen door een nieuwe staat.',
    wallInsulation: 'Buitenmuur langs buiten geïsoleerd, minerale wol 14 cm',
    insulationBrand: 'Voorbeeldwol (demo)',
    bankruptCustomer: 'Voorbeeldwinkel (demo)',
    trustee: 'Curator Voorbeeld, Rechtsstraat 3, 9999 Voorbeeldstad (demo)',
    bankruptWork: 'Vloer gelegd, nog geen factuur',
    bankruptMaterial: 'Stelling, 12 m, staat nog op de werf',
  },
  fr: {
    sellerAddress: 'Rue Exemple 1\n9999 Villexemple (démo)',
    vatNumber: 'BE0000000000 (démo)',
    bankAccount: 'BE00 0000 0000 0000 (démo)',
    customerAddress: 'Avenue des Clients 2\n9999 Villexemple (démo)',
    reducedNote: 'Taux réduit pour rénovation : vérifier les conditions avec le comptable (démo).',
    progress: ['État d’avancement 1', 'État d’avancement 2', 'État d’avancement 3'],
    labour: 'Travaux en régie, réparation de toiture',
    skip: 'Conteneur à déchets, une vidange',
    creditNote: 'État d’avancement 2 trop élevé ; remplacé par un nouvel état.',
    wallInsulation: 'Mur extérieur isolé par l’extérieur, laine minérale 14 cm',
    insulationBrand: 'Laine Exemple (démo)',
    bankruptCustomer: 'Magasin Exemple (démo)',
    trustee: 'Curateur Exemple, rue du Droit 3, 9999 Villexemple (démo)',
    bankruptWork: 'Sol posé, pas encore facturé',
    bankruptMaterial: 'Échafaudage, 12 m, encore sur le chantier',
  },
};
