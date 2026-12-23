/**
 * The wage supplements of construction agreement 123049/CO/124 (BC35, ADR 0074), as read in the text
 * annexed to the royal decree of 10 April 2015. `scripts/check-agreements.ts` looks every percentage
 * up there again. That script loads this file without a build, so it imports nothing.
 */

export type SupplementGroup = 'hours' | 'danger' | 'unhealthy' | 'heavy';

export interface Supplement {
  readonly id: string;
  readonly group: SupplementGroup;
  /** On top of the normal wage; several when the text names several cases, in the same order. */
  readonly percents: readonly number[];
  readonly text: { readonly en: string; readonly nl: string; readonly fr: string };
}

/** The saved text the percentages were read in. */
export const SUPPLEMENTS_SOURCE = 'pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10';

export const SUPPLEMENTS: readonly Supplement[] = [
  {
    id: 'shift-morning',
    group: 'hours',
    percents: [10],
    text: {
      en: 'Work in shifts, hours between 6:00 and 14:00',
      nl: 'Ploegenwerk, uren tussen 6 en 14 uur',
      fr: 'Travail en équipes, heures entre 6 h et 14 h',
    },
  },
  {
    id: 'shift-afternoon',
    group: 'hours',
    percents: [10],
    text: {
      en: 'Work in shifts, hours between 14:00 and 22:00',
      nl: 'Ploegenwerk, uren tussen 14 en 22 uur',
      fr: 'Travail en équipes, heures entre 14 h et 22 h',
    },
  },
  {
    id: 'shift-night',
    group: 'hours',
    percents: [25],
    text: {
      en: 'Work in shifts, hours between 22:00 and 6:00',
      nl: 'Ploegenwerk, uren tussen 22 en 6 uur',
      fr: 'Travail en équipes, heures entre 22 h et 6 h',
    },
  },
  {
    id: 'night',
    group: 'hours',
    percents: [25],
    text: {
      en: 'Night work between 22:00 and 6:00, with a paid half-hour meal break',
      nl: 'Nachtwerk tussen 22 en 6 uur, met een half uur betaalde schafttijd',
      fr: 'Travail de nuit entre 22 h et 6 h, avec une demi-heure de pause repas payée',
    },
  },
  {
    id: 'tide',
    group: 'hours',
    percents: [15],
    text: {
      en: 'Work that depends on the tide (dykes, breakwaters), between 6:00 and 7:00 and between 18:00 and 22:00',
      nl: 'Werk dat van het getij afhangt (dijken, golfbrekers), tussen 6 en 7 uur en tussen 18 en 22 uur',
      fr: 'Travaux soumis à la marée (digues, brise-lames), entre 6 h et 7 h et entre 18 h et 22 h',
    },
  },
  {
    id: 'scaffold-10',
    group: 'danger',
    percents: [10],
    text: {
      en: 'Putting up or taking down scaffolding, more than 10 m above the drop',
      nl: 'Steigers oprichten of afbreken, meer dan 10 m in de ruimte',
      fr: 'Montage ou démontage d’échafaudages, à plus de 10 m au-dessus du vide',
    },
  },
  {
    id: 'scaffold-15',
    group: 'danger',
    percents: [25],
    text: {
      en: 'Putting up or taking down scaffolding, more than 15 m above the drop (not for roofers)',
      nl: 'Steigers oprichten of afbreken, meer dan 15 m in de ruimte (niet voor dakdekkers)',
      fr: 'Montage ou démontage d’échafaudages, à plus de 15 m au-dessus du vide (pas pour les couvreurs)',
    },
  },
  {
    id: 'high-rise',
    group: 'danger',
    percents: [10, 20, 30, 40],
    text: {
      en: 'Structural work on towers and flats, directly above the drop: 25 to 40 m, 40 to 60 m, 60 to 80 m, 80 m and higher',
      nl: 'Ruwbouw van toren- en flatgebouwen, rechtstreeks in de ruimte: 25 tot 40 m, 40 tot 60 m, 60 tot 80 m, 80 m en hoger',
      fr: 'Gros œuvre d’immeubles-tours et de buildings, directement au-dessus du vide : 25 à 40 m, 40 à 60 m, 60 à 80 m, 80 m et plus',
    },
  },
  {
    id: 'cooling-towers',
    group: 'danger',
    percents: [10, 20, 30, 40],
    text: {
      en: 'Building cooling towers in monolithic concrete, at the same four heights, measured from the foundation slab',
      nl: 'Koeltorens in monolietbeton bouwen, op dezelfde vier hoogten, gemeten vanaf de funderingsplaat',
      fr: 'Construction de réfrigérants en béton monolithe, aux quatre mêmes hauteurs, mesurées depuis le radier',
    },
  },
  {
    id: 'slate-roofs',
    group: 'danger',
    percents: [10],
    text: {
      en: 'Repairing slate or tile roofs at least 20 m high without cornices',
      nl: 'Leien- of pannendaken herstellen op minstens 20 m hoogte zonder kroonlijsten',
      fr: 'Réparation de toitures en ardoises ou en tuiles à 20 m de haut au moins, sans corniche',
    },
  },
  {
    id: 'steel-painting',
    group: 'danger',
    percents: [10],
    text: {
      en: 'Painting steel frames and pylons at least 15 m high',
      nl: 'Metalen gebinten en pylonen schilderen op minstens 15 m hoogte',
      fr: 'Peinture de charpentes métalliques et de pylônes à 15 m de haut au moins',
    },
  },
  {
    id: 'slipform',
    group: 'danger',
    percents: [10],
    text: {
      en: 'Continuous slipforming below 25 m',
      nl: 'Continu glijbekisten op minder dan 25 m hoogte',
      fr: 'Coffrage glissant continu à moins de 25 m de haut',
    },
  },
  {
    id: 'trenches',
    group: 'danger',
    percents: [10],
    text: {
      en: 'Sewers and other pipes in narrow trenches at least 1.70 m deep',
      nl: 'Riolering en andere leidingen in nauwe sleuven van minstens 1,70 m diep',
      fr: 'Égouts et autres canalisations en tranchées étroites d’au moins 1,70 m de profondeur',
    },
  },
  {
    id: 'galleries',
    group: 'danger',
    percents: [10],
    text: {
      en: 'Driving galleries, until temporary lighting and ventilation are in place and safety is ensured',
      nl: 'Doorboringswerk in galerijen, tot de voorlopige verlichting en ventilatie klaar zijn en de veiligheid verzekerd is',
      fr: 'Percement de galeries, jusqu’à ce que l’éclairage et la ventilation provisoires soient installés et la sécurité assurée',
    },
  },
  {
    id: 'rock-rippers',
    group: 'danger',
    percents: [10],
    text: {
      en: 'Operating rock rippers in difficult and dangerous conditions',
      nl: 'Rots-ripmachines bedienen in moeilijke en gevaarlijke omstandigheden',
      fr: 'Conduite de machines enrippant des roches dans des conditions difficiles et dangereuses',
    },
  },
  {
    id: 'gutters',
    group: 'danger',
    percents: [10],
    text: {
      en: 'Gutters: plasterers on hanging ladders or scaffolds; painters on gutter ladders from 15 m; plumbers and zinc workers on hanging ladders or scaffolds above 15 m',
      nl: 'Dakgoten: stukadoors op hangladders of hangsteigers; schilders met dakgootladders vanaf 15 m; loodgieters-zinkbewerkers op hangladders of hangsteigers boven 15 m',
      fr: 'Corniches : plafonneurs sur échelles ou échafaudages suspendus ; peintres sur échelles à corniche dès 15 m ; plombiers-zingueurs sur échelles ou échafaudages suspendus au-delà de 15 m',
    },
  },
  {
    id: 'spindle-moulder',
    group: 'danger',
    percents: [15],
    text: {
      en: 'Work at the spindle moulder',
      nl: 'Werk aan de topmachine',
      fr: 'Travail à la toupie',
    },
  },
  {
    id: 'unstable-demolition',
    group: 'danger',
    percents: [25],
    text: {
      en: 'Demolishing unstable buildings',
      nl: 'Gebouwen in wankele toestand slopen',
      fr: 'Démolition d’immeubles dont la stabilité est compromise',
    },
  },
  {
    id: 'refineries',
    group: 'danger',
    percents: [25],
    text: {
      en: 'Work inside the fence of a working oil refinery, or in the hot zone of a nuclear plant (a maximum; never below 15%)',
      nl: 'Werk binnen de omheining van een petroleumraffinaderij in werking, of in de warme zone van een kerncentrale (een maximum; nooit minder dan 15%)',
      fr: 'Travail dans l’enceinte d’une raffinerie de pétrole en activité, ou dans la zone chaude d’une centrale nucléaire (un maximum ; jamais moins de 15 %)',
    },
  },
  {
    id: 'rock-scalers',
    group: 'danger',
    percents: [25],
    text: {
      en: 'Rock scalers from 15 m above the drop',
      nl: 'Rotskammers vanaf 15 m in de ruimte',
      fr: 'Peigneurs de rochers à partir de 15 m de vide',
    },
  },
  {
    id: 'spires-build',
    group: 'danger',
    percents: [25],
    text: {
      en: 'Building or repairing spires, and new coverings of spires and domes',
      nl: 'Torenspitsen bouwen of herstellen, en nieuwe bekledingen van torenspitsen en koepeldaken',
      fr: 'Construction ou réparation de flèches de tours, et revêtements neufs de flèches et de dômes',
    },
  },
  {
    id: 'spires-repair',
    group: 'danger',
    percents: [50],
    text: {
      en: 'Finding and repairing faults in the covering of spires and domes, and renewing it without cornices',
      nl: 'Herstellingen in opzoeking aan de bekleding van torenspitsen en koepels, en vernieuwing ervan zonder kroonlijsten',
      fr: 'Réparations en recherche aux revêtements de flèches et de dômes, et leur renouvellement sans corniche',
    },
  },
  {
    id: 'chimneys-build',
    group: 'danger',
    percents: [40],
    text: {
      en: 'Building factory chimneys (specialised workers, not on the ground)',
      nl: 'Fabrieksschoorstenen bouwen (gespecialiseerde arbeiders, niet op de grond)',
      fr: 'Construction de cheminées d’usine (ouvriers spécialisés, pas au sol)',
    },
  },
  {
    id: 'chimneys-repair',
    group: 'danger',
    percents: [50],
    text: {
      en: 'Repairing factory chimneys (specialised workers, not on the ground)',
      nl: 'Fabrieksschoorstenen herstellen (gespecialiseerde arbeiders, niet op de grond)',
      fr: 'Réparation de cheminées d’usine (ouvriers spécialisés, pas au sol)',
    },
  },
  {
    id: 'weathercocks',
    group: 'danger',
    percents: [100],
    text: {
      en: 'Placing, removing or maintaining weathercocks',
      nl: 'Torenhanen plaatsen, wegnemen of onderhouden',
      fr: 'Pose, enlèvement ou entretien de coqs d’église',
    },
  },
  {
    id: 'rolling-frame',
    group: 'danger',
    percents: [100],
    text: {
      en: 'Placing or repairing roofing on a rolling frame',
      nl: 'Dakbekledingen op een rollend raam plaatsen of herstellen',
      fr: 'Pose ou réparation de couvertures sur châssis à molettes',
    },
  },
  {
    id: 'torch',
    group: 'unhealthy',
    percents: [10],
    text: {
      en: 'Gas or arc torch work on painted, galvanised or leaded metal',
      nl: 'Werk met de steekvlam op gas of elektrische boogvlam op geschilderd, gegalvaniseerd of verlood metaal',
      fr: 'Travail au chalumeau à gaz ou à l’arc électrique sur métal peint, galvanisé ou plombé',
    },
  },
  {
    id: 'spray',
    group: 'unhealthy',
    percents: [10],
    text: {
      en: 'Spray painting, and spray work in plastering',
      nl: 'Pistoolschilderwerk, en werk met het pistool in stukadoorswerk',
      fr: 'Peinture au pistolet, et travail au pistolet en plafonnage',
    },
  },
  {
    id: 'sandblasting',
    group: 'unhealthy',
    percents: [10],
    text: {
      en: 'Cleaning by sandblasting',
      nl: 'Reinigen met zandstralen',
      fr: 'Nettoyage au jet de sable',
    },
  },
  {
    id: 'tar',
    group: 'unhealthy',
    percents: [10],
    text: {
      en: 'Spraying tar or bitumen as a liquid under pressure, or direct contact with it',
      nl: 'Teer of bitumen vloeibaar en onder druk sproeien, of er rechtstreeks mee in contact komen',
      fr: 'Épandage à la lance de goudron ou de bitume liquide sous pression, ou contact direct avec ces produits',
    },
  },
  {
    id: 'cutting-disc',
    group: 'unhealthy',
    percents: [10],
    text: {
      en: 'Working with a cutting disc for at least one hour without a break',
      nl: 'Werken met een snijschijf, minstens één uur ononderbroken',
      fr: 'Travail à la disqueuse pendant au moins une heure d’affilée',
    },
  },
  {
    id: 'cement',
    group: 'unhealthy',
    percents: [12.5],
    text: {
      en: 'Emptying cement bags into the mixer, or serious exposure to loose cement dust without special installations',
      nl: 'Zakken cement in de betonmolen gieten, of ernstige blootstelling aan los stuivend cement zonder speciale installaties',
      fr: 'Vidage de sacs de ciment dans la bétonnière, ou exposition sérieuse aux poussières de ciment en vrac sans installations spéciales',
    },
  },
  {
    id: 'plaster-scraping',
    group: 'unhealthy',
    percents: [12.5],
    text: {
      en: 'Major scraping of plasterwork by plasterers',
      nl: 'Belangrijk schraapwerk op stukadoorswerk door stukadoors',
      fr: 'Travaux importants de décapage de plafonnage par des plafonneurs',
    },
  },
  {
    id: 'wood-treatment',
    group: 'unhealthy',
    percents: [15],
    text: {
      en: 'Soaking wood with harmful products, or working that wood (not for roofers)',
      nl: 'Hout impregneren met schadelijke producten, of dat hout bewerken (niet voor dakdekkers)',
      fr: 'Imprégnation du bois avec des produits nocifs, ou façonnage de ce bois (pas pour les couvreurs)',
    },
  },
  {
    id: 'boilers',
    group: 'unhealthy',
    percents: [25],
    text: {
      en: 'Repairing boilers (refractory bricks)',
      nl: 'Stookketels herstellen (vuurvaste stenen)',
      fr: 'Réparation de chaudières (briques réfractaires)',
    },
  },
  {
    id: 'tunnels',
    group: 'unhealthy',
    percents: [25],
    text: {
      en: 'Digging shafts and tunnels with a pick hammer, or work in tunnels in use',
      nl: 'Putten en tunnels graven met de kaphamer, of werken in tunnels in gebruik',
      fr: 'Creusage de puits ou de tunnels au marteau-pic, ou travaux dans des tunnels en service',
    },
  },
  {
    id: 'exposure',
    group: 'unhealthy',
    percents: [25],
    text: {
      en: 'Serious exposure to decaying matter, fire, water, radiation, marsh, mud, soot, gases, corrosive substances, acids or dust in closed rooms; unblocking sewers in buildings',
      nl: 'Ernstige blootstelling aan rottende stoffen, vuur, water, straling, moeras, slijk, roet, gassen, bijtende stoffen, zuren of stof in gesloten lokalen; riolen in gebouwen ontstoppen',
      fr: 'Exposition sérieuse à des matières en décomposition, au feu, à l’eau, aux radiations, aux marais, à la boue, aux suies, aux gaz, aux matières corrosives, aux acides ou aux poussières dans des locaux fermés ; désobstruction d’égouts dans les bâtiments',
    },
  },
  {
    id: 'cesspits',
    group: 'unhealthy',
    percents: [50],
    text: {
      en: 'Cleaning and repairing old cesspits, or industrial ovens that give off harmful gases; work with cement gum outside',
      nl: 'Oude beerputten reinigen en herstellen, of nijverheidsovens die schadelijke gassen uitwasemen; buitenwerk met cementgum',
      fr: 'Nettoyage et réparation d’anciennes fosses d’aisance, ou de fours industriels dégageant des émanations nocives ; travail au cement-gum à l’extérieur',
    },
  },
  {
    id: 'cesspits-tar',
    group: 'unhealthy',
    percents: [100],
    text: {
      en: 'Tarring cesspits; work with cement gum inside',
      nl: 'Beerputten teren; binnenwerk met cementgum',
      fr: 'Goudronnage de fosses d’aisance ; travail au cement-gum à l’intérieur',
    },
  },
  {
    id: 'roofing',
    group: 'heavy',
    percents: [4],
    text: {
      en: 'Roofing work itself',
      nl: 'Werk aan de eigenlijke dakbedekking',
      fr: 'Travaux effectifs de couverture',
    },
  },
  {
    id: 'glass-wool',
    group: 'heavy',
    percents: [5],
    text: {
      en: 'Insulation workers using loose glass wool',
      nl: 'Kalorifugeurs die los glaswol gebruiken',
      fr: 'Calorifugeurs employant de l’ouate de verre en vrac',
    },
  },
  {
    id: 'breakers',
    group: 'heavy',
    percents: [10],
    text: {
      en: 'Using a concrete breaker, mechanical rammer or pneumatic hammer',
      nl: 'De betonbreker, het mechanische heiblok of de pneumatische hamer hanteren',
      fr: 'Maniement du brise-béton, de la dame mécanique ou du marteau pneumatique',
    },
  },
  {
    id: 'heavy-breakers',
    group: 'heavy',
    percents: [15],
    text: {
      en: 'Using a pneumatic drill hammer or concrete breaker of at least 15 kg',
      nl: 'Een pneumatische boorhamer of betonbreker van minstens 15 kg bedienen',
      fr: 'Maniement d’un marteau pneumatique perforateur ou d’un brise-béton d’au moins 15 kg',
    },
  },
  {
    id: 'paving',
    group: 'heavy',
    percents: [10],
    text: {
      en: 'Paving, and blowing out paving joints with compressed air',
      nl: 'Bestraten, en bestratingsvoegen uitblazen met perslucht',
      fr: 'Pavage, et soufflage des joints de pavage à l’air comprimé',
    },
  },
  {
    id: 'asphalt',
    group: 'heavy',
    percents: [10],
    text: {
      en: 'Laying road asphalt: finisher and roller drivers, tampers and rakers',
      nl: 'Wegenasfalt aanleggen: bestuurders van afwerkmachine en wals, aanstampers en harkers',
      fr: 'Asphaltage des routes : conducteurs de finisseuse et de rouleau, latteurs et ratisseurs',
    },
  },
  {
    id: 'lime',
    group: 'heavy',
    percents: [25],
    text: {
      en: 'Stabilising ground with lime, including the drivers permanently on such a site',
      nl: 'Grondstabilisatie met kalk, met de chauffeurs die doorlopend op zo’n werf werken',
      fr: 'Stabilisation de sol à la chaux, y compris les chauffeurs occupés en permanence sur un tel chantier',
    },
  },
  {
    id: 'thermal-lance',
    group: 'heavy',
    percents: [25, 50],
    text: {
      en: 'Work with a thermal lance: outside, inside',
      nl: 'Werken met een thermische lans: buiten, binnen',
      fr: 'Travail à la lance thermique : à l’air libre, à l’intérieur',
    },
  },
  {
    id: 'compressed-air',
    group: 'heavy',
    percents: [50, 100, 200, 300],
    text: {
      en: 'Work in compressed air: up to 1,250 g/cm², up to 2,000, up to 2,500, up to 3,000',
      nl: 'Werken in samengeperste lucht: tot 1.250 g/cm², tot 2.000, tot 2.500, tot 3.000',
      fr: 'Travail dans l’air comprimé : jusqu’à 1.250 g/cm², jusqu’à 2.000, jusqu’à 2.500, jusqu’à 3.000',
    },
  },
];
