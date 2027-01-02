/**
 * The yearly notice about the company doctor (BC110, ADR 0235): what the employer has to tell all
 * workers (Code on well-being at work, arts. I.4-9, I.4-37 and I.4-71/4) above the names and
 * contact details of art. I.2-17, § 2. Translated by AI in the languages of the crew messages.
 * Pure data and functions.
 */
import type { Employer, Worker } from '../api/models';
import type { MessageLanguage } from './crew-messages';

export const CONTACT_KINDS = [
  'adviser',
  'physician',
  'psychosocial',
  'confidential',
  'service',
] as const;
export type ContactKind = (typeof CONTACT_KINDS)[number];

export interface PreventionContact {
  readonly kind: ContactKind;
  readonly name: string;
  readonly phone: string | null;
  readonly email: string | null;
  readonly workerId: string | null;
}
type Stored = PreventionContact & { readonly id: string; readonly version: number };

/** A line of `GET /prevention-notices`. */
export interface PrintedNotice {
  readonly id: string;
  readonly version: number;
  readonly printedOn: string;
  readonly contacts: string;
}

/** The kinds the law always asks for; a confidential person only where there is one. */
export const missingKinds = (contacts: readonly PreventionContact[]): ContactKind[] =>
  CONTACT_KINDS.filter(
    (kind) => kind !== 'confidential' && !contacts.some((contact) => contact.kind === kind),
  );

export const sortedContacts = <T extends PreventionContact>(contacts: readonly T[]): T[] =>
  [...contacts].sort(
    (a, b) =>
      CONTACT_KINDS.indexOf(a.kind) - CONTACT_KINDS.indexOf(b.kind) || a.name.localeCompare(b.name),
  );

/** A check number of the contacts as they stand (FNV-1a over ids and versions); names nobody. */
export function contactsMark(contacts: readonly Pick<Stored, 'id' | 'version'>[]): string {
  let hash = 0x811c9dc5;
  for (const char of contacts
    .map(({ id, version }) => `${id}:${String(version)}`)
    .sort()
    .join('|'))
    hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0;
  return hash.toString(16).padStart(8, '0');
}

/** The same day a year later; 29 February becomes 28 February. */
export function yearLater(day: string): string {
  const next = `${String(Number(day.slice(0, 4)) + 1)}${day.slice(4)}`;
  return next.endsWith('-02-29') ? next.replace(/29$/, '28') : next;
}

/** The company's own workers of today without a login: somebody tells them in person. */
export function tellInPerson(
  workers: readonly Pick<Worker, 'displayName' | 'userId' | 'active' | 'erased' | 'engagements'>[],
  employers: readonly Pick<Employer, 'id' | 'ownCompany'>[],
  today: string,
): string[] {
  const own = new Set(employers.filter(({ ownCompany }) => ownCompany).map(({ id }) => id));
  return workers
    .filter(
      ({ userId, active, erased, engagements }) =>
        userId === null &&
        active &&
        !erased &&
        engagements.some(
          ({ employerId, startsOn, endsOn }) =>
            own.has(employerId) && startsOn <= today && (endsOn === null || endsOn >= today),
        ),
    )
    .map(({ displayName }) => displayName)
    .sort((a, b) => a.localeCompare(b));
}

export interface NoticeText {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly contacts: string;
  readonly kinds: Readonly<Record<ContactKind, string>>;
}

