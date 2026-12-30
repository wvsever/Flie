/**
 * The printed note about dust for each worker (BC94, ADR 0238): the topics of the yearly training in
 * the Code of well-being at work, art. VI.2-12, § 1 (health, precautions, hygiene, protection, what
 * to do in an incident), filled with the company's own measures. Written by AI in three languages;
 * the prevention adviser completes it for the company's work. Pure data and functions.
 */
export const DUST_KINDS = ['quartz', 'hardwood', 'diesel'] as const;
export type DustKindName = (typeof DUST_KINDS)[number];
export const DUST_MASKS = ['ffp2', 'ffp3', 'half-mask', 'powered', 'other'] as const;
export type DustMask = (typeof DUST_MASKS)[number];
type YesNo = 'yes' | 'no' | null;

export interface DustKind {
  readonly id: string;
  readonly version: number;
  readonly kind: DustKindName;
  readonly work: string | null;
  readonly water: YesNo;
  readonly extraction: YesNo;
  readonly vacuum: YesNo;
  readonly mask: DustMask | null;
  readonly analysisOn: string | null;
}

export const NOTE_LANGUAGES = ['nl', 'fr', 'en'] as const;
export type NoteLanguage = (typeof NOTE_LANGUAGES)[number];

interface NoteText {
  readonly title: string;
  readonly names: Readonly<Record<DustKindName, string>>;
  readonly health: string;
  readonly risk: Readonly<Record<DustKindName, string>>;
  readonly smoking: string;
  readonly measures: string;
  readonly water: string;
  readonly extraction: string;
  readonly vacuum: string;
  readonly mask: string;
  readonly masks: Readonly<Record<DustMask, string>>;
  /** Shown for a kind without any measure typed, to fill in by hand. */
  readonly blank: string;
  readonly hygiene: string;
  readonly hygieneRules: readonly string[];
  readonly protection: string;
  readonly protectionRules: readonly string[];
  readonly incident: string;
  readonly incidentRules: readonly string[];
  readonly received: string;
}

