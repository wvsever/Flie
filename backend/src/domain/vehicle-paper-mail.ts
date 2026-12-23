/**
 * The e-mail that reminds the office of a vehicle paper ending soon (BC45, ADR 0049 amendment of
 * 7 December 2026), in the company's language. It repeats what the office typed from the paper:
 * the vehicle's name, the kind of paper, its reference and category if typed, and its last day.
 * Never the plate, who holds the vehicle or anything else about a person. It says that Flie
 * decides nothing: not which inspection interval applies, nor whether the paper is still valid.
 * Pure functions, no I/O.
 */
import type { MailLanguage } from './signature-mail';
import type { TransportCategory, VehiclePaperKind } from './vehicle-papers';

const KINDS: Readonly<Record<MailLanguage, Readonly<Record<VehiclePaperKind, string>>>> = {
  en: {
    'inspection-certificate': 'Inspection certificate',
    'exceptional-transport': 'Exceptional-transport authorisation',
  },
  nl: {
    'inspection-certificate': 'Keuringsbewijs',
    'exceptional-transport': 'Vergunning voor uitzonderlijk vervoer',
  },
  fr: {
    'inspection-certificate': 'Certificat de contrôle technique',
    'exceptional-transport': 'Autorisation de transport exceptionnel',
  },
};

const WORDS: Readonly<
  Record<
    MailLanguage,
    {
      subject: (company: string, name: string, vehicle: string, date: string) => string;
      intro: (company: string) => string;
      ends: (name: string, vehicle: string, date: string) => string;
      category: (category: number) => string;
      reference: string;
      next: string;
      advice: string;
      why: string;
      locale: string;
    }
  >
> = {
  en: {
    subject: (company, name, vehicle, date) => `${company}: ${name} of ${vehicle} ends on ${date}`,
    intro: (company) => `A reminder from Flie for the office of ${company}.`,
    ends: (name, vehicle, date) => `The ${name.toLowerCase()} of ${vehicle} ends on ${date}.`,
    category: (category) => `Category: ${String(category)}`,
    reference: 'Reference',
    next: 'No later paper of the same kind is recorded for this vehicle. If it is still to be used after this day, you may want to renew the paper and record its new end date on Vehicles in Flie.',
    advice:
      'Advice only. Flie repeats the date the office typed from the paper: it works out no inspection interval or validity, and does not know whether the paper is still valid with the inspection station or road authority. Nothing blocks a trip.',
    why: 'You receive this because an administrator turned on vehicle paper reminders by e-mail under Settings → Reminders by e-mail.',
    locale: 'en-GB',
  },
  nl: {
    subject: (company, name, vehicle, date) =>
      `${company}: ${name} van ${vehicle} loopt af op ${date}`,
    intro: (company) => `Een herinnering van Flie voor het kantoor van ${company}.`,
    ends: (name, vehicle, date) => `${name} van ${vehicle} loopt af op ${date}.`,
    category: (category) => `Categorie: ${String(category)}`,
    reference: 'Referentie',
    next: 'Voor dit voertuig is geen later document van dezelfde soort geregistreerd. Wordt het na deze dag nog gebruikt, dan kunt u het document laten vernieuwen en de nieuwe einddatum registreren onder Voertuigen in Flie.',
    advice:
      'Alleen advies. Flie herhaalt de datum die het kantoor van het document overtypte: het berekent geen keuringstermijn of geldigheid, en weet niet of het document nog geldig is bij het keuringsstation of de wegbeheerder. Niets blokkeert een rit.',
    why: 'U krijgt dit omdat een beheerder herinneringen voor voertuigdocumenten per e-mail aanzette onder Instellingen → Herinneringen per e-mail.',
    locale: 'nl-BE',
  },
  fr: {
    subject: (company, name, vehicle, date) =>
      `${company} : ${name} de ${vehicle} se termine le ${date}`,
    intro: (company) => `Un rappel de Flie pour le bureau de ${company}.`,
    ends: (name, vehicle, date) => `${name} de ${vehicle} se termine le ${date}.`,
    category: (category) => `Catégorie : ${String(category)}`,
    reference: 'Référence',
    next: 'Aucun document ultérieur du même type n’est enregistré pour ce véhicule. S’il doit encore servir après ce jour, vous pouvez faire renouveler le document et enregistrer sa nouvelle date de fin sous Véhicules dans Flie.',
    advice:
      'Simple conseil. Flie reprend la date que le bureau a recopiée du document : il ne calcule aucun délai de contrôle ni aucune validité, et ne sait pas si le document est encore valable auprès de la station de contrôle ou du gestionnaire de voirie. Rien ne bloque un trajet.',
    why: 'Vous recevez ce message parce qu’un administrateur a activé les rappels de documents de véhicule par e-mail sous Paramètres → Rappels par e-mail.',
    locale: 'fr-BE',
  },
};

export interface VehiclePaperReminderMail {
  readonly language: MailLanguage;
  readonly company: string;
  /** The vehicle's name as the office typed it; never its plate or who holds it. */
  readonly vehicle: string;
  readonly kind: VehiclePaperKind;
  readonly reference: string | null;
  readonly category: TransportCategory | null;
  readonly validUntil: string;
}

/** The subject and plain text of one vehicle paper's reminder. */
export function composeVehiclePaperReminder(mail: VehiclePaperReminderMail): {
  subject: string;
  text: string;
} {
  const w = WORDS[mail.language];
  const format = new Intl.DateTimeFormat(w.locale, { dateStyle: 'long', timeZone: 'UTC' });
  const until = format.format(new Date(`${mail.validUntil}T12:00:00Z`));
  const name = KINDS[mail.language][mail.kind];
  const lines = [
    w.intro(mail.company),
    '',
    w.ends(name, mail.vehicle, until),
    ...(mail.reference === null ? [] : [`${w.reference}: ${mail.reference}`]),
    ...(mail.category === null ? [] : [w.category(mail.category)]),
    '',
    w.next,
    '',
    w.advice,
    '',
    w.why,
  ];
  return { subject: w.subject(mail.company, name, mail.vehicle, until), text: lines.join('\n') };
}