export const NOTICE_TEXT: Readonly<Record<MessageLanguage, NoticeText>> = {
  nl: {
    title: 'Je mag zelf naar de arbeidsarts',
    paragraphs: [
      'Denk je dat een gezondheidsklacht met je werk te maken heeft? Dan mag je zelf een raadpleging vragen aan de preventieadviseur-arbeidsarts. Dat mag ook als je re-integratieplan niet meer past bij je gezondheid. Dat geldt voor iedereen, ook als je geen periodiek onderzoek krijgt. Je eigen arts kan het ook vragen, als jij akkoord gaat.',
      'De arbeidsarts laat je werkgever weten dat je een raadpleging vroeg, tenzij je dat niet wilt.',
      'Ben je arbeidsongeschikt? Dan mag je de arbeidsarts zelf om een bezoek vragen vóór je weer begint, bijvoorbeeld om te bekijken of je werk of werkpost aangepast kan worden. Je werkgever wordt niet verwittigd als je dat niet toestaat en betaalt je verplaatsing. Je werkgever kan de arbeidsarts ook vragen om jou uit te nodigen. Je bent niet verplicht te gaan, maar de arbeidsarts laat je werkgever dan weten dat je niet op de uitnodiging inging.',
    ],
    contacts: 'Bij wie je terechtkunt',
    kinds: {
      adviser: 'Preventieadviseur (veiligheid)',
      physician: 'Preventieadviseur-arbeidsarts',
      psychosocial: 'Preventieadviseur psychosociale aspecten',
      confidential: 'Vertrouwenspersoon',
      service: 'Externe dienst voor preventie en bescherming',
    },
  },
  fr: {
    title: 'Vous pouvez vous adresser vous-même au médecin du travail',
    paragraphs: [
      'Vous pensez qu’un problème de santé est lié à votre travail ? Vous pouvez demander vous-même une consultation au conseiller en prévention-médecin du travail. Vous le pouvez aussi si votre plan de réintégration n’est plus adapté à votre santé. Cela vaut pour tous, même sans examen périodique. Votre propre médecin peut aussi le demander, si vous êtes d’accord.',
      'Le médecin du travail avertit votre employeur que vous avez demandé une consultation, sauf si vous ne le voulez pas.',
      'Vous êtes en incapacité de travail ? Vous pouvez demander vous-même une visite au médecin du travail avant de reprendre, par exemple pour voir si votre travail ou votre poste peut être adapté. Votre employeur n’est pas averti si vous ne l’autorisez pas, et il paie vos frais de déplacement. Votre employeur peut aussi demander au médecin du travail de vous inviter. Vous n’êtes pas obligé d’y aller, mais le médecin du travail informe alors votre employeur que vous n’avez pas donné suite.',
    ],
    contacts: 'À qui vous adresser',
    kinds: {
      adviser: 'Conseiller en prévention (sécurité)',
      physician: 'Conseiller en prévention-médecin du travail',
      psychosocial: 'Conseiller en prévention aspects psychosociaux',
      confidential: 'Personne de confiance',
      service: 'Service externe pour la prévention et la protection',
    },
  },
  de: {
    title: 'Sie dürfen sich selbst an den Arbeitsarzt wenden',
    paragraphs: [
      'Glauben Sie, dass eine Beschwerde mit Ihrer Arbeit zu tun hat? Dann können Sie selbst eine Sprechstunde beim Präventionsberater-Arbeitsarzt verlangen. Das gilt auch, wenn Ihr Wiedereingliederungsplan nicht mehr zu Ihrer Gesundheit passt. Das gilt für alle, auch ohne regelmäßige Untersuchung. Mit Ihrem Einverständnis kann auch Ihr eigener Arzt darum bitten.',
      'Der Arbeitsarzt teilt Ihrem Arbeitgeber mit, dass Sie darum gebeten haben, außer wenn Sie das nicht möchten.',
      'Sind Sie arbeitsunfähig? Dann können Sie den Arbeitsarzt selbst um einen Besuch bitten, bevor Sie wieder anfangen, zum Beispiel um zu prüfen, ob Ihre Arbeit oder Ihr Arbeitsplatz angepasst werden kann. Ihr Arbeitgeber wird nicht informiert, wenn Sie das nicht erlauben, und zahlt Ihre Fahrtkosten. Ihr Arbeitgeber kann den Arbeitsarzt auch bitten, Sie einzuladen. Sie sind nicht verpflichtet hinzugehen, aber der Arbeitsarzt teilt Ihrem Arbeitgeber dann mit, dass Sie der Einladung nicht gefolgt sind.',
    ],
    contacts: 'An wen Sie sich wenden können',
    kinds: {
      adviser: 'Präventionsberater (Sicherheit)',
      physician: 'Präventionsberater-Arbeitsarzt',
      psychosocial: 'Präventionsberater für psychosoziale Aspekte',
      confidential: 'Vertrauensperson',
      service: 'Externer Dienst für Gefahrenverhütung und Schutz',
    },
  },
  en: {
    title: 'You can go to the company doctor yourself',
    paragraphs: [
      'Do you think a health complaint has to do with your work? You can ask the occupational physician for a consultation yourself. You can also do so if your re-integration plan no longer suits your health. This is for everybody, also without a periodic examination. Your own doctor can ask for it too, if you agree.',
      'The occupational physician tells your employer that you asked for a consultation, unless you do not want that.',
      'Are you unfit for work? You can ask the occupational physician yourself for a visit before you start again, for example to see whether your work or workstation can be adapted. Your employer is not told if you do not allow it, and pays your travel. Your employer can also ask the occupational physician to invite you. You do not have to go, but the physician then tells your employer that you did not accept.',
    ],
    contacts: 'Whom you can turn to',
    kinds: {
      adviser: 'Prevention adviser (safety)',
      physician: 'Occupational physician',
      psychosocial: 'Prevention adviser for psychosocial aspects',
      confidential: 'Confidential person',
      service: 'External service for prevention and protection',
    },
  },
  pl: {
    title: 'Możesz sam zgłosić się do lekarza medycyny pracy',
    paragraphs: [
      'Uważasz, że dolegliwość zdrowotna ma związek z pracą? Możesz sam poprosić o konsultację u lekarza medycyny pracy. Możesz to zrobić także wtedy, gdy Twój plan reintegracji nie odpowiada już Twojemu stanowi zdrowia. Dotyczy to wszystkich, także osób bez badań okresowych. Za Twoją zgodą może o nią poprosić również Twój lekarz.',
      'Lekarz medycyny pracy informuje pracodawcę, że poprosiłeś o konsultację, chyba że się na to nie zgadzasz.',
      'Jesteś niezdolny do pracy? Możesz sam poprosić lekarza medycyny pracy o wizytę przed powrotem, na przykład aby sprawdzić, czy można dostosować pracę lub stanowisko. Pracodawca nie zostanie poinformowany bez Twojej zgody i pokrywa koszty dojazdu. Pracodawca może też poprosić lekarza medycyny pracy, aby Cię zaprosił. Nie masz obowiązku przyjść, ale lekarz poinformuje wtedy pracodawcę, że nie skorzystałeś z zaproszenia.',
    ],
    contacts: 'Do kogo możesz się zwrócić',
    kinds: {
      adviser: 'Doradca ds. prewencji (bezpieczeństwo)',
      physician: 'Lekarz medycyny pracy',
      psychosocial: 'Doradca ds. prewencji w zakresie zagrożeń psychospołecznych',
      confidential: 'Osoba zaufania',
      service: 'Zewnętrzna służba prewencji i ochrony',
    },
  },
  ro: {
    title: 'Poți merge singur la medicul de medicina muncii',
    paragraphs: [
      'Crezi că o problemă de sănătate are legătură cu munca ta? Poți cere chiar tu o consultație la medicul de medicina muncii. Poți face asta și dacă planul tău de reintegrare nu se mai potrivește cu starea ta de sănătate. Este valabil pentru toți, chiar și fără control periodic. Și medicul tău o poate cere, dacă ești de acord.',
      'Medicul de medicina muncii îi spune angajatorului că ai cerut o consultație, în afară de cazul în care nu dorești acest lucru.',
      'Ești în incapacitate de muncă? Poți cere chiar tu medicului de medicina muncii o vizită înainte de a reîncepe lucrul, de exemplu pentru a vedea dacă munca sau postul tău poate fi adaptat. Angajatorul nu este anunțat dacă nu ești de acord și îți plătește deplasarea. Angajatorul îi poate cere și el medicului de medicina muncii să te invite. Nu ești obligat să mergi, dar medicul îi spune atunci angajatorului că nu ai dat curs invitației.',
    ],
    contacts: 'Cui te poți adresa',
    kinds: {
      adviser: 'Consilier de prevenire (securitate)',
      physician: 'Medic de medicina muncii',
      psychosocial: 'Consilier de prevenire pentru aspecte psihosociale',
      confidential: 'Persoană de încredere',
      service: 'Serviciu extern de prevenire și protecție',
    },
  },
  pt: {
    title: 'Pode ir por sua iniciativa ao médico do trabalho',
    paragraphs: [
      'Acha que um problema de saúde tem a ver com o seu trabalho? Pode pedir você mesmo uma consulta ao médico do trabalho. Também o pode fazer se o seu plano de reintegração já não for adequado à sua saúde. Isto é para todos, mesmo sem exame periódico. O seu próprio médico também a pode pedir, se concordar.',
      'O médico do trabalho informa o empregador de que pediu uma consulta, exceto se não quiser.',
      'Está incapacitado para o trabalho? Pode pedir você mesmo uma visita ao médico do trabalho antes de recomeçar, por exemplo para ver se o trabalho ou o posto pode ser adaptado. O empregador não é informado se não autorizar, e paga a sua deslocação. O empregador também pode pedir ao médico do trabalho que o convide. Não é obrigado a ir, mas o médico informa então o empregador de que não aceitou o convite.',
    ],
    contacts: 'A quem se pode dirigir',
    kinds: {
      adviser: 'Conselheiro de prevenção (segurança)',
      physician: 'Médico do trabalho',
      psychosocial: 'Conselheiro de prevenção para aspetos psicossociais',
      confidential: 'Pessoa de confiança',
      service: 'Serviço externo de prevenção e proteção',
    },
  },
  es: {
    title: 'Puedes acudir por tu cuenta al médico del trabajo',
    paragraphs: [
      '¿Crees que un problema de salud tiene que ver con tu trabajo? Puedes pedir tú mismo una consulta al médico del trabajo. También puedes hacerlo si tu plan de reintegración ya no se ajusta a tu salud. Vale para todos, también sin examen periódico. Tu propio médico también puede pedirla, si estás de acuerdo.',
      'El médico del trabajo comunica a tu empresa que has pedido una consulta, salvo que no quieras.',
      '¿Estás de baja? Puedes pedir tú mismo una visita al médico del trabajo antes de volver, por ejemplo para ver si se puede adaptar tu trabajo o tu puesto. No se informa a tu empresa si no lo permites, y ella paga tu desplazamiento. Tu empresa también puede pedir al médico del trabajo que te invite. No estás obligado a ir, pero el médico comunica entonces a tu empresa que no aceptaste la invitación.',
    ],
    contacts: 'A quién puedes acudir',
    kinds: {
      adviser: 'Asesor de prevención (seguridad)',
      physician: 'Médico del trabajo',
      psychosocial: 'Asesor de prevención de aspectos psicosociales',
      confidential: 'Persona de confianza',
      service: 'Servicio externo de prevención y protección',
    },
  },
  it: {
    title: 'Puoi rivolgerti direttamente al medico del lavoro',
    paragraphs: [
      'Pensi che un disturbo di salute dipenda dal tuo lavoro? Puoi chiedere tu stesso una visita al medico del lavoro. Puoi farlo anche se il tuo piano di reinserimento non è più adatto alla tua salute. Vale per tutti, anche senza visita periodica. Può chiederla anche il tuo medico, se sei d’accordo.',
      'Il medico del lavoro informa il datore di lavoro che hai chiesto una visita, a meno che tu non voglia.',
      'Sei inabile al lavoro? Puoi chiedere tu stesso al medico del lavoro una visita prima di riprendere, per esempio per vedere se il tuo lavoro o il tuo posto può essere adattato. Il datore di lavoro non viene informato se non lo permetti, e paga il tuo viaggio. Anche il datore di lavoro può chiedere al medico del lavoro di invitarti. Non sei obbligato ad andare, ma il medico informa allora il datore di lavoro che non hai accettato l’invito.',
    ],
    contacts: 'A chi puoi rivolgerti',
    kinds: {
      adviser: 'Consulente per la prevenzione (sicurezza)',
      physician: 'Medico del lavoro',
      psychosocial: 'Consulente per la prevenzione degli aspetti psicosociali',
      confidential: 'Persona di fiducia',
      service: 'Servizio esterno di prevenzione e protezione',
    },
  },
  bg: {
    title: 'Можете сами да се обърнете към лекаря по трудова медицина',
    paragraphs: [
      'Мислите, че здравословен проблем е свързан с работата Ви? Можете сами да поискате консултация с лекаря по трудова медицина. Можете да го направите и ако планът Ви за реинтеграция вече не отговаря на здравето Ви. Това важи за всички, дори без периодичен преглед. Вашият лекар също може да я поиска, ако сте съгласни.',
      'Лекарят по трудова медицина уведомява работодателя, че сте поискали консултация, освен ако не желаете това.',
      'В болничен сте? Можете сами да поискате от лекаря по трудова медицина посещение, преди да започнете отново, например за да се види дали работата или работното Ви място може да се приспособи. Работодателят не се уведомява, ако не разрешите, и плаща пътуването Ви. Работодателят също може да поиска от лекаря по трудова медицина да Ви покани. Не сте длъжни да отидете, но тогава лекарят съобщава на работодателя, че не сте приели поканата.',
    ],
    contacts: 'Към кого можете да се обърнете',
    kinds: {
      adviser: 'Съветник по превенция (безопасност)',
      physician: 'Лекар по трудова медицина',
      psychosocial: 'Съветник по превенция за психосоциални аспекти',
      confidential: 'Доверено лице',
      service: 'Външна служба за превенция и защита',
    },
  },
  tr: {
    title: 'İşyeri hekimine kendiniz başvurabilirsiniz',
    paragraphs: [
      'Bir sağlık şikâyetinizin işinizle ilgili olduğunu mu düşünüyorsunuz? İşyeri hekiminden kendiniz bir görüşme isteyebilirsiniz. Yeniden işe uyum planınız artık sağlığınıza uygun değilse de bunu isteyebilirsiniz. Bu, düzenli muayenesi olmayanlar dahil herkes için geçerlidir. Kabul ederseniz kendi doktorunuz da isteyebilir.',
      'İşyeri hekimi, görüşme istediğinizi işvereninize bildirir; istemezseniz bildirmez.',
      'İş göremez durumda mısınız? Yeniden başlamadan önce işyeri hekiminden kendiniz bir görüşme isteyebilirsiniz; örneğin işinizin ya da iş yerinizin uyarlanıp uyarlanamayacağına bakmak için. İzin vermezseniz işvereninize haber verilmez; yol giderinizi işveren öder. İşvereniniz de işyeri hekiminden sizi davet etmesini isteyebilir. Gitmek zorunda değilsiniz, ancak hekim o zaman daveti kabul etmediğinizi işvereninize bildirir.',
    ],
    contacts: 'Kime başvurabilirsiniz',
    kinds: {
      adviser: 'Önleme danışmanı (güvenlik)',
      physician: 'İşyeri hekimi',
      psychosocial: 'Psikososyal konular için önleme danışmanı',
      confidential: 'Güvenilen kişi',
      service: 'Dış önleme ve koruma hizmeti',
    },
  },
  uk: {
    title: 'Ви можете самі звернутися до лікаря з медицини праці',
    paragraphs: [
      'Вважаєте, що скарга на здоров’я пов’язана з роботою? Ви можете самі попросити про консультацію в лікаря з медицини праці. Це можна зробити й тоді, коли ваш план реінтеграції більше не відповідає стану вашого здоров’я. Це стосується всіх, навіть без періодичного огляду. За вашою згодою про неї може попросити й ваш лікар.',
      'Лікар з медицини праці повідомляє роботодавцю, що ви просили про консультацію, якщо ви не проти.',
      'Ви непрацездатні? Ви можете самі попросити лікаря з медицини праці про візит, перш ніж повернутися, наприклад, щоб з’ясувати, чи можна пристосувати вашу роботу або робоче місце. Роботодавця не повідомляють, якщо ви цього не дозволяєте, і він оплачує вашу дорогу. Роботодавець також може попросити лікаря з медицини праці запросити вас. Ви не зобов’язані йти, але тоді лікар повідомить роботодавцю, що ви не прийняли запрошення.',
    ],
    contacts: 'До кого можна звернутися',
    kinds: {
      adviser: 'Радник із запобігання (безпека)',
      physician: 'Лікар з медицини праці',
      psychosocial: 'Радник із запобігання з психосоціальних питань',
      confidential: 'Довірена особа',
      service: 'Зовнішня служба запобігання та захисту',
    },
  },
};

