import type { CoreMessages } from './messages';

/** French messages, loaded on demand. Needs review by a native speaker. */
export const fr: CoreMessages = {
  'app.name': 'Flie',
  'app.skip': 'Aller au contenu',
  'app.devBuild': 'Version de développement avec des données fictives uniquement.',
  'nav.today': "Aujourd'hui",
  'nav.people': 'Personnes',
  'nav.settings': 'Paramètres',
  'nav.main': 'Menu principal',
  'nav.account': 'Menu du compte',
  'language.label': 'Langue',
  'role.employee': 'Ouvrier',
  'role.supervisor': "Chef d'équipe",
  'role.admin': 'Administrateur',
  'status.active': 'Actif',
  'status.deactivated': 'Désactivé',
  'invitation.pending': 'En attente',
  'invitation.accepted': 'Acceptée',
  'invitation.revoked': 'Révoquée',
  'invitation.expired': 'Expirée',
  'common.cancel': 'Annuler',
  'common.save': 'Enregistrer',
  'common.saving': 'Enregistrement…',
  'common.retry': 'Réessayer',
  'common.loading': 'Chargement…',
  'common.copy': 'Copier le lien',
  'common.copied': 'Copié',
  'error.offline': 'Vous êtes hors ligne. Vérifiez votre connexion et réessayez.',
  'error.conflict':
    "Quelqu'un d'autre a modifié ceci entre-temps. La dernière version est affichée ; veuillez réessayer.",
  'error.forbidden': "Vous n'avez pas l'autorisation de faire ceci.",
  'error.generic': "Un problème s'est produit. Veuillez réessayer.",
  'error.last-admin': "L'entreprise a besoin d'au moins un administrateur actif.",
  'error.self-deactivation': 'Vous ne pouvez pas désactiver votre propre compte.',
  'error.self-demotion':
    "Vous ne pouvez pas retirer votre propre rôle d'administrateur. Demandez à un autre administrateur.",
  'signIn.title': 'Se connecter',
  'signIn.intro': 'Connectez-vous pour enregistrer votre travail et voir votre journée.',
  'signIn.button': 'Se connecter',
  'signIn.notConfigured':
    "La connexion n'est pas encore configurée pour cette installation. Demandez à votre administrateur.",
  'signIn.devTitle': 'Comptes de démonstration locaux',
  'signIn.devHint':
    'Uniquement sur cet ordinateur. Choisissez un compte fictif pour découvrir Flie.',
  'signIn.continueAs': 'Continuer en tant que {name}',
  'signIn.error.forbidden':
    "Ce compte n'a pas accès à {company}. Demandez une invitation à votre administrateur.",
  'signIn.error.sign-in-expired': 'La connexion a pris trop de temps. Veuillez recommencer.',
  'signIn.error.unauthenticated': "La connexion n'a pas pu être vérifiée. Veuillez recommencer.",
  'signIn.error.invitation-unusable':
    'Cette invitation ne peut plus être utilisée. Demandez-en une nouvelle.',
  'signIn.error.not-configured':
    "La connexion n'est pas encore configurée pour cette installation.",
  'signIn.signedOut': 'Vous êtes déconnecté.',
  'invite.title': 'Vous êtes invité',
  'invite.body': '{company} invite {name} à rejoindre l’équipe en tant que {role}.',
  'invite.accept': 'Accepter et se connecter',
  'invite.invalid':
    "Ce lien d'invitation n'est pas valide. Vérifiez que vous avez ouvert le lien complet.",
  'invite.unusable':
    'Cette invitation est {status}. Demandez-en une nouvelle à votre administrateur.',
  'health.title': 'Connexion',
  'health.checking': 'Vérification du service Flie',
  'health.available': 'Service Flie disponible',
  'health.unavailable': 'Service Flie indisponible. Vérifiez votre connexion et réessayez.',
  'health.recheck': 'Vérifier à nouveau',
  'account.signOut': 'Se déconnecter',
  'account.signedInAs': 'Connecté en tant que {name}',
  'error.invalid-transition':
    'Votre statut a changé, par exemple sur un autre appareil. Le dernier statut est affiché.',
  'error.timeline-changed':
    'Votre statut a changé, par exemple sur un autre appareil. Le dernier statut est affiché.',
  'error.out-of-order':
    "C'est antérieur à votre dernière action enregistrée. Demandez une correction à votre chef d'équipe.",
  'error.in-the-future':
    "L'horloge de cet appareil avance. Réglez la date et l'heure de votre téléphone, puis réessayez.",
  'error.too-old':
    "C'est trop ancien pour l'enregistrer vous-même. Demandez une correction à votre chef d'équipe.",
  'error.not-engaged':
    "Vous n'avez pas d'engagement actif aujourd'hui. Demandez à votre administrateur.",
  'error.no-worker':
    "Votre compte n'est pas lié à une fiche d'ouvrier. Demandez à votre administrateur.",
  'error.mutation-reused':
    'Cette action a déjà été enregistrée avec d’autres détails. Actualisez et réessayez.',
  'error.already-linked': 'Un chantier est déjà choisi pour ce travail.',
  'error.not-a-start': 'Un chantier ne peut être choisi que sur un début.',
  'account.unsentWarning':
    "{count} action(s) n'ont pas encore été envoyées. Elles restent sur cet appareil et seront envoyées après une nouvelle connexion avec ce compte. Se déconnecter quand même ?",
  'nav.timesheets': 'Heures',
  'error.open-session': "Un travail est encore en cours. Arrêtez-le avant d'approuver.",
  'error.site-pending':
    "Certains travaux n'ont pas encore de chantier. Choisissez-le avant d'approuver.",
  'error.stale-revision':
    'Les heures ont changé pendant votre consultation. Les derniers chiffres sont affichés ; vérifiez-les et approuvez à nouveau.',
  'error.self-approval': 'Vous ne pouvez pas approuver vos propres heures.',
  'error.already-approved': 'Cette semaine est déjà approuvée.',
  'error.nothing-to-approve': "Il n'y a pas de temps à approuver ou à remettre.",
  'error.not-approved': "Cette semaine n'est pas approuvée.",
  'error.self-correction': 'Vous ne pouvez pas corriger vos propres heures.',
  'error.week-approved': 'Cette semaine est approuvée. Rouvrez-la avant de corriger.',
  'error.inconsistent-timeline':
    "La journée deviendrait incohérente, par exemple une fin sans début. Vérifiez l'ordre des enregistrements.",
  'error.already-voided': 'Cet enregistrement ne compte déjà plus.',
  'notFound.title': 'Page introuvable',
  'notFound.back': "Aller à Aujourd'hui",
  'nav.sites': 'Chantiers',
  'nav.workers': 'Ouvriers',
  'siteRole.crew': 'Équipe',
  'siteRole.supervisor': "Chef d'équipe",
  'state.active': 'Actif',
  'state.archived': 'Archivé',
  'common.add': 'Ajouter',
  'common.archive': 'Archiver',
  'common.restore': 'Restaurer',
  'common.end': 'Terminer',
  'common.none': 'Aucun',
  'common.from': 'À partir du {date}',
  'common.fromTo': 'Du {from} au {to}',
  'common.date': 'Date',
  'error.no-engagement': "Cet ouvrier n'a pas d'engagement couvrant ces dates.",
  'error.overlapping-assignment':
    'Cet ouvrier est déjà affecté à ce chantier pour une partie de cette période.',
  'error.overlapping-engagement': 'Cet ouvrier a déjà un engagement sur une partie de ces dates.',
  'error.site-archived': 'Ce chantier est archivé.',
  'error.project-archived': 'Ce projet est archivé.',
  'error.worker-inactive': 'Cet ouvrier est inactif.',
  'error.user-already-linked': 'Ce compte utilisateur est déjà lié à un autre ouvrier.',
  'error.already-ended': 'Ceci se termine déjà à cette date ou avant.',
  'error.end-before-start': 'La date de fin précède la date de début.',
  'error.invalid': 'Veuillez vérifier la valeur indiquée.',
  'error.self-acceptance': 'Vous ne pouvez pas accepter ni renvoyer votre propre travail.',
  'error.not-editable': 'Le travail a commencé ; ceci ne peut plus être modifié.',
  'error.not-assigned-to-site': 'Ce travailleur n’est pas affecté au chantier à la date prévue.',
  'error.not-in-progress': 'Les photos ne peuvent être ajoutées que pendant le travail.',
  'error.too-many-photos': 'Ce bon de travail a déjà le nombre maximal de photos.',
};
