/**
 * The e-mail that reminds the office of a site permit ending soon (BC16, ADR 0052), in the
 * company's language. It repeats what the office recorded and says that Flie decides nothing:
 * not whether a permit is needed, nor whether this one is still valid with the authority. Pure
 * functions, no I/O.
 */
import type { MailLanguage } from './signature-mail';
import type { SitePermitKind } from './site-permits';

const KINDS: Readonly<Record<MailLanguage, Readonly<Record<SitePermitKind, string>>>> = {
  en: {
    container: 'Container on the public road',
    scaffold: 'Scaffold on the public road',
    crane: 'Crane or lift on the public road',
    'parking-ban': 'Parking ban',
    'road-closure': 'Road closure',
    signalling: 'Signalling authorisation',
    other: 'Other permit',
  },
  nl: {
    container: 'Container op de openbare weg',
    scaffold: 'Stelling op de openbare weg',
    crane: 'Kraan of lift op de openbare weg',
    'parking-ban': 'Parkeerverbod',
    'road-closure': 'Afsluiting van de weg',
    signalling: 'Signalisatievergunning',
    other: 'Andere vergunning',
  },
  fr: {
    container: 'Conteneur sur la voie publique',
    scaffold: 'Échafaudage sur la voie publique',
    crane: 'Grue ou élévateur sur la voie publique',
    'parking-ban': 'Interdiction de stationner',
    'road-closure': 'Fermeture de voirie',
    signalling: 'Autorisation de signalisation',
    other: 'Autre autorisation',
  },
};

const WORDS: Readonly<
  Record<
    MailLanguage,
    {
      subject: (company: string, name: string, site: string, date: string) => string;
      intro: (company: string) => string;
      ends: (name: string, site: string, date: string) => string;
      reference: string;
      valid: (from: string, until: string) => string;
      next: string;
      advice: string;
      why: string;
      locale: string;
    }
  >
> = {
  en: {
    subject: (company, name, site, date) => `${company}: "${name}" at ${site} ends on ${date}`,
    intro: (company) => `A reminder from Flie for the office of ${company}.`,
    ends: (name, site, date) => `"${name}" at ${site} ends on ${date}.`,
    reference: 'Reference',
    valid: (from, until) => `Recorded as valid from ${from} to ${until}.`,
    next: 'No later permit of the same kind is recorded for this site. If work there goes on after this day, you may want to check with the municipality or road authority, and record an extension or a new permit in Flie.',
    advice:
      'Advice only. Flie repeats what the office recorded: it does not know whether a permit is needed, nor whether this one is still valid with the authority.',
    why: 'You receive this because an administrator turned on permit reminders by e-mail under Settings → Permit reminders.',
    locale: 'en-GB',
  },
  nl: {
    subject: (company, name, site, date) => `${company}: "${name}" op ${site} loopt af op ${date}`,
    intro: (company) => `Een herinnering van Flie voor het kantoor van ${company}.`,
    ends: (name, site, date) => `"${name}" op ${site} loopt af op ${date}.`,
    reference: 'Referentie',
    valid: (from, until) => `Geregistreerd als geldig van ${from} tot ${until}.`,
    next: 'Voor deze werf is geen latere vergunning van dezelfde soort geregistreerd. Loopt het werk daar na deze dag door, dan kunt u bij de gemeente of de wegbeheerder nagaan wat nodig is, en een verlenging of een nieuwe vergunning in Flie registreren.',
    advice:
      'Alleen advies. Flie herhaalt wat het kantoor registreerde: het weet niet of een vergunning nodig is, en ook niet of deze nog geldig is bij de overheid.',
    why: 'U krijgt dit omdat een beheerder herinneringen voor vergunningen per e-mail aanzette onder Instellingen → Herinneringen voor vergunningen.',
    locale: 'nl-BE',
  },
  fr: {
    subject: (company, name, site, date) =>
      `${company} : « ${name} » sur ${site} se termine le ${date}`,
    intro: (company) => `Un rappel de Flie pour le bureau de ${company}.`,
    ends: (name, site, date) => `« ${name} » sur ${site} se termine le ${date}.`,
    reference: 'Référence',
    valid: (from, until) => `Enregistrée comme valable du ${from} au ${until}.`,
    next: 'Aucune autorisation ultérieure du même type n’est enregistrée pour ce chantier. Si les travaux s’y poursuivent après ce jour, vous pouvez vérifier auprès de la commune ou du gestionnaire de voirie, et enregistrer une prolongation ou une nouvelle autorisation dans Flie.',
    advice:
      'Simple conseil. Flie reprend ce que le bureau a enregistré : il ne sait pas si une autorisation est nécessaire, ni si celle-ci est encore valable auprès de l’autorité.',
    why: 'Vous recevez ce message parce qu’un administrateur a activé les rappels d’autorisations par e-mail sous Paramètres → Rappels d’autorisations.',
    locale: 'fr-BE',
  },
};

export interface PermitReminderMail {
  readonly language: MailLanguage;
  readonly company: string;
  readonly site: string;
  readonly kind: SitePermitKind;
  /** The name of another kind of permit. */
  readonly label: string | null;
  readonly reference: string | null;
  readonly validFrom: string;
  readonly validUntil: string;
}

/** The subject and plain text of one permit's reminder. */
export function composePermitReminder(mail: PermitReminderMail): {
  subject: string;
  text: string;
} {
  const w = WORDS[mail.language];
  const format = new Intl.DateTimeFormat(w.locale, { dateStyle: 'long', timeZone: 'UTC' });
  const day = (date: string): string => format.format(new Date(`${date}T12:00:00Z`));
  const name =
    mail.kind === 'other' && mail.label !== null ? mail.label : KINDS[mail.language][mail.kind];
  const until = day(mail.validUntil);
  const lines = [
    w.intro(mail.company),
    '',
    w.ends(name, mail.site, until),
    ...(mail.reference === null ? [] : [`${w.reference}: ${mail.reference}`]),
    w.valid(day(mail.validFrom), until),
    '',
    w.next,
    '',
    w.advice,
    '',
    w.why,
  ];
  return { subject: w.subject(mail.company, name, mail.site, until), text: lines.join('\n') };
}

/** The address in a sender such as "Office <office@example.invalid>", or the sender itself. */
export function mailboxOf(sender: string): string {
  const match = /<([^<>\s]+@[^<>\s]+)>\s*$/.exec(sender);
  return (match?.[1] ?? sender).trim();
}