/** Where the contacts are, for a message: it holds no names, because those are kept encrypted. */
const ON_THE_SHEET: Readonly<Record<MessageLanguage, string>> = {
  nl: 'De namen en telefoonnummers staan op het blad dat bij het werk uithangt.',
  fr: 'Les noms et numéros de téléphone figurent sur la feuille affichée au travail.',
  de: 'Die Namen und Telefonnummern stehen auf dem Blatt, das bei der Arbeit aushängt.',
  en: 'The names and phone numbers are on the sheet hung up at work.',
  pl: 'Nazwiska i numery telefonów są na kartce wywieszonej w miejscu pracy.',
  ro: 'Numele și numerele de telefon sunt pe foaia afișată la locul de muncă.',
  pt: 'Os nomes e números de telefone estão na folha afixada no local de trabalho.',
  es: 'Los nombres y teléfonos están en la hoja colgada en el trabajo.',
  it: 'I nomi e i numeri di telefono sono sul foglio affisso al lavoro.',
  bg: 'Имената и телефонните номера са на листа, окачен на работното място.',
  tr: 'İsimler ve telefon numaraları iş yerinde asılı kâğıtta yazılıdır.',
  uk: 'Імена та номери телефонів є на аркуші, вивішеному на роботі.',
};

/** The once-a-year reminder (art. I.4-9), or the visit before starting again (art. I.4-71/4). */
export const NOTICE_MESSAGES = ['yearly', 'return'] as const;
export type NoticeMessage = (typeof NOTICE_MESSAGES)[number];

/** The sheet's text as a crew message: too long for one, so in two parts. */
export function noticeMessage(part: NoticeMessage, language: MessageLanguage): string {
  const { title, paragraphs } = NOTICE_TEXT[language];
  return [
    ...(part === 'yearly' ? [`${title}.`, ...paragraphs.slice(0, 2)] : paragraphs.slice(2)),
    ON_THE_SHEET[language],
  ].join('\n\n');
}