export const DUST_NOTE: Readonly<Record<NoteLanguage, NoteText>> = {
  nl: {
    title: 'Nota over gevaarlijk stof op het werk',
    names: {
      quartz: 'Kwartsstof uit beton, steen, baksteen of tegels',
      hardwood: 'Stof van hardhout',
      diesel: 'Uitlaatgassen van dieselmotoren',
    },
    health: 'Waarom het gevaarlijk is',
    risk: {
      quartz: 'Fijn kwartsstof kan silicose, chronische longziekte en longkanker veroorzaken.',
      hardwood: 'Stof van hardhout kan kanker van neus en neusbijholten veroorzaken, en astma.',
      diesel: 'Uitlaatgassen van dieselmotoren kunnen longkanker veroorzaken.',
    },
    smoking: 'De ziekte komt vaak pas jaren later. Roken maakt het risico voor de longen groter.',
    measures: 'Wat we doen om stof te vermijden',
    water: 'Werk nat: water op het zaagblad, de schijf of de boor.',
    extraction: 'Gebruik de afzuiging op het toestel of op de plaats waar het stof ontstaat.',
    vacuum: 'Zuig stof op met de bouwstofzuiger. Veeg niet droog en blaas niet met perslucht.',
    mask: 'Draag dit masker:',
    masks: {
      ffp2: 'FFP2',
      ffp3: 'FFP3',
      'half-mask': 'halfgelaatsmasker met P3-filter',
      powered: 'masker of kap met aangedreven lucht',
      other: '………………………………',
    },
    blank: 'Maatregelen: …………………………………………………………',
    hygiene: 'Hygiëne',
    hygieneRules: [
      'Eet, drink en rook niet in de zone waar dit werk gebeurt, ook als je geen stof ziet.',
      'Was handen en gezicht voor je eet en voor je vertrekt.',
      'Neem stoffige werkkleding niet mee naar huis en klop ze niet uit.',
    ],
    protection: 'Bescherming en kleding',
    protectionRules: [
      'Een masker beschermt alleen als het goed aansluit en het filter op tijd wordt vervangen.',
      'Draag de werkkleding die je krijgt. Meld het als iets stuk of op is.',
    ],
    incident: 'Als er iets misgaat',
    incidentRules: [
      'Afzuiging of water stuk, of plots veel stof of uitlaatgas: stop, verlaat de zone, waarschuw de anderen en je leidinggevende.',
      'Hoest je lang of krijg je moeilijk adem: je mag zelf naar de arbeidsarts gaan.',
    ],
    received: 'Naam, datum en handtekening voor ontvangst:',
  },
  fr: {
    title: 'Note sur les poussières dangereuses au travail',
    names: {
      quartz: 'Poussière de quartz du béton, de la pierre, de la brique ou du carrelage',
      hardwood: 'Poussière de bois dur',
      diesel: 'Gaz d’échappement de moteurs diesel',
    },
    health: 'Pourquoi c’est dangereux',
    risk: {
      quartz:
        'La fine poussière de quartz peut provoquer la silicose, une maladie pulmonaire chronique et le cancer du poumon.',
      hardwood:
        'La poussière de bois dur peut provoquer le cancer du nez et des sinus, ainsi que l’asthme.',
      diesel: 'Les gaz d’échappement de moteurs diesel peuvent provoquer le cancer du poumon.',
    },
    smoking:
      'La maladie n’apparaît souvent que des années plus tard. Fumer augmente le risque pour les poumons.',
    measures: 'Ce que nous faisons pour éviter la poussière',
    water: 'Travaillez à l’eau : de l’eau sur la lame, le disque ou la mèche.',
    extraction: 'Utilisez l’aspiration sur l’outil ou là où la poussière se forme.',
    vacuum:
      'Aspirez la poussière avec l’aspirateur de chantier. Ne balayez pas à sec et ne soufflez pas à l’air comprimé.',
    mask: 'Portez ce masque :',
    masks: {
      ffp2: 'FFP2',
      ffp3: 'FFP3',
      'half-mask': 'demi-masque avec filtre P3',
      powered: 'masque ou cagoule à ventilation assistée',
      other: '………………………………',
    },
    blank: 'Mesures : …………………………………………………………',
    hygiene: 'Hygiène',
    hygieneRules: [
      'Ne mangez pas, ne buvez pas et ne fumez pas dans la zone où ce travail se fait, même si vous ne voyez pas de poussière.',
      'Lavez-vous les mains et le visage avant de manger et avant de partir.',
      'N’emportez pas les vêtements de travail poussiéreux chez vous et ne les secouez pas.',
    ],
    protection: 'Protection et vêtements',
    protectionRules: [
      'Un masque ne protège que s’il est bien ajusté et si le filtre est remplacé à temps.',
      'Portez les vêtements de travail reçus. Signalez ce qui est abîmé ou épuisé.',
    ],
    incident: 'Si quelque chose se passe mal',
    incidentRules: [
      'Aspiration ou eau en panne, ou soudain beaucoup de poussière ou de gaz d’échappement : arrêtez, quittez la zone, prévenez les autres et votre responsable.',
      'Si vous toussez longtemps ou respirez mal, vous pouvez vous adresser vous-même au médecin du travail.',
    ],
    received: 'Nom, date et signature pour réception :',
  },
  en: {
    title: 'Note about dangerous dust at work',
    names: {
      quartz: 'Quartz dust from concrete, stone, brick or tiles',
      hardwood: 'Hardwood dust',
      diesel: 'Diesel engine exhaust',
    },
    health: 'Why it is dangerous',
    risk: {
      quartz: 'Fine quartz dust can cause silicosis, chronic lung disease and lung cancer.',
      hardwood: 'Hardwood dust can cause cancer of the nose and sinuses, and asthma.',
      diesel: 'Diesel engine exhaust can cause lung cancer.',
    },
    smoking:
      'The illness often comes only years later. Smoking makes the risk for the lungs higher.',
    measures: 'What we do to avoid dust',
    water: 'Work wet: water on the blade, the disc or the drill.',
    extraction: 'Use the extraction on the tool or where the dust is made.',
    vacuum:
      'Take dust away with the construction vacuum cleaner. Do not sweep dry or blow with compressed air.',
    mask: 'Wear this mask:',
    masks: {
      ffp2: 'FFP2',
      ffp3: 'FFP3',
      'half-mask': 'half mask with P3 filter',
      powered: 'powered-air mask or hood',
      other: '………………………………',
    },
    blank: 'Measures: …………………………………………………………',
    hygiene: 'Hygiene',
    hygieneRules: [
      'Do not eat, drink or smoke in the zone where this work is done, even if you see no dust.',
      'Wash your hands and face before you eat and before you leave.',
      'Do not take dusty work clothes home and do not shake them out.',
    ],
    protection: 'Protection and clothing',
    protectionRules: [
      'A mask protects only when it fits well and the filter is replaced in time.',
      'Wear the work clothes you are given. Report anything broken or used up.',
    ],
    incident: 'When something goes wrong',
    incidentRules: [
      'Extraction or water broken, or suddenly a lot of dust or exhaust: stop, leave the area, warn the others and your supervisor.',
      'If you cough for long or breathe with difficulty, you may go to the occupational physician yourself.',
    ],
    received: 'Name, date and signature for receipt:',
  },
};

/** What the company does about one kind of dust, as the note says it; only what is ticked "yes". */
export function dustMeasures(kind: DustKind, language: NoteLanguage): string[] {
  const text = DUST_NOTE[language];
  const lines = [
    ...(kind.water === 'yes' ? [text.water] : []),
    ...(kind.extraction === 'yes' ? [text.extraction] : []),
    ...(kind.vacuum === 'yes' ? [text.vacuum] : []),
    ...(kind.mask === null ? [] : [`${text.mask} ${text.masks[kind.mask]}`]),
  ];
  return lines.length === 0 ? [text.blank] : lines;
}

/** The latest instruction of a worker up to a day; null when none is recorded. */
export const lastInstruction = (
  records: readonly {
    readonly workerId: string;
    readonly kind: string;
    readonly obtainedOn: string;
    readonly withdrawnOn?: string | null;
  }[],
  workerId: string,
): string | null =>
  records
    .filter(
      (record) =>
        record.workerId === workerId &&
        record.kind === 'dust-instruction' &&
        (record.withdrawnOn ?? null) === null,
    )
    .map(({ obtainedOn }) => obtainedOn)
    .sort()
    .at(-1) ?? null;
