/**
 * The e-mail that carries a customer's copy of a signed work order (ADR 0028), in the language
 * the sender's page uses. Built from the snapshot that was signed, so it says what was signed.
 * Pure functions, no I/O.
 */
export type MailLanguage = 'en' | 'nl' | 'fr';

const UNITS: Readonly<Record<MailLanguage, Readonly<Record<string, string>>>> = {
  en: {
    piece: 'pieces',
    metre: 'm',
    'square-metre': 'm²',
    'cubic-metre': 'm³',
    kilogram: 'kg',
    tonne: 't',
    litre: 'l',
    bag: 'bags',
    roll: 'rolls',
    box: 'boxes',
    pack: 'packs',
  },
  nl: {
    piece: 'stuks',
    metre: 'm',
    'square-metre': 'm²',
    'cubic-metre': 'm³',
    kilogram: 'kg',
    tonne: 't',
    litre: 'l',
    bag: 'zakken',
    roll: 'rollen',
    box: 'dozen',
    pack: 'pakken',
  },
  fr: {
    piece: 'pièces',
    metre: 'm',
    'square-metre': 'm²',
    'cubic-metre': 'm³',
    kilogram: 'kg',
    tonne: 't',
    litre: 'l',
    bag: 'sacs',
    roll: 'rouleaux',
    box: 'boîtes',
    pack: 'paquets',
  },
};

const WORDS: Readonly<
  Record<
    MailLanguage,
    {
      subject: (company: string, title: string) => string;
      intro: (name: string) => string;
      note: string;
      material: string;
      confirmed: string;
      signed: (name: string, when: string) => string;
      version: (version: number) => string;
      digest: string;
      noLegal: string;
      attachment: string;
      locale: string;
    }
  >
> = {
  en: {
    subject: (company, title) => `${company}: your signed copy of "${title}"`,
    intro: (name) => `Dear ${name},\n\nHere is your copy of the work you signed.`,
    note: 'Note',
    material: 'Material used',
    confirmed: 'Confirmed: "I confirm this work was completed as described."',
    signed: (name, when) => `Signed by ${name} on ${when}.`,
    version: (version) => `Work order version ${String(version)}.`,
    digest: 'Fingerprint of what was signed (SHA-256)',
    noLegal:
      'A record of your confirmation, kept with the work order. It makes no claim about its legal effect.',
    attachment: 'Your signature is attached as an image.',
    locale: 'en-GB',
  },
  nl: {
    subject: (company, title) => `${company}: uw getekende kopie van "${title}"`,
    intro: (name) => `Beste ${name},\n\nHierbij uw kopie van het werk dat u getekend hebt.`,
    note: 'Opmerking',
    material: 'Gebruikt materiaal',
    confirmed: 'Bevestigd: "Ik bevestig dat dit werk is uitgevoerd zoals beschreven."',
    signed: (name, when) => `Getekend door ${name} op ${when}.`,
    version: (version) => `Versie ${String(version)} van de werkopdracht.`,
    digest: 'Vingerafdruk van wat getekend is (SHA-256)',
    noLegal:
      'Een bewijs van uw bevestiging, bewaard bij de werkopdracht. Er wordt niets gezegd over de juridische waarde.',
    attachment: 'Uw handtekening zit als afbeelding in de bijlage.',
    locale: 'nl-BE',
  },
  fr: {
    subject: (company, title) => `${company} : votre copie signée de « ${title} »`,
    intro: (name) => `Bonjour ${name},\n\nVoici votre copie du travail que vous avez signé.`,
    note: 'Remarque',
    material: 'Matériel utilisé',
    confirmed: 'Confirmé : « Je confirme que ce travail a été réalisé comme décrit. »',
    signed: (name, when) => `Signé par ${name} le ${when}.`,
    version: (version) => `Version ${String(version)} de l’ordre de travail.`,
    digest: 'Empreinte de ce qui a été signé (SHA-256)',
    noLegal:
      'Une trace de votre confirmation, conservée avec l’ordre de travail. Rien n’est affirmé sur sa valeur juridique.',
    attachment: 'Votre signature est jointe en image.',
    locale: 'fr-BE',
  },
};

export function mailLanguage(raw: unknown): MailLanguage {
  return raw === 'nl' || raw === 'fr' ? raw : 'en';
}

export interface CopyMail {
  readonly language: MailLanguage;
  readonly company: string;
  readonly timeZone: string;
  readonly worksite: string;
  readonly title: string;
  readonly description: string;
  readonly completionNote: string | null;
  readonly materials: readonly { item: string; unit: string; quantityThousandths: number }[];
  readonly signerName: string;
  readonly signedAt: string;
  readonly version: number;
  readonly digest: string;
  readonly hasDrawing: boolean;
}

/** The subject and plain text of the customer's copy. */
export function composeCopyMail(mail: CopyMail): { subject: string; text: string } {
  const w = WORDS[mail.language];
  const when = new Intl.DateTimeFormat(w.locale, {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: mail.timeZone,
  }).format(new Date(mail.signedAt));
  const number = new Intl.NumberFormat(w.locale, { maximumFractionDigits: 3 });
  const lines = [
    w.intro(mail.signerName),
    '',
    `${mail.title} · ${mail.worksite}`,
    ...(mail.description === '' ? [] : [mail.description]),
    ...(mail.completionNote === null ? [] : [`${w.note}: ${mail.completionNote}`]),
    ...(mail.materials.length === 0
      ? []
      : [
          '',
          `${w.material}:`,
          ...mail.materials.map(
            (m) =>
              `- ${number.format(m.quantityThousandths / 1000)} ${UNITS[mail.language][m.unit] ?? m.unit} · ${m.item}`,
          ),
        ]),
    '',
    w.confirmed,
    w.signed(mail.signerName, when),
    w.version(mail.version),
    `${w.digest}: ${mail.digest}`,
    ...(mail.hasDrawing ? [w.attachment] : []),
    '',
    w.noLegal,
    '',
    mail.company,
  ];
  return { subject: w.subject(mail.company, mail.title), text: lines.join('\n') };
}

/** The drawing as a small SVG file, black on white. */
export function drawingSvg(path: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 400" width="1000" height="400"><rect width="1000" height="400" fill="#fff"/><path d="${path}" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/** SVG path data for stored strokes, as the page draws them. */
export function strokePath(strokes: string): string {
  if (strokes === '') return '';
  return strokes
    .split(';')
    .map((stroke) => {
      const [first, ...rest] = stroke.split(' ');
      if (first === undefined) return '';
      const [x, y] = first.split(',');
      return rest.length === 0
        ? `M${x ?? '0'} ${y ?? '0'}h1`
        : `M${x ?? '0'} ${y ?? '0'}${rest.map((p) => `L${p.replace(',', ' ')}`).join('')}`;
    })
    .join('');
}
