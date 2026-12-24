import type { PageMessages } from './messages';

/** French messages of the signed-in pages, loaded with the first page. Needs review by a native speaker. */
export const pagesFr: PageMessages = {
  'today.greeting': 'Bonjour, {name}',
  'today.date': 'Nous sommes le {date}.',
  'today.adminTitle': 'Votre entreprise',
  'today.admin.people': 'Inviter des membres et définir leurs rôles',
  'today.admin.workers': 'Ouvriers, sous-traitants et accès',
  'today.admin.payroll': 'Heures approuvées en fichier de paie',
  'today.admin.vehicles': 'Camionnettes, conducteurs et kilométrage',
  'today.admin.official': 'Déclarations et présence quotidienne',
  'today.admin.settings': 'Nom, langue et conservation',
  'today.admin.noWorker':
    "Vous n'avez pas de fiche d'ouvrier : Aujourd'hui n'affiche donc pas votre propre temps de travail. Si vous travaillez aussi sur chantier, ajoutez-vous dans Ouvriers avec votre compte de membre.",
  'people.title': 'Personnes',
  'people.members': 'Membres',
  'people.memberCount': '{count} membres',
  'people.you': 'vous',
  'people.roleFor': 'Rôle de {name}',
  'people.deactivate': 'Désactiver',
  'people.reactivate': 'Réactiver',
  'people.confirmDeactivate':
    'Désactiver {name} ? Cette personne est immédiatement déconnectée partout. Son historique est conservé.',
  'people.invite': 'Inviter quelqu’un',
  'people.inviteName': 'Nom',
  'people.inviteRole': 'Rôle',
  'people.inviteCreate': "Créer l'invitation",
  'people.inviteReady':
    "Envoyez ce lien à {name}. Il ne fonctionne qu'une fois et expire après 7 jours. Il n'est affiché que maintenant.",
  'people.invitations': 'Invitations',
  'people.noInvitations': "Pas encore d'invitations.",
  'people.revoke': 'Révoquer',
  'people.expires': 'Expire le {date}',
  'settings.title': "Paramètres de l'entreprise",
  'settings.name': "Nom de l'entreprise",
  'settings.language': 'Langue par défaut',
  'settings.timezone': 'Fuseau horaire',
  'settings.timezoneHint': 'Utilisé pour afficher les heures et les dates de vos chantiers.',
  'settings.saved': 'Paramètres enregistrés.',
  'time.title': 'Temps de travail',
  'declarations.title': 'Déclaration de travaux',
  'declarations.today': 'Aujourd’hui :',
  'declarations.provider.ciao':
    'les arrivées et départs sont enregistrés dans Check in and out at work (CIaO).',
  'declarations.provider.ciaw':
    'une présence journalière est enregistrée dans Checkin@Work (CIAW), par un administrateur.',
  'declarations.decisionNone': 'aucun enregistrement officiel ({reason}).',
  'declarations.decisionReview': 'une personne doit décider ({reason}).',
  'declarations.reason.activity-not-covered': 'cette activité n’est pas visée',
  'declarations.reason.below-threshold': 'le montant est sous le seuil',
  'declarations.reason.before-cleaning-start': 'avant que le nettoyage soit visé',
  'declarations.reason.activity-unknown': 'pas de déclaration de travaux pour aujourd’hui',
  'declarations.reason.activity-not-modelled': 'Flie ne modélise pas cette activité',
  'declarations.reason.declaration-unknown': 'la déclaration est incomplète',
  'declarations.reason.start-date-unknown':
    'la date de début de CIaO pour la construction n’est pas configurée',
  'declarations.reason.concrete-before-ciao-start': 'béton prêt à l’emploi avant le début de CIaO',
  'declarations.reason.cleaning-before-decree':
    'nettoyage avant l’application de son arrêté royal (1er septembre 2024)',
  'declarations.mockEnabled':
    'Le service de test est activé dans cette installation locale : rien n’est envoyé à l’administration.',
  'declarations.notEnabled':
    'Aucun service officiel n’est connecté dans cette installation, Flie n’enregistre donc rien. Les travailleurs utilisent le lien officiel.',
  'declarations.none': 'Aucune déclaration enregistrée.',
  'declarations.add': 'Ajouter une déclaration',
  'declarations.activity': 'Activité',
  'declarations.activity.construction': 'Travaux de construction',
  'declarations.activity.ready-mixed-concrete': 'Béton prêt à l’emploi',
  'declarations.activity.cleaning': 'Nettoyage',
  'declarations.activity.other': 'Autre activité',
  'declarations.levels': 'Sous-traitance',
  'declarations.levels0': 'Pas de sous-traitant',
  'declarations.levels1': 'Un sous-traitant',
  'declarations.levels2': 'Deux sous-traitants ou plus',
  'declarations.reference': 'Référence de la déclaration',
  'declarations.referenceHint': '13 chiffres ou lettres, sans I ni O.',
  'declarations.amount':
    'Montant total des travaux sur ce chantier, hors TVA (€) — tout le chantier, pas seulement votre contrat',
  'declarations.startsOn': 'Du',
  'declarations.endsOn': 'Au (facultatif)',
  'declarations.save': 'Enregistrer la déclaration',
  'declarations.saved': 'Déclaration enregistrée.',
  'declarations.remove': 'Supprimer',
  'declarations.removeOne': 'Supprimer la déclaration {reference}',
  'declarations.removed': 'Déclaration supprimée.',
  'declarations.badReference': 'La référence compte 13 chiffres ou lettres, sans I ni O.',
  'declarations.badAmount': 'Indiquez le montant total hors TVA, en euros.',
  'declarations.levelsRequired': 'Choisissez le niveau de sous-traitance pour le nettoyage.',
  'declarations.endBeforeStart': 'La date de fin précède la date de début.',
  'declarations.overlaps': 'Une autre déclaration de ce chantier couvre une partie de ces jours.',
  'official.title': 'Enregistrement officiel',
  'official.mock':
    'Service de test : rien n’est envoyé à l’administration. Ceci montre seulement comment fonctionnera un enregistrement officiel.',
  'official.separate':
    'Ceci est distinct de votre temps de travail. Touchez à votre arrivée sur le chantier et à votre départ.',
  'official.arrival': 'Enregistrer l’arrivée',
  'official.departure': 'Enregistrer le départ',
  'official.offline':
    'Un enregistrement officiel demande une connexion, et rien n’est envoyé plus tard. Une fois connecté, enregistrez-vous ici ou avec le lien officiel ou le code QR du chantier.',
  'official.noAnswer':
    'Aucune réponse n’est arrivée : l’enregistrement a peut-être eu lieu, peut-être pas. Réessayez maintenant : le même enregistrement est envoyé, jamais un second.',
  'official.retry': 'Réessayer',
  'official.tooOld':
    'Trop tard : Flie n’envoie un enregistrement officiel que jusqu’à 10 minutes après le geste, donc rien n’a été enregistré. Enregistrez-vous avec le lien officiel ou le code QR du chantier et prévenez votre responsable.',
  'official.notPlanned':
    'Vous n’êtes pas planifié sur ce chantier aujourd’hui, donc Flie n’a rien enregistré. Enregistrez-vous avec le lien officiel ou le code QR du chantier et prévenez votre responsable.',
  'official.notEnabled':
    'Aucun service officiel n’est connecté à Flie, donc rien n’a été enregistré. Enregistrez-vous avec le lien officiel ou le code QR du chantier.',
  'official.todayList': 'Vos enregistrements officiels aujourd’hui',
  'official.state.prepared': 'Préparé, pas encore envoyé',
  'official.state.dispatching': 'En cours d’envoi',
  'official.state.received': 'Reçu par le service, référence {reference}',
  'official.state.rejected': 'Refusé par le service ({codes}). Non enregistré.',
  'official.state.outcome-unknown':
    'On ne sait pas si le service l’a reçu. N’enregistrez pas à nouveau ; un administrateur vérifie.',
  'settings.officialSubmissionYears': 'Conserver les enregistrements de présence officiels',
  'settings.mileageYears': 'Conserver les trajets en véhicule',
  'settings.mileageHint': 'Compté à partir de la date du trajet, avec ses corrections.',
  'settings.officialSubmissionHint':
    'Compté à partir du moment où le service a reçu ou refusé l’enregistrement. Un enregistrement dont l’issue est inconnue n’est jamais supprimé.',
  'declarations.openDay': 'Ouvrir la présence officielle du jour',
  'officialDay.title': 'Présence officielle',
  'officialDay.intro':
    'Ce qui s’applique sur chaque chantier déclaré, les enregistrements de présence journalière et tout ce dont l’issue n’est pas encore connue.',
  'officialDay.dayTitle': 'Jour',
  'officialDay.date': 'Date',
  'officialDay.mock':
    'Service de test : rien n’est envoyé à l’administration. Ceci montre seulement comment fonctionnera l’enregistrement officiel.',
  'officialDay.noDeclarations': 'Aucun chantier n’a de déclaration de travaux pour ce jour.',
  'officialDay.nobodyPlanned': 'Personne n’est planifié ici ce jour-là.',
  'officialDay.register': 'Enregistrer la présence',
  'officialDay.registerFor': 'Enregistrer la présence journalière de {name}',
  'officialDay.presence': 'Présence journalière',
  'officialDay.line': '{name} · {action} · {site} · {date}',
  'officialDay.dateNotAllowed':
    'Flie n’enregistre une présence journalière que pour aujourd’hui. Rien n’a été enregistré.',
  'officialDay.unsettledTitle': 'À vérifier',
  'officialDay.unsettledHint':
    'On ne sait pas si le service les a reçus. Vérifiez auprès du service : Flie le lui demande et ne les renvoie jamais.',
  'officialDay.check': 'Vérifier auprès du service',
  'officialDay.checkOne': 'Vérifier auprès du service : {what}',
  'officialDay.stillUnknown': 'Le service n’a pas encore pu le confirmer : {state}',
  'officialDay.settled': 'Vérifié : {state}',
  'officialDay.submissionsTitle': 'Enregistrements de ce jour',
  'officialDay.noSubmissions': 'Aucun enregistrement officiel ce jour-là.',
  'officialIds.title': 'Identifiants officiels',
  'officialIds.intro':
    'Ce dont un enregistrement officiel a besoin et que Flie garde à part : le numéro de registre national de chaque travailleur, le numéro officiel de chaque employeur et le lieu de travail de chaque chantier. Seuls les administrateurs voient cette page.',
  'officialIds.workersTitle': 'Numéros de registre national',
  'officialIds.workersHint':
    'Conservé chiffré et jamais réaffiché, seulement ses quatre derniers chiffres. Reprenez-le des documents du travailleur.',
  'officialIds.noKey':
    'Flie ne peut pas encore enregistrer les numéros de registre national : demandez à la personne qui gère Flie d’ajouter la clé prévue pour eux.',
  'officialIds.notSet': 'Non renseigné',
  'officialIds.setEnding': 'Renseigné, se terminant par {last4}',
  'officialIds.removeNumberOf': 'Supprimer le numéro de registre national de {name}',
  'officialIds.remove': 'Supprimer',
  'officialIds.nationalNumber': 'Numéro de registre national',
  'officialIds.nationalHint': '11 chiffres ; les espaces, points et tirets sont ignorés.',
  'officialIds.employersTitle': 'Numéros d’employeur',
  'officialIds.numberKind': 'Type',
  'officialIds.enterprise': 'Numéro d’entreprise',
  'officialIds.foreignVat': 'Numéro de TVA étranger',
  'officialIds.number': 'Numéro',
  'officialIds.sitesTitle': 'Lieux de travail',
  'officialIds.sitesHint':
    'Ce qu’un enregistrement indique comme lieu de travail : l’adresse ou les coordonnées du chantier, jamais la position d’un travailleur.',
  'officialIds.site': 'Chantier',
  'officialIds.placeKind': 'Indiqué par',
  'officialIds.address': 'Adresse',
  'officialIds.coordinates': 'Coordonnées',
  'officialIds.postCode': 'Code postal',
  'officialIds.municipality': 'Commune',
  'officialIds.street': 'Rue',
  'officialIds.houseNumber': 'Numéro',
  'officialIds.boxNumber': 'Boîte',
  'officialIds.latitude': 'Latitude',
  'officialIds.longitude': 'Longitude',
  'officialIds.saved': 'Enregistré.',
  'officialIds.savedEnding': 'Enregistré. Le numéro se terminant par {last4} est conservé chiffré.',
  'officialIds.removed': 'Supprimé.',
  'officialIds.badNationalNumber':
    'Ce n’est pas un numéro de registre national valide : vérifiez les 11 chiffres.',
  'officialIds.badEnterpriseNumber':
    'Ce n’est pas un numéro d’entreprise valide : vérifiez les 10 chiffres.',
  'officialIds.badForeignVat': 'Indiquez le numéro de TVA étranger, 30 caractères au maximum.',
  'officialIds.badPostCode': 'Indiquez un code postal belge de 4 chiffres.',
  'officialIds.badCoordinates': 'Indiquez une latitude de −90 à 90 et une longitude de −180 à 180.',
  'ciaw.instruction':
    'Enregistrez dans Checkinatwork, le service en ligne de l’administration, la présence journalière de chaque travailleur planifié et de toute autre personne qui entre sur le chantier pour votre compte, chaque jour avant d’y entrer.',
  'ciaw.open': 'Ouvrir Checkinatwork',
  'ciaw.note':
    'Ouvre le service officiel dans un nouvel onglet, où vous vous connectez avec l’accès sécurisé de l’entreprise. Flie n’y envoie rien, ne garde aucun résultat et n’enregistre personne.',
  'ciaw.offline': 'Checkinatwork demande une connexion. Flie ne garde rien à envoyer plus tard.',
  'officialLink.title': 'Présence officielle (Check in and out at work)',
  'officialLink.hint':
    'Collez le lien ou la cible du QR du chantier, issu de la déclaration de travaux. Les travailleurs planifiés ici voient alors Enregistrer la présence officielle sur Aujourd’hui, qui ouvre le service public. Flie n’y envoie rien.',
  'officialLink.label': 'Lien officiel',
  'officialLink.save': 'Enregistrer le lien',
  'officialLink.clear': 'Supprimer le lien',
  'officialLink.saved': 'Lien officiel enregistré.',
  'officialLink.cleared': 'Lien officiel supprimé.',
  'officialLink.needsHttps':
    'Le lien doit être une adresse https:// complète, sans nom d’utilisateur ni port.',
  'officialLink.wrongHost':
    'Le lien doit pointer vers checkinout.socialsecurity.be, le service public.',
  'officialLink.tooLong': 'Le lien est trop long (500 caractères au maximum).',
  'time.start': 'Commencer le travail',
  'time.officialRegister': 'Enregistrer la présence officielle',
  'time.officialNote':
    'Ouvre Check in and out at work, le service public où vous vous enregistrez vous-même. Flie n’y envoie rien et ne vous enregistre pas.',
  'time.officialOffline':
    'Enregistrer la présence officielle demande une connexion. Vos heures ici restent sur ce téléphone, mais ne sont pas un enregistrement officiel.',
  'time.break': 'Prendre une pause',
  'time.resume': 'Reprendre le travail',
  'time.stop': 'Terminer le travail',
  'time.at': 'à {site}',
  'time.plannedToday': 'Prévu aujourd’hui : {site}',
  'time.sitePending': 'Chantier pas encore choisi',
  'time.changeSite': 'Changer de chantier',
  'time.chooseSite': 'Choisir le chantier',
  'time.chooserTitle': 'Où travaillez-vous ?',
  'time.useLocation': 'Utiliser ma position',
  'time.locating': 'Recherche de votre position…',
  'time.locationNearest': 'Chantier le plus proche : {site}. Vérifiez avant de commencer.',
  'time.locationNoSites': 'Aucun de ces chantiers n’a encore de position.',
  'time.locationDenied':
    'La localisation est désactivée pour Flie. Choisissez votre chantier dans la liste.',
  'time.locationFailed': 'Votre position est introuvable. Choisissez votre chantier dans la liste.',
  'time.scanned':
    'Chantier {site} sélectionné par le code. Touchez « Commencer le travail » pour confirmer.',
  'time.scanUnknown':
    'Ce code ne correspond à aucun chantier ouvert. Choisissez votre chantier en commençant.',
  'sites.qrTitle': 'Code du chantier',
  'sites.qrHint':
    'Imprimez ce code et affichez-le sur le chantier. Le scanner ne fait que choisir le chantier ; il faut toujours toucher « Commencer le travail ».',
  'sites.qrPrint': 'Imprimer le code',
  'sites.qrAlt': 'Code QR qui ouvre Flie avec {site} sélectionné',
  'time.plannedSites': "Prévus pour vous aujourd'hui",
  'time.otherSites': 'Autres chantiers',
  'time.searchSites': 'Rechercher un chantier',
  'time.searchHint': 'Tapez une partie du nom du chantier. Les chantiers prévus restent affichés.',
  'time.searchCount': 'Autres chantiers trouvés : {count} sur {total}',
  'time.searchNone': 'Aucun autre chantier ne correspond à « {query} ».',
  'time.pendingOption': 'Pas encore connu, choisir plus tard',
  'time.useSite': 'Utiliser ce chantier',
  'time.off': 'Vous ne travaillez pas.',
  'time.working': 'Au travail depuis {time}',
  'time.onBreak': 'En pause depuis {time}',
  'time.workedToday': "Travaillé aujourd'hui : {duration}",
  'time.duration': '{h} h {m} min',
  'time.sessionLine': '{from}–{to} · {site} · {duration}',
  'time.now': 'maintenant',
  'time.linkedAfter': 'chantier choisi après coup',
  'time.internalNote':
    "Ceci enregistre votre temps de travail pour l'entreprise. Ce n'est pas un enregistrement officiel des présences.",
  'time.recorded': 'Enregistré à {time}.',
  'time.waiting': '{count} action(s) enregistrée(s) sur cet appareil, en attente d’envoi.',
  'time.syncNow': 'Envoyer maintenant',
  'time.rejected': 'Non acceptée : {action} à {time}.',
  'time.discard': 'Supprimer',
  'time.noStorage':
    "Ce navigateur ne permet pas à Flie d'enregistrer des données sur l'appareil. Vos actions sont perdues si vous fermez l'application avant leur envoi.",
  'time.signInAgain':
    'Votre connexion a expiré. Vos actions restent sur cet appareil ; reconnectez-vous pour les envoyer.',
  'time.throttled':
    'Flie a demandé à ce téléphone de ralentir. Vos actions restent sur cet appareil et seront renvoyées dans une minute.',
  'timesheets.title': 'Heures à vérifier',
  'timesheets.hintAdmin':
    'Le temps de travail interne de chacun pour la semaine. Approuvez les semaines pour les inclure dans l’export.',
  'timesheets.hintSupervisor':
    "Le temps de travail sur les chantiers dont vous êtes chef d'équipe cette semaine.",
  'timesheets.week': 'Semaine',
  'timesheets.previous': 'Semaine précédente',
  'timesheets.next': 'Semaine suivante',
  'timesheets.weekOf': 'Du {from} au {to}',
  'timesheets.export': 'Télécharger le CSV',
  'timesheets.exportHint': 'Semaines approuvées uniquement.',
  'timesheets.empty': 'Personne à vérifier pour cette semaine.',
  'timesheets.hoursFor': 'Heures travaillées par {name} par jour',
  'timesheets.total': 'Total',
  'timesheets.approve': 'Approuver la semaine',
  'timesheets.approveAll': 'Approuver toutes les semaines prêtes ({n})',
  'timesheets.approvedAll': 'Semaines approuvées : {n}.',
  'timesheets.approvedSome':
    'Semaines approuvées : {n} sur {total}. Les autres ont changé entre-temps ; vérifiez-les ci-dessous.',
  'timesheets.reopen': 'Rouvrir',
  'timesheets.reopenReason': 'Pourquoi rouvrir la semaine de {name} ? (au moins 3 caractères)',
  'timesheets.state.draft': 'Non remise',
  'timesheets.state.submitted': 'Remise',
  'timesheets.state.approved': 'Approuvée',
  'timesheets.noTime': 'Aucun temps enregistré cette semaine.',
  'timesheets.outsideScope':
    "Une partie de cette semaine concerne des chantiers dont vous n'êtes pas chef d'équipe ; un administrateur l'approuve.",
  'time.handIn': 'Remettre cette semaine',
  'time.handedIn': 'Semaine remise pour vérification.',
  'plan.catchUpRestLink': 'Repos compensatoire dû pour le travail du dimanche et des jours fériés',
  'plan.catchUpRest':
    'Jour de repos compensatoire (compte comme repos accordé pour le travail du dimanche ou d’un jour férié)',
  'plan.catchUpRestShort': 'Repos compensatoire',
  'plan.economic': 'Pas de travail, raisons économiques (chômage économique CP 124)',
  'plan.economicShort': 'Économique',
  'plan.economicDaysLink': 'Chômage économique par ouvrier',
  'timesheets.economicDaysLink': 'Chômage économique par ouvrier',
  'catchUp.back': 'Planning',
  'catchUp.title': 'Repos compensatoire',
  'catchUp.intro':
    'Repos dû pour le travail du dimanche et des jours fériés dans le temps enregistré des six dernières semaines, avec le jour où il doit être accordé au plus tard. Une absence planifiée marquée comme jour de repos compensatoire, ou une demande de repos compensatoire approuvée, compte comme accordée. Conseil uniquement : rien n’est refusé, payé ni déclaré.',
  'catchUp.summary': 'En retard : {overdue} · Ouvert : {open} · Accordé : {granted}',
  'catchUp.none':
    'Aucun travail du dimanche ou d’un jour férié enregistré ces six dernières semaines.',
  'catchUp.loading': 'Lecture du temps enregistré…',
  'catchUp.workedSunday': '{day} : {hours} de travail du dimanche',
  'catchUp.workedHoliday': '{day} : {hours} de travail le jour de {name}',
  'catchUp.owedSundayFull':
    'Si le travail du dimanche était permis, une journée entière de repos compensatoire au plus tard le {date} (loi sur le travail, art. 16).',
  'catchUp.owedSundayHalf':
    'Si le travail du dimanche était permis, au moins une demi-journée de repos compensatoire au plus tard le {date}, avant ou après 13 heures, avec au plus cinq heures de travail ce jour-là (loi sur le travail, art. 16).',
  'catchUp.owedHolidayFull':
    'Si le travail du jour férié était permis, une journée entière de repos compensatoire au plus tard le {date} (loi sur les jours fériés, art. 11).',
  'catchUp.owedHolidayHalf':
    'Si le travail du jour férié était permis, au moins une demi-journée de repos compensatoire au plus tard le {date}, avant ou après 13 heures, avec au plus cinq heures de travail ce jour-là (loi sur les jours fériés, art. 11).',
  'catchUp.next':
    'Planifiez une absence sur la page Planning et cochez Jour de repos compensatoire, ou approuvez la demande de repos compensatoire du travailleur.',
  'catchUp.open': 'Ouvert',
  'catchUp.overdue': 'En retard',
  'catchUp.granted': 'Accordé le {date}',
  'catchUp.unsettled': 'Non réglé',
  'catchUp.constructionTitle': 'Repos compensatoire de la construction',
  'catchUp.constructionHint':
    'Accordé en vertu de l’arrêté royal n° 213 ou d’un accord de la CP 124 sur la réduction du temps de travail. Il ne compte pas comme repos pour le travail du dimanche ou des jours fériés.',
  'catchUp.source':
    'Loi sur le travail du 16 mars 1971, art. 16, et loi sur les jours fériés du 4 janvier 1974, art. 11, telles que le projet les a lues ; non vérifié par un spécialiste. Flie ne sait pas si une dérogation ou un accord sectoriel fixe une autre règle. Le repos compensatoire de la construction figure à part. Si le contrat a été suspendu, par exemple pour maladie, le repos pour le travail un jour férié est dû dans les six semaines qui suivent la fin de la suspension, et avant la fin d’un préavis (loi sur les jours fériés, art. 11) ; Flie ne le voit pas, vérifiez donc d’abord une ligne en retard. Pour un travailleur à temps partiel, le repos est égal à la durée réelle du travail presté le jour férié (arrêté royal du 18 avril 1974, art. 1bis). L’employeur avertit le fonctionnaire désigné par le Roi au plus tard huit jours après le jour férié, et avant que le repos soit accordé (loi sur les jours fériés, art. 13 § 3).',
  'timesheets.yearlyLink':
    'Heures par an (construction) : heures du samedi et heures au-delà des limites',
  'arrangements.yearlyLink':
    'Heures par an (construction) : les compteurs de l’arrêté royal n° 213 pour cette année',
  'yearly.back': 'Heures',
  'yearly.title': 'Heures par an (construction)',
  'yearly.intro':
    'Conseil uniquement, pour les ouvriers d’une entreprise relevant de la commission paritaire 124 (construction). Compté à partir du temps enregistré, approuvé ou non, comme sur Heures. Flie ne peut pas savoir quelles heures étaient des heures supplémentaires au sens de l’art. 7 § 1 plutôt qu’une autre dérogation comme les heures supplémentaires volontaires (loi sur le travail, art. 25bis) ; il compte donc tout le temps au-delà des limites de l’art. 19. À une date couverte par une journée de 9 heures enregistrée, Flie compte à partir de 9 heures, la limite journalière que l’art. 20 § 1 de la loi sur le travail permet de porter à neuf heures, et, lorsque le résultat diffère, il montre aussi le compte plus strict à partir de 8 heures, car l’art. 7 § 1 ne cite que les limites de l’art. 19 : les heures au-delà de 8 plutôt que de 9, et les jours au-delà de 9:30 plutôt que de 10:30. Les textes enregistrés ne règlent pas quel compte s’applique. Les heures supplémentaires ne sont permises que pendant la période d’été ou une période d’activité intense. Les heures du samedi sont déduites des 180 (art. 7 § 2) ; le texte ne les compte pas parmi les 130 premières heures supplémentaires, et Flie non plus. Rien n’est payé, refusé ni déclaré.',
  'yearly.year': 'Année',
  'yearly.loading': 'Lecture du temps enregistré de l’année…',
  'yearly.summary':
    'Travailleurs : {workers} · Au-delà de 96 heures du samedi : {saturday} · Au-delà de 130 heures supplémentaires : {union} · Au-delà de 180 heures : {extra}',
  'yearly.none': 'Aucun temps enregistré au-delà des limites ou le samedi cette année.',
  'yearly.saturday': 'Heures du samedi : {hours} sur 96',
  'yearly.counted': 'Heures au-delà des limites, samedis compris : {hours} sur 180',
  'yearly.aboveSaturday': 'Au-delà des 96 heures du samedi par an.',
  'yearly.aboveExtra': 'Au-delà des 180 heures par an.',
  'yearly.firstUnion':
    'Les 130 premières heures supplémentaires demandent l’accord préalable de la majorité de la délégation syndicale, ou à défaut l’information du président de la commission paritaire (art. 7 § 1).',
  'yearly.aboveUnion':
    'Au-delà de 130 heures supplémentaires : pour les heures au-delà de 130, le § 2, alinéas 4 à 6, s’applique (majorité de la délégation, ou protocole d’adhésion contresigné par les secrétaires syndicaux régionaux).',
  'yearly.longDays':
    'Plus de 1:30 au-delà de la limite du jour (8 heures, ou 9 un jour de 9 heures enregistré) le : {dates}',
  'yearly.countedFromNine':
    'Compté à partir de 9 heures les jours de 9 heures enregistrés, samedis compris : {hours} sur 180',
  'yearly.fromEight':
    'Compte plus strict, à partir de 8 heures aussi les jours de 9 heures enregistrés : {counted} sur 180, dont {extra} heures supplémentaires sur les 130 premières. Les textes enregistrés ne règlent pas quel compte s’applique (arrêté royal n° 213, art. 7 § 1, ou loi sur le travail, art. 20 § 1).',
  'yearly.aboveExtraFromEight':
    'Au-delà des 180 heures par an dans le compte plus strict à partir de 8 heures.',
  'yearly.aboveUnionFromEight':
    'Au-delà de 130 heures supplémentaires dans le compte plus strict à partir de 8 heures.',
  'yearly.longDaysFromEight':
    'Plus de 9:30 un jour de 9 heures enregistré (compte plus strict, 1:30 au-delà de 8 heures) le : {dates}',
  'yearly.summaryFromEight':
    'Compte plus strict à partir de 8 heures les jours de 9 heures enregistrés · Au-delà de 130 heures supplémentaires : {union} · Au-delà de 180 heures : {extra}',
  'yearly.source':
    'Arrêté royal n° 213 du 26 septembre 1983, art. 7, tel que le projet l’a lu ; non vérifié par un spécialiste.',
  'yearly.leftOut':
    'Non repris : {n} travailleurs indiqués comme autre personnel, ou dont l’entreprise indique une autre commission pour ses ouvriers. L’arrêté royal n° 213 vise les ouvriers de la CP 124.',
  'pc124.ifUnder':
    'Si ce travailleur relève de la CP 124 : l’entreprise n’a pas indiqué si ce travailleur est un ouvrier, ou sa commission paritaire pour ses ouvriers.',
  'workingTime.hint': 'Remarques sur le temps de travail selon les totaux du jour : {count}',
  'workingTime.title': 'Remarques sur le temps de travail',
  'workingTime.intro':
    'Conseils tirés du temps enregistré, au regard de la loi sur le travail. Rien n’est refusé, payé ni déclaré. Flie ne connaît que les dérogations que l’entreprise a enregistrées comme régimes de temps de travail.',
  'workingTime.none': 'Aucune remarque pour cette semaine.',
  'workingTime.source':
    'Loi sur le travail du 16 mars 1971 et loi sur les jours fériés du 4 janvier 1974, telles que le projet les a lues ; non vérifié par un spécialiste.',
  'workingTime.dayCeiling': '{day} : {hours}, au-delà de la limite de 11 heures (art. 27)',
  'workingTime.weekCeiling': '{hours} cette semaine, au-delà de la limite de 50 heures (art. 27)',
  'workingTime.dayNormal': 'Plus de 8 heures sur {count} jours : {days} (art. 19)',
  'workingTime.weekNormal': '{hours} cette semaine, plus de 40 heures (art. 19)',
  'workingTime.shortRest':
    '{day} : {hours} de repos avant le premier début, moins de 11 heures (art. 38ter)',
  'workingTime.noBreak': '{day} : {hours} sans pause (art. 38quater)',
  'workingTime.sunday': '{day} : {hours} de travail du dimanche (art. 11)',
  'workingTime.holiday': '{day} : {hours} de travail le jour de {name}',
  'workingTime.night': 'Travail entre 20 et 6 heures le {days} (art. 35)',
  'workingTime.open': '{day} : une session est encore ouverte, son temps n’est donc pas compté',
  'workingTime.next.ceiling':
    'Au-delà de ce plafond uniquement pour des travaux en cas d’accident survenu ou imminent ou des travaux urgents à effectuer aux machines ou au matériel (art. 26 § 1, 1° et 2°, et § 2), ou, pour des travaux qui, par leur nature, ne peuvent être interrompus, jusqu’à 12 heures par jour et 50 par semaine, 56 lorsqu’aucun jour ne dépasse 8 heures (art. 27 §§ 1 et 2). Un arrêté royal peut permettre plus de 50 heures par semaine dans un secteur (§ 3). Vérifiez les enregistrements.',
  'workingTime.next.derogation':
    'Vérifiez si une dérogation s’applique, comme un accord sectoriel ou le règlement de travail.',
  'workingTime.next.break':
    'Une pause est due dès que le travail dépasse six heures. Vérifiez les enregistrements.',
  'workingTime.next.sundayFull':
    'Le travail du dimanche n’est permis que dans les cas que la loi énumère ; si l’un s’applique, une journée entière de repos compensatoire est due au plus tard le {date} (art. 16).',
  'workingTime.next.sundayHalf':
    'Le travail du dimanche n’est permis que dans les cas que la loi énumère ; si l’un s’applique, au moins une demi-journée de repos compensatoire est due au plus tard le {date}, avant ou après 13 heures, avec au plus cinq heures de travail ce jour-là (art. 16).',
  'workingTime.next.holiday':
    'Le travail un jour férié n’est permis que là où le travail du dimanche l’est (loi sur les jours fériés, art. 4 et 10) ; si c’était le cas, un repos compensatoire est dû dans les six semaines, au plus tard le {date} (art. 11). L’employeur avertit le fonctionnaire désigné par le Roi au plus tard huit jours après le jour férié, et avant que le repos soit accordé (art. 13 § 3).',
  'workingTime.next.holidayReplaced':
    'Ce jour férié tombait un dimanche ou un jour habituel d’inactivité et est remplacé par un autre jour (loi sur les jours fériés, art. 6) ; si le repos de l’art. 11 est dû pour ce jour ou pour le jour de remplacement n’est pas réglé par les textes lus.',
  'workingTime.next.night':
    'Depuis le 1er juin 2026 : les heures entre 20 et 6 heures sont du travail de nuit (art. 35). Elles et l’horaire sont fixés par la procédure du règlement de travail (art. 36) ; un régime avec prestations de nuit demande une CCT ou cette procédure (art. 38). Les jeunes travailleurs ne peuvent pas travailler la nuit, sauf dans les exceptions de l’art. 34bis. Dans le secteur de la distribution et les secteurs apparentés visés à l’art. 35 § 5, le travail de nuit est celui effectué entre 23 et 6 heures (art. 35 § 2).',
  'workingTime.next.open':
    'Ajoutez ci-dessous la fin manquante, ou demandez au travailleur d’arrêter la session.',
  'workingTime.arrangementsLink': 'Régimes de temps de travail',
  'workingTime.dayNine':
    'Plus de 9 heures sur {count} jours : {days} (la journée de 9 heures de l’entreprise, art. 20)',
  'workingTime.companyWeek':
    '{hours} cette semaine, au-delà de la semaine normale de l’entreprise de {normal}',
  'workingTime.saturday': '{day} : {hours} de travail le samedi',
  'workingTime.next.overtime':
    'L’accord d’heures supplémentaires volontaires du travailleur depuis le {date} s’applique si les heures ont été prestées à sa demande (art. 25bis) : depuis le 1er avril 2026, au plus 360 heures par année civile, que Flie ne compte pas.',
  'workingTime.next.companyWeek':
    'Dans les 40 heures de la loi. Vérifiez comment le règlement de travail ou l’accord sectoriel compense ces heures ; Flie ne calcule aucune rémunération.',
  'workingTime.next.saturday':
    'Dans la construction (CP 124), l’arrêté royal n° 213, art. 7 § 2, permet le travail du samedi des ouvriers dans trois cas, sans préjudice d’autres dérogations permises par la loi (loi du 6 avril 1960, art. 5). Il faut l’accord de la majorité de la délégation syndicale, ou à défaut un protocole d’adhésion signé avec au moins un ouvrier et contresigné par les secrétaires syndicaux régionaux. Il faut aussi l’accord écrit et volontaire du travailleur, signé par le travailleur et l’employeur avant le début du travail et conservé sur le chantier. Au maximum 96 heures par an. Enregistrez un accord signé comme régime de temps de travail. Si une telle dérogation fait travailler au-delà de la limite du samedi de la loi du 6 avril 1960 (art. 4), l’art. 5 demande d’informer « de Minister tot wiens bevoegdheid de arbeid behoort » (le ministre qui a le travail dans ses attributions), de la manière et dans le délai fixés par le Roi, sauf si le règlement de travail prévoit ce régime ; l’arrêté royal du 30 mai 1960, art. 2, demande un écrit à l’inspecteur social du district où les travaux sont exécutés, au plus tard la veille du recours à la dérogation; si cela n’a pas été possible, le ministre du Travail est averti dans les 24 heures qui suivent le début des travaux (art. 2, alinéa 2). L’employeur qui n’a pas de règlement de travail à disposition sur le lieu des travaux ne peut pas invoquer ces dérogations (loi du 6 avril 1960, art. 5).',
  'workingTime.next.saturdayAgreement':
    'L’accord du samedi du travailleur depuis le {date} s’applique (arrêté royal n° 213, art. 7, § 2) : au plus 96 heures par an, que Flie ne compte pas. Il ne remplace ni l’accord de la délégation syndicale ou le protocole d’adhésion, ni les trois cas énumérés.',
  'arrangements.back': 'Paramètres',
  'arrangements.title': 'Régimes de temps de travail',
  'arrangements.linkHint':
    'les dérogations sur lesquelles l’entreprise s’appuie, pour les remarques sur le temps de travail',
  'arrangements.intro':
    'Les dérogations sur lesquelles l’entreprise s’appuie, avec leurs dates. Elles changent la formulation des remarques sur le temps de travail dans Heures, jamais les heures comptées, une approbation ou un export. Flie n’en vérifie aucune : conservez les documents signés et le règlement de travail là où la loi le demande.',
  'arrangements.listTitle': 'Régimes enregistrés',
  'arrangements.none':
    'Aucun régime enregistré : les remarques disent « vérifiez si une dérogation s’applique ».',
  'arrangements.referenceShown': 'Conservé : {reference}',
  'arrangements.remove': 'Supprimer',
  'arrangements.removeOne': 'Supprimer {name}, {period}',
  'arrangements.addTitle': 'Ajouter un régime',
  'arrangements.kind': 'Régime',
  'arrangements.kind.normal-week': 'Semaine normale de l’entreprise',
  'arrangements.kind.nine-hour-day': 'Journée de 9 heures',
  'arrangements.kind.overtime-agreement': 'Accord d’heures supplémentaires volontaires',
  'arrangements.kind.saturday-agreement': 'Accord du samedi',
  'arrangements.hint.normal-week':
    'Une semaine normale de moins de 40 heures, telle que le règlement de travail ou un accord sectoriel la fixe. Une semaine au-delà, mais dans les 40 heures, reçoit une remarque.',
  'arrangements.hint.nine-hour-day':
    'Des journées jusqu’à 9 heures, lorsque la semaine compte un demi-jour ou un jour de repos en plus du dimanche (loi sur le travail, art. 20, § 1). Les remarques commencent au-delà de 9 heures.',
  'arrangements.hint.overtime-agreement':
    'L’accord écrit du travailleur pour prester des heures supplémentaires volontaires, au plus 360 heures par année civile depuis le 1er avril 2026 (loi sur le travail, art. 25bis). Les remarques au-delà de 8 et 40 heures le mentionnent.',
  'arrangements.hint.saturday-agreement':
    'L’accord écrit et volontaire du travailleur pour travailler le samedi, conservé sur le chantier, au plus 96 heures par an (arrêté royal n° 213, art. 7, § 2, ouvriers de la construction). Il ne remplace ni l’accord de la délégation syndicale ou le protocole d’adhésion, ni les trois cas énumérés.',
  'arrangements.kind.saturday-in-rules': 'Travail du samedi dans le règlement de travail',
  'arrangements.kind.sunday-in-rules': 'Travail du dimanche dans le règlement de travail',
  'arrangements.kind.holiday-in-rules': 'Travail des jours fériés dans le règlement de travail',
  'arrangements.hint.saturday-in-rules':
    'Votre règlement de travail prévoit ce travail : aucune lettre à l’inspecteur social n’est donc nécessaire (loi du 6 avril 1960, art. 5). Gardez le règlement de travail disponible sur le chantier. Cela ne remplace pas la dérogation elle-même.',
  'arrangements.hint.sunday-in-rules':
    'Votre règlement de travail prévoit ce travail : aucune lettre à l’inspecteur social n’est donc nécessaire (loi du 6 avril 1960, art. 5). Gardez le règlement de travail disponible sur le chantier. Cela ne remplace pas la dérogation elle-même.',
  'arrangements.hint.holiday-in-rules':
    'Votre règlement de travail prévoit ce travail : aucune lettre à l’inspecteur social n’est donc nécessaire (loi du 6 avril 1960, art. 5). Gardez le règlement de travail disponible sur le chantier. Cela ne remplace pas la dérogation elle-même.',
  'arrangements.worker': 'Travailleur',
  'arrangements.workerChoose': 'Choisissez un travailleur',
  'arrangements.unknownWorker': 'un ancien travailleur',
  'arrangements.hours': 'Heures par semaine',
  'arrangements.weekHours': '{hours} par semaine',
  'arrangements.from': 'Du',
  'arrangements.until': 'Au',
  'arrangements.untilHint':
    'Laissez vide tant qu’il court. Pour y mettre fin, supprimez-le et ajoutez-le à nouveau avec son dernier jour.',
  'arrangements.reference': 'Où le document est conservé (facultatif)',
  'arrangements.referenceHint': 'Par exemple le classeur au bureau. Aucun fichier n’est envoyé.',
  'arrangements.add': 'Ajouter',
  'arrangements.added': '{name} ajouté.',
  'arrangements.removed': '{name} supprimé.',
  'arrangements.since': 'Depuis le {from}',
  'arrangements.period': 'Du {from} au {until}, terminé',
  'arrangements.periodRunning': 'Du {from} au {until}',
  'arrangements.source':
    'Loi sur le travail du 16 mars 1971, art. 19, 20 et 25bis, et arrêté royal n° 213, art. 7, tels que le projet les a lus ; non vérifié par un spécialiste.',
  'workRules.back': 'Paramètres',
  'workRules.title': 'Horaires du règlement de travail',
  'workRules.linkHint':
    'les jours et heures que votre règlement de travail mentionne, comparés au planning',
  'workRules.intro':
    'Saisissez une fois les horaires que mentionne votre règlement de travail. Depuis le 1er juin 2026, le règlement de travail peut mentionner un cadre au lieu d’horaires fixes : les jours de la semaine, une plage journalière, les durées journalières minimale et maximale, et les durées hebdomadaires normale et maximale (loi sur les règlements de travail, art. 6, § 1er, 1°). Le planning affiche alors une remarque discrète sur un service en dehors. Facultatif : sans données, aucune remarque n’apparaît.',
  'workRules.fixedHint':
    'Si votre règlement de travail mentionne des horaires fixes, cochez leurs jours et saisissez leur début et leur fin comme plage.',
  'workRules.todayTitle': 'En vigueur aujourd’hui',
  'workRules.todayNone': 'Aucun horaire saisi. Le planning n’affiche aucune remarque.',
  'workRules.todayCleared':
    'Aucun horaire mentionné depuis le {from}. Le planning n’affiche aucune remarque.',
  'workRules.since': 'à partir du {from}',
  'workRules.notStated': 'Aucun horaire mentionné',
  'workRules.minDaily': 'au moins {hours} h par jour',
  'workRules.maxDaily': 'au plus {hours} h par jour',
  'workRules.normalWeekly': 'normalement {hours} h par semaine',
  'workRules.maxWeekly': 'au plus {hours} h par semaine',
  'workRules.listTitle': 'Horaires à partir d’une date',
  'workRules.none': 'Rien n’est encore saisi.',
  'workRules.remove': 'Supprimer',
  'workRules.removeOne': 'Supprimer les horaires à partir du {from}',
  'workRules.suggest.title': 'Partir de votre planning',
  'workRules.suggest.hint':
    'Flie peut montrer dans quels jours et heures entre votre planning des 26 dernières semaines, comme point de départ pour le formulaire ci-dessous. C’est ce qui était planifié, pas ce que dit ou peut dire votre règlement de travail.',
  'workRules.suggest.look': 'Examiner les 26 dernières semaines',
  'workRules.suggest.none': 'Rien n’était planifié ces 26 dernières semaines.',
  'workRules.suggest.days': 'Postes planifiés : {count}. Par jour : {days}.',
  'workRules.suggest.hours':
    'De {start} à {end}. Par personne : {min} à {max} h par jour, au plus {week} h par semaine, pauses comprises.',
  'workRules.suggest.take': 'Remplir le formulaire',
  'workRules.suggest.taken':
    'Rempli ci-dessous. Comparez avec votre règlement de travail, corrigez et enregistrez.',
  'workRules.addTitle': 'Saisir les horaires à partir d’une date',
  'workRules.from': 'À partir du',
  'workRules.days': 'Jours de la semaine',
  'workRules.windowStart': 'Début au plus tôt',
  'workRules.windowEnd': 'Fin au plus tard',
  'workRules.otherDays': 'Jours avec d’autres heures',
  'workRules.otherDaysHint':
    'Uniquement pour un jour qui diffère des heures ci-dessus, comme un vendredi plus court. Laissez les autres vides.',
  'workRules.dayStart': '{day} : début',
  'workRules.dayEnd': '{day} : fin',
  'workRules.minDailyLabel': 'Heures minimales par jour (facultatif)',
  'workRules.maxDailyLabel': 'Heures maximales par jour (facultatif)',
  'workRules.normalWeeklyLabel': 'Heures normales par semaine (facultatif)',
  'workRules.normalWeeklyHint':
    'En dessous de 40, les remarques sur le temps de travail dans Heures l’utilisent aussi comme semaine normale de l’entreprise.',
  'workRules.maxWeeklyLabel': 'Heures maximales par semaine (facultatif)',
  'workRules.reference': 'Où le règlement de travail est conservé (facultatif)',
  'workRules.add': 'Enregistrer les horaires',
  'workRules.clear': 'Aucun horaire mentionné à partir de cette date',
  'workRules.clearHint':
    'Arrête les remarques à partir de la date ci-dessus ; les horaires antérieurs restent tels quels.',
  'workRules.added': 'Horaires à partir du {from} enregistrés.',
  'workRules.cleared': 'Enregistré qu’aucun horaire n’est mentionné à partir du {from}.',
  'workRules.removed': 'Horaires à partir du {from} supprimés.',
  'workRules.dateTaken':
    'Des horaires commencent déjà à cette date. Supprimez-les d’abord, puis saisissez les nouveaux.',
  'workRules.invalid':
    'Vérifiez les jours, la plage et les heures : la plage finit après son début, et un maximum n’est pas inférieur au minimum ou aux heures normales.',
  'workRules.noDays': 'Cochez au moins un jour.',
  'workRules.source':
    'Flie compare les services planifiés à ce que vous avez saisi. Il ne lit ni ne juge votre règlement de travail, ne rédige ni ne dépose aucune modification et ne décide d’aucune dérogation ; non vérifié par un spécialiste.',
  'planWorkRules.title': 'Horaires de votre règlement de travail',
  'planWorkRules.allClear':
    'Les services planifiés cette semaine sont dans les horaires de votre règlement de travail.',
  'planWorkRules.day':
    '{name}, {date} {time} : le {weekday} est en dehors de votre règlement de travail',
  'planWorkRules.early': '{name}, {date} {time} : commence avant {limit}',
  'planWorkRules.late': '{name}, {date} {time} : finit après {limit}',
  'planWorkRules.dailyMax': '{name}, {date} : {hours} h planifiées, au-delà de {limit} h',
  'planWorkRules.dailyMin': '{name}, {date} : {hours} h planifiées, en dessous de {limit} h',
  'planWorkRules.weeklyMax': '{name}, cette semaine : {hours} h planifiées, au-delà de {limit} h',
  'planWorkRules.next':
    'En dehors des horaires de votre règlement de travail : un horaire en dehors demande une modification du règlement de travail (loi sur les règlements de travail, art. 11 et 12) ou une dérogation.',
  'planWorkRules.temporary':
    'Une lecture pas encore vérifiée (loi sur les règlements de travail, art. 14) : une modification temporaire du début ou de la fin de la journée normale de travail ou des temps de repos, faite en vertu d’une dérogation au régime de la durée du travail, ne suit pas la procédure des art. 11 à 13, mais les travailleurs concernés doivent en être informés au moins 24 heures à l’avance par un avis daté et signé, affiché dans les locaux de l’entreprise, qui indique la date d’entrée en vigueur de la modification. Il n’est pas établi qu’un chantier compte comme ces locaux ni qu’un avis électronique suffise.',
  'planWorkRules.reminder':
    'Un employeur qui n’a pas de règlement de travail disponible sur le lieu des travaux ne peut pas invoquer les dérogations aux horaires de la loi du 6 avril 1960 (art. 5, alinéa 3). Une impression des horaires enregistrés par Flie ne remplace pas le règlement de travail.',
  'planWorkRules.planned':
    'Le temps planifié va du début à la fin, sans pauses. Simple conseil : le planning se publie quand même.',
  'planWorkRules.settingsLink': 'Horaires du règlement de travail',
  // Weekend and holiday work, and notes from the plan (BC22, ADR 0044).
  'planTime.title': 'Temps de travail dans ce planning',
  'planTime.letterLink': 'Rédiger la lettre ou indiquer que le règlement de travail le prévoit',
  'planTime.workers': 'Remarques pour {n} travailleurs',
  'planTime.next.ceiling':
    'La durée prévue, pauses comprises, dépasse le plafond de la loi sur le travail, art. 27. Aller au-delà n’est permis que dans des cas comme un accident ou un travail urgent aux machines. Vérifiez les pauses ou modifiez le planning.',
  'planTime.source':
    'Conseils d’après le planning ; la publication reste possible. Le repos avant le premier service du lundi n’est pas vérifié ici. Loi sur le travail du 16 mars 1971, loi du 4 janvier 1974 relative aux jours fériés et loi du 6 avril 1960, telles que le projet les lit ; non vérifiées par un spécialiste.',
  'weekendWork.title': 'Travail le week-end et les jours fériés',
  'weekendWork.intro':
    'Les travaux de construction un samedi, un dimanche ou un jour férié que votre règlement de travail ne prévoit pas doivent être annoncés par lettre à l’inspecteur social. Flie remplit la lettre d’après le planning. Vous l’imprimez et l’envoyez.',
  'weekendWork.none':
    'Aucun travail n’est prévu un samedi, un dimanche ou un jour férié ces deux dernières semaines ni les quatre prochaines.',
  'weekendWork.planned': 'Travailleurs : {n} · {from} à {to}',
  'weekendWork.covered': 'Prévu par le règlement de travail. Gardez-le disponible sur le chantier.',
  'weekendWork.notified': 'Annoncé le {date}',
  'weekendWork.due': 'Avis à l’inspecteur social au plus tard le {date}',
  'weekendWork.afterStart':
    'Aucun avis enregistré. Si la veille n’était pas possible, il est dû dans les 24 heures après le début : au plus tard le {date} à {time}',
  'weekendWork.missed':
    'Aucun avis enregistré. Le dernier moment était le {date} à {time}. Si vous avez envoyé une lettre, enregistrez-la avec sa date.',
  'weekendWork.changed':
    'Le planning compte maintenant plus de travailleurs ou des heures plus longues que la lettre. Envisagez une nouvelle lettre.',
  'weekendWork.write': 'Rédiger la lettre',
  'weekendWork.inRules': 'Prévu par le règlement de travail',
  'weekendWork.inRulesSaved':
    'Enregistré : {kind} est prévu par le règlement de travail à partir de cette date. Vous pouvez le modifier dans les régimes de temps de travail.',
  'weekendWork.printAgain': 'Imprimer à nouveau',
  'weekendWork.remove': 'Supprimer l’avis',
  'weekendWork.removed': 'Avis supprimé pour chaque jour de la lettre.',
  'weekendWork.suggestion':
    'Lettres cette année pour {kind} : {n}. Si vous prévoyez ce travail dans votre règlement de travail et le gardez disponible sur le chantier, aucune lettre n’est nécessaire (loi du 6 avril 1960, art. 5).',
  'weekendWork.kind.saturday': 'le travail du samedi',
  'weekendWork.kind.sunday': 'le travail du dimanche',
  'weekendWork.kind.public-holiday': 'le travail des jours fériés',
  'weekendWork.letter': 'Lettre à l’inspecteur social',
  'weekendWork.to': 'Inspecteur social du district des travaux',
  'weekendWork.toHint':
    'Nom du service et adresse. Flie reprend la dernière adresse utilisée pour ce chantier, ou pour un autre chantier.',
  'weekendWork.ground': 'Pourquoi le travail est permis ce jour-là',
  'weekendWork.groundHint':
    'Indiquez la dérogation que vous invoquez. Choisissez un exemple ou écrivez le vôtre ; Flie ne vérifie pas si elle s’applique.',
  'weekendWork.ground.saturday-hours':
    'Arrêté royal n° 213 du 26 septembre 1983, art. 7, § 2 : heures du samedi dans la construction',
  'weekendWork.ground.more-work':
    'Loi du 16 mars 1971 sur le travail, art. 25 : surcroît extraordinaire de travail, avec l’autorisation requise',
  'weekendWork.ground.urgent':
    'Loi du 16 mars 1971 sur le travail, art. 26 : accident, travaux urgents aux machines ou au matériel, ou nécessité imprévue',
  'weekendWork.ground.sunday':
    'Loi du 16 mars 1971 sur le travail, art. 12 : travaux qui peuvent être exécutés le dimanche',
  'weekendWork.ground.holiday':
    'Loi du 4 janvier 1974 relative aux jours fériés, art. 10 : travail permis parce qu’il peut être exécuté le dimanche',
  'weekendWork.on': 'Date de la lettre',
  'weekendWork.language':
    'Passez d’abord Flie en néerlandais ou en français : la lettre suit la langue de votre écran.',
  'weekendWork.record': 'Imprimer la lettre et enregistrer l’avis',
  'weekendWork.recordHint':
    'Flie n’envoie rien. Les textes lus ne disent pas si un e-mail vaut lettre.',
  'weekendWork.recorded': 'Enregistré : annoncé le {date}. Envoyez maintenant la lettre imprimée.',
  'weekendWork.subject': 'Avis de travaux de construction un samedi, un dimanche ou un jour férié',
  'weekendWork.body':
    'En application de l’article 5 de la loi du 6 avril 1960 et de l’article 2 de l’arrêté royal du 30 mai 1960, nous vous informons que des travaux sont ou ont été exécutés sur ce chantier les jours suivants :',
  'weekendWork.letterDay': '{date}, de {from} à {to}, nombre de travailleurs : {n}',
  'weekendWork.letterGround': 'Dérogation invoquée : {ground}',
  'weekendWork.sign': 'Nom et signature :',
  'weekendWork.source':
    'Loi du 6 avril 1960 concernant l’exécution de travaux de construction, art. 4 et 5, et arrêté royal du 30 mai 1960, art. 2, tels que le projet les lit ; non vérifiés par un spécialiste. La loi vise les travaux qu’elle énumère, des terrassements à la construction métallique. Un employeur sans règlement de travail disponible sur le chantier ne peut invoquer de dérogation. Seuls les services planifiés sont montrés, pas le temps enregistré sans service planifié.',
  'committees.back': 'Paramètres',
  'committees.title': 'Commission paritaire',
  'committees.linkHint':
    'la commission qu’utilise votre secrétariat social, par groupe de personnel',
  'committees.intro':
    'La commission paritaire qu’utilise votre secrétariat social pour les ouvriers et pour le reste du personnel, chacune à partir d’une date. Flie ne décide d’aucune commission, ne lit aucune donnée de l’ONSS et ne bloque rien ; aucun travailleur n’est nommé ici.',
  'committees.todayTitle': 'En vigueur aujourd’hui',
  'committees.todayNone':
    '{group} : non renseigné. Votre secrétariat social connaît la commission qu’il utilise.',
  'committees.todayCleared':
    '{group} : aucune indiquée depuis le {from}. Votre secrétariat social connaît la commission qu’il utilise.',
  'committees.todayValue': '{group} : commission paritaire {committee}, depuis le {from}',
  'committees.notConstruction':
    'Les notes construction de Flie sont écrites pour la commission paritaire 124 (construction) et peuvent ne pas s’appliquer à ces travailleurs.',
  'committees.otherUsually':
    'Pour les employés d’une entreprise de construction, c’est normalement la commission paritaire 200 ; votre secrétariat social le confirme.',
  'committees.group.manual': 'Ouvriers',
  'committees.group.other': 'Autre personnel',
  'committees.listTitle': 'Valeurs enregistrées',
  'committees.none': 'Rien d’enregistré.',
  'committees.committeeShown': 'commission paritaire {committee}',
  'committees.notStated': 'aucune indiquée',
  'committees.since': 'À partir du {from}',
  'committees.remove': 'Supprimer',
  'committees.removeOne': 'Supprimer {name}, {from}',
  'committees.addTitle': 'Enregistrer une valeur',
  'committees.group': 'Groupe de personnel',
  'committees.committee': 'Commission paritaire (facultatif)',
  'committees.committeeHint':
    'Le numéro qu’utilise votre secrétariat social, par exemple 124. Laissez vide pour indiquer qu’aucune n’est donnée à partir de cette date.',
  'committees.from': 'À partir du',
  'committees.add': 'Enregistrer',
  'committees.added': '{name} enregistrée.',
  'committees.removed': '{name} supprimée.',
  'committees.dateTaken':
    'Ce groupe de personnel a déjà une valeur à cette date. Supprimez-la d’abord pour la changer.',
  'committees.numberFormat':
    'Tapez le numéro comme l’écrit votre secrétariat social, par exemple 124 ou 149.01, ou laissez vide.',
  'committees.helpTitle': 'Quelle commission ?',
  'committees.helpIntro':
    'Flie ne décide d’aucune commission. Votre secrétariat social connaît la commission qu’il utilise pour votre entreprise. Voici les articles de compétence et les règles de frontière tels que le projet les a lus.',
  'committees.helpMore': 'Les règles de compétence et la liste pour intempéries',
  'committees.help.constructionTitle': 'Construction',
  'committees.help.scope':
    'Arrêté royal du 4 mars 1975, art. 1 : la commission de la construction est compétente pour les travailleurs qui effectuent principalement un travail manuel, et leurs employeurs, dans les métiers énumérés, entre autres terrassement, maçonnerie, toiture, menuiserie, peinture, carrelage, chauffage, sanitaire, échafaudage et démolition. Ses conventions collectives sont enregistrées sous le numéro 124 (par exemple 156421/CO/124) ; l’arrêté lui-même ne mentionne pas le numéro.',
  'committees.help.office':
    'Les employés ne relèvent pas de la commission de la construction (même article).',
  'committees.help.electricians':
    'Électriciens (arrêté royal du 13 mars 1985, art. 1, 1) : la sous-commission des électriciens exclut les entreprises qui relèvent de la commission de la construction. L’installation électrique dans les bâtiments n’est pas dans la liste de la construction ; la pose de conduites souterraines comme des câbles électriques l’est.',
  'committees.help.metal':
    'Menuiserie métallique (arrêté royal du 5 juillet 1978, art. 1, § 1, 1) : elle reste à la commission des constructions métalliques, sauf pour les entreprises qui placent plus de la moitié de leur production annuelle avec leur propre personnel, quand le placement prend plus de 35 % des heures de leurs travailleurs. Le texte ne nomme pas la commission dont relèvent ces entreprises.',
  'committees.help.wood':
    'Placement d’éléments en bois (arrêté royal du 18 mai 1973, art. 1, 3°) : les travailleurs qui placent des éléments de construction en bois issus du travail du bois reçoivent les conditions de travail de la commission de la construction.',
  'committees.help.cleaning':
    'Nettoyage (arrêté royal du 9 février 1971, art. 1) : la commission du nettoyage n’est pas compétente pour les travaux de construction.',
  'committees.help.otherTitle': 'Autre personnel',
  'committees.help.other':
    'Pour les employés d’une entreprise de construction, c’est normalement la commission paritaire 200, la commission paritaire auxiliaire pour employés : les accords sectoriels des employés de la construction y sont conclus, la convention de pension 192922/CO/200 jusqu’à fin 2026 et la 202739/CO/200 à partir du 1er janvier 2027, pour « les employés de la CP 200 occupés dans l’Activité d’entreprise Construction ». L’arrêté royal du 4 novembre 1974 (art. 1er, tel que remplacé à partir du 17 avril 2014) couvre les employés qui effectuent principalement un travail intellectuel et ne relèvent d’aucune commission propre, et ne nomme pas la construction. Le SPF ETCS (pas une loi) indique que l’activité principale de l’employeur détermine la commission. Votre secrétariat social confirme la commission applicable.',
  'committees.help.weatherTitle': 'Salaire en cas d’intempéries',
  'committees.help.weather':
    'L’arrêté royal du 16 décembre 1981, art. 1, vise les ouvriers des employeurs de la construction dont l’activité normale figure sur sa liste, entre autres terrassement, fondations, routes et pavage, maçonnerie, béton et égouts, démolition, asphalte, échafaudage, conduites souterraines, clôtures, rejointoiement et toiture. La peinture, le carrelage, la menuiserie et le sanitaire ou le chauffage n’y figurent pas. Flie ne compare pas cette liste à votre activité.',
  'committees.source':
    'Arrêtés royaux du 4 mars 1975, 18 mai 1973, 5 juillet 1978, 13 mars 1985, 9 février 1971, 4 novembre 1974 et 16 décembre 1981, et conventions 192922/CO/200 et 202739/CO/200, tels que le projet les a lus ; non vérifié par un spécialiste.',
  'corrections.open': 'Corriger',
  'corrections.entries': 'Enregistrements de la semaine',
  'corrections.added': 'ajouté par un vérificateur',
  'corrections.void': 'Annuler',
  'corrections.voided': 'ne compte plus',
  'corrections.voidedList': 'Entrées annulées',
  'corrections.change': 'Modifier l’heure',
  'corrections.changeButton': 'Enregistrer la modification',
  'corrections.cancel': 'Annuler',
  'corrections.voidReason':
    'Pourquoi « {entry} » ne doit-il plus compter ? (au moins 3 caractères)',
  'corrections.addTitle': 'Ajouter un enregistrement manquant',
  'corrections.type': 'Enregistrement',
  'corrections.when': 'Date et heure',
  'corrections.site': 'Chantier',
  'corrections.reason': 'Motif',
  'corrections.addButton': "Ajouter l'enregistrement",
  'corrections.kind.start': 'Début',
  'corrections.kind.break': 'Pause',
  'corrections.kind.resume': 'Reprise',
  'corrections.kind.stop': 'Fin',
  'today.siteTitle': "Votre chantier aujourd'hui",
  'today.sitesTitle': "Vos chantiers aujourd'hui",
  'today.noSite':
    "Aucun chantier n'est prévu pour vous aujourd'hui. Vous pourrez choisir vous-même le chantier en commençant.",
  'today.supervising': "Vous êtes chef d'équipe sur ce chantier",
  'sites.title': 'Chantiers',
  'sites.projects': 'Projets',
  'sites.newProject': 'Nouveau projet',
  'sites.projectName': 'Nom du projet',
  'sites.sites': 'Chantiers',
  'sites.newSite': 'Nouveau chantier',
  'sites.siteName': 'Nom du chantier',
  'sites.address': 'Adresse',
  'sites.project': 'Projet',
  'sites.noProject': 'Aucun projet',
  'sites.crew': 'Équipe',
  'sites.noCrew': "Personne n'est affecté à ce chantier.",
  'sites.assign': 'Affecter à ce chantier',
  'sites.worker': 'Ouvrier',
  'sites.siteRole': 'Rôle sur le chantier',
  'sites.startsOn': 'Premier jour',
  'sites.endAssignment': "Terminer l'affectation de {name}",
  'sites.endShort': "Terminer l'affectation",
  'sites.endPrompt': 'Dernier jour de travail de {name} sur ce chantier (AAAA-MM-JJ) :',
  'sites.supervisedOnly': "Chantiers dont vous êtes chef d'équipe aujourd'hui.",
  'sites.noneSupervised': "Vous n'êtes chef d'équipe d'aucun chantier aujourd'hui.",
  'sites.archived':
    "Les chantiers archivés sont conservés pour l'historique et les exports, mais ne sont plus proposés pour de nouveaux travaux.",
  'sites.back': 'Tous les chantiers',
  'sites.ended': 'Terminé',
  'workers.title': 'Ouvriers',
  'workers.employers': 'Employeurs',
  'workers.newEmployer': 'Ajouter un sous-traitant',
  'workers.employerName': "Nom de l'entreprise",
  'workers.ownCompany': 'Votre entreprise',
  'workers.list': 'Ouvriers',
  'workers.newWorker': 'Ajouter un ouvrier',
  'workers.name': 'Nom',
  'workers.employer': 'Employeur',
  'workers.startsOn': 'Date de début',
  'workers.login': 'Compte utilisateur',
  'workers.noLogin': 'Sans compte',
  'workers.hasLogin': 'A un compte',
  'workers.deactivate': 'Désactiver',
  'workers.reactivate': 'Réactiver',
  'workers.inactive': 'Inactif',
  'workers.engagement': '{employer} depuis le {from}',
  'workers.engagementEnded': '{employer}, du {from} au {to}',
  'workers.endEngagement': "Terminer l'engagement",
  'workers.endPrompt': 'Dernier jour de travail de {name} chez {employer} (AAAA-MM-JJ) :',
  'workers.hint':
    'Les ouvriers sont les personnes sur le chantier. Les sous-traitants peuvent être ajoutés sans compte.',
  'workOrders.title': 'Bons de travail',
  'workOrders.none': 'Aucun bon de travail pour aujourd’hui.',
  'workOrders.noneSite': 'Aucun bon de travail sur ce chantier pour l’instant.',
  'workOrders.planned': 'Prévu le {date}',
  'workOrders.for': 'Pour {name}',
  'workOrders.unassigned': 'Pas encore attribué',
  'workOrders.start': 'Commencer',
  'workOrders.complete': 'Marquer comme terminé',
  'workOrders.completeNote': 'Remarque pour le chef de chantier (facultatif)',
  'workOrders.accept': 'Accepter',
  'workOrders.return': 'Renvoyer',
  'workOrders.returnReason': 'Que reste-t-il à faire ?',
  'workOrders.assign': 'Attribuer',
  'workOrders.reassign': 'Réattribuer',
  'workOrders.assignTo': 'Attribuer à',
  'workOrders.chooseWorker': 'Choisissez un travailleur',
  'workOrders.noCrew': 'Affectez d’abord des travailleurs à ce chantier.',
  'workOrders.new': 'Nouveau bon de travail',
  'workOrders.titleField': 'Titre',
  'workOrders.description': 'Description',
  'workOrders.plannedOn': 'Date prévue',
  'workOrders.create': 'Créer',
  'workOrders.created': 'Bon de travail créé.',
  'workOrders.note': 'Remarque : {note}',
  'workOrders.changed':
    'Quelqu’un a modifié ce bon entre-temps. La dernière version est affichée ; vérifiez et réessayez.',
  'workOrders.cancel': 'Annuler',
  'workOrders.send': 'Envoyer',
  'workOrders.waiting': 'En attente d’envoi depuis cet appareil.',
  'workOrders.notSent': '{action} n’a pas été accepté : {reason}',
  'workOrders.notSentGone': '« {title} » ne fait plus partie de vos ordres de travail.',
  'workOrders.changedMeanwhile':
    'l’ordre de travail a changé entre-temps, par exemple réattribué ou renvoyé.',
  'workOrders.tryAgain': 'Réessayer',
  'workOrders.discard': 'Supprimer',
  'workOrders.gone':
    'Cet ordre de travail ne vous est plus attribué. Votre action a été supprimée.',
  'workOrderState.draft': 'Brouillon',
  'workOrderState.assigned': 'Attribué',
  'workOrderState.in-progress': 'En cours',
  'workOrderState.completed': 'Terminé',
  'workOrderState.accepted': 'Accepté',
  'overview.title': 'Aperçu',
  'overview.asOf': 'Situation à {time}.',
  'overview.allClear': "Personne ne travaille en ce moment et rien n'est en attente.",
  'overview.refresh': 'Actualiser',
  'overview.working': 'Au travail maintenant',
  'overview.sitePending': 'chantier pas encore choisi',
  'overview.since': 'depuis {time}',
  'overview.onBreakSince': 'en pause depuis {time}',
  'overview.pendingSites': 'Débuts sans chantier',
  'overview.approvals': 'Semaines à approuver',
  'overview.toAccept': 'Bons de travail à accepter',
  'overview.week': 'semaine du {date}',
  'compliance.title': 'Obligations',
  'compliance.todayTitle': 'Obligations aujourd’hui',
  'compliance.openPage': 'Raisons, prochaines étapes et preuves',
  'compliance.intro':
    'Ce que les règles enregistrées disent pour chaque chantier. « Pas encore déterminé » signifie que Flie ne peut pas encore le dire, faute d’une donnée ou d’une règle vérifiée ; la ligne indique quoi compléter ou à qui demander.',
  'compliance.date': 'Pour le {date}, pour l’entreprise.',
  'compliance.dayNav': 'Jour affiché',
  'compliance.previousDay': 'Jour précédent',
  'compliance.nextDay': 'Jour suivant',
  'compliance.today': 'Aujourd’hui',
  'compliance.noProject': 'Chantiers sans projet',
  'compliance.counts': '{required} obligatoires, {unknown} pas encore déterminées',
  'compliance.noSites': 'Aucun chantier actif à vérifier.',
  'compliance.abroad':
    'Hors de Belgique : {names}. Les obligations de Flie sont écrites pour des chantiers en Belgique ; les règles belges ne sont donc pas évaluées pour ces chantiers, et Flie ne contrôle aucune règle du pays où le travail est effectué.',
  'compliance.next': 'Étape suivante :',
  'compliance.toDecide': 'Pour décider :',
  'compliance.installation': 'Pour toute l’installation',
  'compliance.installationLine':
    'Pas encore déterminé pour toute l’installation : {obligations}. Pour décider : {next}.',
  'compliance.why': 'Pourquoi :',
  'compliance.notApplicable': 'Non applicables ({count})',
  'compliance.sources': 'Règles et sources',
  'compliance.version': 'version {version}',
  'compliance.validFrom': 'décide à partir du {date}',
  'compliance.noInstrument':
    'La loi derrière cette règle n’est pas encore enregistrée ; elle apparaît donc toujours comme pas encore déterminée.',
  'compliance.notAdvice':
    'Ceci est une lecture des sources enregistrées, pas un avis juridique. Vérifiez auprès de votre conseiller ou secrétariat social.',
  'compliance.obligation.attendance-ciaw': 'Présence quotidienne dans Checkinatwork (CIAW)',
  'compliance.obligation.attendance-ciao-construction':
    'Arrivée et départ dans Check In and Out at Work (CIaO), construction',
  'compliance.obligation.attendance-ciao-cleaning':
    'Début, fin et pauses dans Check In and Out at Work (CIaO), nettoyage',
  'compliance.obligation.declaration-of-works': 'Déclaration de travaux',
  'compliance.state.required': 'Obligatoire',
  'compliance.state.not-applicable': 'Non applicable',
  'compliance.state.unknown': 'Pas encore déterminé',
  'compliance.reason.threshold-reached':
    'Les données enregistrées entrent dans le champ et atteignent le seuil.',
  'compliance.reason.activity-not-covered':
    'L’activité déclarée n’est pas couverte par cette règle.',
  'compliance.reason.below-threshold':
    'Le total enregistré des travaux sur le chantier est inférieur au seuil. Vérifiez qu’il s’agit du montant de tout le chantier, pas seulement de votre contrat.',
  'compliance.reason.below-declaration-threshold':
    'La valeur des travaux confiés à votre entreprise est inférieure au montant à partir duquel ils sont déclarés (arrêté royal du 27 décembre 2007, art. 31).',
  'compliance.reason.before-cleaning-start': 'Avant la date de début pour le nettoyage.',
  'compliance.reason.before-ciao-start':
    'Avant le 1er janvier 2027 : jusque-là, la loi enregistre la présence par jour, et non chaque arrivée et chaque départ (arrêté royal du 16 septembre 2026, art. 8).',
  'compliance.reason.from-ciao-start':
    'À partir du 1er janvier 2027, la loi enregistre à la place chaque arrivée et chaque départ (loi-programme du 30 mai 2026, art. 124 à 127 ; arrêté royal du 16 septembre 2026, art. 8).',
  'compliance.reason.not-in-force': 'Cette règle n’est plus en vigueur ce jour-là.',
  'compliance.reason.other-region': 'Cette règle relève d’une autre région.',
  'compliance.reason.no-duty-for-party':
    'Flie n’enregistre pas d’obligation distincte pour cette partie au titre de cette règle.',
  'compliance.reason.several-subcontractors':
    'L’entreprise a fait appel à deux sous-traitants ou plus sur ce projet : aucun montant n’est exempté.',
  'compliance.reason.prior-notice-works':
    'Les travaux exigent une notification préalable selon la loi sur le bien-être. Les textes lus ne disent pas si elle supprime l’exemption sous les montants pour les travaux de construction : la loi du 27 juin 1969, art. 30bis, § 9, alinéa 3, ne vise que les « autres travaux » du § 1er, 1°, b). Demandez à votre conseiller. Les textes lus ne prévoient aucun coût pour déclarer ; ne pas déclarer des travaux qui doivent l’être coûte 5 % de leur montant hors TVA (art. 30bis, § 8). La notification préalable elle-même est due dans tous les cas (arrêté royal du 25 janvier 2001, art. 45 et 46).',
  'compliance.reason.engaged-subcontractor':
    'L’entreprise, comme sous-traitant, a fait appel à son propre sous-traitant sur ce projet.',
  'compliance.reason.no-subcontractor':
    'L’entreprise, comme sous-traitant, n’a fait appel à aucun sous-traitant sur ce projet.',
  'compliance.reason.contract-role-unknown':
    'Le projet n’indique pas si l’entreprise est entrepreneur principal ou sous-traitant.',
  'compliance.reason.contract-role-conflict':
    'La chaîne désigne l’entreprise comme maître d’ouvrage. Celui qui exécute lui-même des travaux pour son propre compte, ou qui exécute ou fait exécuter des travaux pour son propre compte afin d’aliéner le bien, est assimilé à l’entrepreneur et déclare les travaux (art. 30bis, § 7, alinéa 5) ; sinon, l’entrepreneur déclare. Corrigez la chaîne ou demandez à votre conseiller.',
  'compliance.reason.contract-value-unknown':
    'Le projet n’a pas de valeur du contrat hors TVA enregistrée.',
  'compliance.reason.subcontractors-unknown':
    'Ni la chaîne d’entreprises ni les niveaux de sous-traitance du projet ne sont enregistrés.',
  'compliance.reason.subcontractor-count-unclear':
    'Sous 5 000 €, cela dépend de savoir si les sous-traitants d’un sous-traitant comptent, ce que les textes lus ne tranchent pas (arrêté royal du 27 décembre 2007, art. 31).',
  'compliance.reason.prior-notice-unknown':
    'Sous les seuils, cela dépend de savoir si les travaux exigent une notification préalable selon la loi sur le bien-être, ce qui n’est pas enregistré.',
  'compliance.reason.activity-unknown':
    'Aucune déclaration de travaux n’est enregistrée pour ce chantier ce jour-là, et l’activité et le montant déclarés décident lesquelles s’appliquent.',
  'compliance.reason.activity-not-modelled': 'Flie ne modélise pas cette activité.',
  'compliance.reason.declaration-unknown':
    'Il manque à la déclaration de travaux sa référence, son montant ou son niveau de sous-traitance.',
  'compliance.reason.start-date-unknown':
    'La date de début de CIaO pour la construction n’est pas configurée dans cette installation, donc Flie ne peut pas dire si CIAW ou CIaO s’applique.',
  'compliance.reason.concrete-before-ciao-start':
    'Il n’est pas établi si CIAW couvre cette livraison de béton avant le début de CIaO.',
  'compliance.reason.cleaning-before-decree':
    'Le chapitre nettoyage de la loi-programme du 26 décembre 2022 s’applique depuis le 1er janvier 2024 (art. 48), mais l’arrêté royal qui dit comment enregistrer seulement depuis le 1er septembre 2024 (art. 13). Ce qui s’appliquait entre les deux n’est pas réglé par les textes conservés.',
  'compliance.reason.ciao-in-law-before-configured-start':
    'En droit, chaque arrivée et chaque départ sont enregistrés à partir du 1er janvier 2027 (loi sur le bien-être art. 31ter, § 2, et 31sexies, § 1er, modifiés par la loi-programme du 30 mai 2026 ; arrêté royal du 16 septembre 2026, art. 8). Votre installation démarre CIaO plus tard ; la façon d’enregistrer d’ici là n’est pas réglée par les textes conservés — demandez à l’ONSS.',
  'compliance.reason.region-unknown':
    'Aucune région n’est enregistrée pour ce chantier, et ces règles dépendent de la région.',
  'compliance.reason.rule-not-validated':
    'Flie n’a pas encore enregistré la loi derrière cette règle ni sa date d’entrée en vigueur, donc il ne peut pas dire si elle s’applique.',
  'compliance.reason.period-not-validated':
    'Aucune version de cette règle n’a été vérifiée pour ce jour.',
  'compliance.reason.other': 'Aucune explication n’est disponible pour ce résultat.',
  'compliance.action.register-ciaw-before-work':
    'veillez à ce que chaque personne qui entre sur le chantier pour votre compte soit enregistrée dans Checkinatwork chaque jour avant d’y entrer',
  'compliance.action.provide-registration-means':
    'veillez à ce que chaque personne sur le chantier puisse s’enregistrer et le fasse',
  'compliance.action.register-arrival-departure':
    'chaque personne enregistre elle-même chaque arrivée et chaque départ',
  'compliance.action.register-start-end-breaks':
    'chaque personne enregistre elle-même le début, la fin et les pauses',
  'compliance.action.record-declaration': 'enregistrez la déclaration de travaux de ce chantier',
  'compliance.action.record-region': 'enregistrez la région de ce chantier',
  'compliance.action.configure-ciao-start':
    'demandez à la personne qui gère l’installation de configurer la date de début de CIaO',
  'compliance.action.declare-works-before-start':
    'déclarez les travaux à l’ONSS avant leur début, et enregistrez la déclaration dans la chaîne',
  'compliance.action.inform-contractor-before-subcontracting':
    'informez par écrit votre entrepreneur avant de faire appel à un sous-traitant',
  'compliance.action.record-contract-and-chain': 'enregistrez le contrat et la chaîne du projet',
  'compliance.action.ask-adviser':
    'demandez à votre conseiller ou secrétariat social si elle s’applique',
  'personDuties.title': 'Personnes sur le chantier ({count})',
  'personDuties.none': 'Personne n’est affecté à ce chantier ce jour-là.',
  'personDuties.fromAssignments':
    'D’après les affectations : une personne qui travaille ici sans affectation n’apparaît pas.',
  'personDuties.unknown': 'pas encore connu : {obligations}',
  'personDuties.noDuty': 'Aucun enregistrement personnel selon les règles enregistrées.',
  'personDuties.ciawOwnDuty':
    'Jusqu’au 31 décembre 2026, chaque personne qui se présente sur un chantier soumis à CIAW doit aussi enregistrer elle-même sa présence immédiatement et quotidiennement (loi sur le bien-être, art. 31sexies, § 1), sauf si l’enregistrement se fait ailleurs que sur le chantier (§ 3). Flie ne demande aux travailleurs aucune étape pour CIAW : l’entreprise les enregistre dans Checkinatwork avant qu’ils n’y entrent.',
  'personDuties.action.register-arrival-departure':
    'enregistre elle-même chaque arrivée et chaque départ (CIaO)',
  'personDuties.action.register-start-end-breaks':
    'enregistre elle-même le début, la fin et les pauses (CIaO)',
  'myDuties.title': 'Mes obligations aujourd’hui',
  'myDuties.action.register-arrival-departure':
    'Enregistrez vous-même chaque arrivée et chaque départ dans Check In and Out at Work (CIaO), au moment même.',
  'myDuties.action.register-start-end-breaks':
    'Enregistrez vous-même votre début, votre fin et vos pauses dans Check In and Out at Work (CIaO).',
  'myDuties.notAdvice':
    'D’après les règles et les faits enregistrés dans Flie. Flie n’enregistre pas à votre place.',
  'myDuties.offline': 'Vos obligations du jour s’affichent lorsque vous êtes en ligne.',
  'materials.title': 'Matériel utilisé',
  'materials.none': 'rien de comptabilisé',
  'materials.add': 'Comptabiliser du matériel',
  'materials.item': 'Article',
  'materials.quantity': 'Quantité',
  'materials.unit': 'Unité',
  'materials.book': 'Comptabiliser',
  'materials.cancel': 'Annuler',
  'materials.rows': 'Toutes les écritures ({count})',
  'materials.bookedBy': 'par {name}, {time}',
  'materials.undoneBy': 'annulée par {name}, {time}',
  'materials.undo': 'Annuler l’écriture',
  'materials.undoLabel': 'Annuler l’écriture de {item}',
  'materials.booked': 'Comptabilisé. Une erreur s’annule, elle ne se modifie jamais.',
  'materials.undone': 'L’écriture de {item} a été annulée.',
  'materials.waiting': 'En attente d’envoi',
  'materials.waitingLabel': 'Écritures sur ce téléphone',
  'materials.retry': 'Réessayer',
  'materials.discard': 'Abandonner',
  'materials.itemMissing': 'Nommez l’article.',
  'materials.quantityInvalid':
    'Indiquez une quantité supérieure à zéro, avec trois décimales au plus.',
  'materials.offline': 'L’annulation demande une connexion. Réessayez une fois en ligne.',
  'materials.refused.not-bookable':
    'Le matériel se comptabilise seulement sur un travail en cours ou terminé, pas avant le début ni après acceptation.',
  'materials.refused.too-many-materials':
    'Cet ordre a atteint le nombre d’écritures que cette installation permet.',
  'materials.refused.worker-inactive': 'Votre fiche d’ouvrier n’est plus active.',
  'materials.refused.already-reversed': 'Cette écriture a déjà été annulée.',
  'materials.refused.not-reversible':
    'Une annulation ne s’annule pas ; comptabilisez à nouveau le matériel.',
  'materials.refused.other': 'L’écriture a été refusée.',
  'materials.unit.piece': 'pièces',
  'materials.unit.metre': 'm',
  'materials.unit.square-metre': 'm²',
  'materials.unit.cubic-metre': 'm³',
  'materials.unit.kilogram': 'kg',
  'materials.unit.tonne': 't',
  'materials.unit.litre': 'l',
  'materials.unit.bag': 'sacs',
  'materials.unit.roll': 'rouleaux',
  'materials.unit.box': 'boîtes',
  'materials.unit.pack': 'paquets',
  'quotes.nav': 'Devis',
  'quotes.title': 'Devis',
  'quotes.intro':
    'Des devis détaillés par projet : main-d’œuvre, matériaux, heures de machine et autres lignes, avec votre propre estimation des coûts. Envoyez une version pour examen, notez la réponse du client, et la version acceptée devient le budget du projet.',
  'quotes.noBudget': 'Aucun devis accepté pour l’instant, donc pas de budget.',
  'quotes.projectBudget': 'Budget du projet selon les devis acceptés : {amount} hors taxes.',
  'quotes.none': 'Aucun devis pour l’instant.',
  'quotes.newTitle': 'Nouveau devis',
  'quotes.needTaxCode': 'Ajoutez au moins un code TVA ci-dessous avant d’ajouter des lignes.',
  'quotes.project': 'Projet',
  'quotes.chooseProject': 'Choisissez un projet',
  'quotes.titleField': 'Titre',
  'quotes.start': 'Commencer le devis',
  'quotes.startMissing': 'Choisissez un projet et saisissez un titre.',
  'taxCodes.title': 'Codes TVA',
  'taxCodes.intro':
    'Les libellés et taux propres à l’entreprise, communs aux devis et aux factures. Flie ne propose aucun taux ni aucune mention légale : saisissez ce que votre comptable vous donne. Un taux ne change jamais une fois enregistré ; pour un autre taux, ajoutez un nouveau code et archivez l’ancien.',
  'taxCodes.archived': 'archivé',
  'taxCodes.archive': 'Archiver',
  'taxCodes.restore': 'Rétablir',
  'taxCodes.archiveOne': 'Archiver {name}',
  'taxCodes.restoreOne': 'Rétablir {name}',
  'taxCodes.none': 'Aucun code TVA pour l’instant.',
  'taxCodes.label': 'Libellé',
  'taxCodes.rate': 'Taux (%)',
  'taxCodes.rateHint': 'Par exemple 6 ou 12,5.',
  'taxCodes.note': 'Mention à imprimer sur les factures (facultatif)',
  'taxCodes.add': 'Ajouter un code TVA',
  'taxCodes.invalid': 'Saisissez un libellé et un taux de 0 à 100 avec au plus deux décimales.',
  'taxCodes.added': 'Code TVA {name} ajouté.',
  'taxCodes.archivedDone': 'Code TVA {name} archivé.',
  'taxCodes.restored': 'Code TVA {name} rétabli.',
  'taxCodes.editNote': 'Modifier la mention',
  'taxCodes.editNoteOne': 'Modifier la mention de {name}',
  'taxCodes.noteOf': 'Mention sur les factures avec {name}',
  'taxCodes.noteHint':
    '2.000 caractères au maximum. Les lignes de facture ajoutées à partir de maintenant portent la nouvelle mention ; celles qui ont déjà l’ancienne la gardent.',
  'taxCodes.noteSaved': 'Mention de {name} enregistrée.',
  'quotes.versionState': 'Version {number} : {state}',
  'quotes.state.draft': 'brouillon',
  'quotes.state.in-review': 'envoyée pour examen',
  'quotes.state.accepted': 'acceptée',
  'quotes.state.rejected': 'refusée',
  'quotes.budgetVersion': 'Budget : version {number}, {amount} hors taxes',
  'quotes.back': 'Devis',
  'quotes.versions': 'Versions',
  'quotes.isBudget': 'Acceptée et figée : cette version est le budget du projet.',
  'quotes.wasBudget':
    'Acceptée auparavant ; une version acceptée plus récente est maintenant le budget.',
  'quotes.inReviewHint':
    'Envoyée pour examen. Imprimez l’exemplaire du client, puis notez si le client l’a acceptée.',
  'quotes.rejectedHint': 'Refusée par le client. Modifiez-la pour préparer une nouvelle version.',
  'quotes.draftHint': 'Brouillon : seul un brouillon peut être modifié.',
  'quotes.editTitle': 'Lignes',
  'quotes.line': 'Ligne {number}',
  'quotes.kind': 'Type',
  'quotes.kind.labour': 'Main-d’œuvre',
  'quotes.kind.material': 'Matériau',
  'quotes.kind.machine': 'Machine',
  'quotes.kind.other': 'Autre',
  'quotes.description': 'Description',
  'quotes.quantity': 'Quantité',
  'quotes.unit': 'Unité',
  'quotes.unit.hour': 'heures',
  'quotes.unit.day': 'jours',
  'quotes.unit.lump-sum': 'forfait',
  'quotes.unitPrice': 'Prix unitaire (€)',
  'quotes.unitCost': 'Votre coût unitaire (€)',
  'quotes.taxCode': 'Code TVA',
  'quotes.amount': 'Montant',
  'quotes.lineAmount': 'Montant de la ligne : {amount} hors taxes',
  'quotes.lineIncomplete': 'Complétez la description, la quantité, le prix et le code TVA.',
  'quotes.lineInvalid':
    'La ligne {number} est incomplète : vérifiez sa description, sa quantité, ses prix et son code TVA.',
  'quotes.removeLine': 'Supprimer la ligne',
  'quotes.removeLineOne': 'Supprimer la ligne {number}',
  'quotes.addLine': 'Ajouter une ligne',
  'quotes.send': 'Envoyer pour examen',
  'quotes.unsaved': 'Modifications non enregistrées : enregistrez avant d’envoyer.',
  'quotes.linesTitle': 'Lignes',
  'quotes.accept': 'Le client a accepté',
  'quotes.reject': 'Le client a refusé',
  'quotes.amend': 'Modifier en une nouvelle version',
  'quotes.confirmAccept':
    'Noter que le client a accepté cette version ? Elle est alors figée et devient le budget du projet.',
  'quotes.totalsTitle': 'Totaux',
  'quotes.net': 'Total hors taxes',
  'quotes.taxOn': '{label} ({rate}) sur {base}',
  'quotes.taxTotal': 'Taxe',
  'quotes.gross': 'Total taxes comprises',
  'quotes.cost': 'Votre coût estimé',
  'quotes.margin': 'Marge attendue hors taxes',
  'quotes.costUnknown': 'inconnu : une ligne n’a pas de coût',
  'quotes.roundingRule':
    'Chaque ligne est arrondie au centime ; la taxe est calculée une fois par code TVA sur la somme de ses lignes. Le serveur vérifie à nouveau chaque montant.',
  'quotes.costsPrivate':
    'Les coûts et marges ne sont visibles que par les administrateurs, jamais sur l’exemplaire du client.',
  'quotes.copyTitle': 'Devis',
  'quotes.holdsHint': 'Figure sur cet exemplaire. Un jour vide n’est pas imprimé.',
  'quotes.print': 'Imprimer l’exemplaire du client',
  'quotes.saved': 'Brouillon enregistré.',
  'quotes.moved.in-review': 'Envoyée pour examen.',
  'quotes.moved.accepted': 'Acceptée : cette version est maintenant le budget du projet.',
  'quotes.moved.rejected': 'Notée comme refusée.',
  'quotes.amended':
    'Nouveau brouillon créé à partir de cette version. La version précédente reste inchangée.',
  'quotes.error.stale': 'Quelqu’un a modifié ce devis entre-temps. Il a été relu.',
  'quotes.error.open': 'Une autre version est encore ouverte. Terminez-la d’abord.',
  'quotes.error.noLines': 'Enregistrez au moins une ligne avant d’envoyer.',
  'quotes.error.invalid': 'Un champ n’est pas valide. Vérifiez les lignes et réessayez.',
  'quotes.plan.title': 'Le plan de sécurité et de santé du client',
  'quotes.plan.requested': 'La demande de prix contient un plan de sécurité et de santé',
  'quotes.plan.advice':
    'Avec un tel plan, le soumissionnaire joint deux documents au devis : la manière dont il tient compte du plan, et un prix séparé pour les mesures de prévention. Un acheteur public ne les demande que là où le coordinateur de sécurité en démontre la nécessité. Vérifiez si les documents rendent ces pièces obligatoires. Flie ne juge pas si le plan est respecté.',
  'quotes.plan.source':
    'Source : arrêté royal du 25 janvier 2001, art. 30 (lecture par IA, non vérifiée par un spécialiste). Les petits chantiers avec un accord écrit au lieu d’un plan n’y sont pas soumis.',
  'quotes.plan.reference': 'Référence du plan',
  'quotes.plan.parts': 'Pièces ou parties demandées (facultatif)',
  'quotes.plan.asked': 'Demandé : {parts}',
  'quotes.plan.approach': 'Comment nous tenons compte du plan',
  'quotes.plan.approachHint':
    'Les mesures que vous marquez sur les lignes et l’entreprise du coordinateur sont imprimées avec ce texte. N’écrivez pas de noms de personnes.',
  'quotes.plan.addHeadings': 'Ajouter des intertitres',
  'quotes.plan.headings':
    'Ordre des travaux :\n\nMesures par risque :\n\nAccès au chantier :\n\nCoordination avec les autres :\n\nCommunication :',
  'quotes.plan.copyFrom': 'Reprendre un texte d’un autre devis',
  'quotes.plan.chooseText': 'Choisissez un devis',
  'quotes.plan.copy': 'Ajouter ce texte',
  'quotes.plan.showTexts': 'Afficher les textes antérieurs',
  'quotes.plan.noTexts': 'Aucun autre devis n’a encore un tel texte.',
  'quotes.plan.tooLong':
    'Ensemble, les textes dépassent 4 000 caractères. Raccourcissez d’abord le vôtre.',
  'quotes.plan.prevention': 'Mesure de prévention du plan de sécurité',
  'quotes.premium.title': 'Données pour une prime à la rénovation',
  'quotes.premium.hint':
    'Facultatif. La fiche de prime de la facture les reprend. Elles ne figurent pas sur l’exemplaire du client.',
  'quotes.plan.tag': 'prévention',
  'quotes.plan.total': 'Mesures de prévention : {amount} hors TVA, comprises dans le total',
  'quotes.plan.noLines':
    'Aucune ligne n’est marquée comme mesure de prévention : le prix séparé manque.',
  'quotes.plan.noApproach':
    'Approche non rédigée : la pièce expliquant comment vous tenez compte du plan manque.',
  'quotes.plan.noReference': 'La référence du plan n’est pas notée.',
  'quotes.plan.canSend': 'Vous pouvez tout de même envoyer le devis.',
  'quotes.plan.priceTitle': 'Calcul de prix séparé des mesures de prévention',
  'quotes.plan.included':
    'Ces montants sont compris dans le prix du devis. Ils ne s’y ajoutent pas.',
  'quotes.plan.priceTotal': 'Total des mesures de prévention hors TVA',
  'quotes.plan.approachTitle': 'Comment nous tenons compte du plan de sécurité et de santé',
  'quotes.plan.quotation': 'Devis',
  'quotes.plan.project': 'Projet',
  'quotes.plan.notRecorded': 'non noté',
  'quotes.plan.measures': 'Mesures de prévention dans notre devis',
  'quotes.plan.coordinator': 'Entreprise du coordinateur de sécurité',
  'quotes.plan.coordinatorFailed':
    'L’entreprise du coordinateur n’a pas pu être lue. Rechargez la page avant d’imprimer.',
  'quotes.plan.print': 'Imprimer les deux pièces',
  'extras.measure': 'Commande davantage de la mesure de prévention « {description} » dans',
  'measures.title': 'Mesures de prévention commandées plus tard',
  'measures.intro':
    'Si le client commande davantage d’une mesure marquée, commencez ici le travail supplémentaire. Il devient un devis distinct au prix de la ligne, que le client peut approuver. La version acceptée ne change pas.',
  'measures.quoted': 'Dans cette version : {amount} hors TVA',
  'measures.quantity': 'Commandé plus tard ({unit})',
  'measures.start': 'Commencer un travail supplémentaire',
  'measures.startNamed': 'Commencer un travail supplémentaire : {description}',
  'measures.newTitle': 'Supplément : {description}',
  'measures.noQuantity': 'Indiquez la quantité commandée.',
  'measures.noTaxCode':
    'Le code TVA de cette ligne est désactivé et aucun autre n’a son taux. Ajoutez-en un d’abord.',
  'contract.title': 'Client particulier : contrôle du contrat',
  'contract.intro':
    'Pour un contrat avec un client particulier. Conseils tirés des textes de loi cités ci-dessous, non vérifiés par un juriste. Rien ici ne bloque le devis ni une facture.',
  'contract.unrecorded': 'Non renseigné',
  'contract.answer.yes': 'Oui',
  'contract.answer.no': 'Non',
  'contract.answer.adviser': 'Demander au conseiller',
  'contract.article': 'art. {article}',
  'contract.tone.warn': 'À vérifier',
  'contract.tone.ask': 'Inconnu',
  'contract.tone.ok': 'En ordre',
  'contract.tone.info': 'Bon à savoir',
  'contract.source.insurance': 'Loi du 31 mai 2017 sur l’assurance de la responsabilité décennale',
  'contract.source.breyne': 'Loi Breyne du 9 juillet 1971',
  'contract.source.breyne-decree': 'Arrêté royal du 21 octobre 1971',
  'contract.source.consumer': 'Code de droit économique',
  'contract.fact.architectRequired':
    'Travaux à une habitation pour lesquels un architecte est légalement obligatoire',
  'contract.hint.architectRequired':
    'Pour une habitation en Belgique. L’architecte ou la commune peut le dire.',
  'contract.fact.breyne': 'Contrat de construction soumis à la loi Breyne',
  'contract.hint.breyne':
    'Construire ou fournir une habitation que le client commence à payer avant l’achèvement. Transformation ou agrandissement seulement si le contrat transfère aussi la propriété et si les travaux coûtent au moins 80 % du prix de vente et plus de 18 600 € (arrêté royal du 21 octobre 1971, art. 1er, § 5).',
  'contract.fact.offPremises': 'Signé en dehors de votre établissement',
  'contract.hint.offPremises':
    'Par exemple au domicile du client, ou convenu là et signé juste après. Accepté par e-mail, téléphone ou en ligne ? Choisissez alors « Demander au conseiller » : le client peut aussi avoir 14 jours (Code de droit économique, art. VI.47).',
  'contract.fact.newOrConverted': 'Construction neuve ou transformation importante',
  'contract.hint.newOrConverted':
    'Le Code ne dit pas quand une transformation est importante. En cas de doute, demandez à votre conseiller.',
  'contract.fact.depositCents': 'Acompte demandé à la signature (€, TVA comprise)',
  'contract.fact.worksDoneCents': 'Valeur des travaux exécutés à ce jour (€, TVA comprise)',
  'contract.fact.askedCents': 'Demandé à ce jour, acompte compris (€, TVA comprise)',
  'contract.fact.guarantee': 'Garantie pour le client',
  'contract.guarantee.deposit':
    'Cautionnement de 5 % : nous répondons aux exigences de l’agréation des entrepreneurs',
  'contract.guarantee.completion': 'Garantie d’achèvement : nous n’y répondons pas',
  'contract.fact.signedOn': 'Contrat signé le',
  'contract.fact.conditionMetOn': 'Appris la réalisation de la condition suspensive le',
  'contract.fact.guaranteeProofOn': 'Preuve de la garantie remise le',
  'contract.fact.certificateGivenOn': 'Attestation d’assurance remise le',
  'contract.fact.provisionalOn': 'Acte de réception provisoire signé le',
  'contract.fact.firstReleaseOn': 'Libération de la première moitié demandée le',
  'contract.fact.finalOn': 'Acte de réception définitive signé le',
  'contract.fact.secondReleaseOn': 'Libération de la seconde moitié demandée le',
  'contract.items.title': 'Ce que le contrat doit contenir',
  'contract.item.present': 'Dans le contrat',
  'contract.item.missing': 'Manquant',
  'contract.item.owner': 'Le propriétaire du terrain et des constructions existantes',
  'contract.item.permit': 'Date et conditions du permis de bâtir, ou la condition de son obtention',
  'contract.item.financing':
    'Si le contrat dépend du financement du client, pendant trois mois au plus',
  'contract.item.description': 'Description précise des parties privatives et communes',
  'contract.item.plans':
    'Plans et cahiers des charges détaillés, signés par un architecte, en annexe',
  'contract.item.price':
    'Prix total, modalités de paiement et mention que le prix peut être révisé',
  'contract.item.subsidies':
    'Les aides régionales au logement, avec leurs conditions de base en annexe',
  'contract.item.term': 'Date de début, délai et indemnité de retard d’au moins un loyer normal',
  'contract.item.acceptance': 'Mode de réception des travaux',
  'contract.item.fifteen-days':
    'Que les deux parties connaissent ces données et documents depuis quinze jours',
  'contract.item.nullity':
    'Le droit d’invoquer la nullité dans un alinéa distinct en gras, avec le texte intégral des art. 7 et 12',
  'contract.save': 'Enregistrer le contrôle',
  'contract.saved': 'Contrôle enregistré.',
  'contract.stale':
    'Quelqu’un a modifié ceci entre-temps. Les données ont été relues ; vérifiez-les et enregistrez à nouveau.',
  'contract.badAmount':
    'Saisissez les montants en euros avec deux décimales au plus, par exemple 1250 ou 1250,50.',
  'contract.note.architect-ask':
    'On ne sait pas si un architecte est obligatoire, ni donc si le contrat doit mentionner votre assurance décennale. Demandez à l’architecte ou à votre conseiller.',
  'contract.note.architect-no':
    'Pas d’architecte obligatoire : cette loi n’exige aucune mention de l’assurance.',
  'contract.note.insurance-missing':
    'Tout document contractuel doit mentionner l’assureur, son numéro d’entreprise et le numéro de police. Votre assurance n’est pas encore renseignée.',
  'contract.note.insurance-mention':
    'Imprimé sur l’exemplaire du client : {insurer}, numéro d’entreprise {number}, police {policy}. Indiquez-le aussi sur tout autre document contractuel.',
  'contract.note.certificate-due':
    'Remettez l’attestation d’assurance au client et à l’architecte avant le début des travaux.',
  'contract.note.certificate-given':
    'Attestation d’assurance remise le {date}. Gardez-en un exemplaire sur le chantier.',
  'contract.note.breyne-ask':
    'On ne sait pas si la loi Breyne s’applique ; la liste de contrôle est donc inconnue. Demandez à votre conseiller avant que le client signe ou paie.',
  'contract.note.breyne-no': 'Renseigné comme contrat hors loi Breyne : pas de liste de contrôle.',
  'contract.note.items-missing': 'Manque au contrat : {items}.',
  'contract.note.items-unknown': 'Pas encore vérifié : {items}.',
  'contract.note.items-complete':
    'Chaque point de la liste est renseigné comme présent dans le contrat.',
  'contract.note.deposit-high': 'L’acompte de {deposit} dépasse 5 % du prix total, soit {limit}.',
  'contract.note.deposit-ok':
    'L’acompte de {deposit} ne dépasse pas 5 % du prix total, soit {limit}.',
  'contract.note.deposit-unknown':
    'Acompte pas encore comparé. Il est limité à 5 % du prix total : {limit} pour cette version.',
  'contract.note.claim-high':
    'Vous avez demandé {asked} au total, plus que les {done} de travaux exécutés. Les paiements partiels ne peuvent dépasser le prix des travaux exécutés.',
  'contract.note.claim-ok':
    'Vous avez demandé {asked} au total, dans la limite des {done} de travaux exécutés.',
  'contract.note.claim-unknown':
    'Saisissez la valeur des travaux exécutés pour la comparer à ce que vous avez demandé. Les paiements partiels ne peuvent la dépasser.',
  'contract.note.guarantee-ask':
    'Choisissez la garantie : un cautionnement de 5 % si vous répondez, pour ces travaux, aux exigences de l’agréation des entrepreneurs, sinon une garantie d’achèvement.',
  'contract.note.guarantee-deposit':
    'Cautionnement de 5 % du prix du bâtiment, arrondi au millier supérieur, auprès de la Caisse des Dépôts et Consignations. La moitié est libérée à chaque réception.',
  'contract.note.guarantee-completion':
    'Un établissement de crédit, une entreprise hypothécaire ou un assureur se porte caution de l’achèvement des travaux.',
  'contract.note.proof-unknown':
    'Le client reçoit la preuve de la garantie dans les 30 jours de la signature. Saisissez le jour de la signature pour voir le dernier jour.',
  'contract.note.proof-due': 'Remettez au client la preuve de la garantie au plus tard le {due}.',
  'contract.note.proof-overdue':
    'La preuve de la garantie était attendue pour le {due} et n’est pas renseignée.',
  'contract.note.proof-given': 'Preuve de la garantie remise le {date}.',
  'contract.note.proof-late':
    'Preuve de la garantie remise le {date}, après le dernier jour, le {due}.',
  'contract.note.acceptance-deed':
    'Les réceptions provisoire et définitive ne se prouvent que par un acte écrit et contradictoire.',
  'contract.note.final-from':
    'Réception définitive au plus tôt le {from}, un an après la réception provisoire.',
  'contract.note.final-early':
    'La réception définitive le {date} est trop tôt : un an après la réception provisoire, c’est le {from}.',
  'contract.note.release-first':
    'Le client libère la première moitié du cautionnement au plus tard le {due}, 15 jours après votre demande.',
  'contract.note.release-second':
    'Le client libère la seconde moitié du cautionnement au plus tard le {due}, 15 jours après votre demande.',
  'contract.note.completion-ends': 'La garantie d’achèvement prend fin à la réception provisoire.',
  'contract.note.premises-ask':
    'On ne sait pas où le contrat est signé, ni donc si le client peut se rétracter. En cas de doute, demandez à votre conseiller.',
  'contract.note.premises-no':
    'Signé dans votre établissement : le droit de rétractation des contrats signés ailleurs ne joue pas. Accepté par e-mail, téléphone ou en ligne ? Le client peut alors quand même avoir 14 jours (art. VI.47) : demandez à votre conseiller.',
  'contract.note.withdrawal-ask':
    'On ne sait pas s’il s’agit d’une construction neuve ou d’une transformation importante, ni donc si le client peut se rétracter. Demandez à votre conseiller avant la signature.',
  'contract.note.withdrawal-none':
    'Pas de texte de rétractation : il n’y a pas de droit de rétractation pour une construction neuve ou une transformation importante. Informez-en le client avant la signature.',
  'contract.note.withdrawal-applies':
    'Le client peut se rétracter dans les 14 jours. Remettez l’information sur la rétractation et le formulaire type avant la signature ; sans eux, le client a 12 mois de plus. Les réparations urgentes pour lesquelles le client vous a appelé sont une exception.',
  'contract.note.withdrawal-until':
    'Signé : le client peut se rétracter jusqu’au {date} inclus, pour un contrat de services.',
  'contract.note.withdrawal-moved':
    'Signé : le client peut se rétracter jusqu’au {date} inclus, pour un contrat de services. Les 14 jours se terminent le {counted}, un jour de week-end ou férié, donc le délai court jusqu’au jour ouvrable suivant (règlement 1182/71, art. 3).',
  'contract.copy.insurance':
    'Assurance de la responsabilité décennale : {insurer}, numéro d’entreprise {number}, numéro de police {policy}.',
  'contract.copy.dutchOnly':
    'Le texte de rétractation ci-dessous est le modèle officiel néerlandais ; Flie ne dispose pas du texte officiel français. Pour un client qui lit une autre langue, utilisez le modèle officiel dans cette langue. Complétez les pointillés à la main.',
  'contract.insurance.title': 'Assurance de la responsabilité décennale',
  'contract.insurance.intro':
    'À saisir une seule fois, comme sur votre attestation. Un devis pour des travaux à une habitation qui exigent un architecte la mentionne.',
  'contract.insurance.name': 'Assureur',
  'contract.insurance.number': 'Numéro d’entreprise de l’assureur',
  'contract.insurance.policy': 'Numéro de police',
  'contract.insurance.numberDoubt':
    'Ce n’est pas un numéro d’entreprise belge valable. Vérifiez-le sur votre attestation ; un assureur étranger peut avoir un autre numéro.',
  'contract.insurance.save': 'Enregistrer l’assurance',
  'contract.insurance.saved': 'Assurance enregistrée.',
  'contract.insurance.incomplete': 'Indiquez l’assureur, son numéro et le numéro de police.',
  'contract.insurance.link': 'La renseigner sous Devis',
  'signature.title': 'Signature du client',
  'signature.ask': 'Faire signer le client',
  'signature.signedBy': 'Signé par {name}',
  'signature.earlierVersion': 'Pour une version antérieure : le travail actuel n’est pas signé',
  'signature.drawingOf': 'Signature de {name}',
  'signature.waiting': 'En attente d’envoi',
  'signature.discard': 'Abandonner',
  'signature.note': 'Remarque : {note}',
  'signature.today': 'Date : {date}',
  'signature.purpose': 'Je confirme que ce travail a été réalisé comme décrit.',
  'signature.name': 'Votre nom',
  'signature.draw': 'Signez ci-dessous avec le doigt (facultatif)',
  'signature.pad': 'Zone de signature',
  'signature.privacy':
    'L’entreprise conserve votre nom, votre signature et, si vous la donnez, votre adresse e-mail avec cet ordre de travail, aussi longtemps qu’elle conserve l’ordre, pour vous envoyer votre copie.',
  'signature.sign': 'Signer',
  'signature.clear': 'Effacer',
  'signature.cancel': 'Annuler',
  'signature.nameMissing': 'Indiquez le nom du client.',
  'signature.thanks': 'Signé. Merci.',
  'signature.refused.stale-version':
    'L’ordre a changé après que le client l’a vu. Faites signer à nouveau.',
  'signature.refused.not-signable': 'Seul un travail terminé peut être signé.',
  'signature.refused.changed-since-shown':
    'Le travail a changé après que le client l’a vu. Faites signer à nouveau.',
  'signature.refused.already-signed': 'Cette version du travail est déjà signée.',
  'signature.refused.other': 'La signature a été refusée.',
  'compliance.timing.before-work-each-day':
    'Échéance : chaque jour, avant d’entrer sur le chantier.',
  'compliance.timing.in-real-time':
    'Échéance : au moment même. Flie n’envoie un enregistrement que jusqu’à 10 minutes après le geste.',
  'compliance.timing.before-works-start':
    'Échéance : avant le début des travaux (loi du 27 juin 1969, art. 30bis, § 7). Si le chantier exige une notification préalable, elle est due au moins 15 jours calendrier avant le début des travaux, ou le premier jour pour des travaux urgents (arrêté royal du 25 janvier 2001, art. 46 et 47).',
  'myDuties.realTime':
    'Enregistrez au moment même. Flie n’envoie un enregistrement que jusqu’à 10 minutes après le geste ; un enregistrement plus tardif n’est pas envoyé.',
  'copy.show': 'Copie pour le client',
  'copy.hide': 'Masquer la copie',
  'copy.title': 'Travail terminé, signé par le client',
  'copy.signed': 'Signé par {name} le {time}.',
  'copy.version': 'Version {version} de l’ordre de travail.',
  'copy.digest': 'Empreinte de ce qui a été signé (SHA-256) : {digest}',
  'copy.noLegal':
    'Une trace de la confirmation du client, conservée avec l’ordre de travail. Flie ne se prononce pas sur sa valeur juridique.',
  'copy.print': 'Imprimer ou enregistrer en PDF',
  'signature.email': 'Adresse e-mail pour votre copie (facultatif)',
  'signature.emailInvalid': 'Ceci ne ressemble pas à une adresse e-mail.',
  'copy.mailFromPhone': 'Envoyer depuis mon téléphone',
  'copy.shareImage': 'Partager en image',
  'copy.mailFromCompany': 'Envoyer par l’entreprise',
  'copy.address': 'Adresse du client : {address}',
  'copy.sent': 'Envoyé à {address} le {time}.',
  'copy.failed': 'Non envoyé à {address} le {time}.',
  'copy.sentNow': 'Envoyé à {address}.',
  'copy.failedNow': 'L’e-mail à {address} n’a pas été envoyé.',
  'copy.noShare': 'Ce téléphone ne peut pas partager la copie en image.',
  'copy.error.unauthorized': 'Le service de messagerie a refusé la clé de l’entreprise.',
  'copy.error.rejected': 'Le service de messagerie a refusé le message ou l’adresse.',
  'copy.error.rate-limited':
    'La limite du service de messagerie est atteinte ; réessayez plus tard.',
  'copy.error.unavailable': 'Le service de messagerie est injoignable ; réessayez plus tard.',
  'catena.title': 'Comparer avec Catena (ONSS)',
  'catena.hint':
    'Récupère les déclarations de votre entreprise auprès de l’ONSS et les compare avec la chaîne ci-dessus. Cela ne conserve rien et ne modifie rien auprès de l’ONSS.',
  'catena.mock': 'Données de test : rien ne vient de l’ONSS',
  'catena.simulation': 'Simulation de l’ONSS',
  'catena.fetch': 'Récupérer de Catena',
  'catena.busy': 'Lecture…',
  'catena.none': 'Catena ne montre aucune déclaration à laquelle votre entreprise participe.',
  'catena.choose': 'Choisissez la déclaration de ce projet.',
  'catena.from': 'à partir du {day}',
  'catena.compare': 'Comparer',
  'catena.compareWith': 'Comparer avec {reference}',
  'catena.more':
    'Les {shown} premières sur {total} sont affichées. Cherchez-en une autre dans le service de l’ONSS.',
  'catena.compared': 'Comparé avec {reference}',
  'catena.notJudged':
    'Les entreprises sont reconnues à leur numéro d’entreprise. Chaque côté peut être dépassé ; Flie ne juge pas lequel.',
  'catena.status': 'Statut auprès de l’ONSS : {status}.',
  'catena.partial': 'Tout n’a pas pu être lu : une entreprise peut manquer ici.',
  'catena.both': 'Des deux côtés',
  'catena.same': 'aucune différence trouvée',
  'catena.onlyCatena': 'Seulement dans Catena',
  'catena.onlyFlie': 'Seulement dans Flie',
  'catena.withoutNumber': 'Dans Flie sans numéro d’entreprise, donc non comparées',
  'catena.use': 'Utiliser cette référence',
  'catena.useFor': 'Utiliser cette référence pour {name}',
  'catena.unnamed': 'Une entreprise sans nom ni numéro',
  'catena.notShown': 'Catena ne montre pas de déclaration {reference} à votre entreprise.',
  'catena.ownNumber':
    'Ajoutez d’abord votre propre entreprise à la chaîne, avec son numéro d’entreprise.',
  'catena.refused': 'L’ONSS a refusé la demande ({code}). Rien n’a été lu.',
  'catena.unreadable': 'La réponse de l’ONSS n’avait pas la forme publiée : Flie n’en montre rien.',
  'catena.unavailable': 'L’ONSS n’a pas répondu. Rien n’a été lu ; vous pouvez réessayer.',
  'catena.noToken':
    'L’ONSS n’a pas donné accès. La personne qui gère cette installation vérifie les réglages de Catena.',
  'catena.differs.starts': 'Commence le {flie} dans Flie, le {catena} dans Catena.',
  'catena.differs.ends': 'Se termine le {flie} dans Flie, le {catena} dans Catena.',
  'catena.differs.amount':
    '{flie} hors TVA dans Flie, {catena} dans Catena, qui ne dit pas si la TVA est comprise.',
  'catena.differs.hiredBy':
    'Engagée par {flie} dans Flie, par le numéro d’entreprise {catena} dans Catena.',
  'catenaDeclare.sent': 'Envoyé à Catena',
  'catenaDeclare.title': 'Déclarer comme sous-traitant dans Catena',
  'catenaDeclare.start': 'Déclarer dans Catena',
  'catenaDeclare.startFor': 'Déclarer {name} dans Catena',
  'catenaDeclare.hirerFirst':
    'l’entreprise qui l’a engagée n’est pas dans cette déclaration ; déclarez-la d’abord.',
  'catenaDeclare.notContractor':
    'Seul l’entrepreneur qui a déclaré ces travaux peut ajouter des sous-traitants. Signalez-lui les vôtres avant qu’ils commencent.',
  'catenaDeclare.under': 'Engagée par {hirer} sous',
  'catenaDeclare.startsOn': 'Premier jour de son travail',
  'catenaDeclare.endsOn': 'Dernier jour de son travail (obligatoire si les travaux ont une fin)',
  'catenaDeclare.activities': 'Ce qu’elle fait (au moins une activité, de la liste de l’ONSS)',
  'catenaDeclare.risks': 'Risques de son travail (de la liste de l’ONSS)',
  'catenaDeclare.check': 'Vérifier avant l’envoi',
  'catenaDeclare.period': 'du {from} au {to}',
  'catenaDeclare.confirm':
    'Signaler à l’ONSS que {hirer} a engagé {name} ({number}) pour les travaux déclarés sous {reference} ?',
  'catenaDeclare.noUndo':
    'Flie l’envoie une seule fois et ne peut pas le reprendre. Vous le modifiez ou le supprimez dans le service de l’ONSS.',
  'catenaDeclare.yes': 'Oui, déclarer',
  'catenaDeclare.change': 'Modifier',
  'catenaDeclare.state.declared': 'déclarée, contrat {reference}.',
  'catenaDeclare.state.unconfirmed':
    'pas de réponse claire de l’ONSS : elle est peut-être déclarée, peut-être pas. Recherchez-la avant toute autre chose.',
  'catenaDeclare.state.refused': 'l’ONSS l’a refusée ({code}). Rien n’a été déclaré.',
  'catenaDeclare.state.noToken': 'l’ONSS n’a pas donné accès : rien n’a été envoyé.',
  'catenaDeclare.state.absent': 'vous l’avez recherchée et Catena ne l’avait pas.',
  'catenaDeclare.lookUp': 'Rechercher',
  'catenaDeclare.lookUpFor': 'Rechercher {name} dans Catena',
  'catenaDeclare.foundLine': 'Catena a cette entreprise, {period}.',
  'catenaDeclare.thisOne': 'C’est celle-ci',
  'catenaDeclare.notFound':
    'Catena ne la montre pas maintenant. Une demande peut arriver en retard : ne confirmez qu’après dix minutes.',
  'catenaDeclare.absent': 'Elle n’y est pas',
  'catenaDeclare.error.notInCatena': 'Catena ne montre plus cela. Récupérez-le à nouveau.',
  'catenaDeclare.error.hirer':
    'Dans Catena, une autre entreprise est à la place de celle qui l’a engagée. Récupérez la déclaration et corrigez d’abord la chaîne.',
  'catenaDeclare.error.alreadyThere':
    'Catena a déjà cette entreprise ici. Récupérez la déclaration à nouveau.',
  'catenaDeclare.error.alreadySent':
    'Cette entreprise a déjà été envoyée. Recherchez d’abord cet envoi.',
  'catenaDeclare.error.otherReference':
    'Selon la chaîne, cette entreprise est déclarée sous une autre référence. Corrigez cela d’abord.',
  'catenaDeclare.error.delivery':
    'Flie ne déclare pas les livraisons de béton. Utilisez le service de l’ONSS.',
  'catenaDeclare.error.tooSoon':
    'L’envoi date de moins de dix minutes. Regardez à nouveau plus tard.',
  'catenaDeclare.error.outside':
    'Ces jours sont hors de la période que Catena a pour l’entreprise qui l’a engagée.',
  'catenaDeclare.error.start': 'Indiquez le premier jour.',
  'catenaDeclare.error.end': 'Ces travaux ont une fin : l’ONSS demande le dernier jour.',
  'catenaDeclare.error.order': 'Le dernier jour précède le premier.',
  'catenaDeclare.error.activity': 'Choisissez au moins une activité.',
  'catenaDeclare.error.refused': 'L’ONSS a refusé la demande ({code}). Rien n’a été envoyé.',
  'catenaDeclare.error.unavailable':
    'Catena n’a pas pu être lue : rien n’a été envoyé. Vous pouvez réessayer.',
  'catenaDeclare.error.unread':
    'Les envois précédents à Catena n’ont pas pu être lus. Rechargez la page.',
  'handover.back': 'Projets & chantiers',
  'handover.title': 'Dossier de réception',
  'handover.loading': 'Lecture des listes du projet…',
  'handover.intro':
    'Ce que Flie détient pour la réception de ce projet. Ce qui n’est pas enregistré est nommé, pour que vous voyiez ce qui reste ouvert. Flie ne certifie rien et ne dit pas que le dossier est complet.',
  'handover.cut':
    'Ce projet compte plus d’enregistrements de matériaux ou de bons de travail acceptés que Flie n’en affiche à la fois. Les plus anciens peuvent manquer ci-dessous.',
  'handover.file': 'Fichier du dossier',
  'handover.download': 'Télécharger en CSV',
  'handover.earlier': 'Comparer avec un téléchargement précédent',
  'handover.earlierHint': 'Choisissez le fichier CSV. Il reste sur cet appareil.',
  'handover.same': 'Rien n’a changé depuis le {day}.',
  'handover.changes': '{count} changements depuis le {day}',
  'handover.added': 'Nouveau : {now}',
  'handover.gone': 'Ne figure plus dans le dossier. Avant : {before}',
  'handover.changed': 'Avant : {before}. Maintenant : {now}',
  'handover.none': 'Rien d’enregistré.',
  'handover.bundle': 'Tout en un seul téléchargement',
  'handover.bundleHint':
    'Un fichier ZIP avec le dossier, une liste de ses fichiers et ce que vous cochez ici. Des personnes peuvent apparaître sur les photos et une signature contient un nom : vérifiez-les avant de transmettre le fichier.',
  'handover.bundleWith': 'À mettre dans le fichier',
  'customerHandover.bundleHint':
    'Ou tout dans un seul fichier ZIP, avec les documents que vous pouvez ouvrir : {count}.',
  'bundle.download': 'Télécharger en un seul fichier (ZIP)',
  'bundle.working': 'Lecture du fichier {done} sur {total}…',
  'bundle.done': '{name} est enregistré. Fichiers inclus, outre les listes : {count}.',
  'bundle.missing': '{count} fichiers ne sont plus dans Flie. files.csv les nomme aussi :',
  'bundle.tooLarge':
    'Les fichiers dépassent ensemble {max} Mo, plus que ce que cet appareil met dans un fichier.',
  'bundle.offline': 'Rien n’a été enregistré : pas de connexion. Réessayez une fois en ligne.',
  'bundle.failed': 'Rien n’a été enregistré, car un fichier n’a pas pu être lu. Réessayez.',
  'handover.notHeld':
    'Absents de Flie : le dossier d’intervention ultérieure du coordinateur, les plans que personne n’a ajoutés ci-dessus et tout ce qui n’a pas de fichier ici. Ajoutez-les vous-même.',
  'handover.open': 'Ouvrir le dossier de réception',
  'handover.photos': 'Photos : {count}',
  'handover.proofs': 'Livraisons, matériaux et photos liés : {count}',
  'handover.file.not-a-dossier': 'Ce n’est pas un fichier de réception de Flie.',
  'handover.file.other-project': 'Ce fichier concerne un autre projet.',
  'handover.section.certificates': 'Certificats et garanties',
  'handover.section.work': 'Bons de travail',
  'handover.section.signatures': 'Signature du client sur les travaux acceptés',
  'handover.section.photos': 'Photos des travaux',
  'handover.section.materials': 'Matériaux utilisés',
  'handover.section.energy': 'Preuves pour la déclaration de performance énergétique',
  'handover.section.documents': 'Documents des produits, as-built et d’entretien',
  'handover.section.snags': 'Réserves',
  'handover.state.present': 'Présent',
  'handover.state.not-applicable': 'Sans objet',
  'handover.state.not-recorded': 'Non enregistré',
  'handover.state.signed': 'Signé',
  'certificates.title': 'Certificats et garanties',
  'certificates.intro':
    'Suivez les documents que d’autres délivrent pour ce projet, par référence. Flie n’en délivre aucun, ne conserve aucune copie et ne dit pas lesquels sont nécessaires.',
  'certificates.summary': '{present} présents, {none} sans objet, {open} non enregistrés',
  'certificates.present': 'Présent',
  'certificates.notRecorded': 'Non enregistré',
  'certificates.notApplicable': 'Sans objet',
  'certificates.notApplicableOne': 'Sans objet : {name}',
  'certificates.record': 'Enregistrer',
  'certificates.recordOne': 'Enregistrer : {name}',
  'certificates.remove': 'Supprimer',
  'certificates.removeOne': 'Supprimer : {name}',
  'certificates.addWarranty': 'Ajouter une garantie',
  'certificates.addOther': 'Ajouter un autre document',
  'certificates.label': 'Nom de la garantie ou du document',
  'certificates.reference': 'Référence (facultative)',
  'certificates.issuer': 'Délivré par, une entreprise ou un organisme (facultatif)',
  'certificates.issuedOn': 'Date (facultative)',
  'certificates.save': 'Enregistrer',
  'certificates.saved': 'Enregistré : {name}.',
  'certificates.removed': 'Supprimé : {name}.',
  'certificates.named': '{kind} : {label}',
  'certificates.taken': 'Ce document est déjà enregistré. Supprimez-le d’abord pour le corriger.',
  'certificates.electrical.title': 'Installation électrique : contrôle avant usage',
  'certificates.electrical.before':
    'Nouvelle installation : un organisme agréé la contrôle sur place avant sa mise en usage (section 6.4.1). Celui qui fournit le courant s’assure d’abord que le rapport existe (6.4.6.2).',
  'certificates.electrical.change':
    'Modification ou extension importante : le même contrôle avant la mise en usage, pour la partie ajoutée ou modifiée (6.4.7.3).',
  'certificates.electrical.papers':
    'Habitations : le responsable de l’exécution établit les schémas unifilaires et les plans de position. Si l’installation est conforme, ce responsable et l’organisme agréé les signent et les datent. Le propriétaire reçoit le rapport et les plans signés (3.1.2.1).',
  'certificates.electrical.faults':
    'Infractions constatées lors de ce contrôle : n’utilisez pas l’installation, ou cette partie (9.1.3.1).',
  'certificates.electrical.site':
    'Votre propre installation temporaire sur chantier : contrôlée avant chaque usage si elle est composée d’éléments séparés, comme des tableaux et des câbles, et au premier usage si elle forme un ensemble fixe, comme une baraque de chantier (6.4.7.2).',
  'certificates.electrical.again':
    'Ensuite : tous les 25 ans pour les habitations, chaque année pour les installations temporaires, tous les 5 ans pour la plupart des autres (6.5.2).',
  'certificates.electrical.note':
    'RGIE, Livre 1, version 07 du 15 septembre 2026, lu en néerlandais. Une sélection : hors habitations, il existe des exceptions pour des impératifs d’exploitation. Non validé par un spécialiste. Flie ne contrôle et n’envoie rien.',
  'certificates.energy.title': 'Déclaration PEB (performance énergétique)',
  'certificates.energy.flanders':
    'Flandre : les travaux ne commencent qu’après le dépôt de la déclaration de commencement par le rapporteur. Si le déclarant, votre client, demande les données des matériaux et installations réellement utilisés, donnez-les immédiatement. Pour un bâtiment neuf, la déclaration est due dans les douze mois de la mise en usage ou de la fin des travaux, et au plus tard six ans après le permis ; pour les autres travaux, dans les six ans du permis.',
  'certificates.energy.flanders.source':
    'Décret flamand sur l’énergie du 8 mai 2009, art. 11.1.7, 11.1.8 et 11.1.11',
  'certificates.energy.wallonia':
    'Wallonie : vous devez donner au responsable PEB tout document ou renseignement nécessaire, et l’accès au chantier. Pour un bâtiment neuf ou une rénovation importante, la déclaration finale est due dans les douze mois de la fin des travaux ; pour un bâtiment neuf, l’occupation peut aussi faire courir ce délai.',
  'certificates.energy.wallonia.source': 'Décret du 28 novembre 2013, art. 20, 24 et 26',
  'certificates.energy.brussels':
    'Bruxelles : le conseiller PEB a libre accès au chantier et est informé par écrit de chaque modification du projet. Pour les unités neuves et les rénovations lourdes, le déclarant notifie le début au plus tard huit jours avant, et introduit la déclaration au plus tard deux mois après la fin des travaux ou après la réception provisoire.',
  'certificates.energy.brussels.source':
    'Code bruxellois de l’air, du climat et de la maîtrise de l’énergie (COBRACE), art. 2.2.8, 2.2.9 et 2.2.11',
  'certificates.energy.note':
    'Lu le 23 décembre 2026 et non validé par un spécialiste. Tous les projets n’ont pas besoin d’une déclaration, et des exceptions existent : demandez au rapporteur, responsable ou conseiller. Flie ne calcule et n’envoie rien.',
  'certificates.gas.title': 'Nouvelle installation de gaz',
  'certificates.gas.flanders':
    'Flandre : avant la mise en service d’une installation intérieure entièrement ou partiellement neuve, l’utilisateur du réseau remet au gestionnaire de réseau une attestation de conformité. Elle montre que l’installation répond aux normes NBN en vigueur. L’arrêté ne dit pas qui l’établit.',
  'certificates.gas.flanders.source':
    'Arrêté du gouvernement flamand du 29 mai 2026, art. 72, en vigueur depuis le 26 juillet 2026',
  'certificates.gas.wallonia':
    'Wallonie : l’installateur remet au gestionnaire de réseau une déclaration de conformité avec un schéma de l’installation. Un organisme de contrôle agréé la valide par un rapport après un contrôle sur place. Le gestionnaire ne demande pas ce rapport si un installateur habilité a réalisé les travaux.',
  'certificates.gas.wallonia.source':
    'Arrêté du gouvernement wallon du 12 juillet 2007, art. 98, § 3',
  'certificates.gas.brussels':
    'Bruxelles : avant la mise en service du point d’accès, l’utilisateur du réseau remet au gestionnaire de réseau un rapport d’un installateur habilité ou d’un organisme de contrôle agréé. Il montre que l’installation répond aux règles.',
  'certificates.gas.brussels.source':
    'Règlement technique gaz, art. 3.20, § 2, dans la version applicable à partir du 1er janvier 2027 (décision 414 de Brugel). La version antérieure n’a pas été lue.',
  'certificates.gas.note':
    'Lu le 23 décembre 2026 et non validé par un spécialiste. Flie ne contrôle et n’envoie rien. Demandez au gestionnaire de réseau quels documents il lui faut.',
  'certificates.kind.electrical-inspection': 'Rapport de contrôle électrique',
  'certificates.kind.gas-installer': 'Gaz : déclaration de l’installateur',
  'certificates.kind.gas-inspection': 'Gaz : rapport de l’organisme de contrôle',
  'certificates.kind.energy-performance': 'Certificat ou déclaration PEB',
  'certificates.kind.airtightness': 'Rapport du test d’étanchéité à l’air',
  'certificates.kind.asbestos': 'Attestation ou inventaire amiante',
  'certificates.kind.demolition': 'Attestation de démolition',
  'certificates.kind.warranty': 'Garantie',
  'certificates.kind.other': 'Autre document',
  'worksCopy.title': 'Copie de la déclaration de travaux',
  'worksCopy.own':
    'Votre entreprise a déclaré les travaux. Gardez une copie sur le chantier, à un endroit facilement accessible au personnel et aux autres personnes intéressées, du premier au dernier jour.',
  'worksCopy.other':
    '{name} a déclaré les travaux. Si la déclaration mentionne votre entreprise comme première entreprise de construction (commission paritaire 124) à travailler ici, vous recevez une copie et la gardez sur le chantier, à un endroit facilement accessible au personnel et aux autres personnes intéressées.',
  'worksCopy.reference': 'Référence : {reference}.',
  'worksCopy.day': 'Déclaré le {day}.',
  'worksCopy.source':
    'Convention du 4 décembre 2014 de la commission paritaire 124, art. 4, obligatoire par arrêté royal du 2 juillet 2015. Pour les entreprises de cette commission. Une IA a lu ce texte ; aucun juriste ne l’a vérifié. Flie n’enregistre pas si la copie s’y trouve.',
  'claimStatement.open': 'État détaillé',
  'claimStatement.openOne': 'État détaillé : {name}',
  'claimStatement.back': 'Projets et chantiers',
  'claimStatement.intro':
    'Une déclaration de créance s’appuie sur un état des travaux exécutés. Indiquez par poste la quantité de cette déclaration uniquement ; Flie ajoute les précédentes. Rien n’est envoyé à l’autorité.',
  'claimStatement.loading': 'Chargement…',
  'claimStatement.missing': 'Cette déclaration de créance n’existe plus.',
  'claimStatement.items': 'Postes du métré',
  'claimStatement.itemsHint': 'Repris des devis acceptés du projet et des états précédents.',
  'claimStatement.noItems':
    'Ce projet n’a pas de devis accepté. Ajoutez les postes vous-même ci-dessous.',
  'claimStatement.listed': 'Au métré : {quantity} à {price}',
  'claimStatement.earlier': 'Déclarations précédentes : {quantity}',
  'claimStatement.quantity': 'Quantité dans cette déclaration ({unit})',
  'claimStatement.toDate': 'À ce jour : {quantity} · cette déclaration : {amount}',
  'claimStatement.above': 'Au-delà de la quantité présumée : {quantity}',
  'claimStatement.recorded': 'Enregistré sur les bons de travail',
  'claimStatement.recordedNone': 'Choisissez un matériau',
  'claimStatement.recordedLeft':
    'Enregistré à ce jour : {total}. Pas dans les déclarations précédentes : {left}.',
  'claimStatement.recordedUse': 'Reprendre {quantity}',
  'claimStatement.recordedHint':
    'Vos équipes ont enregistré des matériaux sur les bons de travail de ce projet. Ce qu’elles ont utilisé n’est pas toujours ce qui a été exécuté : vérifiez une quantité avant de la reprendre.',
  'claimStatement.recordedCut':
    'Seuls les 500 enregistrements les plus récents comptent ici. Ajoutez vous-même les plus anciens.',
  'claimStatement.others': 'Autres lignes',
  'claimStatement.kind': 'Type de ligne',
  'claimStatement.kind.item': 'Poste du métré',
  'claimStatement.kind.order': 'Travaux supplémentaires sur ordre écrit',
  'claimStatement.kind.proposed': 'Travaux à un prix proposé, pas encore accepté',
  'claimStatement.description': 'Description',
  'claimStatement.unit': 'Unité',
  'claimStatement.price': 'Prix unitaire hors TVA (€)',
  'claimStatement.listedQuantity': 'Quantité au métré',
  'claimStatement.plainQuantity': 'Quantité dans cette déclaration',
  'claimStatement.add': 'Ajouter une ligne',
  'claimStatement.remove': 'Supprimer la ligne {number}',
  'claimStatement.line': 'Ligne {number}',
  'claimStatement.total': 'Total de cette déclaration hors TVA : {amount}',
  'claimStatement.differs':
    'La déclaration est enregistrée pour {claim}, mais cet état totalise {statement}. L’enregistrement donne à la déclaration le total de l’état.',
  'claimStatement.save': 'Enregistrer l’état',
  'claimStatement.saved': 'État enregistré ; la déclaration s’élève maintenant à {amount}.',
  'claimStatement.clear': 'Supprimer l’état',
  'claimStatement.cleared': 'État supprimé ; la déclaration garde son montant.',
  'claimStatement.bad':
    'Vérifiez la ligne « {name} » : il faut une description, un prix et une quantité autre que 0.',
  'claimStatement.empty': 'Indiquez au moins une quantité.',
  'claimStatement.tooLow': 'Le total doit être supérieur à zéro.',
  'claimStatement.tooMany': 'Un état peut compter au maximum 300 lignes.',
  'claimStatement.conflict':
    'Quelqu’un a modifié cette déclaration entre-temps. Rechargez la page ; votre saisie n’est pas enregistrée.',
  'claimStatement.document': 'Déclaration de créance avec état détaillé',
  'claimStatement.saveFirst': 'Enregistrez vos modifications pour imprimer l’état.',
  'claimStatement.print': 'Imprimer',
  'claimStatement.to': 'À : {authority}',
  'claimStatement.reference': 'Référence du marché : {reference}',
  'claimStatement.column.listed': 'Prévu',
  'claimStatement.column.earlier': 'Précédent',
  'claimStatement.column.now': 'Présente',
  'claimStatement.column.toDate': 'À ce jour',
  'claimStatement.column.price': 'Prix unitaire',
  'claimStatement.column.amount': 'Montant',
  'claimStatement.date': 'Date :',
  'claimStatement.signature': 'Nom et signature de l’entrepreneur :',
  'claimStatement.source':
    'Arrêté royal du 14 janvier 2013, art. 95, § 1er ; aucun spécialiste n’a vérifié ceci. L’autorité vérifie l’état et peut le corriger. Vos documents du marché peuvent demander une autre forme.',
  'tender.title': 'Marché public : la soumission',
  'tender.intro':
    'Pour un devis que vous remettez à une autorité publique. Recopiez les jours de l’invitation et des lettres, et Flie calcule le dernier jour pour chaque étape. Flie ne dépose aucune offre, n’envoie rien et ne dit d’aucun prix qu’il est normal.',
  'tender.mark': 'C’est une offre pour un marché public',
  'tender.save': 'Enregistrer la soumission',
  'tender.saved': 'Soumission enregistrée.',
  'tender.unmark': 'Pas un marché public',
  'tender.unmarked': 'Les jours de la soumission sont supprimés. Le devis reste.',
  'tender.confirmUnmark': 'Supprimer les jours de la soumission de ce devis ?',
  'tender.stale':
    'Un autre administrateur a modifié cette soumission. Sa version est affichée ; saisissez à nouveau votre changement.',
  'tender.badValue': 'Vérifiez les montants et les nombres de jours.',
  'tender.badOrder':
    'Une réponse ne peut pas précéder la lettre à laquelle elle répond. Vérifiez les jours.',
  'tender.noDates': 'Indiquez le dernier jour pour remettre l’offre pour voir les dates.',
  'tender.field.authority': 'Autorité',
  'tender.field.reference': 'Sa référence (facultatif)',
  'tender.field.procedure': 'Procédure',
  'tender.field.closesOn': 'Dernier jour pour remettre l’offre',
  'tender.field.estimateCents': 'Valeur estimée hors TVA (€)',
  'tender.field.bindingDays': 'Jours pendant lesquels votre prix vous engage',
  'tender.field.priceCheck':
    'Les documents appliquent-ils l’article 36 sur les questions de prix ?',
  'tender.field.priceQuestionOn': 'Date de la lettre qui interroge un prix',
  'tender.field.priceAnswerDays': 'Jours que cette lettre vous donne',
  'tender.field.priceAnsweredOn': 'Répondu le',
  'tender.field.refusedOn': 'Date de la lettre disant que vous n’êtes pas choisi',
  'tender.field.awardCents': 'Montant attribué hors TVA (€)',
  'tender.field.reasonsAskedOn': 'Motifs demandés le',
  'tender.field.reasonsSentOn': 'Date de la lettre avec les motifs',
  'tender.procedure.open': 'Procédure ouverte',
  'tender.procedure.restricted': 'Procédure restreinte',
  'tender.procedure.competitive-negotiated': 'Procédure concurrentielle avec négociation',
  'tender.procedure.simplified-negotiated': 'Procédure négociée directe avec publication préalable',
  'tender.procedure.negotiated-without-notice': 'Procédure négociée sans publication préalable',
  'tender.procedure.unknown': 'Inconnue',
  'tender.priceCheck.unknown': 'Inconnu',
  'tender.priceCheck.yes': 'Oui',
  'tender.priceCheck.no': 'Non',
  'tender.date.errors': 'Signalez les erreurs des documents au plus tard le',
  'tender.date.bound': 'Votre prix vous engage au moins jusqu’au',
  'tender.date.price': 'Répondez à la question de prix au plus tard le',
  'tender.date.reasons': 'Demandez les motifs au plus tard le',
  'tender.date.suspension': 'Demandez la suspension au juge au plus tard le',
  'tender.source.errors':
    'Arrêté royal du 18 avril 2017, art. 81. Signalez une erreur dès que vous la trouvez.',
  'tender.source.bound':
    'Arrêté royal du 18 avril 2017, art. 58. Le délai peut s’arrêter un temps pendant l’attente avant la conclusion du marché.',
  'tender.source.price':
    'Arrêté royal du 18 avril 2017, art. 36, § 2, compté à partir de la date de la lettre. Vous devez pouvoir prouver l’envoi de votre réponse.',
  'tender.source.reasons':
    'Loi du 17 juin 2013, art. 29/1, § 1er, compté à partir du jour où l’autorité a envoyé sa lettre.',
  'tender.source.suspension':
    'Loi du 17 juin 2013, art. 23, compté à partir de la dernière lettre envoyée, une fois les motifs donnés. N’attendez pas ce jour : sans délai d’attente, l’autorité peut conclure le marché tout de suite, et le juge ne peut alors en règle générale plus le suspendre (art. 30). Pour des travaux jusqu’à 2.702.000 € inclus, aucun délai d’attente n’est obligatoire en 2026 et 2027.',
  'tender.other.workingDay':
    'Ce jour n’est pas ouvrable ; le dernier jour ouvrable avant lui est le {date}.',
  'tender.other.short': 'Dans certains cas (art. 18) le délai est de dix jours : {date}.',
  'tender.missing.procedure-unknown': 'inconnu ; choisissez la procédure.',
  'tender.missing.negotiated': 'pas de date légale pour cette procédure ; lisez les documents.',
  'tender.missing.documents':
    'pas de date légale pour cette procédure et cette valeur, sauf si les documents appliquent l’article 36. Répondez dans les jours de la lettre.',
  'tender.missing.estimate-unknown': 'inconnu ; indiquez la valeur estimée.',
  'tender.missing.award-unknown': 'inconnu ; indiquez le montant attribué.',
  'tender.missing.amounts-unknown':
    'inconnu ; les montants légaux de cette année ne sont pas dans Flie.',
  'tender.missing.low-value': 'pas de date légale, car l’estimation est inférieure à 30.000 €.',
  'tender.missing.comes-with-letter':
    'rien à demander. Au-dessus de 140.000 €, l’autorité envoie elle-même ses motifs.',
  'tender.missing.no-reasons': 'le délai commence quand l’autorité a donné ses motifs.',
  'tender.contest':
    'Voulez-vous contester la décision ? Appelez un avocat maintenant. Les délais sont courts et Flie ne connaît pas votre dossier.',
  'tender.before': 'Avant de remettre l’offre',
  'tender.before.recognition':
    'Agréation : {own}. Des travaux de plus de 75.000 € pour une catégorie, ou de 50.000 € pour une sous-catégorie, en demandent une.',
  'tender.before.recognitionClass':
    'Agréation : {own}. C’est le montant de votre offre qui détermine la classe, pas l’estimation ; une offre égale à l’estimation demande la classe {class}. Vous devez avoir l’agréation à la conclusion du marché. Des travaux de plus de 75.000 € pour une catégorie, ou de 50.000 € pour une sous-catégorie, en demandent une.',
  'tender.before.noRecognition': 'aucune enregistrée pour ce jour',
  'tender.before.debts':
    'Sous-traitants que vous citez : regardez leur dernier contrôle des dettes.',
  'tender.before.debtsLink': 'Ouvrir les contrôles des dettes',
  'tender.before.ownDebts':
    'Votre propre entreprise : vérifiez qu’aucune dette de plus de 3 000 € n’est ouverte pour la sécurité sociale, ni pour les impôts, sauf délai de paiement strictement respecté. L’autorité le consulte elle-même ; après son avis, vous avez une seule fois cinq jours ouvrables pour régulariser (loi du 17 juin 2016, art. 68 ; arrêté royal du 18 avril 2017, art. 62 et 63).',
  'tender.before.safety':
    'Plan de sécurité et de santé : regardez si les documents demandent des pièces avec votre prix.',
  'tender.counting':
    'Le jour de la lettre ne compte pas. Un dernier jour qui tombe un samedi, un dimanche ou un jour férié passe au jour ouvrable suivant ; un jour compté à rebours ne bouge pas. Aucun spécialiste n’a vérifié ces dates.',
  'tender.letters': 'Lettres à imprimer',
  'tender.letter.errors': 'Erreurs dans les documents du marché',
  'tender.letter.price': 'Justification des prix',
  'tender.letter.reasons': 'Demande des motifs',
  'tender.letter.to': 'À : {authority}',
  'tender.letter.reference': 'Votre référence : {reference}',
  'tender.letter.notKept':
    'Ce que vous écrivez ici sert seulement à l’impression. Flie ne le garde pas.',
  'tender.letter.print': 'Imprimer cette lettre',
  'tender.letter.sign': 'Nom et signature :',
  'tender.opening.errors':
    'Dans les documents du marché dont les offres sont attendues pour le {date}, nous avons trouvé les erreurs ou omissions ci-dessous. Elles rendent impossible le calcul d’un prix ou la comparaison des offres (arrêté royal du 18 avril 2017, art. 81).',
  'tender.opening.price':
    'Par votre lettre du {date}, vous nous avez interrogés sur nos prix. Voici notre justification (arrêté royal du 18 avril 2017, art. 36, § 2).',
  'tender.opening.reasons':
    'Par votre lettre du {date}, vous nous avez dit que notre offre n’était pas choisie. Nous vous demandons la décision motivée ou, si notre offre a été écartée, les motifs de cette décision (loi du 17 juin 2013, art. 29/1, § 1er). La loi vous donne quinze jours à partir de la réception de cette demande.',
  'tender.price.choose': 'Postes sur lesquels l’autorité pose des questions',
  'tender.price.noLines': 'Cette version n’a pas de postes enregistrés.',
  'tender.price.showCost': 'Montrer le coût et la marge par unité',
  'tender.price.reveals': 'Cette feuille montre à l’autorité votre propre coût et votre marge.',
  'tender.part.errors': 'Erreurs ou omissions',
  'tender.part.process': '1. Économie du procédé de construction',
  'tender.part.solutions': '2. Solutions techniques ou conditions exceptionnellement favorables',
  'tender.part.originality': '3. Originalité des travaux',
  'tender.part.aid': '4. Aide publique reçue',
  'tender.part.duties':
    'Obligations sociales, de droit du travail et environnementales, avec le bien-être, les salaires et la sécurité sociale',
  'tender.reminder.title': 'Marchés publics',
  'tender.reminder.errors': 'signalez les erreurs des documents au plus tard le {date}',
  'tender.reminder.closes': 'dernier jour pour remettre l’offre : {date}',
  'tender.reminder.price': 'répondez à la question de prix au plus tard le {date}',
  'tender.reminder.reasons': 'demandez les motifs au plus tard le {date}',
  'tender.reminder.suspension': 'dernier jour pour demander la suspension : {date}',
  'tender.takenOver':
    'L’autorité, la référence et l’estimation viennent de la soumission sur le devis de ce projet. Vérifiez-les.',
  'choices.neighbours.title': 'Rue et voisins avant les travaux',
  'choices.neighbours.question':
    'L’entreprise consigne-t-elle dans Flie l’état de la rue et des voisins, avec des photos ?',
  'choices.neighbours.off': 'Non : nous gardons ces photos ailleurs, ou n’en prenons pas',
  'choices.neighbours.on':
    'Oui : les administrateurs et le responsable du chantier font des rondes de photos',
  'choices.neighbours.note':
    'La photo d’une habitation liée à une adresse peut être une donnée personnelle de ses habitants. Seuls les administrateurs et le responsable du chantier voient les photos ; les ouvriers non. Flie imprime une note à remettre aux voisins. Demandez à votre conseiller ce que la loi sur la vie privée exige avant d’activer ce choix. Le désactiver masque les photos et ne supprime rien.',
  'choices.neighbours.neighbourPhotoYears': 'Années de conservation des photos d’un chantier',
  'choices.neighbours.neighbourPhotoYearsHint':
    'De 1 à 30, à compter de la fin de l’année de la dernière ronde du chantier. Ensuite elles sont supprimées la nuit, même si ce choix est désactivé.',
  'choices.neighbours.neighbourInteriors':
    'Autoriser aussi des photos à l’intérieur de l’habitation d’un voisin, avec son accord',
  'choices.neighbours.law':
    'Aucun texte lu n’y oblige un entrepreneur à côté de voisins particuliers, et aucun ne donne un nombre d’années. Pour les travaux de voirie, certaines règles présument que la rue était en bon état faute de constat antérieur.',
  'choices.neighbours.who':
    'Votre conseiller en protection des données pour la base légale et la durée, et votre assureur pour ce qu’il veut voir.',
  'siteCondition.title': 'Rue et voisins',
  'siteCondition.back': 'Retour au chantier',
  'siteCondition.open': 'Ouvrir les photos',
  'siteCondition.none': 'Pas encore de photos de la rue et des voisins.',
  'siteCondition.lastBefore': 'Avant les travaux, {date} : {count} photo(s).',
  'siteCondition.lastAfter': 'Après les travaux, {date} : {count} photo(s).',
  'siteCondition.offline':
    'Pas de connexion. Ce que vous consignez attend sur ce téléphone et sera envoyé une fois en ligne.',
  'siteCondition.rejected': 'Non consigné : {reason}',
  'siteCondition.off': 'L’entreprise ne consigne pas ceci dans Flie.',
  'siteCondition.openSettings': 'Ouvrir les choix de l’entreprise',
  'siteCondition.whyTitle': 'À quoi cela sert',
  'siteCondition.why':
    'Des photos prises avant les travaux montrent plus tard ce qui était déjà fissuré ou usé. À côté de voisins particuliers, aucun texte lu ne les demande : c’est votre propre preuve. Flie ne dit jamais qui a causé un dégât.',
  'siteCondition.road.flanders':
    'Travaux d’infrastructure à Gand : le client ou l’entreprise d’utilité publique peut faire dresser un état des lieux avant le début, avec des photos datées. Si vous invitez la ville, faites-le au moins une semaine à l’avance. Sans constat accepté par tous, le lieu est présumé avoir été en bon état ; pour les travaux de catégorie 3, dans le même état que les alentours (règlement communal de 2021, art. 27). Les autres villes n’ont pas été lues.',
  'siteCondition.road.brussels':
    'Travaux sur la voie publique à Bruxelles : celui qui introduit l’avis de démarrage place d’abord des photos des dégâts existants dans le système de l’administration. Sans elles, le lieu est présumé en bon état (ordonnance du 3 mai 2018, art. 90). Des photos dans Flie ne suffisent pas : téléchargez-les ici et déposez-les là-bas.',
  'siteCondition.road.wallonia':
    'Travaux sur la voie publique en Wallonie : le lieu est présumé correspondre à l’état général du site. Ce n’est que si une partie le conteste qu’un état des lieux commun est dressé, au plus tard sept jours avant le début des travaux, sauf accord des parties (décret du 30 avril 2009, art. 31).',
  'siteCondition.jointBy':
    'Si l’état est contesté : constat commun au plus tard le {date}, compté depuis le premier jour planifié, le {start}.',
  'siteCondition.keep':
    'Les photos de ce chantier restent jusqu’à {years} an(s) après la fin de l’année de la dernière ronde. Vous pouvez retirer une photo à tout moment.',
  'siteCondition.invitation': 'Invitation à une visite',
  'siteCondition.privacyNote': 'Note sur la vie privée pour les voisins',
  'siteCondition.before': 'Avant les travaux',
  'siteCondition.after': 'Après les travaux',
  'siteCondition.takenBy': 'Consigné par {name}',
  'siteCondition.waiting': 'en attente d’envoi',
  'siteCondition.interior': 'à l’intérieur',
  'siteCondition.interiorAsk': 'À l’intérieur de l’habitation d’un voisin, avec son accord',
  'siteCondition.photoAlt': 'Photo de {place}',
  'siteCondition.removePhoto': 'Retirer la photo {n} de {place}',
  'siteCondition.removePlace': 'Retirer {place} avec ses photos',
  'siteCondition.newPlace': 'Ajouter un endroit',
  'siteCondition.place': 'Endroit',
  'siteCondition.placeHint': 'Par exemple : numéro 14, façade avant. Pas de noms de personnes.',
  'siteCondition.remark': 'Ce que vous voyez',
  'siteCondition.addPlace': 'Ajouter l’endroit',
  'siteCondition.facts': 'Invitation, présence et signature',
  'siteCondition.takenOn': 'Jour de la ronde',
  'siteCondition.invitedOn': 'Autre partie invitée le',
  'siteCondition.otherPresent': 'L’autre partie était-elle présente ?',
  'siteCondition.yes': 'Oui',
  'siteCondition.no': 'Non',
  'siteCondition.signedOn': 'Exemplaire signé par les deux reçu le',
  'siteCondition.remarks': 'Remarques',
  'siteCondition.saved': 'Enregistré.',
  'siteCondition.report': 'Rapport à imprimer et signer',
  'siteCondition.download': 'Télécharger {count} photo(s)',
  'siteCondition.fileName': 'photos',
  'siteCondition.removeRound': 'Retirer cette ronde',
  'siteCondition.confirmRemove': 'Retirer ceci avec les photos ? C’est irréversible.',
  'siteCondition.newRound': 'Nouvelle ronde',
  'siteCondition.kind': 'Quand',
  'siteCondition.start': 'Commencer la ronde',
  'siteCondition.sideBySide': 'Avant et après',
  'siteCondition.sideBySideHint':
    'La dernière ronde avant les travaux à côté de la dernière après, pour les endroits du même nom.',
  'siteCondition.noPhoto': 'Pas de photo',
  'siteCondition.error.switched-off': 'l’entreprise a désactivé ceci.',
  'siteCondition.error.site-archived': 'le chantier est archivé.',
  'siteCondition.error.too-many-photos':
    'un endroit contient au plus cinq photos. Ajoutez un autre endroit.',
  'siteCondition.error.too-many-records': 'le nombre maximum est atteint.',
  'siteCondition.print': 'Imprimer',
  'siteCondition.photosLoading': 'Chargement de {count} photo(s)…',
  'siteCondition.visitOn': 'Jour de la visite',
  'siteCondition.visitAt': 'Heure',
  'siteCondition.takenAt': 'Prise le {at} (horloge du téléphone)',
  'siteCondition.receivedAt': 'Reçue le {at}',
  'siteCondition.reportNote':
    'Ce rapport montre ce qui était visible ce jour-là. Il ne dit rien d’une cause ni d’une responsabilité.',
  'siteCondition.signCompany': 'Date, nom et signature pour l’entreprise :',
  'siteCondition.signOther':
    'Date, nom et signature de l’autre partie, avec ses remarques éventuelles :',
  'siteCondition.invite.body':
    'Avant le début de nos travaux, nous souhaitons constater l’état de la rue et des bâtiments voisins du chantier, avec des photos. Nous passons le {date} à {time}.',
  'siteCondition.invite.present':
    'Vous pouvez être présent et ajouter vos remarques. Ce n’est pas obligatoire. Nous ne prenons des photos à l’intérieur de votre habitation qu’avec votre accord.',
  'siteCondition.invite.contact': 'Questions : ………………………………………… (nom, téléphone ou e-mail)',
  'siteCondition.privacy.what':
    'Nous prenons des photos de la rue et de l’extérieur des bâtiments voisins de notre chantier, avec le numéro et la date. Nous n’en prenons pas à l’intérieur d’une habitation sans l’accord de ses habitants, et nous essayons de ne montrer ni personnes ni plaques d’immatriculation.',
  'siteCondition.privacy.why':
    'Pourquoi : pour pouvoir montrer plus tard quel était l’état avant nos travaux. Nous nous fondons sur notre intérêt légitime à disposer de cette preuve (RGPD, art. 6, 1, f).',
  'siteCondition.privacy.who':
    'Qui les voit : notre bureau et le responsable du chantier. Nous ne les montrons à d’autres qu’en cas de question sur un dégât, ou si une règle sur les travaux de voirie le demande.',
  'siteCondition.privacy.years':
    'Combien de temps : jusqu’à {years} an(s) après la fin de l’année où les dernières photos de ce chantier ont été prises.',
  'siteCondition.privacy.rights':
    'Vos droits : vous pouvez demander à voir les photos de votre habitation, vous y opposer ou en demander la suppression. Vous pouvez introduire une plainte auprès de l’Autorité de protection des données, rue de la Presse 35, 1000 Bruxelles.',
  'siteCondition.accessTitle': 'Accès par le terrain d’un voisin',
  'siteCondition.accessHint':
    'Un voisin doit tolérer l’accès nécessaire à des travaux de construction ou de réparation, après notification préalable, sauf motifs légitimes de refus ; le dommage est indemnisé (Code civil, art. 3.67, § 2). Ce droit est celui du propriétaire voisin : c’est donc votre client qui signe la notification. L’article ne fixe ni forme ni nombre de jours. Flie n’envoie rien.',
  'siteCondition.accessNew': 'Nouvelle notification',
  'siteCondition.accessNotice': 'Notification d’accès à votre terrain',
  'siteCondition.confirmAccess': 'Retirer la notification pour {address} ?',
  'siteCondition.change': 'Modifier',
  'siteCondition.letterButton': 'Lettre',
  'siteCondition.access.address': 'Adresse du voisin (sans nom)',
  'siteCondition.access.purpose': 'Raison de l’accès',
  'siteCondition.access.fromOn': 'Du',
  'siteCondition.access.untilOn': 'Au',
  'siteCondition.access.area': 'Partie du terrain utilisée',
  'siteCondition.access.protection': 'Protection prévue',
  'siteCondition.access.sentOn': 'Envoyée le',
  'siteCondition.access.answer': 'Réponse',
  'siteCondition.access.answeredOn': 'Réponse reçue le',
  'siteCondition.access.restoredOn': 'Terrain remis en état le',
  'siteCondition.access.none': 'Pas encore de réponse',
  'siteCondition.access.agreed': 'Accord',
  'siteCondition.access.refused': 'Refus',
  'siteCondition.access.notSent': 'pas encore envoyée',
  'siteCondition.access.sent': 'envoyée le {date}, pas encore de réponse',
  'siteCondition.letter.from': 'De : ………………………………………… (propriétaire)',
  'siteCondition.letter.owner': 'Adresse : …………………………………………',
  'siteCondition.letter.to': 'Au propriétaire et à l’occupant de : {address}',
  'siteCondition.letter.body':
    'Je fais exécuter des travaux à l’adresse {address}. Pour ces travaux, un accès par votre terrain est nécessaire du {from} au {to}.',
  'siteCondition.letter.purpose': 'Raison : {purpose}',
  'siteCondition.letter.area': 'Partie de votre terrain utilisée : {area}',
  'siteCondition.letter.protection': 'Protection : {protection}',
  'siteCondition.letter.law':
    'Je vous adresse cette notification préalable en vertu de l’article 3.67, § 2, du Code civil. L’accès se fait de la manière la moins dommageable pour vous. Si votre terrain subit un dommage, vous avez droit à une indemnisation. Si vous avez des motifs de refus, ou préférez un autre jour ou une autre manière, dites-le-moi.',
  'siteCondition.letter.contractor': 'Les travaux sont exécutés par {company}.',
  'siteCondition.letter.sign': 'Date, nom et signature du propriétaire qui notifie :',
  'siteCondition.letter.answer':
    'Réponse du voisin (accord, ou motifs de refus), date et signature :',
  'startNotices.noPhotos':
    'commence le {start} ; pas encore de photos de la rue et des voisins d’avant les travaux.',
  'startNotices.accessToSend':
    'commence le {start} ; une notification d’accès par le terrain d’un voisin n’est pas notée comme envoyée.',
  'choices.letters.title': 'Amendes de circulation des véhicules de l’entreprise',
  'choices.letters.question':
    'L’entreprise consigne-t-elle dans Flie les lettres sur les amendes de ses véhicules, pour répondre à temps ?',
  'choices.letters.off': 'Non : nous suivons ces lettres ailleurs',
  'choices.letters.on':
    'Oui : les administrateurs consignent chaque lettre et voient le dernier jour pour répondre',
  'choices.letters.note':
    'Une lettre qui nomme un travailleur porte sur une infraction présumée, que la loi sur la vie privée protège plus strictement. Seuls les administrateurs la voient, chaque lecture est journalisée, et Flie ne demande jamais l’infraction, la vitesse, le lieu ni le montant. Tenez une liste des personnes qui ont accès et faites-leur promettre le secret : la page en imprime une. Désactiver ce choix masque les lettres et ne supprime rien.',
  'choices.letters.vehicleLetterDays':
    'Jours pendant lesquels le nom d’un travailleur reste après la réponse',
  'choices.letters.vehicleLetterDaysHint':
    'De 30 à 365. Ensuite Flie retire le nom définitivement, même si ce choix est désactivé. Une lettre contestée le garde jusqu’à ce que vous la clôturiez.',
  'choices.letters.vehicleLetterYears': 'Années de conservation d’une lettre après les faits',
  'choices.letters.vehicleLetterYearsHint':
    'De 1 à 3. Ensuite la lettre est supprimée, quel que soit son état.',
  'choices.letters.law':
    'Une entreprise doit nommer le conducteur, ou la personne responsable du véhicule, dans les 15 jours (loi sur la circulation routière, art. 67ter). Des données sur des infractions peuvent être conservées pour gérer ses propres litiges, avec une liste des personnes qui ont accès (RGPD, art. 10 ; loi du 30 juillet 2018, art. 10). Que cela couvre ces lettres est notre lecture. Aucun texte lu ne donne un nombre de jours ou d’années.',
  'choices.letters.who':
    'Votre conseiller en protection des données, pour la base légale et les durées.',
  'choices.letters.link': 'Ouvrir les lettres',
  'vehicleLetters.title': 'Amendes de circulation et lettres de stationnement',
  'vehicleLetters.hint':
    'De quel véhicule parle une lettre, qui l’avait ce jour-là, et le dernier jour pour répondre. Vous vérifiez qui conduisait et vous répondez ; Flie n’envoie rien.',
  'vehicleLetters.off': 'L’entreprise ne consigne pas ces lettres dans Flie.',
  'vehicleLetters.never':
    'N’indiquez pas l’infraction, la vitesse, le lieu ni le montant, même dans la référence. Payer ne remplace pas la désignation du conducteur.',
  'vehicleLetters.add': 'Nouvelle lettre',
  'vehicleLetters.change': 'Modifier la lettre',
  'vehicleLetters.vehicle': 'Véhicule',
  'vehicleLetters.choose': 'Choisissez…',
  'vehicleLetters.factsOn': 'Jour des faits',
  'vehicleLetters.factsAt': 'Heure des faits',
  'vehicleLetters.sender': 'Type de lettre',
  'vehicleLetters.sender.federal': 'Amende routière fédérale',
  'vehicleLetters.sender.wallonia': 'Amende administrative wallonne',
  'vehicleLetters.sender.flemish-zone': 'Zone de basses émissions flamande',
  'vehicleLetters.sender.brussels-zone': 'Zone de basses émissions bruxelloise',
  'vehicleLetters.sender.flemish-municipal': 'Amende de vitesse d’une commune flamande',
  'vehicleLetters.sender.municipal-parking': 'Amende communale de stationnement',
  'vehicleLetters.sender.parking-charge': 'Redevance de stationnement',
  'vehicleLetters.sender.other': 'Autre chose',
  'vehicleLetters.holder': 'Plaque au nom de',
  'vehicleLetters.holder.company': 'L’entreprise',
  'vehicleLetters.holder.lessor': 'Une société de leasing',
  'vehicleLetters.holder.own-name': 'Le propriétaire en personne (indépendant)',
  'vehicleLetters.sentOn': 'Lettre envoyée le',
  'vehicleLetters.receivedOn': 'Lettre reçue le',
  'vehicleLetters.notifiedOn': 'Notifiée le, selon la lettre',
  'vehicleLetters.reference': 'Référence de la lettre',
  'vehicleLetters.worker': 'Personne que vous avez confirmée (facultatif)',
  'vehicleLetters.workerHint':
    'Le conducteur, ou la personne responsable du véhicule. Demandez d’abord : avoir le véhicule n’est pas le conduire.',
  'vehicleLetters.nobody': 'Encore personne',
  'vehicleLetters.outcome': 'Ce que vous avez fait',
  'vehicleLetters.outcome.open': 'Pas encore répondu',
  'vehicleLetters.outcome.driver-named': 'Conducteur désigné',
  'vehicleLetters.outcome.responsible-named': 'Responsable désigné',
  'vehicleLetters.outcome.passed-on': 'Transmise ou réglée',
  'vehicleLetters.outcome.contested': 'Contestée',
  'vehicleLetters.answeredOn': 'Répondu le',
  'vehicleLetters.closedOn': 'Contestation clôturée le',
  'vehicleLetters.save': 'Enregistrer la lettre',
  'vehicleLetters.saved': 'Enregistré.',
  'vehicleLetters.removed': 'Supprimé.',
  'vehicleLetters.list': 'Lettres',
  'vehicleLetters.kept':
    'Le nom d’un travailleur disparaît {days} jours après la réponse ; la lettre disparaît {years} an(s) après les faits.',
  'vehicleLetters.none': 'Aucune lettre.',
  'vehicleLetters.edit': 'Modifier',
  'vehicleLetters.remove': 'Supprimer',
  'vehicleLetters.confirmRemove': 'Supprimer la lettre sur {name} ?',
  'vehicleLetters.assignedTo': 'Attribué ce jour-là à : {names}',
  'vehicleLetters.tripBy': 'Trajet enregistré ce jour-là par : {names}',
  'vehicleLetters.nobodyRecorded': 'Personne n’est enregistré pour ce véhicule ce jour-là.',
  'vehicleLetters.confirmed': 'Vous avez confirmé : {name}',
  'vehicleLetters.nameUntil': 'Le nom reste jusqu’au {date}.',
  'vehicleLetters.linkEnded': 'Les noms ne sont plus conservés avec cette lettre.',
  'vehicleLetters.answerBy': 'Répondez au plus tard le {date}',
  'vehicleLetters.passed': 'Le dernier jour était le {date}. Répondez maintenant.',
  'vehicleLetters.noDate': 'Pas de dernier jour connu',
  'vehicleLetters.payBy':
    'L’amende doit être payée au plus tard le {date}, même si vous introduisez une réclamation.',
  'vehicleLetters.why.federal':
    'Désignez le conducteur, ou la personne responsable du véhicule, dans les 15 jours à compter de l’envoi de la lettre (loi sur la circulation routière, art. 67ter). Le texte ne dit pas si ce jour compte : répondez un jour plus tôt par sécurité. Ne pas répondre peut coûter à une entreprise de 1 600 à 32 000 € (art. 29ter).',
  'vehicleLetters.why.wallonia':
    'Désignez le conducteur, ou la personne responsable du véhicule, dans les 15 jours de la réception de la lettre (décret wallon du 4 avril 2019, art. 38).',
  'vehicleLetters.why.flemish-zone':
    'Payez ou envoyez une défense écrite dans les 30 jours de la notification ; une entreprise désigne le conducteur (décret flamand du 27 novembre 2015, art. 8/1 et 10). Envoyez la défense par recommandé ou remettez-la contre récépissé : une lettre ordinaire ne suffit pas (art. 10, § 3).',
  'vehicleLetters.why.brussels-zone':
    'Introduisez une réclamation écrite et motivée dans les 30 jours à compter du septième jour après l’envoi (Code bruxellois du 2 mai 2013, art. 3.2.23). Flie compte le septième jour lui-même : c’est la lecture prudente. Une entreprise qui conteste doit désigner le conducteur, ou la personne responsable du véhicule si elle ne le connaît pas (art. 3.2.18, § 3). Une amende impayée augmente de 20 % plus intérêts, et le titulaire de la plaque reste alors aussi redevable (art. 3.2.18 et 3.2.22).',
  'vehicleLetters.why.flemish-municipal':
    'Payez ou envoyez une défense écrite dans les 30 jours de la notification (loi sur la circulation routière, art. 29quater).',
  'vehicleLetters.why.flemish-municipal-company':
    'Une entreprise reçoit la question de savoir qui conduisait : désignez le conducteur, ou la personne responsable du véhicule, dans les 15 jours à compter de l’envoi de la lettre (loi sur la circulation routière, art. 67ter). Répondez un jour plus tôt par sécurité. L’amende elle-même va à cette personne, qui a 30 jours à partir de la notification (art. 29quater).',
  'vehicleLetters.why.municipal-parking':
    'Payez ou envoyez une défense écrite dans les 30 jours de la notification. Nous l’avons lu dans un arrêt et dans le règlement d’une commune, pas dans la loi du 24 juin 2013 elle-même. Suivez la lettre si elle dit autre chose.',
  'vehicleLetters.why.parking-charge':
    'La commune ou sa société de stationnement fixe ce délai. Suivez le jour indiqué sur la lettre.',
  'vehicleLetters.why.other': 'Suivez le jour indiqué sur la lettre.',
  'vehicleLetters.why.own-name':
    'La plaque est au nom d’une personne : une autre règle que pour une entreprise s’applique. Répondez tout de suite ; nous n’indiquons pas de dernier jour.',
  'vehicleLetters.missing.sentOn':
    'Indiquez le jour d’envoi de la lettre pour voir le dernier jour.',
  'vehicleLetters.missing.receivedOn':
    'Indiquez le jour de réception de la lettre pour voir le dernier jour.',
  'vehicleLetters.missing.notifiedOn':
    'Indiquez le jour de la notification pour voir le dernier jour.',
  'vehicleLetters.lessor':
    'La société de leasing reçoit la première lettre. Pour une lettre transmise, prenez le jour d’envoi de l’original.',
  'vehicleLetters.usualDriver':
    'Si un conducteur habituel est enregistré pour le véhicule dans la Banque-Carrefour des véhicules, c’est lui qui répond (loi sur la circulation routière, art. 67ter).',
  'vehicleLetters.zoneLink':
    'Données du véhicule et pass d’un jour pour les zones de basses émissions',
  'vehicleLetters.justonweb':
    'Désigner le conducteur en ligne : allez sur justonweb.be/fines, connectez-vous pour l’entreprise avec eID ou itsme, saisissez la référence de la lettre et désignez le conducteur. Faites-le pour chaque amende, même payée. Le conducteur reçoit alors une lettre séparée.',
  'vehicleLetters.payingForWorker':
    'Si l’entreprise paie l’amende d’un travailleur, une cotisation de sécurité sociale peut être due. Demandez à votre secrétariat social.',
  'vehicleLetters.draft': 'Projet de réponse',
  'vehicleLetters.draftAs': 'Vous désignez',
  'vehicleLetters.draftDriver': 'le conducteur',
  'vehicleLetters.draftResponsible': 'la personne responsable du véhicule',
  'vehicleLetters.print': 'Imprimer',
  'vehicleLetters.doc.to': 'À : …………………………………………',
  'vehicleLetters.doc.reference': 'Votre lettre : {reference}',
  'vehicleLetters.doc.vehicle': 'Véhicule : {vehicle}',
  'vehicleLetters.doc.when': 'Jour et heure dans votre lettre : {when}',
  'vehicleLetters.doc.driver':
    'En réponse à votre demande, nous désignons la personne qui conduisait le véhicule à ce moment :',
  'vehicleLetters.doc.responsible':
    'Nous ne savons pas qui conduisait le véhicule à ce moment. Nous désignons la personne responsable du véhicule :',
  'vehicleLetters.doc.name': 'Nom : {name}',
  'vehicleLetters.doc.identity': 'Adresse et date de naissance : …………………………………………',
  'vehicleLetters.doc.sign': 'Date, nom et signature pour l’entreprise :',
  'vehicleLetters.access': 'Qui a accès à ces lettres',
  'vehicleLetters.accessPaper': 'Document à imprimer et à signer',
  'vehicleLetters.accessText':
    'Administrateurs de {company} dans Flie au {date}. Ils n’utilisent ces lettres que pour répondre à l’autorité et gérer les propres litiges de l’entreprise, et les gardent secrètes (loi du 30 juillet 2018, art. 10, § 2).',
  'vehicleLetters.accessSign': '{name}, administrateur, signature :',
  'vehicleLetters.error.switched-off': 'L’entreprise a désactivé ceci.',
  'vehicleLetters.error.stale-version':
    'Quelqu’un ou le nettoyage nocturne a modifié cette lettre. Elle a été rechargée.',
  'vehicleLetters.error.too-many-records': 'Le nombre maximal de lettres est atteint.',
  'vehicleLetters.error.not-after-today': 'Un jour ne peut pas être dans le futur.',
  'vehicleLetters.error.before-facts': 'Un jour ne peut pas précéder les faits.',
  'vehicleLetters.error.before-sent':
    'La lettre a été reçue avant son envoi. Vérifiez les deux jours.',
  'vehicleLetters.error.before-answer':
    'La contestation est clôturée avant la réponse. Vérifiez les deux jours.',
  'vehicleLetters.error.past-period':
    'Ces faits sont plus anciens que la durée de conservation choisie par l’entreprise.',
  'vehicleLetters.error.link-ended':
    'Les noms ne sont plus conservés avec cette lettre. Laissez la personne vide.',
  'vehicleLetters.reminder': 'Lettres sur des amendes de véhicules à traiter :',
  'vehicleLetters.reminderAnswer': '{vehicle} : répondre au plus tard le {date}',
  'vehicleLetters.reminderPassed': '{vehicle} : le dernier jour était le {date}',
  'vehicleLetters.reminderNoDate': '{vehicle} : pas de dernier jour connu, vérifiez la lettre',
  'vehicleLetters.reminderPay': '{vehicle} : payer au plus tard le {date}',
  'publicContract.title': 'Marché public de travaux',
  'publicContract.intro':
    'Pour un marché avec une autorité publique : Flie calcule les délais de paiement et de réception à partir des jours que vous enregistrez. Il n’introduit aucune déclaration de créance, ne calcule aucun intérêt et ne dit rien des autres contrats.',
  'publicContract.mark': 'C’est un marché public de travaux',
  'publicContract.unmark': 'Pas un marché public',
  'publicContract.unmarked': 'Ce projet n’est plus indiqué comme marché public.',
  'publicContract.terms': 'Conditions du marché',
  'publicContract.changeTerms': 'Modifier les conditions',
  'publicContract.claim': 'Déclaration de créance',
  'publicContract.claimName': 'Déclaration de créance {label}',
  'publicContract.addClaim': 'Ajouter une déclaration de créance',
  'publicContract.noClaims': 'Aucune déclaration de créance enregistrée.',
  'publicContract.change': 'Modifier',
  'publicContract.changeOne': 'Modifier {name}',
  'publicContract.remove': 'Supprimer',
  'publicContract.removeOne': 'Supprimer {name}',
  'publicContract.removed': '{name} supprimée.',
  'publicContract.saved': 'Enregistré.',
  'publicContract.badValue': 'Vérifiez les montants, le pourcentage et les nombres.',
  'publicContract.badOrder':
    'Un jour est trop tôt : rien dans une déclaration de créance ne peut précéder sa réception par l’autorité, et la réception définitive ne peut précéder la réception provisoire.',
  'publicContract.late': 'En retard',
  'publicEvents.title': 'Événements, délais et lettres',
  'publicEvents.intro':
    'Notez ce qui coûte du temps ou de l’argent, ou ce que l’autorité vous reproche. Flie indique jusqu’à quand le signaler et prépare la lettre. Vous la vérifiez et l’envoyez vous-même. Ne nommez personne.',
  'publicEvents.none': 'Rien de noté.',
  'publicEvents.belowDecree':
    'La valeur estimée est inférieure à 30 000 €. L’arrêté royal du 14 janvier 2013 ne s’applique alors pas d’office : les délais ci-dessous ne valent que si vos documents du marché le prévoient.',
  'publicEvents.add': 'Noter un événement',
  'publicEvents.kind': 'Ce qui s’est passé',
  'publicEvents.kind.circumstance': 'Circonstance imprévue',
  'publicEvents.kind.authority': 'Retard ou faute de l’autorité',
  'publicEvents.kind.oral-order': 'Ordre verbal de modifier les travaux',
  'publicEvents.kind.failure-record': 'Procès-verbal de manquement reçu',
  'publicEvents.kind.diary-entry': 'Mention du journal des travaux que vous contestez',
  'publicEvents.day.circumstance': 'Jour où c’est arrivé, ou où vous pouviez le savoir',
  'publicEvents.day.authority': 'Jour où c’est arrivé, ou où vous pouviez le savoir',
  'publicEvents.day.oral-order': 'Jour de l’ordre',
  'publicEvents.day.failure-record': 'Jour où l’autorité a envoyé le procès-verbal',
  'publicEvents.day.diary-entry': 'Jour de la mention',
  'publicEvents.time': 'Heure de l’ordre (facultatif)',
  'publicEvents.description': 'Ce qui s’est passé, ou votre réponse',
  'publicEvents.effect': 'Influence sur le délai et le coût, en bref (facultatif)',
  'publicEvents.answerBy':
    'Dernier jour pour répondre, si l’autorité a fixé un délai plus court (facultatif)',
  'publicEvents.sentOn': 'Jour où vous avez envoyé la lettre (facultatif)',
  'publicEvents.figuresSentOn': 'Jour où vous avez envoyé les chiffres (facultatif)',
  'publicEvents.by.circumstance':
    'Signalez-le par écrit au plus tard le {day}, avec l’influence sur le délai et le coût. Ensuite, le droit est perdu.',
  'publicEvents.by.authority':
    'Signalez-le par écrit au plus tard le {day}, avec l’influence sur le délai et le coût. Ensuite, le droit est perdu.',
  'publicEvents.by.oral-order':
    'Confirmez l’ordre au fonctionnaire dirigeant, par recommandé ou par un envoi électronique qui prouve la date, au plus tard le {day}.',
  'publicEvents.by.failure-record':
    'Envoyez votre défense au plus tard le {day}. Ensuite, le silence vaut reconnaissance des faits.',
  'publicEvents.by.diary-entry':
    'Envoyez vos remarques au plus tard le {day}. Ensuite, vous êtes réputé d’accord avec la mention.',
  'publicEvents.byTime':
    'Confirmez l’ordre au fonctionnaire dirigeant, par recommandé ou par un envoi électronique qui prouve la date, au plus tard le {day} à {time} (48 heures).',
  'publicEvents.noTime':
    'L’heure de l’ordre n’est pas notée ; Flie compte donc depuis le début de ce jour.',
  'publicEvents.newPrices':
    'Vous voulez d’autres prix unitaires parce que les quantités changent fortement (art. 80, § 2) ? Dites-le de la même manière au plus tard le {day}, 30 jours après l’ordre.',
  'publicEvents.orderEffect':
    'Signalez l’influence sur le délai et le coût dès que vous la connaissez ou devriez la connaître (art. 38/15).',
  'publicEvents.runsOn':
    'Ce jour n’est pas un jour ouvrable. Selon les règles de calcul, le délai court jusqu’au {day}, mais n’attendez pas ce jour.',
  'publicEvents.sent': 'Envoyée le {day}.',
  'publicEvents.sentLate': 'Envoyée le {day}, après ce délai.',
  'publicEvents.refute':
    'L’autorité peut réfuter l’ordre dans les trois jours ouvrables après la réception de votre lettre : jusqu’au {day} si c’était le {sent}, plus tard si elle est arrivée plus tard. Sans réfutation, votre lettre vaut ordre écrit (art. 80, § 1).',
  'publicEvents.passed': 'Délai dépassé',
  'publicEvents.figures.acceptance':
    'Envoyez les chiffres pour une indemnisation au plus tard le {day} : 90 jours après la notification de la réception provisoire. Flie compte depuis le jour de réception que vous avez noté.',
  'publicEvents.figures.warranty':
    'Envoyez les chiffres pour une indemnisation au plus tard le {day} : 90 jours après la fin de la garantie, car c’est arrivé pendant la garantie.',
  'publicEvents.figuresLater':
    'Envoyez les chiffres pour une indemnisation dans les 90 jours de la notification de la réception provisoire.',
  'publicEvents.figuresTime':
    'Pour demander une prolongation ou la résiliation, envoyez les chiffres avant la fin du délai d’exécution du marché. Flie ne connaît pas ce délai.',
  'publicEvents.figuresSent': 'Chiffres envoyés le {day}.',
  'publicEvents.letter': 'Projet de lettre',
  'publicEvents.letterHint':
    'Un projet. Complétez-le, faites-le vérifier si l’enjeu est important, et envoyez-le vous-même par recommandé ou par un envoi électronique qui prouve la date.',
  'publicEvents.removed': 'L’événement est supprimé.',
  'publicEvents.badOrder': 'Un jour précède le jour des faits.',
  'publicEvents.keepsMarking':
    'Supprimez d’abord les déclarations de créance, les événements et l’avance.',
  'publicEvents.fromSite': 'Noté sur le chantier : {site}',
  'publicEvents.site.title': 'Noter ce qui peut coûter du temps ou de l’argent',
  'publicEvents.site.hint':
    'Pour ce marché public. Notez-le le jour même : le bureau doit écrire à temps à l’autorité. Flie n’envoie rien.',
  'publicEvents.site.description': 'Ce qui s’est passé',
  'publicEvents.site.noNames': 'Ne nommez personne. Le bureau peut lire et corriger ceci.',
  'publicEvents.site.noContract':
    'Ce chantier n’a pas de marché public dans Flie. Le bureau l’indique sur le projet.',
  'publicEvents.source':
    'Arrêté royal du 14 janvier 2013, art. 38/9 à 38/16, 44, 80 et 83 ; aucun spécialiste ne l’a vérifié. Un délai qui se termine un samedi, un dimanche ou un jour férié court jusqu’au jour ouvrable suivant, sauf les 48 heures (art. 4 et règlement européen 1182/71). Faites-le vérifier pour un délai de déchéance. Pour vos propres délais, Flie montre le jour le plus tôt : n’attendez pas plus longtemps. Les documents du marché ne peuvent pas modifier les 30 et 90 jours si l’arrêté s’applique entièrement au marché. Pour les autres délais, vérifiez vos documents du marché. Sous une estimation de 30 000 €, l’arrêté ne s’applique pas, sauf si vos documents du marché le rendent applicable (art. 5 et 6).',
  'wageNotices.title': 'Notifications de salaires impayés',
  'wageNotices.intro':
    'Pour une notification écrite de l’inspection sociale selon laquelle une entreprise qui travaille pour vous, directement ou plus bas dans la chaîne, manque gravement au paiement des salaires. Conservez la notification ailleurs : Flie n’en garde ni noms ni salaires.',
  'wageNotices.add': 'Noter une notification',
  'wageNotices.none': 'Aucune notification notée.',
  'wageNotices.field.companyName': 'Entreprise citée dans la notification',
  'wageNotices.field.companyNumber': 'Numéro d’entreprise (facultatif)',
  'wageNotices.field.receivedOn': 'Jour où vous avez reçu la notification',
  'wageNotices.field.liabilityFrom':
    'Début de la responsabilité solidaire selon la notification (facultatif)',
  'wageNotices.field.liabilityUntil':
    'Fin de la responsabilité solidaire selon la notification (facultatif)',
  'wageNotices.field.reference': 'Référence de la notification (facultatif)',
  'wageNotices.field.postedOn': 'Jour où vous avez affiché une copie (facultatif)',
  'wageNotices.received': 'Reçue le {day}.',
  'wageNotices.receivedReference': 'Reçue le {day}, référence {reference}.',
  'wageNotices.from': 'Selon la notification, la responsabilité solidaire commence le {day}.',
  'wageNotices.starts':
    'Si elle travaille pour vous plus loin dans la chaîne, la responsabilité solidaire commence après 14 jours ouvrables : le {earliest} si le samedi compte, le {latest} sinon. La loi lue ne le précise pas ; retenez la première date.',
  'wageNotices.longest':
    'Elle dure un an au plus, donc jusqu’au {day} au plus tard. La notification indique la période exacte.',
  'wageNotices.directRule':
    'Si votre entreprise a elle-même engagé cette entreprise, une autre règle s’applique. Sans déclaration sur les salaires dus signée par les deux, vous pouvez déjà être responsable des salaires pour vos travaux. Avec cette déclaration, vous pouvez l’être pour le travail effectué à partir de 14 jours ouvrables après avoir eu connaissance des salaires impayés ; la notification prouve que vous le savez. Cette règle ne prévoit pas de limite d’un an.',
  'wageNotices.until': 'Selon la notification, elle prend fin le {day}.',
  'wageNotices.adviserBefore':
    'Parlez à votre conseiller avant le {day}, et avant de payer, de retenir une somme ou de mettre fin à un contrat.',
  'wageNotices.adviserNow':
    'Ce jour est atteint. Parlez à votre conseiller avant de payer, de retenir une somme ou de mettre fin à un contrat.',
  'wageNotices.adviserDirect':
    'Parlez-en maintenant à votre conseiller, avant de payer, de retenir de l’argent ou de mettre fin à un contrat.',
  'wageNotices.demand':
    'Si un travailleur ou l’inspection vous demande de payer par lettre recommandée, réagissez tout de suite : les intérêts courent dès le cinquième jour ouvrable après l’envoi.',
  'wageNotices.toPost': 'Affichez une copie de la notification là où les travaux sont exécutés.',
  'wageNotices.posted': 'Copie affichée le {day}.',
  'wageNotices.projects': 'Projets où elle est notée',
  'wageNotices.noProjects':
    'Dans aucune chaîne d’entreprises d’un projet en cours. Vérifiez qui travaille sur vos chantiers.',
  'wageNotices.direct':
    'engagée par votre entreprise : une autre règle s’applique, voir la déclaration sur les salaires dus dans la chaîne du projet',
  'wageNotices.hours': 'Heures sur vos chantiers',
  'wageNotices.hoursHint':
    'Si un travailleur vous demande de payer, la preuve des heures prestées pour vous peut limiter ce que vous devez. Voici le temps enregistré dans Flie, approuvé ou non.',
  'wageNotices.month': 'Mois',
  'wageNotices.chooseMonth': 'Choisissez un mois',
  'wageNotices.noHours': 'Aucun temps enregistré ce mois-là.',
  'wageNotices.noSite': 'aucun chantier',
  'wageNotices.noEmployer':
    'Flie n’a pas de temps des travailleurs de cette entreprise : elle ne correspond pas à un seul employeur du dossier.',
  'wageNotices.removed': 'La notification est supprimée.',
  'wageNotices.badOrder': 'Un jour précède celui qui doit venir d’abord.',
  'wageNotices.named':
    'Votre propre entreprise est citée dans une notification ? Affichez alors une copie à chaque endroit où vos travailleurs travaillent.',
  'wageNotices.source':
    'Loi du 12 avril 1965 sur la protection de la rémunération, art. 35/1 à 35/6/4 ; Code pénal social, art. 49/1 et 49/3. Aucun spécialiste ne l’a vérifié. Flie ne décide pas si votre entreprise est responsable, ne paie rien et ne met fin à aucun contrat.',
  'publicContract.source':
    'Arrêté royal du 14 janvier 2013, art. 25 à 33, 69, 92, 93 et 95, en vigueur depuis le 1er janvier 2025 ; aucun spécialiste ne l’a vérifié. Un délai qui se termine un samedi, un dimanche ou un jour férié court jusqu’au jour ouvrable suivant (art. 4 et règlement européen 1182/71). Pour vos propres délais, Flie montre le jour le plus tôt : n’attendez pas plus longtemps. Un marché plus ancien peut suivre des règles antérieures, et vos documents du marché peuvent prévoir autre chose.',
  'publicContract.noGuarantee': 'Aucun cautionnement enregistré.',
  'publicContract.belowDecree':
    'La valeur estimée est inférieure à 30 000 €. L’arrêté royal du 14 janvier 2013 ne s’applique alors pas d’office : seuls vos documents du marché comptent. Sans accord, l’autorité paie dans les 30 jours de la réception de la facture ; ensuite, des intérêts et 40 € sont dus (loi du 2 août 2002, art. 4 à 6).',
  'publicContract.estimateMissing':
    'Indiquez la valeur estimée : sous 30 000 €, l’arrêté royal du 14 janvier 2013 ne s’applique pas d’office (art. 5).',
  'publicContract.guaranteeNoValue':
    'Cautionnement de {percentage}. Indiquez la valeur du contrat dans l’étendue du projet pour voir les montants.',
  'publicContract.guaranteeOf': 'Cautionnement de {percentage} de la valeur du contrat : {amount}.',
  'publicContract.guaranteeBelow':
    'Sous un montant d’attribution de 50 000 €, l’autorité ne peut pas exiger de cautionnement.',
  'publicContract.guaranteePost':
    'Constituez le cautionnement dans les 30 jours de la conclusion du marché, sauf si les documents du marché donnent plus de temps. La fermeture annuelle de votre entreprise ne compte pas (art. 27). Si vous ne le faites pas, même dans les 15 jours d’une mise en demeure, l’autorité peut retenir le montant avec une pénalité de 2 % du montant du marché, ou prendre une mesure plus sévère (art. 29).',
  'publicContract.dueFirst':
    'Cautionnement à libérer après la réception provisoire : {first} ; après la réception définitive : {second}. Moins ce que vous devez éventuellement à l’autorité.',
  'publicContract.dueAll':
    'Cautionnement à libérer en totalité : {amount}, moins ce que vous devez éventuellement à l’autorité.',
  'publicContract.releaseBy':
    'L’autorité libère le cautionnement dû après cette réception au plus tard le {day}, même sans demande de votre part. Ensuite, vous avez droit à des intérêts ou aux frais du cautionnement (art. 33). Si vous avez versé de l’argent, demandez-le quand même : cette demande vaut déclaration de créance pour les intérêts.',
  'publicContract.askAcceptance':
    'Terminé avant ou après le jour fixé ? Signalez-le par recommandé, ou par un envoi électronique qui prouve la date, au fonctionnaire dirigeant et demandez en même temps la réception provisoire. Les 15 jours courent alors dès la réception de votre demande (art. 92, § 2).',
  'publicContract.provisionalBy':
    'Procès-verbal de réception provisoire, ou de refus, au plus tard le {day}, dès que les résultats des essais sont connus.',
  'publicContract.provisional': 'Réception provisoire le {day}.',
  'publicContract.warrantyEnds':
    'Le délai de garantie se termine le {day}. Le procès-verbal de réception définitive, ou de refus, est établi entre le {from} et ce jour.',
  'publicContract.final': 'Réception définitive le {day}.',
  'publicContract.eInvoice.expected':
    'Une facture électronique selon la norme européenne (EN 16931) est attendue, avec la référence du marché.',
  'publicContract.eInvoice.check': 'Facture électronique : vérifiez les documents du marché.',
  'publicContract.eInvoice.unknown':
    'Indiquez la valeur estimée et le jour du lancement ou de la commande pour voir si une facture électronique est attendue.',
  'publicContract.received': 'Reçue par l’autorité le {day}.',
  'publicContract.waitingRecord': 'Le procès-verbal de l’autorité n’est pas encore arrivé.',
  'publicContract.invoiceDue':
    'Envoyez la facture au plus tard le {day} : cinq jours après le procès-verbal de l’autorité.',
  'publicContract.invoiced': 'Facture envoyée le {day}.',
  'publicContract.invoiceLate':
    'Facture en retard (jours) : {count}. Ces jours s’ajoutent au délai de paiement.',
  'publicContract.payBy': 'À payer au plus tard le {day}.',
  'publicContract.payBySuspended':
    'À payer au plus tard le {day}, et un jour plus tard pour chaque jour où la facture manque encore.',
  'publicContract.paid': 'Payée le {day}.',
  'publicContract.lateBy':
    'En retard (jours) : {count}. Si vous avez rempli vos propres obligations, un intérêt et 40 € sont dus sans mise en demeure (art. 69, §§ 1 et 2).',
  'publicContract.lateCount': 'En retard (jours) : {count}.',
  'publicContract.processing.30': '30 jours',
  'publicContract.processing.60':
    '60 jours, pour les soins de santé ou si les documents du marché le prévoient avec motivation',
  'publicContract.careTerm':
    'Si vos documents du marché prévoient un délai de vérification distinct, de 30 jours au plus, indiquez-le. Les 60 jours de paiement commencent alors après la vérification. Seule une autorité reconnue pour les soins de santé peut le faire, pour cette activité (art. 9, § 3/1).',
  'publicContract.careTermSet':
    'L’autorité a son propre délai pour vérifier une déclaration de créance, en jours : {count}. Ensuite, elle a 60 jours pour payer. Si la vérification dure plus longtemps, le délai de paiement est réduit d’autant de jours (art. 9, § 3/1).',
  'publicContract.checkBy':
    'L’autorité vérifie la déclaration de créance au plus tard le {day} ; ensuite commencent ses 60 jours de paiement.',
  'publicContract.badCheck':
    'Un délai de vérification distinct n’est possible qu’avec un délai de paiement de 60 jours.',
  'publicContract.siteNoDecree':
    'L’arrêté royal du 14 janvier 2013 ne s’applique pas d’office à ce marché. Les délais ici ne comptent que si les documents du marché les prévoient ; demandez au bureau.',
  'publicContract.postBy':
    'Constituez le cautionnement au plus tard le {day}, trente jours après la conclusion du marché.',
  'publicContract.postPassed':
    'Les trente jours pour constituer le cautionnement ont pris fin le {day}. S’il est constitué, indiquez ce jour. Sinon, faites-le maintenant.',
  'publicContract.guaranteePosted': 'Cautionnement constitué le {day}.',
  'publicContract.field.verificationDays':
    'Délai de vérification distinct, en jours (soins de santé uniquement, 30 au plus, facultatif)',
  'publicContract.field.concludedOn': 'Marché conclu le (facultatif)',
  'publicContract.field.guaranteePostedOn': 'Cautionnement constitué le (facultatif)',
  'publicContract.field.label': 'Numéro ou nom de la déclaration de créance',
  'publicContract.field.amount': 'Montant hors TVA (€)',
  'publicContract.field.receivedOn': 'Reçue par l’autorité, avec l’état détaillé',
  'publicContract.field.recordOn': 'Procès-verbal de l’autorité reçu (facultatif)',
  'publicContract.field.invoiceOn': 'Facture envoyée (facultatif)',
  'publicContract.field.suspendedDays': 'Autres jours de suspension',
  'publicContract.field.paidOn': 'Payée (facultatif)',
  'publicContract.field.authority': 'Pouvoir adjudicateur',
  'publicContract.field.reference': 'Référence du marché (facultatif)',
  'publicContract.field.guarantee': 'Cautionnement (%)',
  'publicContract.field.warrantyMonths': 'Délai de garantie en mois, 0 pour une seule réception',
  'publicContract.field.processingDays': 'Délai de paiement',
  'publicContract.field.estimatedValue': 'Valeur estimée du marché hors TVA (€, facultatif)',
  'publicContract.field.orderedOn': 'Lancé ou commandé le (facultatif)',
  'publicContract.field.completedOn':
    'Travaux terminés, ou demande de réception reçue (facultatif)',
  'publicContract.field.provisionalOn': 'Réception provisoire (facultatif)',
  'publicContract.field.finalOn': 'Réception définitive (facultatif)',
  'recognitions.title': 'Agréations d’entrepreneur',
  'recognitions.linkHint':
    'Vos catégories et classes, comparées à ce qu’un marché public de travaux demande.',
  'recognitions.intro':
    'Reprenez-les de votre certificat. Flie ne les cherche pas dans la liste officielle et ne décide pas à quelle catégorie des travaux appartiennent.',
  'recognitions.list': 'Agréations enregistrées',
  'recognitions.none': 'Aucune agréation enregistrée.',
  'recognitions.one': '{category}, classe {class}',
  'recognitions.provisional': 'Provisoire',
  'recognitions.validUntil': 'Valable jusqu’au {date}',
  'recognitions.ended': 'Terminée le {date}',
  'recognitions.renewBy':
    'Demandez la prolongation au plus tard le {date}, trois mois avant la fin.',
  'recognitions.open': 'Ouvrir les agréations',
  'recognitions.remove': 'Supprimer',
  'recognitions.removeOne': 'Supprimer {name}',
  'recognitions.removed': '{name} supprimée.',
  'recognitions.add': 'Enregistrer une agréation',
  'recognitions.category': 'Catégorie ou sous-catégorie',
  'recognitions.class': 'Classe',
  'recognitions.number': 'Numéro d’enregistrement (facultatif)',
  'recognitions.until': 'Dernier jour (obligatoire si provisoire)',
  'recognitions.isProvisional': 'C’est une agréation provisoire',
  'recognitions.record': 'Enregistrer',
  'recognitions.recorded': '{name} enregistrée.',
  'recognitions.taken':
    'Cette catégorie est déjà enregistrée. Supprimez-la d’abord pour la modifier.',
  'recognitions.untilNeeded': 'Indiquez le dernier jour d’une agréation provisoire.',
  'recognitions.law':
    'Loi du 20 mars 1991, art. 10 ; arrêté royal du 26 septembre 1991, art. 3, 4, 5 et 14. Aucun spécialiste ne l’a vérifié.',
  'publicChain.title': 'Agréation et sous-traitants',
  'publicChain.own': 'Vos agréations',
  'publicChain.share':
    'Un sous-traitant doit respecter les règles d’agréation pour sa propre part. Flie ne connaît pas la catégorie de cette part.',
  'publicChain.print': 'Imprimer la liste des sous-traitants',
  'publicChain.noSubcontractors': 'Aucun sous-traitant dans la chaîne d’entreprises de ce projet.',
  'publicChain.source':
    'Loi du 20 mars 1991, art. 3 ; arrêté royal du 26 septembre 1991, art. 2 à 5 ; arrêté royal du 14 janvier 2013, art. 12/1, 12/3 et 78/1. La limite des niveaux vaut pour les marchés dans un secteur sensible à la fraude passés par un pouvoir adjudicateur. Les fournisseurs sans installation, les organismes de contrôle et les agences d’intérim n’y comptent pas comme sous-traitants. Flie regarde les agréations valables aujourd’hui ; c’est le jour de la conclusion du marché qui compte. Une société momentanée suit une règle propre (loi, art. 11). Aucun spécialiste ne l’a vérifié.',
  'publicChain.together':
    'Travaux simultanés : la classe {held} permet {max} hors TVA. Les valeurs de contrat enregistrées de vos projets actifs totalisent {total} ({count} comptés).',
  'publicChain.together.withoutValue': 'Projets actifs sans valeur enregistrée : {count}.',
  'publicChain.together.over': 'C’est au-dessus de la limite.',
  'publicChain.together.note':
    'La limite couvre tous vos travaux en cours lors de l’attribution du marché, publics et privés, aussi à l’étranger. Flie ne sait pas où en est chaque projet : c’est donc une somme approximative (arrêté royal du 26 septembre 1991, art. 3, § 3).',
  'publicChain.tooDeep':
    'Plus de {max} niveaux. Un niveau de plus est possible avec l’accord écrit préalable de l’autorité, ou après des circonstances imprévisibles signalées par écrit dans les trente jours.',
  'publicChain.siteTitle': 'Sous-traitants de ce marché',
  'publicChain.siteHint':
    'D’après la chaîne d’entreprises du projet et leurs dossiers. Prévenez le bureau si une autre entreprise travaille ici.',
  'publicChain.siteLevelUnknown': 'niveau non enregistré',
  'publicChain.site.recorded': 'agréation enregistrée',
  'publicChain.site.ended': 'agréation enregistrée expirée',
  'publicChain.site.not-recorded': 'agréation non enregistrée',
  'publicChain.levelOf': 'niveau {level}',
  'publicChain.levelUnknown': 'niveau inconnu : enregistrez qui a engagé cette entreprise',
  'publicChain.notRecorded': 'agréation non enregistrée',
  'publicChain.recorded': 'agréation enregistrée : {label}',
  'publicChain.endedOne': 'agréation terminée le {date} : {label}',
  'publicChain.unnamed': 'sans catégorie',
  'publicChain.listTitle': 'Liste des sous-traitants',
  'publicChain.name': 'Entreprise',
  'publicChain.level': 'Niveau',
  'publicChain.hiredBy': 'Engagée par',
  'publicChain.contact': 'Coordonnées',
  'publicChain.representatives': 'Représentants légaux',
  'publicChain.listDate':
    'Établie le {date}. L’autorité reçoit cette liste au plus tard au début de l’exécution (arrêté royal du 14 janvier 2013, art. 12/1).',
  'publicChain.class.no-category':
    'Choisissez la catégorie dans les documents du marché pour voir la classe nécessaire.',
  'publicChain.class.no-value':
    'Indiquez la valeur du contrat dans l’étendue du projet pour voir la classe nécessaire.',
  'publicChain.class.older':
    'Flie ne connaît que les montants des classes depuis le 1er juin 2024. Vérifiez vous-même la classe de ce marché plus ancien.',
  'publicChain.class.below':
    'Pas d’agréation nécessaire en {category} jusqu’à une valeur estimée de {amount}. Certaines conditions restent valables à la conclusion du marché, comme l’absence d’exclusion et de dettes sociales ou fiscales impayées (loi du 20 mars 1991, art. 3).',
  'publicChain.class.covered':
    'Classe {needed} ou plus nécessaire en {category} pour {amount} ; enregistrée : classe {held}.',
  'publicChain.class.not-covered':
    'Classe {needed} ou plus nécessaire en {category} pour {amount} ; enregistrée : classe {held}. Ce n’est pas suffisant.',
  'publicChain.class.none':
    'Classe {needed} ou plus nécessaire en {category} pour {amount} ; aucune agréation valable enregistrée pour celle-ci.',
  'publicContract.field.category':
    'Catégorie d’agréation dans les documents du marché (facultatif)',
  'publicContract.categoryNone': 'Non enregistrée',
  'prevention.title': 'Documents de prévention',
  'prevention.linkHint':
    'Votre plan global de prévention, plan d’action annuel et service externe de prévention, par référence.',
  'prevention.intro':
    'Indiquez où vous conservez chaque document et quelle période il couvre. Flie ne garde aucune copie, n’écrit aucun plan et ne juge pas le contenu.',
  'prevention.kind.global-plan': 'Plan global de prévention',
  'prevention.kind.action-plan': 'Plan d’action annuel',
  'prevention.kind.external-service': 'Service externe de prévention',
  'prevention.state.not-recorded': 'Non enregistré',
  'prevention.state.current': 'En cours',
  'prevention.state.ends-soon': 'Se termine bientôt',
  'prevention.state.ended': 'Terminé',
  'prevention.state.future': 'Pas encore commencé',
  'prevention.draftBy':
    'Si vous avez un Comité pour la prévention et la protection au travail, il reçoit le projet du plan suivant au plus tard le {day}.',
  'prevention.remove': 'Supprimer',
  'prevention.removeOne': 'Supprimer {name}, {period}',
  'prevention.removed': '{name} : supprimé.',
  'prevention.add': 'Enregistrer un document',
  'prevention.kind': 'Type',
  'prevention.organisation': 'Nom du service',
  'prevention.startsOn': 'Premier jour',
  'prevention.endsOn': 'Dernier jour',
  'prevention.endsOnOptional': 'Dernier jour (facultatif)',
  'prevention.reference': 'Référence, comme un numéro de dossier (facultatif)',
  'prevention.record': 'Enregistrer',
  'prevention.recorded': '{name} : enregistré.',
  'prevention.period': 'Du {from} au {to}',
  'prevention.from': 'À partir du {from}',
  'prevention.taken':
    'Un document de ce type est déjà enregistré à partir du même jour. Supprimez-le d’abord pour le modifier.',
  'prevention.badEnd': 'Indiquez un dernier jour qui ne précède pas le premier.',
  'prevention.law':
    'Code du bien-être au travail, art. I.2-8 (plan global de prévention, cinq ans), I.2-9 (plan d’action annuel), I.2-10 et II.3-2. « Se termine bientôt » commence 90 jours avant le dernier jour ; c’est un choix de Flie. Aucun spécialiste ne l’a vérifié.',
  'chain.title': 'Chaîne d’entreprises ({count})',
  'chain.empty': 'Aucune entreprise enregistrée. Commencez par le maître d’ouvrage.',
  'chain.own': 'notre entreprise',
  'chain.declaration': 'Déclaration de travaux',
  'chain.reference': 'Référence de la déclaration',
  'chain.declaredOn': 'Déclaré le',
  'chain.note': 'Pourquoi non requise (facultatif)',
  'chain.save': 'Enregistrer',
  'chain.cancel': 'Annuler',
  'chain.clause':
    'Ce contrat écrit détermine les instructions qu’une entreprise peut donner aux travailleurs de l’autre',
  'chain.clauseOn': 'Contrat signé le (facultatif)',
  'chain.clauseReference': 'Référence du contrat (facultatif)',
  'chain.clauseNone': 'Clause d’instructions : non enregistrée.',
  'chain.clauseRecorded': 'Clause d’instructions : enregistrée.',
  'chain.clauseRecordedWith': 'Clause d’instructions : enregistrée ({details}).',
  'chain.recordClause': 'Enregistrer la clause d’instructions',
  'chain.recordClauseFor': 'Enregistrer la clause d’instructions pour {name}',
  'chain.clauseHint':
    'Donner des instructions aux travailleurs d’un autre employeur n’est permis que si un contrat écrit entre les deux entreprises les détermine expressément et en détail ; les obligations en matière de bien-être au travail, comme les consignes de sécurité, sont exceptées (loi du 24 juillet 1987, art. 31). Cochez la clause sur un contrat auquel votre entreprise est partie, et un message à l’équipe adressé aux travailleurs de cette entreprise n’affiche plus la remarque. Flie ne lit aucun contrat et ne décide rien ; ceci n’a pas été vérifié par un spécialiste.',
  'chain.clauseCouncil':
    'Selon ce contrat, votre entreprise donne les instructions ; elle informe donc sans délai son conseil d’entreprise de l’existence du contrat. À défaut de conseil d’entreprise, il s’agit du comité pour la prévention et la protection au travail et, à défaut de comité, des membres de la délégation syndicale. Un membre du conseil d’entreprise qui le demande reçoit une copie de la partie qui détermine les instructions ; si votre entreprise la refuse, le contrat est réputé ne pas exister (loi du 24 juillet 1987, art. 31, § 1er). Flie n’informe personne et n’enregistre pas que cela a été fait.',
  'chain.statement.title': 'Déclaration et documents (Flandre)',
  'chain.statement.none': 'Déclaration et documents (Flandre) : rien d’enregistré.',
  'chain.statement.statementReceivedOn': 'Déclaration reçue',
  'chain.statement.evidenceAskedOn': 'Documents demandés',
  'chain.statement.evidenceCompleteOn': 'Documents complets',
  'chain.statement.evidenceReportedOn': 'Documents manquants signalés',
  'chain.statement.today': '{step} : aujourd’hui',
  'chain.statement.todayFor': '{step} : aujourd’hui, pour {name}',
  'chain.statement.edit': 'Modifier les jours',
  'chain.statement.editFor': 'Modifier les jours pour {name}',
  'chain.statement.hint':
    'Flandre : une entreprise qui fait appel à un entrepreneur a besoin de sa déclaration écrite qu’il n’occupe pas et n’occupera pas de ressortissants de pays tiers en séjour illégal, et n’exerce pas lui-même d’activité indépendante sans droit de séjour. Si les travaux de cet entrepreneur relèvent de la déclaration de travaux, l’entreprise demande aussi des documents et signale les documents manquants à l’Inspection sociale flamande (loi du 30 avril 1999, art. 12/4, § 1er flamand ; arrêté du 7 décembre 2018, art. 79/1 à 79/3). N’enregistrez que les jours : Flie ne conserve aucun document, nom ou nationalité, ne signale rien et ne décide pas de ce qui s’applique. Les autorités flamandes conseillent de conserver les documents cinq ans ; la loi permet dix ans au plus. Non validé par un spécialiste.',
  'chainWages.title': 'Déclaration sur la rémunération due : {count} sur {total} non notée(s)',
  'chainWages.intro':
    'Pour des travaux de construction, votre entreprise peut être tenue de payer la rémunération qu’une entreprise que vous avez engagée doit à ses travailleurs pour vos travaux. Une déclaration écrite signée par vous deux l’évite. Elle indique à l’autre entreprise où la rémunération due est publiée, et l’autre entreprise confirme qu’elle la paie. Si l’entreprise que vous avez engagée en engage d’autres à son tour, demandez à votre conseiller quelle règle s’applique à vous.',
  'chainWages.none': 'aucune déclaration signée n’est notée.',
  'chainWages.signed': 'signée le {date}.',
  'chainWages.signedKept': 'signée le {date}, conservée sous {reference}.',
  'chainWages.signedOn': 'Signée par les deux le',
  'chainWages.reference': 'Où elle est conservée (facultatif)',
  'chainWages.record': 'Noter la signature',
  'chainWages.recordFor': 'Noter la signature de {name}',
  'chainWages.open': 'Déclaration à signer',
  'chainWages.openFor': 'Déclaration à signer avec {name}',
  'chainWages.limit':
    'La déclaration ne couvre pas tout. Dès que votre entreprise sait que la rémunération n’est pas payée entièrement, elle peut être tenue de payer pour le travail effectué à partir de 14 jours ouvrables plus tard. Flie ne décide pas si vos travaux relèvent de cette règle et ne connaît aucune rémunération impayée.',
  'chainWages.illegal':
    'Partout en Belgique, un entrepreneur peut aussi être tenu de payer la rémunération due par son sous-traitant direct, sauf si celui-ci a confirmé par écrit qu’il n’occupe pas et n’occupera pas de ressortissants de pays tiers en séjour illégal. C’est une autre déclaration que celle-ci, et elle ne vous protège plus dès que vous savez qu’elle est fausse (même loi, art. 35/9 à 35/11). Demandez à votre conseiller comment cela s’applique à votre chaîne.',
  'chainWages.source':
    'Loi du 12 avril 1965 concernant la protection de la rémunération, art. 35/6/1 à 35/6/3. Non validé par un spécialiste.',
  'chainClauses.title':
    'Clauses des contrats de sous-traitance : {count} contrats sur {total} avec une clause non enregistrée',
  'chainClauses.intro':
    'La loi demande ces clauses dans le contrat avec chaque sous-traitant. Cochez ce que vous avez trouvé dans le contrat signé. Flie ne lit ni ne conserve le contrat.',
  'chainClauses.none': 'aucune clause enregistrée',
  'chainClauses.all': 'les quatre clauses sont enregistrées',
  'chainClauses.some': 'non enregistré : {clauses}',
  'chainClauses.record': 'Enregistrer les clauses',
  'chainClauses.recordFor': 'Enregistrer les clauses du contrat avec {name}',
  'chainClauses.safety-duties':
    'Le sous-traitant s’engage à respecter ses obligations de sécurité et de santé sur le chantier',
  'chainClauses.safety-own-measures':
    'À défaut, l’autre partie peut prendre les mesures de sécurité à ses frais, dans les cas prévus par le contrat',
  'chainClauses.attendance-duty':
    'Les présences doivent être enregistrées correctement et envoyées à la base de données publique, avec mention des articles 28 et 32 du RGPD, et l’entreprise qui fait appel au sous-traitant s’engage à faire de même',
  'chainClauses.attendance-means':
    'Quels moyens d’enregistrement peuvent être utilisés sur le chantier',
  'chainClauses.short.safety-duties': 'obligations de sécurité',
  'chainClauses.short.safety-own-measures': 'mesures à ses frais',
  'chainClauses.short.attendance-duty': 'enregistrement des présences',
  'chainClauses.short.attendance-means': 'moyens d’enregistrement',
  'chainClauses.threshold':
    'Les deux clauses sur les présences ne sont obligatoires que si le chantier est assez important pour l’enregistrement des présences.',
  'chainClauses.source':
    'Loi du 4 août 1996 relative au bien-être au travail, art. 29, 2° ; arrêté royal du 11 février 2014, art. 12 et 16. Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'chain.request.open': 'Lettre pour les demander',
  'chain.request.openFor': 'Lettre pour demander la déclaration et les documents à {name}',
  'chain.request.language': 'Langue de la lettre',
  'chain.request.nl': 'Néerlandais',
  'chain.request.fr': 'Français',
  'chain.request.en': 'Anglais',
  'chain.request.documents':
    'Demander aussi les documents (travaux soumis à la déclaration de travaux)',
  'chain.request.hint':
    'Flie n’envoie rien. Imprimez la lettre ou enregistrez-la en PDF et envoyez-la vous-même. Le texte n’a pas été validé par un spécialiste.',
  'chain.request.print': 'Imprimer ou enregistrer en PDF',
  'chain.refused.future': 'Ce jour est encore à venir. Enregistrez ce qui a eu lieu.',
  'chain.refused.before-asked':
    'Des documents manquants ne peuvent pas être signalés avant le jour où ils ont été demandés.',
  'chain.recordDeclaration': 'Enregistrer la déclaration',
  'chain.add': 'Ajouter une entreprise',
  'chain.role': 'Rôle',
  'chain.hiredBy': 'Pour le compte de',
  'chain.choose': 'Choisir…',
  'chain.name': 'Nom',
  'chain.companyNumber': 'Numéro d’entreprise (facultatif)',
  'chain.value': 'Valeur du contrat hors TVA, € (facultatif)',
  'chain.isOwn': 'C’est notre entreprise',
  'chainChecks.intro':
    'Suggestion : contrôlez l’obligation de retenue pour ces entreprises, car aucun contrôle n’est enregistré. L’ONSS demande un contrôle à la conclusion du contrat et de nouveau avant chaque paiement.',
  'chainLiability.title': 'Pour les dettes sociales de qui votre entreprise pourrait devoir payer',
  'chainLiability.intro':
    'Uniquement pour les travaux immobiliers. Flie ne sait pas si l’une de ces entreprises a des dettes.',
  'chainLiability.direct':
    'votre entreprise a fait appel à elle et peut donc être mise en cause directement, jusqu’au prix de ces travaux hors TVA.',
  'chainLiability.directUpTo':
    'votre entreprise a fait appel à elle et peut donc être mise en cause directement, jusqu’au prix de ces travaux hors TVA ({amount} enregistrés).',
  'chainLiability.after':
    'd’abord {names}, dans cet ordre ; puis votre entreprise, si les sommes réclamées restent impayées 30 jours après une mise en demeure recommandée.',
  'chainLiability.avoid':
    'Votre entreprise n’est pas responsable pour une entreprise à laquelle elle a fait appel si elle a correctement retenu et versé à l’ONSS à chaque paiement tant que celle-ci avait des dettes sociales. Vérifiez-le avant chaque paiement, sous Contrôles de retenue.',
  'chainLiability.source':
    'Loi du 27 juin 1969, art. 30bis, §§ 3, 3/2 et 4. Il s’agit des dettes existant à la conclusion du contrat et de celles qui naissent pendant les travaux, et de 65 % au maximum lorsque la même responsabilité pour les dettes fiscales a aussi été appliquée. Les dettes fiscales ont leurs propres règles (Code du recouvrement, art. 53 à 59). Non validé par un spécialiste.',
  'chain.noRule':
    'Enregistré à la main ; Flie n’envoie rien. La page Obligations indique si une déclaration de travaux est nécessaire.',
  'chain.service': 'Ouvrir le service officiel de déclaration',
  'chain.valueInvalid': 'Indiquez un montant en euros, avec deux décimales au plus.',
  'chain.declaredText': 'Déclaré : référence {reference}, le {date}.',
  'chain.notRequiredText': 'Non requise, selon le conseiller : {note}',
  'chain.notRequiredPlain': 'Non requise.',
  'chain.role.client': 'Maître d’ouvrage',
  'chain.role.main-contractor': 'Entrepreneur principal',
  'chain.role.subcontractor': 'Sous-traitant',
  'chain.status.not-declared': 'Pas encore déclaré',
  'chain.status.declared': 'Déclaré',
  'chain.status.not-required': 'Non requise (conseiller)',
  'chain.refused.client-exists': 'La chaîne a déjà un maître d’ouvrage.',
  'chain.refused.unknown-parent': 'Choisissez qui a engagé cette entreprise.',
  'chain.refused.main-under-client':
    'Un entrepreneur principal travaille pour le maître d’ouvrage.',
  'chain.refused.sub-under-contractor':
    'Un sous-traitant travaille pour un entrepreneur, pas pour le maître d’ouvrage.',
  'chain.refused.cycle': 'Une entreprise ne peut pas, par la chaîne, travailler pour elle-même.',
  'chain.refused.own-company-exists': 'Une autre entreprise est déjà marquée comme la nôtre.',
  'chain.refused.company-number': 'Ce n’est pas un numéro d’entreprise belge valide.',
  'chain.refused.stale-version': 'Quelqu’un a modifié ceci entre-temps ; c’est relu.',
  'chain.refused.name': 'Donnez un nom à l’entreprise.',
  'chain.refused.field':
    'Vérifiez les champs : un contrat déclaré demande sa référence et sa date, un contrat non requis une raison.',
  'compliance.keep': 'Conserver comme preuve',
  'compliance.kept': 'Conservé. Cela ne change pas si les règles ou les données changent.',
  'compliance.offline': 'Conserver une preuve et enregistrer un statut nécessitent une connexion.',
  'compliance.keptTitle': 'Conservé comme preuve ({count})',
  'compliance.keptBy': 'Conservé le {time} par {name}, version de règle {version}.',
  'compliance.stale': 'Périmé',
  'compliance.statusLabel': 'Ce que vous avez appris',
  'compliance.reference': 'Référence (facultative)',
  'compliance.record': 'Enregistrer',
  'compliance.recorded': 'Enregistré.',
  'compliance.referenceInvalid':
    'Utilisez une ligne de lettres, chiffres, espaces et . / : # _ - (64 au maximum).',
  'compliance.statusNote':
    'Périmé signifie que les données ou la règle de ce jour ont changé depuis la conservation ; conservez à nouveau pour voir le nouveau résultat. Un statut est ce qu’une personne a enregistré, pas une réponse d’une autorité.',
  'compliance.noStatus': 'Non obligatoire lors de la conservation, donc sans statut.',
  'compliance.noReference': 'sans référence',
  'compliance.statusBy': '{status}, enregistré le {time} par {name} ({reference}).',
  'compliance.status.pending': 'Aucun statut enregistré.',
  'compliance.status.confirmed': 'Confirmé',
  'compliance.status.remarks': 'Remarques',
  'compliance.status.refused': 'Refusé',
  'overview.rateLimits': 'Requêtes refusées car trop rapprochées',
  'overview.rateLimitSignIn':
    'Connexion : refusée pendant {minutes} minute(s) des dernières 24 heures, dernière fois à {time}.',
  'overview.rateLimitMember':
    'Modifications de {name} : refusées pendant {minutes} minute(s) des dernières 24 heures, dernière fois à {time}.',
  'overview.rateLimitHint':
    "Un téléphone ou un script a envoyé plus de requêtes que Flie n'en permet par minute. Les téléphones renvoient eux-mêmes leur travail en attente. Si cela se répète, vérifiez ce téléphone ou consultez Rate limits dans le guide de déploiement.",
  'photos.add': 'Ajouter une photo',
  'photos.show': 'Voir les photos',
  'photos.hide': 'Masquer les photos',
  'photos.none': 'Pas encore de photos.',
  'photos.alt': 'Photo {n} de {title}',
  'photos.uploading': 'Envoi de la photo, {percent} %',
  'photos.waiting': 'Photo en attente d’envoi.',
  'photos.refused': 'Photo refusée.',
  'photos.retry': 'Envoyer maintenant',
  'photos.remove': 'Supprimer',
  'photos.added': 'Photo ajoutée.',
  'photos.full': 'Trop de photos attendent sur ce téléphone. Envoyez-les d’abord.',
  'photos.shareFor': 'Montrer la photo {n} au client',
  'photos.sharedNow': 'Le client voit maintenant cette photo.',
  'photos.unsharedNow': 'Le client ne voit plus cette photo.',
  'photos.noProject':
    'Ce chantier n’appartient à aucun projet : il n’y a pas de client à qui montrer la photo.',
  'photos.projectArchived': 'Ce projet est archivé. Ses clients ne le voient plus.',
  'photos.unreadable': 'Cette photo n’a pas pu être lue. Essayez-en une autre.',
  'plan.title': 'Planning',
  'plan.intro':
    'Planifiez les postes et absences, puis publiez-les pour que les travailleurs les voient dans Aujourd’hui.',
  'plan.publishTitle': 'Planning publié',
  'plan.published': 'Version {n} publiée le {time}.',
  'plan.neverPublished': 'Rien n’a encore été publié.',
  'plan.unpublished': 'Modifications non publiées',
  'plan.publish': 'Publier',
  'plan.publishedNow': 'Planning publié.',
  'plan.week': 'Semaine du {date}',
  'plan.previous': 'Semaine précédente',
  'plan.next': 'Semaine suivante',
  'plan.nothing': 'Rien de prévu.',
  'plan.absent': 'Absent',
  'plan.remove': 'Supprimer',
  'plan.removeShift': 'Supprimer le poste de {name} le {date} à {time}',
  'plan.removeAbsence': 'Supprimer l’absence de {name} le {date} à {time}',
  'plan.addFor': 'Ajouter un service pour {name} le {date}',
  'plan.chooseDay': 'Jour',
  'plan.add': 'Ajouter au planning',
  'plan.kind': 'Quoi',
  'plan.kindShift': 'Poste',
  'plan.kindAbsence': 'Absence (partie de journée)',
  'plan.worker': 'Travailleur',
  'plan.site': 'Chantier',
  'plan.date': 'Date',
  'plan.from': 'De',
  'plan.until': 'À',
  'plan.reason': 'Motif (facultatif)',
  'plan.addButton': 'Ajouter',
  'plan.shiftAdded': 'Poste ajouté. Publiez pour le montrer au travailleur.',
  'plan.absenceAdded': 'Absence ajoutée.',
  'plan.removed': 'Supprimé. Publiez pour mettre à jour ce que voient les travailleurs.',
  'plan.calendarLink': 'Jours de congé : jours fériés, jours de repos et congés du bâtiment',
  'plan.off': 'Congé',
  'plan.dayOffWarnings':
    "Postes de cette semaine sur un jour de congé de l'entreprise : {n}. Ils restent planifiés ; vérifiez que chacun est voulu.",
  'plan.dayOffWarning':
    "Le {date} est un jour de congé de l'entreprise ({names}). Vous pouvez quand même planifier un poste.",
  'plan.restDayWarning':
    'Est-ce un jour de repos de la construction (commission paritaire 124) ? Alors les ouvriers ne peuvent travailler que dans quelques cas, avec un repos compensatoire dans les six semaines, ou sept mois si la CCT admet une période d’intense activité habituelle. La page Jours de congé cite ces cas ; Flie ne suit pas ce repos.',
  'plan.dayOffReason': 'Motif pour travailler le jour de congé (facultatif)',
  'plan.dayOffShift': 'Jour de congé : {reason}',
  'plan.dayOffNoReason': 'Un jour de congé ({names})',
  'calendar.back': 'Planning',
  'calendar.title': 'Jours de congé',
  'calendar.intro':
    'Jours fériés, jours de repos collectifs du secteur et congés du bâtiment. Flie propose les dix jours fériés belges, leurs jours de remplacement et les jours de repos publiés de la construction ; saisissez les autres jours d’après votre calendrier ou une source publiée. Le planning marque ces jours et avertit avant d’y planifier un poste.',
  'calendar.year': 'Jours de congé en {year}',
  'calendar.none': 'Aucun jour de congé saisi pour {year}.',
  'calendar.originShown': 'Source : {origin}',
  'calendar.holidaysOffer': 'Jours fériés belges pas encore dans {year} : {names}.',
  'calendar.holidaysSourceHint':
    'D’après l’arrêté royal du 18 avril 1974 relatif aux jours fériés. Quand l’un tombe un dimanche ou un autre jour habituel de repos, Flie propose un jour de remplacement plus bas.',
  'calendar.holidaysAdd': 'Ajouter les {n} jours fériés de {year}',
  'calendar.holidaysAdded': 'Jours fériés ajoutés : {n}.',
  'calendar.holidaysSource':
    'Arrêté royal du 18 avril 1974, art. 1er, d’exécution de la loi du 4 janvier 1974 relative aux jours fériés',
  'calendar.holiday.new-year': 'Jour de l’An',
  'calendar.holiday.easter-monday': 'Lundi de Pâques',
  'calendar.holiday.labour-day': 'Fête du Travail',
  'calendar.holiday.ascension': 'Ascension',
  'calendar.holiday.whit-monday': 'Lundi de Pentecôte',
  'calendar.holiday.national-day': 'Fête nationale',
  'calendar.holiday.assumption': 'Assomption',
  'calendar.holiday.all-saints': 'Toussaint',
  'calendar.holiday.armistice': 'Armistice',
  'calendar.holiday.christmas': 'Noël',
  'calendar.restDays.decree.offer':
    'Jours de repos de la construction en {year} selon l’arrêté royal n° 213, pas encore encodés : {dates}.',
  'calendar.restDays.decree.hint':
    'Pour les ouvriers de la commission paritaire 124 (construction), fixés par l’arrêté royal du 4 octobre 2026. Vérifiez qu’ils s’appliquent à votre entreprise avant de les ajouter.',
  'calendar.restDays.decree.hint2026':
    'Pour les ouvriers de la commission paritaire 124 (construction), fixés par l’arrêté royal du 18 mai 2022, art. 5, remplacé par l’arrêté royal du 19 décembre 2025. Vérifiez qu’ils s’appliquent à votre entreprise avant de les ajouter.',
  'calendar.restDays.decree.add': 'Ajouter les {n} jours de repos de {year} (arrêté royal)',
  'calendar.restDays.decree.source':
    'Arrêté royal du 4 octobre 2026 fixant les jours de repos des ouvriers de la commission paritaire 124 en vertu de l’arrêté royal n° 213 (Moniteur belge 13 octobre 2026), art. 2 et 3',
  'calendar.restDays.decree.source2026':
    'Arrêté royal du 18 mai 2022 sur les jours de repos de la commission paritaire 124, art. 5, remplacé par l’arrêté royal du 19 décembre 2025 (Moniteur belge 31 décembre 2025)',
  'calendar.restDays.decree.name': 'Jour de repos (arrêté royal n° 213)',
  'calendar.restDays.agreement.offer':
    'Jours de repos supplémentaires de {year} dans la CCT du secteur, pas encore encodés : {dates}.',
  'calendar.restDays.agreement.hint':
    'Une CCT conclue au sein de la commission paritaire 124 lie les employeurs membres d’une organisation signataire dès son entrée en vigueur (loi du 5 décembre 1968, art. 19). Elle lie les autres employeurs de la CP 124 quinze jours après sa publication au Moniteur belge, sauf si un contrat individuel écrit y déroge (art. 25 et 26). L’avis de la CCT du 2 juillet 2026 a paru au Moniteur du 17 août 2026 et la CCT entre en vigueur le 1er novembre 2026 (son art. 19) ; elle les lie donc depuis le 1er novembre 2026. Aucun arrêté royal la rendant obligatoire n’est conservé.',
  'calendar.restDays.agreement.hint2026':
    'CCT du 10 février 2022 (n° 172954/CO/124), art. 2, modifiée par la CCT du 28 octobre 2025 (n° 196413/CO/124). L’arrêté royal du 5 mars 2026 rend cette modification obligatoire : elle vaut pour tous les employeurs de la commission paritaire 124.',
  'calendar.restDays.agreement.add': 'Ajouter les {n} jours de repos de la CCT en {year}',
  'calendar.restDays.agreement.source':
    'CCT du 2 juillet 2026 sur les jours de repos, commission paritaire 124 (n° 200903/CO/124), art. 3 et 6 ; avis au Moniteur du 17 août 2026, en vigueur le 1er novembre 2026',
  'calendar.restDays.agreement.source2026':
    'CCT du 10 février 2022 sur les jours de repos (n° 172954/CO/124), art. 2, modifiée par la CCT n° 196413/CO/124, rendue obligatoire par l’arrêté royal du 5 mars 2026 (Moniteur belge 17 mars 2026)',
  'calendar.restDays.agreement.name': 'Jour de repos (CCT du 2 juillet 2026)',
  'calendar.restDays.agreement.name2026': 'Jour de repos (CCT du 28 octobre 2025)',
  'calendar.restDays.regime.hint':
    'La CCT donne en plus deux jours de repos en {year} selon un régime. A vaut pour les unités d’établissement en Région flamande et dans les communes de la Communauté germanophone, B pour les autres unités en Région wallonne. L’entreprise pouvait choisir l’autre régime avant le 1er décembre {before}. Pour une unité à Bruxelles, l’entreprise devait choisir elle-même A ou B, avant le 15 décembre {before} (CCT, art. {articles}). Si aucun choix n’a été fait, demandez conseil à votre secrétariat social.',
  'calendar.restDays.regime.one':
    'Ajoutez seulement le régime qui vaut pour votre entreprise. Si vos unités suivent des régimes différents, n’ajoutez pas les jours ici : ils vaudraient pour toute l’entreprise.',
  'calendar.restDays.regime.add': 'Ajouter le régime {regime} : {dates}',
  'calendar.restDays.work':
    'Les ouvriers ne peuvent pas travailler ces jours-là. Exceptions : là où le travail du dimanche est permis (loi sur le travail, art. 12), le service à la clientèle chez les négociants en matériaux et, seulement pour les jours de la CCT, une période d’intense activité habituelle. Celui qui travaille reçoit un repos compensatoire dans les six semaines, ou dans les sept mois pour une telle période (arrêté royal n° 213, art. 3 et 4 ; CCT 172954, art. 3 et 4, pour 2026 ; CCT 200903, art. 7 et 8, dès 2027).',
  'calendar.restDaysAdded': 'Jours de repos ajoutés : {n}.',
  'replacement.jointCommittee':
    'Une commission paritaire peut fixer les jours de remplacement ; ils s’appliquent dès qu’un arrêté royal les rend obligatoires (art. 7), et priment alors sur le premier jour habituel d’activité après le jour férié. Pour la construction (CP 124), l’arrêté royal du 7 septembre 2026 fixe les jours de 2027 et 2028. Flie ne connaît pas de tel arrêté pour d’autres secteurs.',
  'replacement.pc124':
    'Construction (CP 124) : {date}, fixé par la décision de la commission paritaire du 2 juillet 2026, rendue obligatoire par l’arrêté royal du 7 septembre 2026. S’applique si votre entreprise relève de la CP 124.',
  'replacement.usePc124': 'Utiliser le jour de la CP 124',
  'replacement.pc124Recorded':
    'Construction (CP 124) : {date}, fixé par la décision de la commission paritaire du 2 juillet 2026, rendue obligatoire par l’arrêté royal du 7 septembre 2026. Proposé d’abord parce que votre entreprise a enregistré la commission paritaire 124 pour ses ouvriers ; Flie vous laisse saisir un autre jour, par exemple pour le personnel relevant d’une autre commission paritaire ; une entreprise ne fixe elle-même un jour qu’à défaut de décision de la commission paritaire rendue obligatoire (loi du 4 janvier 1974, art. 8).',
  'replacement.pc124ChosenRecorded':
    'Le jour que l’arrêté royal fixe pour la CP 124, la commission paritaire que votre entreprise a enregistrée pour ses ouvriers.',
  'replacement.useFirstWorkingDay': 'Utiliser le premier jour habituel d’activité qui suit',
  'replacement.pc124Chosen': 'Le jour que l’arrêté royal fixe pour la CP 124.',
  'replacement.title': 'Jours fériés à remplacer en {year}',
  'replacement.intro':
    'Un jour férié qui tombe un dimanche ou un jour habituel d’inactivité est remplacé par un jour habituel d’activité. Sauf si un autre jour a été fixé par la commission paritaire (seulement une fois rendu obligatoire par arrêté royal), le conseil d’entreprise, la délégation syndicale ou les travailleurs, ou par accord individuel, c’est le premier jour habituel d’activité qui suit le jour férié (loi du 4 janvier 1974 relative aux jours fériés, art. 6 à 9). Flie propose ce jour, ou, pour une entreprise qui a enregistré la commission paritaire 124 pour ses ouvriers, le jour que l’arrêté royal fixe pour la CP 124 ; vous l’ajoutez, ou un autre jour, et le planning le traite comme un jour de congé.',
  'replacement.usualDaysOff': 'Jours habituels d’inactivité en plus du dimanche',
  'replacement.onSunday': '{date}, un dimanche',
  'replacement.onUsualDayOff': '{date}, un jour habituel d’inactivité',
  'replacement.replacedBy': 'Remplacé par {date}',
  'replacement.day': 'Jour de remplacement de {name}',
  'replacement.add': 'Ajouter le jour de remplacement',
  'replacement.none':
    'Aucun jour férié de {year} ne tombe un dimanche ou un jour habituel d’inactivité.',
  'replacement.suggested': 'Le premier jour habituel d’activité après le jour férié.',
  'replacement.otherDay':
    'Un autre jour que le premier jour habituel d’activité après le jour férié : conservez la décision qui le fixe.',
  'replacement.notWorkingDay':
    'Ce jour est un dimanche, un jour habituel d’inactivité ou déjà un jour de congé. Vous pouvez quand même l’ajouter.',
  'replacement.beforeHoliday':
    'Ce jour ne suit pas le jour férié. Vous pouvez quand même l’ajouter.',
  'replacement.noSuggestion':
    'Aucun jour ouvrable libre trouvé dans le mois qui suit ; choisissez un jour.',
  'replacement.name': 'Jour de remplacement de {name}',
  'replacement.origin':
    'Remplace le jour férié du {date} (loi du 4 janvier 1974 relative aux jours fériés, art. 6 à 9)',
  'replacement.added':
    'Jour de remplacement de {name} ajouté le {date}. Le planning l’affiche comme jour de congé.',
  'replacement.noticeTitle': 'Avis des jours de remplacement',
  'replacement.deadline':
    'Signez, datez et affichez l’avis dans l’entreprise au plus tard le {date}, avant le 15 décembre (loi du 4 janvier 1974, art. 13), et joignez-en une copie au règlement de travail. Sans règlement de travail, envoyez aussi une copie au fonctionnaire désigné par le Roi (art. 13 § 3) ; les textes lus ne nomment pas le service.',
  'replacement.deadlinePassed':
    'L’avis devait être affiché au plus tard le {date} (avant le 15 décembre, art. 13). Vous pouvez encore l’imprimer et l’afficher.',
  'replacement.noticeOpen':
    'Jours fériés encore sans jour de remplacement : {n}. L’avis laisse leur ligne vide.',
  'replacement.print': 'Imprimer l’avis',
  'replacement.noticeHeading': 'Jours fériés et jours de remplacement {year}',
  'replacement.noticeLaw':
    'Avis prévu à l’art. 13 de la loi du 4 janvier 1974 relative aux jours fériés.',
  'replacement.noticeHoliday': 'Jour férié',
  'replacement.noticeDate': 'Date',
  'replacement.noticeReplacement': 'Jour de remplacement',
  'replacement.noticeNotChosen': '……………………',
  'replacement.noticeCatchUp':
    'Repos compensatoire après un travail un jour férié (art. 11) : ……………………………………………………',
  'replacement.noticeSignedOn': 'Date : ……………………',
  'replacement.noticeSignature': 'Signature : ……………………',
  'replacement.noticePost': 'Affiché avant le 15 décembre, au plus tard le {date}.',
  'calendar.remove': 'Supprimer',
  'calendar.removeOne': 'Supprimer {name}, {period}',
  'calendar.removed': '{name} supprimé. Les postes déjà planifiés ce jour-là gardent leur motif.',
  'calendar.add': 'Ajouter un jour ou une période',
  'calendar.kind': 'Type',
  'calendar.kind.public-holiday': 'Jour férié',
  'calendar.kind.rest-day': 'Jour de repos collectif',
  'calendar.kind.building-holiday': 'Congés du bâtiment',
  'calendar.name': 'Nom',
  'calendar.from': 'Du',
  'calendar.until': 'Au (facultatif)',
  'calendar.untilHint': 'Laissez vide pour un seul jour. Au plus {days} jours.',
  'calendar.origin': 'D’où viennent les dates (facultatif)',
  'calendar.originHint':
    "Par exemple une décision de l'entreprise elle-même, ou le titre et la date du calendrier sectoriel publié.",
  'calendar.addButton': 'Ajouter',
  'calendar.added':
    'Jour de congé ajouté. Le planning le montre maintenant ; les postes déjà planifiés ne changent pas.',
  'calendar.file': 'Ajouter depuis un fichier',
  'calendar.fileIntro':
    "Un fichier CSV enregistré depuis un tableur, dont la première ligne nomme les colonnes start, end, kind et name. Kind vaut public-holiday, rest-day ou building-holiday. Dates au format 2031-05-02 ou 02/05/2031 ; laissez end vide pour un seul jour. Rien n'est envoyé avant que vous n'ajoutiez.",
  'calendar.fileExample': 'Exemple de fichier avec des dates inventées',
  'calendar.fileChoose': 'Fichier de calendrier',
  'calendar.fileNoHeader': 'La première ligne doit nommer les colonnes start, kind et name.',
  'calendar.fileReady': 'Jours ou périodes lus dans le fichier : {n}.',
  'calendar.fileProblems':
    'Lignes qui ne peuvent pas être ajoutées : {n}. Corrigez le fichier et choisissez-le à nouveau.',
  'calendar.fileLine': 'Ligne {line} : {problem}',
  'calendar.fileOriginHint': 'Vaut pour chaque ligne du fichier.',
  'calendar.fileAdd': 'Ajouter depuis le fichier ({n})',
  'calendar.fileAdded': 'Ajoutés depuis le fichier : {n}.',
  'calendar.scope': 'Vaut pour',
  'calendar.scope.company': "Toute l'entreprise",
  'calendar.scope.regions': "Chantiers d'une région",
  'calendar.scope.region': 'Chantiers : {region}',
  'calendar.scope.sites': 'Un seul chantier',
  'calendar.scope.oneSite': 'Un seul chantier',
  'calendar.scopeHint':
    "Un jour de congé pour une région ou un seul chantier ne marque que les postes qui y sont planifiés. Les travailleurs ne le voient pas sous Aujourd'hui et il ne compte ni dans la paie ni dans les congés. Celui d'une région ne vaut que pour les chantiers dont la région est encodée.",
  'calendar.siteEntries': 'Seulement pour un chantier ou une région',
  'calendar.siteEntriesHint': "Le planning n'avertit que pour les postes sur ces chantiers.",
  'calendar.removeOneFor': 'Supprimer {name} pour {scope}, {period}',
  'ical.title': "Ajouter depuis un fichier d'agenda (.ics)",
  'ical.intro':
    "Un fichier iCalendar, tel que l'exportent les applications d'agenda et les sites web. Un tel fichier ne dit pas de quel type de congé il s'agit : choisissez les événements et le type, puis recommencez pour un autre type. Rien n'est envoyé avant que vous n'ajoutiez.",
  'ical.choose': 'Fichier iCalendar',
  'ical.notCalendar': "Ce n'est pas un fichier iCalendar.",
  'ical.read': 'Événements en {year} : {n}.',
  'ical.otherYears': "Événements d'autres années : {n}. Changez l'année ci-dessus pour les voir.",
  'ical.events': 'Ajouter ces événements de {year}',
  'ical.known': 'déjà dans le calendrier',
  'ical.skipped': 'Événements non lus : {n}. Ajoutez-les à la main si nécessaire.',
  'ical.noName': 'Événement sans nom',
  'ical.recurring': 'Il se répète selon une règle et le fichier ne donne pas ses dates.',
  'ical.kind': 'Les ajouter comme',
  'ical.add': 'Ajouter les événements choisis ({n})',
  'calendar.problem.date': 'Une date est illisible.',
  'calendar.problem.end-before-start': 'La fin est avant le début.',
  'calendar.problem.too-long': 'Un congé dure au plus 42 jours.',
  'calendar.problem.kind': "Le type n'est pas public-holiday, rest-day ou building-holiday.",
  'calendar.problem.name': 'Le nom manque ou dépasse 80 caractères.',
  'schedule.daysOff': "Jours de congé de l'entreprise",
  'schedule.title': 'Votre planning',
  'schedule.revision': 'Version {n} du planning, publiée le {time}',
  'schedule.offline': 'hors ligne, dernier planning vu',
  'schedule.changed': 'Le planning a changé depuis votre dernière visite (version {from}).',
  'schedule.change.added': 'Nouveau',
  'schedule.change.removed': 'Annulé',
  'schedule.change.changed': 'Modifié',
  'schedule.none': 'Aucun planning n’a encore été publié.',
  'schedule.empty': 'Aucun poste prévu pour vous dans les deux prochaines semaines.',
  'schedule.all': 'Afficher les {n} services',
  'schedule.fewer': 'Afficher moins',
  'schedule.today': 'Aujourd’hui',
  'schedule.tomorrow': 'Demain',
  'settings.photos': 'Stockage des photos',
  'settings.photoUsage': '{used} Mo sur {budget} Mo utilisés ({percent} %), {count} photo(s).',
  'settings.photoUsageLabel': 'Stockage photo utilisé',
  'settings.photoRetention': 'Conserver les photos (jours)',
  'settings.photoBudget': 'Budget de stockage (Mo)',
  'settings.photoHint':
    'Les envois sont refusés avant d’atteindre le budget. Les photos des bons acceptés plus anciennes que la période sont supprimées chaque nuit ; celles du travail en cours jamais.',
  'settings.photoSaved': 'Paramètres photo enregistrés.',
  'settings.records': 'Durées de conservation',
  'settings.recordYears': 'Conserver les relevés de temps',
  'settings.recordNotSet': 'Non défini : tout conserver',
  'settings.receiptYears': 'Conserver les notes de frais décidées',
  'settings.coordinatorLinkDays':
    'Délier le coordinateur d’un chantier d’une personne dans Flie, jours après l’archivage du chantier',
  'settings.coordinatorLinkHint':
    'De 1 à 365 jours ; 365 tant que vous ne le changez pas. Une durée plus longue n’est pas proposée. L’entreprise du coordinateur et les dates restent avec le chantier. Effacer la personne supprime le lien aussitôt.',
  'settings.receiptHint':
    'Compté à partir de l’année de la décision, jusqu’au 31 décembre : avec sept ans, un ticket décidé en 2026 est conservé jusqu’au 31 décembre 2033. Les tickets en attente de décision ne sont jamais supprimés. Les photos ont leur propre durée sous Stockage des photos. Les commandes clôturées, avec leurs livraisons et les photos des bons de livraison, et les demandes terminées suivent la même période, comptée à partir de l’année de leur clôture.',
  'settings.retentionLaw':
    'Les textes fiscaux et comptables belges font conserver les factures, contrats, documents de livraison et de paiement et autres pièces justificatives sept ans, comptés jusqu’à la fin d’une année : un document de 2026 jusqu’au 31 décembre 2033 au moins. Les documents relatifs à la construction, l’achat ou la rénovation durable d’un bâtiment utilisé par votre entreprise et sur lequel vous avez déduit la TVA sont conservés quinze ans, ou vingt-cinq s’il est loué avec TVA, comptés à partir du 1er janvier suivant le document, ou du 1er janvier de l’année de mise en usage du bâtiment si elle est plus tardive. Flie ne sait pas lesquelles de ses données sont de tels documents. Demandez à votre comptable, et conservez ces documents dans votre propre comptabilité avant que Flie ne les supprime. Ceci est une lecture des textes, pas un avis juridique.',
  'settings.receiptReference':
    'Flie conserve une copie de travail d’un ticket. Ce n’est pas votre archive de factures : gardez le papier ou l’original avec votre comptabilité, comme avant. Si votre exercice comptable ne correspond pas à l’année civile, choisissez huit ans. Les tickets relatifs à un tel bâtiment peuvent devoir être conservés quinze ou vingt-cinq ans ; remettez-les à votre comptable avant que Flie ne les supprime.',
  'settings.recordYearsOption': '{years} an(s)',
  'settings.recordUnsetHint':
    "Hormis les notes de frais et le lien du coordinateur d'un chantier vers une personne, rien n'est supprimé tant que vous n'avez pas choisi de durée. Choisissez chacune selon vos obligations légales et vos besoins ; les données sont supprimées chaque nuit dès que toute leur durée est écoulée.",
  'settings.recordHint':
    "Les semaines approuvées terminées depuis plus longtemps sont supprimées avec leurs corrections et approbations. Une semaine non approuvée n'est jamais supprimée. Choisissez cette durée selon votre obligation légale de conserver le temps de travail. Les documents sociaux se conservent cinq ans (arrêté royal du 8 août 1980, art. 25), les écarts des horaires à temps partiel cinq ans et jusqu’à quatre mois (loi du 22 décembre 1989, art. 167) : six ans couvrent les deux. Demandez à votre secrétariat social quelles données comptent.",
  'settings.planYears': 'Conserver les plannings passés',
  'settings.planHint':
    'Services et absences plus anciens, et plannings publiés plus anciens. Les deux plannings les plus récents sont toujours conservés.',
  'settings.workOrderYears': 'Conserver les bons de travail acceptés',
  'settings.workOrderHint':
    "Bons de travail acceptés modifiés pour la dernière fois depuis plus longtemps, avec leurs photos et leur historique. Le travail en cours n'est jamais supprimé.",
  'settings.endedRecordYears':
    'Conserver les affectations terminées, chantiers archivés et anciens travailleurs',
  'settings.endedRecordHint':
    'Compté depuis la fin d’un engagement ou d’une affectation, l’archivage d’un chantier ou d’un projet, ou la désactivation d’un travailleur sans connexion ou d’un client. Chacun n’est supprimé que lorsque plus aucune heure, planification ou ordre de travail conservé n’y fait référence. Les passages chez le client partent avec leur chantier archivé. Si des travailleurs ont été formés pour les marchandises dangereuses sur la route, conservez cet historique de formation au moins cinq ans (arrêté royal du 28 juin 2009, art. 16).',
  'settings.auditYears': "Conserver l'historique d'audit",
  'settings.auditHint':
    "Connexions plus anciennes et historique de données qui n'existent plus. L'historique des données encore conservées reste.",
  'settings.recordSaved': 'Durées de conservation enregistrées.',
  'error.last-admin': "L'entreprise a besoin d'au moins un administrateur actif.",
  'error.self-deactivation': 'Vous ne pouvez pas désactiver votre propre compte.',
  'error.self-demotion':
    "Vous ne pouvez pas retirer votre propre rôle d'administrateur. Demandez à un autre administrateur.",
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
  'error.self-acceptance': 'Vous ne pouvez pas accepter ni renvoyer votre propre travail.',
  'error.not-editable': 'Le travail a commencé ; ceci ne peut plus être modifié.',
  'error.not-assigned-to-site': 'Ce travailleur n’est pas affecté au chantier à la date prévue.',
  'error.not-in-progress': 'Les photos ne peuvent être ajoutées que pendant le travail.',
  'error.too-many-photos': 'Ce bon de travail a déjà le nombre maximal de photos.',
  'error.overlapping-shift': 'Cela chevauche un autre poste ou une absence de ce travailleur.',
  'error.worker-absent': 'Le travailleur est absent à ce moment-là.',
  'error.storage-budget':
    'Le stockage photo de l’entreprise est plein. Demandez à un administrateur d’augmenter le budget ou de raccourcir la conservation.',
  'history.title': 'Historique des approbations',
  'history.approval': 'Approbation {n} : {total}',
  'history.approvedBy': 'Approuvée par {name}, {time}',
  'history.reopenedBy': 'Rouverte par {name}, {time} : {reason}',
  'history.download': 'Télécharger',
  'history.downloadLabel': 'Télécharger l’approbation {n} en CSV',
  'history.none': 'Pas encore approuvée.',
  'workers.exportData': 'Exporter les données',
  'workers.exportDataFor': 'Exporter toutes les données personnelles de {name}',
  'workers.erase': 'Effacer',
  'workers.eraseFor': 'Effacer {name}',
  'workers.eraseExplain':
    'Le nom devient partout une étiquette neutre, et la connexion, les sessions, les absences, les photos et les lignes du journal des accidents sont supprimées. Les semaines approuvées restent sous l’étiquette jusqu’à ce que la conservation des relevés de temps les supprime. C’est irréversible : exportez d’abord les données si vous en avez besoin.',
  'workers.eraseConfirmLabel': 'Tapez {name} pour confirmer',
  'workers.eraseConfirm': 'Effacer définitivement',
  'workers.erased': 'Effacé',
  'workers.eraseDone': 'Effacé. La fiche s’appelle maintenant {label}.',
  'ninePoints.title': 'Indépendant dans votre équipe : les neuf critères',
  'ninePoints.link': 'Indépendant ? Les neuf critères',
  'ninePoints.linkFor': 'Indépendant ? Les neuf critères pour {name}',
  'ninePoints.notFound':
    'Cette page concerne uniquement une personne enregistrée auprès d’une autre entreprise, pas vos propres travailleurs ni les intérimaires.',
  'ninePoints.intro':
    'Dans la construction, la loi présume un contrat de travail lorsqu’au moins cinq critères sur neuf sont remplis. Répondez-y avec la personne, puis adaptez la collaboration ou demandez conseil.',
  'ninePoints.notStored':
    'Flie n’enregistre pas les réponses. Elles disparaissent quand vous quittez cette page : imprimez d’abord la fiche.',
  'ninePoints.first': 'D’abord quatre questions',
  'ninePoints.through': 'Comment cette personne travaille-t-elle pour {company} ?',
  'ninePoints.through.self': 'Comme indépendant, en son nom propre',
  'ninePoints.through.company': 'Comme indépendant, via sa propre société',
  'ninePoints.through.employee': 'Comme salarié de cette entreprise',
  'ninePoints.first.ownEmployee':
    'La personne est-elle aussi votre salariée, pour un travail similaire ?',
  'ninePoints.first.family':
    'La personne est-elle parente ou alliée jusqu’au troisième degré, ou cohabitante légale, avec vous ou avec qui détient plus de la moitié des parts ?',
  'ninePoints.first.sector':
    'S’agit-il de travaux à un bâtiment ou un terrain relevant de la commission paritaire 124, 126, 111 ou 149.01 ?',
  'ninePoints.start': 'Collaboration depuis le',
  'ninePoints.startHint': 'Repris de Flie. Modifiez-le si la collaboration a commencé plus tôt.',
  'ninePoints.points': 'Les neuf critères',
  'ninePoints.pointsHint':
    '« Oui » indique toujours un contrat de travail. Les critères a, b et c sont posés deux fois, car la commission officielle les a lus des deux façons. Choisissez « inconnu » plutôt que de deviner.',
  'ninePoints.answer.yes': 'oui',
  'ninePoints.answer.no': 'non',
  'ninePoints.answer.unknown': 'inconnu',
  'ninePoints.q.aCompany':
    'Dans votre entreprise : la personne ne supporte-t-elle aucun risque financier ou économique, par exemple pas d’investissement substantiel propre ou pas de participation aux bénéfices et pertes ?',
  'ninePoints.q.aPerson':
    'Dans la propre affaire de la personne : ne supporte-t-elle aucun risque de ce type, par exemple aucune responsabilité pour le travail livré ?',
  'ninePoints.q.bCompany':
    'Dans votre entreprise : la personne n’a-t-elle aucun pouvoir de décision sur les moyens financiers ?',
  'ninePoints.q.bPerson':
    'Dans la propre affaire de la personne : n’a-t-elle aucun pouvoir de décision sur les moyens financiers ?',
  'ninePoints.q.cCompany':
    'Dans votre entreprise : la personne n’a-t-elle aucun pouvoir de décision sur les achats et les prix, ou aucune liberté de chercher des clients et de conclure des contrats ?',
  'ninePoints.q.cPerson':
    'Dans la propre affaire de la personne : n’a-t-elle aucun pouvoir de décision sur les achats et les prix, ou aucune liberté de chercher des clients et de conclure des contrats ?',
  'ninePoints.q.d':
    'Une rémunération fixe est-elle garantie, quels que soient les résultats ou l’ampleur du travail ? Ne comptez pas les avances fixes pour les matériaux.',
  'ninePoints.q.e':
    'La personne ne peut-elle ni engager du personnel ni se faire remplacer pour ce travail ?',
  'ninePoints.q.f':
    'La personne ne se présente-t-elle pas comme une entreprise, par exemple sans logo, lettrage sur une camionnette ou publicité ?',
  'ninePoints.q.gFact': 'La moitié ou plus des chantiers de la personne viennent-ils de vous ?',
  'ninePoints.q.gFreedom': 'La personne n’est-elle pas libre de travailler pour d’autres ?',
  'ninePoints.q.h':
    'La personne travaille-t-elle avec des véhicules, du matériel ou des outils dont elle n’est ni propriétaire ni locataire, ou dans un entrepôt ou atelier de ce type ?',
  'ninePoints.q.i': 'La personne ne travaille-t-elle pas de façon indépendante de vos équipes ?',
  'ninePoints.rentedLegend':
    'Cochez ce que la personne vous loue. Le reste est indiqué comme prêté.',
  'ninePoints.sheet': 'Les neuf critères de l’arrêté royal du 7 juin 2013',
  'ninePoints.filledIn': 'Complété le {date}',
  'ninePoints.notTheQuestion': 'Les neuf critères ne sont pas la question ici.',
  'ninePoints.reason.employee':
    'Cette personne est salariée d’une autre entreprise : il n’y a donc pas de fiche à compléter. La mise à disposition de travailleurs a ses propres règles : demandez conseil.',
  'ninePoints.reason.ownEmployee':
    'Un travail complémentaire similaire pour le même employeur est réputé effectué sous contrat de travail, sans preuve contraire possible (loi relative aux contrats de travail, art. 5bis).',
  'ninePoints.reason.family':
    'La présomption ne vise pas la famille (loi-programme (I) du 27 décembre 2006, art. 337/1, § 3). Les critères généraux restent d’application : ce qui a été convenu, la liberté d’organiser le temps et le travail, et la possibilité d’un contrôle hiérarchique (art. 333).',
  'ninePoints.reason.sector':
    'Ces neuf critères ne valent que pour les travaux immobiliers relevant de ces quatre commissions paritaires. Pour d’autres travaux immobiliers, la loi-programme (I) du 27 décembre 2006 prévoit neuf critères généraux (art. 337/2) ; pour le reste, ses critères généraux s’appliquent (art. 333). Demandez conseil.',
  'ninePoints.firstOpen':
    'Les quatre premières questions n’ont pas toutes une réponse. Les neuf critères ne s’appliquent peut-être pas.',
  'ninePoints.throughCompany':
    'Entre deux sociétés, il n’y a en principe pas de contrat de travail, mais la commission regarde au-delà de la société s’il s’agit en réalité du travail de cette seule personne. Une société unipersonnelle ne protège pas.',
  'ninePoints.point': 'Critère',
  'ninePoints.answer': 'Réponse',
  'ninePoints.count': 'Le décompte',
  'ninePoints.readCompany': 'a, b et c pour votre entreprise',
  'ninePoints.readPerson': 'a, b et c pour sa propre affaire',
  'ninePoints.read.gFact': 'g comme part des chantiers',
  'ninePoints.read.gFreedom': 'g comme liberté de travailler pour d’autres',
  'ninePoints.counted': 'oui {yes}, non {no}, inconnu {open}.',
  'ninePoints.presumption.employment': 'Cinq oui ou plus : la loi présume un contrat de travail.',
  'ninePoints.presumption.selfEmployed':
    'Cinq non ou plus : la loi présume un contrat d’indépendant.',
  'ninePoints.presumption.neither':
    'Moins de cinq de chaque côté : aucune des deux présomptions n’est établie.',
  'ninePoints.differs':
    'Les façons de lire donnent des résultats différents. On ne sait pas laquelle un tribunal suivrait.',
  'ninePoints.rebut':
    'Chaque présomption peut être renversée par la façon dont le travail se déroule réellement. Ce décompte n’est pas une constatation.',
  'ninePoints.facts': 'Ce que Flie sait pour les critères g, h et i',
  'ninePoints.factDays': 'g) Jours planifiés chez vous du {from} au {to} : {count}.',
  'ninePoints.factDaysLimit': 'Flie ne connaît pas les autres travaux de la personne.',
  'ninePoints.factLent': 'h) Prêté par vous : {name}.',
  'ninePoints.factRented': 'h) Loué chez vous : {name}.',
  'ninePoints.factNothingLent':
    'h) Flie n’a aucun véhicule ni objet à vous chez cette personne pour cette période.',
  'ninePoints.factItemsOff':
    'h) La liste des objets remis est désactivée : Flie n’a regardé que les véhicules.',
  'ninePoints.factCrew':
    'i) Jours planifiés sur le même chantier que vos propres travailleurs : {count} sur {total}.',
  'ninePoints.unread': 'N’a pas pu être lu : {parts}.',
  'ninePoints.commission': 'Demander à la commission officielle',
  'ninePoints.commissionUntil': 'Commission : jusqu’au {date} inclus.',
  'ninePoints.commissionPassed': 'Commission : l’année suivant le début s’est terminée le {date}.',
  'ninePoints.commissionText':
    'Vous ou la personne pouvez saisir la commission des relations de travail avant le début, dans l’année qui suit, ou dans l’année d’un nouvel élément justifiant un réexamen. La loi ne dit pas comment compter le dernier jour : Flie indique le plus tôt. Ce n’est pas possible tant qu’une enquête est ouverte, ni dès qu’un tribunal du travail est saisi.',
  'ninePoints.inspector': 'Un inspecteur peut demander cette fiche, même sur papier.',
  'ninePoints.source':
    'Loi-programme (I) du 27 décembre 2006, art. 333 à 338, et arrêté royal du 7 juin 2013. Pas un avis juridique ; aucun juriste n’a vérifié cette fiche.',
  'leaving.title': 'Quand un travailleur part',
  'leaving.link': 'Départ : dates et points ouverts',
  'leaving.linkFor': 'Départ : dates et points ouverts pour {name}',
  'leaving.period': 'en service du {from} au {to}',
  'leaving.notFound': 'Ceci n’est pas un engagement terminé de votre propre entreprise.',
  'leaving.dates': 'Documents et dates',
  'leaving.c4':
    'Certificat de chômage (C4) : au plus tard le dernier jour de travail, le {date} si c’est le dernier jour presté. Indiquez-y aussi les jours de repos compensatoire encore dus pour du travail un jour de repos du secteur (CCT 172954, art. 4 ; dès 2027 CCT 200903, art. 8).',
  'leaving.employment': 'Certificat de travail : à la fin du contrat, le {date}.',
  'leaving.dimona':
    'Dimona de sortie : au plus tard le {date}, premier jour ouvrable après la fin.',
  'leaving.wage': 'Salaire encore dû : au plus tard le premier jour de paie après la fin.',
  'leaving.wage124':
    'En CP 124, après un licenciement avec préavis : dans les quatre jours suivant la fin du préavis. Le texte ne précise pas s’il s’agit de jours ouvrables.',
  'leaving.account':
    'Copie du compte individuel : au plus tard le {date}, deux mois après la fin du trimestre.',
  'leaving.holidays': 'Jours fériés après la fin qui doivent peut-être encore être payés :',
  'leaving.holiday124': 'CP 124 uniquement, dans les soixante jours',
  'leaving.holidaysIf':
    'Rien n’est dû si le travailleur est parti sans motif grave ou a été licencié pour motif grave, ni après son entrée chez un nouvel employeur.',
  'leaving.datesHint':
    'Flie compte les jours ouvrables du lundi au vendredi, sans les jours fériés. Votre secrétariat social établit peut-être déjà le C4 et la Dimona : demandez-les pour ces dates.',
  'leaving.open': 'Encore ouvert dans Flie',
  'leaving.nothing': 'Rien trouvé.',
  'leaving.shifts': 'Services planifiés après le dernier jour : {days}.',
  'leaving.absences': 'Absences planifiées après le dernier jour : {days}.',
  'leaving.weeks': 'Semaines avec des heures non approuvées, commençant le : {days}.',
  'leaving.rest': 'Repos compensatoire pas encore accordé, pour le travail du : {days}.',
  'leaving.restPart': 'repos compensatoire',
  'leaving.vehicle': 'Véhicule encore attribué : {vehicle}.',
  'leaving.login': 'Le travailleur peut encore se connecter.',
  'leaving.unread': 'N’a pas pu être lu : {parts}.',
  'leaving.openHint':
    'Flie examine le planning des deux mois suivant le dernier jour, les six dernières semaines d’heures et le repos compensatoire pour le travail des six dernières semaines.',
  'leaving.printFacts': 'Imprimer cette page',
  'leaving.certificate': 'Certificat de travail',
  'leaving.certificateHint':
    'Un projet à vérifier et à signer. La loi n’autorise que la date de début, la date de fin et la nature du travail, sauf si le travailleur demande plus. Flie ne conserve pas ce que vous tapez ici.',
  'leaving.work': 'Nature du travail',
  'leaving.printCertificate': 'Imprimer le certificat',
  'leaving.certificateText': '{company} déclare que {worker} a été en service du {from} au {to}.',
  'leaving.signature': 'Date et signature de l’employeur :',
  'leaving.source':
    'Arrêté royal du 25 novembre 1991, art. 137 ; arrêté royal du 5 novembre 2002, art. 9 ; loi du 3 juillet 1978, art. 21 ; loi du 12 avril 1965, art. 11 ; arrêté royal du 8 août 1980, art. 21 ; arrêté royal du 18 avril 1974, art. 14 ; convention CP 124 du 10 avril 2008. Flie n’envoie rien et ne calcule aucun salaire. Non validé par un spécialiste.',
  'workers.welcome': 'Accueil',
  'workers.welcomeFor': 'Accueil de {name}',
  'workers.welcomeHint':
    'Pour un nouveau travailleur, même s’il n’est pas planifié aujourd’hui ou demain. Le jour d’accueil date de 31 jours au plus. Simple conseil : Flie ne demande rien pour une personne arrivée depuis plus longtemps.',
  'workers.welcomeSaved': 'Enregistré.',
  'workers.category': 'Ouvrier',
  'workers.categoryFor': 'Ouvrier : {name}',
  'workers.category.unknown': 'Non indiqué',
  'workers.category.manual': 'Ouvrier (surtout travail manuel)',
  'workers.category.other': 'Autre personnel',
  'workers.categoryHint':
    'Ouvrier ou non, par engagement : les remarques CP 124 (compteurs de l’arrêté 213, le recyclage sécurité, le chômage économique) s’affichent pour un ouvrier lorsque l’entreprise a indiqué la commission paritaire 124, disent « si ce travailleur relève de la CP 124 » tant que l’un des deux n’est pas indiqué, et ne s’affichent pas pour l’autre personnel. Donnée de votre entreprise ; Flie ne la vérifie pas, ne bloque rien et le travailleur ne la voit pas.',
  'workers.categorySaved': 'Enregistré pour {name}.',
  'workers.eraseBlocked': 'Cette personne ne peut pas encore être effacée :',
  'workers.eraseMismatch': 'Le nom saisi ne correspond pas.',
  'erase.blocker.active-member':
    'Son compte est encore actif. Désactivez-le d’abord dans Personnes.',
  'erase.blocker.live-session': 'Cette personne est encore connectée sur un appareil.',
  'erase.blocker.active-engagement': 'Son engagement n’est pas terminé.',
  'erase.blocker.active-assignment': 'Une affectation à un chantier n’est pas terminée.',
  'erase.blocker.future-shift': 'Des services sont planifiés à partir d’aujourd’hui.',
  'erase.blocker.open-work-order':
    'Un bon de travail qui lui est attribué, ou avec ses photos, n’est pas encore accepté.',
  'erase.blocker.unapproved-week': 'Une semaine avec son temps n’est pas approuvée.',
  'persona.title': 'Choisissez qui vous êtes',
  'persona.intro':
    'Tout le monde chez {company} est inventé. Changez à tout moment depuis la bannière.',
  'persona.filter': 'Rôle',
  'persona.search': 'Rechercher par nom',
  'persona.none': 'Personne ne correspond.',
  'persona.back': 'Continuer en tant que {name}',
  'persona.signOut': 'Se déconnecter de la démo',
  'persona.changed':
    'Un autre onglet a choisi quelqu’un d’autre entre-temps. Vérifiez la personne actuelle et choisissez à nouveau.',
  'persona.pending':
    '{count} modification(s) faite(s) en tant que {name} n’ont pas encore été envoyée(s). Envoyez-les avant de changer, ou supprimez-les : elles ne sont jamais envoyées au nom de quelqu’un d’autre.',
  'persona.sendNow': 'Envoyer maintenant',
  'persona.discard': 'Les supprimer',
  'persona.discardConfirm':
    'Supprimer {count} modification(s) non envoyée(s) ? Elles ne pourront pas être récupérées.',
  'account.actingAs': 'Vous agissez en tant que {name}',
  'absence.title': 'Congés',
  'absence.intro':
    'Demandez des vacances ou un autre congé. Un administrateur répond ; les jours approuvés apparaissent dans le planning.',
  'absence.none': 'Vous n’avez encore demandé aucun congé.',
  'absence.ask': 'Demander un congé',
  'absence.category': 'Motif',
  'absence.category.holiday': 'Vacances',
  'absence.category.compensatory-rest': 'Jour de repos compensatoire',
  'absence.category.unpaid-leave': 'Congé sans solde',
  'absence.category.family-event': 'Événement familial',
  'absence.category.training': 'Formation',
  'absence.category.other-leave': 'Autre congé',
  'absence.noSickness':
    'Malade ? Suivez la procédure habituelle de votre employeur : Flie n’enregistre pas la maladie.',
  'absence.from': 'Premier jour',
  'absence.to': 'Dernier jour',
  'absence.length': 'Durée',
  'absence.wholeDays': 'Journées entières',
  'absence.partDay': 'Partie de chaque jour',
  'absence.startsAt': 'De',
  'absence.endsAt': 'À',
  'absence.send': 'Envoyer la demande',
  'absence.sent': 'Demande envoyée. Un administrateur y répondra.',
  'absence.tooLong': 'Choisissez un dernier jour égal ou postérieur au premier, 31 jours au plus.',
  'absence.inThePast': 'Un congé peut être demandé à partir d’aujourd’hui.',
  'absence.tooFarAhead': 'C’est trop loin. Refaites la demande plus près de la date.',
  'absence.nonexistentTime':
    'Cette heure n’existe pas ce jour-là, car on avance l’heure. Choisissez une autre heure.',
  'absence.offline':
    'Demander ou annuler un congé nécessite une connexion. Rien n’est gardé sur ce téléphone pour être envoyé plus tard.',
  'absence.state.pending': 'En attente',
  'absence.state.approved': 'Approuvé',
  'absence.state.refused': 'Refusé',
  'absence.state.cancelled': 'Annulé',
  'absence.cancel': 'Annuler la demande',
  'absence.cancelFor': 'Annuler la demande du {dates}',
  'absence.cancelled': 'Demande annulée.',
  'absence.wholeDayCount': '{n} journée(s) entière(s)',
  'absence.hours': '{hours} h',
  'absence.reason.staffing': 'Pas assez de personnel',
  'absence.reason.schedule-conflict': 'En conflit avec le planning',
  'absence.reason.short-notice': 'Délai trop court',
  'absence.reason.worker-asked': 'À la demande du travailleur',
  'absence.reason.entered-in-error': 'Saisi par erreur',
  'absence.reason.other': 'Autre motif',
  'absence.notHolidayDays':
    'Les jours fériés, les jours qui les remplacent, les jours de repos du secteur, les dimanches et vos jours habituels d’inactivité compris dans la période ne comptent pas comme jours de vacances ; un jour habituel d’inactivité peut toutefois compter comme jour de vacances par tranche de six jours de vacances, sauf décision contraire de la commission paritaire (arrêté royal du 30 mars 1967, art. 68). Flie ne compte pas les jours de vacances ; l’entreprise et son secrétariat social le font.',
  'absence.namedDays':
    'Dans le calendrier de l’entreprise pendant cette période, non comptés comme jours de vacances : {days}.',
  'absence.namedDay.public-holiday': '{date} : {name} (jour férié)',
  'absence.namedDay.rest-day': '{date} : {name} (jour de repos collectif)',
  'absence.halfDays':
    'Les vacances se prennent par jours entiers, sauf une demi-journée jointe à une demi-journée habituelle d’inactivité ou à une demi-journée de vacances supplémentaires, et trois jours de la quatrième semaine que vous pouvez demander à prendre par demi-journées, ce que l’entreprise peut refuser si cela perturbe le travail (arrêté royal du 30 mars 1967, art. 64, 6°). Le texte ne connaît que les demi-journées. Flie ne peut pas savoir si l’une de ces exceptions s’applique à cette demande.',
  'absence.illnessDuringHoliday':
    'Un jour de maladie pendant les vacances n’est pas un jour de vacances. Prévenez le bureau tout de suite et remettez un certificat médical, avec l’adresse où vous séjournez si vous n’êtes pas chez vous, comme le décrit le règlement de travail de l’entreprise. Flie n’enregistre rien sur la maladie.',
  'absenceReview.title': 'Demandes de congé',
  'absenceReview.pending': 'En attente de réponse',
  'absenceReview.none': 'Aucune demande en attente.',
  'absenceReview.approvedUpcoming': 'Approuvées et pas encore terminées',
  'absenceReview.conflicts':
    'Chevauche des prestations planifiées. Approuver les retire du planning ; pour les garder, déplacez-les d’abord dans le planning :',
  'absenceReview.partTimeHint':
    'Pour un travailleur à temps partiel, l’inspection sociale attend qu’une dérogation à l’horaire figure dans le document de dérogation, signé chaque fois par le travailleur, ou dans un système d’enregistrement équivalent (check-list du SIRS ; l’article de loi n’a pas été lu). Flie ne fournit pas ce document.',
  'absenceReview.constructionCatchUp':
    'Repos compensatoire construction (CP 124 : repos en vertu de l’arrêté royal n° 213 ou d’une convention collective de la CP 124 relative à la réduction de la durée du travail). Laissez décoché pour un repos en vertu de la loi sur le travail ou de la loi sur les jours fériés, ou d’un autre régime de réduction de la durée du travail. Le fichier de paie en nomme le type.',
  'absenceReview.published':
    'Une prestation retirée du brouillon figure encore dans le planning publié. Publiez après l’approbation pour que le travailleur voie qu’elle a disparu.',
  'absenceReview.refuseReason': 'Motif du refus (facultatif)',
  'absenceReview.cancelReason': 'Motif de l’annulation',
  'absenceReview.noReason': 'Aucun motif',
  'absenceReview.approve': 'Approuver',
  'absenceReview.refuse': 'Refuser',
  'absenceReview.cancel': 'Annuler l’approbation',
  'absenceReview.approveFor': 'Approuver la demande de {name}',
  'absenceReview.approveRemove': 'Approuver et retirer les prestations',
  'absenceReview.approveRemoveFor':
    'Approuver la demande de {name} et retirer les prestations qui se chevauchent',
  'absenceReview.refuseFor': 'Refuser la demande de {name}',
  'absenceReview.cancelFor': 'Annuler la demande approuvée de {name}',
  'absenceReview.approved': 'Approuvé. Les jours figurent maintenant dans le planning.',
  'absenceReview.approvedRemoved':
    'Approuvé. Les jours figurent dans le planning et les prestations qui se chevauchaient sont retirées ; publiez le planning pour que les travailleurs le voient.',
  'absenceReview.refused': 'Refusé.',
  'absenceReview.cancelledDone': 'Approbation annulée. Les jours sont retirés du planning.',
  'absenceReview.namedDays':
    'Dans le calendrier de l’entreprise, non comptés comme jours de vacances : {days}.',
  'absenceReview.rowTitle': 'Vacances d’affilée, {year}',
  'absenceReview.noWeek':
    'Flie ne voit pas de vacances approuvées de 7 jours civils d’affilée en {year} pour : {names}.',
  'absenceReview.noSummer':
    'Flie ne voit pas de vacances approuvées de 14 jours civils d’affilée entre le 1er mai et le 31 octobre {year} pour : {names}.',
  'absenceReview.rowAll':
    'Flie voit des vacances approuvées de 7 jours civils d’affilée en {year}, et de 14 entre le 1er mai et le 31 octobre, pour tous les travailleurs du planning.',
  'absenceReview.rowHint':
    'Une semaine ininterrompue est garantie dans tous les cas ; entre le 1er mai et le 31 octobre, deux semaines, ou trois pour un travailleur de moins de 18 ans à la fin de l’année passée, sauf demande contraire du travailleur (arrêté royal du 30 mars 1967, art. 64). Flie n’enregistre pas de date de naissance et cite donc les deux durées. Compter une semaine comme 7 jours civils est un choix de Flie, pas de l’arrêté : les samedis, dimanches et jours de fermeture de l’entreprise entre des jours de vacances n’interrompent pas la suite, les congés du bâtiment comptent comme vacances et les parties de jour ne comptent pas. Des vacances convenues hors de Flie, un souhait du travailleur et un travailleur ayant moins de jours se présentent ici de la même façon. Une lecture des textes par une IA, pas un avis juridique.',
  'absenceReview.yearEnd':
    'Les vacances de l’année se prennent au plus tard le 31 décembre. Les jours non pris pour cause de maladie, d’accident, de repos de maternité ou d’une autre cause citée à l’art. 64, 1°/1 doivent être pris dans les 24 mois qui suivent la fin de l’année de vacances.',
  'error.overlapping-request': 'Vous avez déjà demandé un congé qui chevauche ces jours.',
  'error.from-request':
    'Cette absence provient d’une demande approuvée. Annulez plutôt la demande.',
  'error.already-started': 'Ce congé a commencé. Demandez à un administrateur de le modifier.',
  'error.absence-over': 'Ce congé est terminé et ne peut plus être annulé.',
  'erase.blocker.active-vehicle-assignment': 'Un véhicule lui est encore attribué.',
  'vehicles.title': 'Véhicules',
  'vehicles.hint':
    'Les véhicules de l’entreprise et qui les conduit. Un véhicule est chez une seule personne par jour : pour le passer, terminez son attribution et attribuez-le à la personne suivante à partir d’un jour suivant.',
  'vehicles.add': 'Ajouter un véhicule',
  'vehicles.label': 'Nom',
  'vehicles.plate': 'Plaque (facultatif)',
  'vehicles.unit': 'Unité du compteur',
  'vehicles.unitHint': 'L’unité ne peut plus être changée ensuite.',
  'vehicles.km': 'Kilomètres',
  'vehicles.mi': 'Miles',
  'vehicles.list': 'Véhicules de l’entreprise',
  'vehicles.none': 'Pas encore de véhicule.',
  'vehicles.noReading': 'Pas encore de trajet',
  'vehicles.lastReading': 'Dernier relevé {reading} {unit}',
  'vehicles.archived': 'Archivé',
  'vehicles.unassigned': 'Attribué à personne.',
  'vehicles.endFor': 'Terminer l’utilisation de {vehicle} par {name}',
  'vehicles.assignTo': 'Attribuer {vehicle} à',
  'vehicles.chooseWorker': 'Choisir un travailleur',
  'vehicles.startsOn': 'À partir du',
  'vehicles.assign': 'Attribuer',
  'vehicles.added': 'Véhicule ajouté.',
  'vehicles.assigned': 'Véhicule attribué.',
  'vehicles.ended': 'Attribution terminée.',
  'vehicles.archivedDone': 'Véhicule archivé.',
  'vehicles.restored': 'Véhicule restauré.',
  'vehicles.error.overlapping':
    'Quelqu’un a déjà ce véhicule l’un de ces jours. Terminez d’abord son attribution, puis attribuez-le à partir du jour suivant.',
  'vehicles.error.assigned':
    'Ce véhicule est encore attribué. Terminez l’attribution avant de l’archiver.',
  'vehicles.error.archived': 'Ce véhicule est archivé. Restaurez-le d’abord.',
  'vehicles.error.label': 'Donnez au véhicule un nom de 80 caractères au plus.',
  'vehicles.error.plate': 'Une plaque compte 20 caractères au plus.',
  'trips.title': 'Trajets',
  'trips.scopeAll': 'Tous les trajets enregistrés dans l’entreprise.',
  'trips.scopeSupervisor':
    'Vos propres trajets, et ceux liés à un chantier que vous supervisez ce jour-là.',
  'trips.scopeOwn': 'Vos propres trajets.',
  'trips.period': 'Période',
  'trips.from': 'Du',
  'trips.to': 'Au',
  'trips.show': 'Afficher',
  'trips.download': 'Télécharger le CSV',
  'trips.downloaded': 'Le fichier CSV a été créé sur cet appareil à partir des trajets affichés.',
  'trips.list': 'Trajets de cette période',
  'trips.count': '{count} trajets',
  'trips.readings': '{start} à {end}',
  'trips.recorded': 'Enregistré comme {start} à {end}',
  'trips.corrected': 'Corrigé',
  'trips.correctionBy': 'Corrigé par {name} : {reason}',
  'trips.correct': 'Corriger les relevés',
  'trips.correctLabel': 'Corriger les relevés de {vehicle} du {date}',
  'trips.startReading': 'Relevé de départ',
  'trips.endReading': 'Relevé d’arrivée',
  'trips.reason': 'Motif',
  'trips.saveCorrection': 'Enregistrer la correction',
  'trips.correctionSaved': 'Correction enregistrée. Les relevés enregistrés sont conservés.',
  'trips.none': 'Aucun trajet pendant cette période.',
  'trips.purpose.site': 'Déplacement vers le chantier',
  'trips.purpose.supplies': 'Matériel',
  'trips.purpose.client': 'Visite client',
  'trips.purpose.other': 'Autre',
  'trips.cardTitle': 'Kilométrage',
  'trips.vehicle': 'Véhicule',
  'trips.startReadingUnit': 'Compteur au départ ({unit})',
  'trips.endReadingUnit': 'Compteur à l’arrivée ({unit})',
  'trips.distance': 'Distance : {distance} {unit}',
  'trips.date': 'Date',
  'trips.purpose': 'Motif du trajet',
  'trips.site': 'Chantier',
  'trips.inspectionUntil': '{vehicle} : certificat de contrôle valable jusqu’au {date}.',
  'trips.inspectionEnded':
    '{vehicle} : certificat de contrôle expiré le {date}. Demandez au bureau.',
  'trips.open': 'Saisir un trajet',
  'trips.record': 'Enregistrer le trajet',
  'trips.myTrips': 'Mes trajets',
  'trips.recordedDone': 'Trajet enregistré : {distance} {unit}.',
  'trips.offline':
    'Les trajets ne s’enregistrent qu’avec une connexion. Rien n’a été conservé ; réessayez une fois en ligne.',
  'trips.reviewLink': 'Trajets et export du kilométrage',
  'trips.error.overlapping-trip': 'Ces relevés chevauchent un autre trajet de ce véhicule.',
  'trips.error.reading-out-of-order':
    'Ces relevés ne concordent pas avec les trajets d’autres jours : le compteur ne peut pas reculer.',
  'trips.error.vehicle-not-assigned': 'Ce véhicule ne vous est pas attribué ce jour-là.',
  'trips.error.nothing-to-correct': 'Les relevés sont inchangés.',
  'trips.error.too-many-trips':
    'Trop de trajets pour un export. Choisissez une période plus courte.',
  'trips.error.in-the-future': 'Un trajet ne peut pas être enregistré pour un jour à venir.',
  'trips.error.too-old':
    'Les trajets peuvent être enregistrés jusqu’à 7 jours en arrière. Un administrateur peut encore enregistrer celui-ci pour vous, dans Trajets.',
  'trips.error.not-held': 'Ce travailleur n’avait pas ce véhicule ce jour-là.',
  'trips.missedTitle': 'Enregistrer un trajet oublié',
  'trips.missedIntro':
    'Pour un trajet qu’un travailleur n’a pas pu enregistrer à temps. Vous restez indiqué comme celui qui l’a enregistré, avec votre motif.',
  'trips.worker': 'Travailleur',
  'trips.missedReason': 'Pourquoi il est enregistré maintenant',
  'trips.missedSaved': 'Trajet enregistré pour {name}.',
  'trips.recordedLate': 'Enregistré plus tard par un administrateur : {reason}',
  'trips.error.no-worker': 'Votre compte n’est pas lié à une fiche de travailleur.',
  'trips.error.before-start': 'Le relevé d’arrivée est inférieur au relevé de départ.',
  'trips.error.too-long': 'Plus de 2 000 en un trajet. Vérifiez les relevés.',
  'trips.error.not-assigned-to-site': 'Vous n’êtes pas affecté à ce chantier ce jour-là.',
  'trips.error.reason': 'Indiquez un motif d’au moins 3 caractères.',
  'trips.error.range': 'Choisissez une période d’un an au plus.',
  'payroll.title': 'Export de paie',
  'payroll.open': 'Export de paie',
  'payroll.intro':
    'Les heures approuvées et les congés approuvés d’une semaine, en lignes avec les codes de votre prestataire de paie. Le fichier est construit sur cet appareil et comparé aux chiffres approuvés avant que vous puissiez le télécharger.',
  'payroll.exportTitle': 'Exporter cette semaine',
  'payroll.versionChoice': 'Version de la correspondance',
  'payroll.versionInForce': 'La version en vigueur cette semaine',
  'payroll.versionOption': 'Version {version}, à partir du {date}',
  'payroll.inForce': 'Correspondance version {version} ({format}), en vigueur à partir du {date}.',
  'payroll.noMapping':
    'Aucune correspondance de paie n’est en vigueur cette semaine, le fichier n’a donc pas de codes. Vous pouvez quand même le télécharger et compléter les codes dans votre logiciel de paie, ou enregistrer une version ci-dessous.',
  'payroll.heldBack':
    'Absents du fichier car leurs heures ne sont pas encore approuvées : {names}.',
  'payroll.missing':
    'Ces types d’heures n’ont pas de code dans la correspondance version {version} : {kinds}. Leurs lignes sont dans le fichier avec un code vide ; complétez-le dans votre logiciel de paie.',
  'payroll.nothing': 'Rien d’approuvé à exporter cette semaine.',
  'payroll.reconciliation': 'Rapprochement',
  'payroll.person': 'Personne',
  'payroll.kind': 'Type',
  'payroll.approved': 'Approuvé',
  'payroll.inFile': 'Dans le fichier',
  'payroll.difference': 'Écart',
  'payroll.rowMatches': 'concorde',
  'payroll.matches': 'Le fichier concorde à la minute près avec les heures et congés approuvés.',
  'payroll.differs':
    'Totaux différents des chiffres approuvés : {count}. Le fichier ne peut pas encore être téléchargé. Rechargez la page ; si un total diffère encore, ouvrez la semaine dans Heures et vérifiez les lignes en gras.',
  'payroll.download': 'Télécharger le fichier de paie',
  'payroll.downloadHint':
    'Une ligne par personne, jour et type d’heures, en heures et minutes exactes, avec la version de la correspondance sur chaque ligne. Pour les heures travaillées, les dernières colonnes donnent les minutes au-delà de 8 et de 9 heures par jour, les minutes après 40 heures dans la semaine, si le jour est un samedi, un dimanche ou un jour férié de votre calendrier, et les minutes travaillées entre 20 h et 22 h et entre 22 h et 6 h. Le travail après minuit compte le jour où il a commencé. Les minutes de nuit sont vides pour les semaines approuvées avant que Flie les conserve. Ce sont des faits : votre service de paie décide s’il s’agit d’heures supplémentaires ou si un supplément est dû.',
  'payroll.daysOffHint':
    'Un jour de vacances approuvées que le calendrier de l’entreprise indique comme jour férié reçoit une ligne jour férié, et un jour de repos collectif une ligne jour de repos pour un travailleur indiqué comme ouvrier d’un employeur de la CP 124, avec les mêmes minutes ; la colonne day_off nomme le jour. Un jour des congés du bâtiment reste une ligne de vacances. Les minutes sont le temps demandé, pas des jours de vacances comptés.',
  'payroll.restDaysKept':
    'Les jours de repos collectifs pendant les vacances approuvées d’un travailleur non indiqué comme ouvrier d’un employeur de la CP 124 restent des lignes de vacances, nommées dans la colonne day_off, pour que votre secrétariat social décide : {days}.',
  'payroll.monthTitle': 'Mois entier',
  'payroll.monthField': 'Mois',
  'payroll.monthDownload': 'Télécharger le fichier du mois',
  'payroll.monthHint':
    'Construit sur cet appareil à partir de chaque semaine du mois, chaque semaine vérifiée comme ci-dessus. Une semaine qui déborde sur le mois précédent ou suivant est coupée au bord du mois.',
  'payroll.monthNotReady':
    'Pas encore prêt : les semaines commençant le {weeks}. Ouvrez chacune de ces semaines ci-dessus pour voir ce qui manque.',
  'payroll.monthEmpty': 'Pas encore d’heures ni de congés approuvés ce mois-ci.',
  'payroll.monthWithoutCode':
    'Les lignes sans code, dans les semaines commençant le {weeks}, ont un code vide : complétez-le dans votre outil de paie.',
  'payroll.monthReady': 'Fichier construit avec {n} lignes.',
  'payroll.periodTitle': 'Période de paie',
  'payroll.periodPresets': 'Choix rapides',
  'payroll.periodFirst': 'Du 1er au 15 du mois',
  'payroll.periodSecond': 'Du 16 à la fin du mois',
  'payroll.periodFrom': 'Premier jour de la période',
  'payroll.periodTo': 'Dernier jour de la période',
  'payroll.periodRange': 'Du {from} au {to} : {n} jours.',
  'payroll.periodInvalid': 'Choisissez un premier jour et un dernier jour égal ou postérieur.',
  'payroll.periodGap':
    'Cette période dépasse {max} jours ; le fichier est tout de même construit. Les paiements aux travailleurs autres que les employés sont espacés de seize jours au plus (loi du 12 avril 1965, art. 9). Un acompte avec un décompte mensuel est une façon d’y répondre. Le jour de paie découle d’une convention collective ou, comme le laissent les accords de la CP 124 lus ici, du règlement de travail de l’entreprise, pour lequel la loi fixe comme limite le septième jour ouvrable après la période. Flie n’enregistre aucune date de paiement et ne vérifie donc ni l’intervalle ni le jour de paie.',
  'payroll.periodDownload': 'Télécharger le fichier de la période de paie',
  'payroll.periodHint':
    'Construit sur cet appareil à partir de chaque semaine qui touche la période, chaque semaine vérifiée comme ci-dessus ; une semaine à cheval sur le bord de la période ne donne que ses jours dans la période.',
  'payroll.periodCatchUp':
    'Les minutes restent sur le jour où elles ont été prestées. Les heures qu’un travailleur prend en repos compensatoire sont payées lorsque le repos est accordé (arrêté royal n° 213, art. 7) ; votre secrétariat social l’applique. Pour les heures du samedi, le supplément de 50 % est payé au moment où elles sont prestées.',
  'payroll.periodEmpty': 'Pas encore d’heures ni de congés approuvés dans cette période.',
  'payroll.wageLink': 'Catégorie salariale par travailleur',
  'payroll.travelLink': 'Déplacements journaliers par travailleur',
  'payroll.withoutWage':
    'Aucune catégorie salariale enregistrée certains jours pour : {names}. Leurs lignes restent dans le fichier avec une colonne wage_category vide.',
  'payroll.withoutWageLink': 'Enregistrer les catégories',
  'payroll.agencyLink':
    'Factures des agences d’intérim : les heures facturées à côté des heures approuvées',
  'payroll.weatherLink': 'Heures perdues pour intempéries, par mois',
  'agency.title': 'Factures des agences d’intérim',
  'agency.hint':
    'Saisissez les heures que la facture d’une agence d’intérim indique pour chaque travailleur, comparez-les aux heures approuvées dans Flie et acceptez ou contestez chaque écart avec une note.',
  'agency.backToPayroll': 'Retour à l’export de paie',
  'agency.openDifferences': 'Lignes avec un écart pas encore tranché : {count}.',
  'agency.noWorkers': 'Cette agence n’a placé personne dans l’entreprise cette semaine.',
  'agency.reference': 'Numéro ou référence de la facture',
  'agency.tableOf': 'Heures de {agency}',
  'agency.worker': 'Travailleur',
  'agency.approved': 'Approuvé dans Flie',
  'agency.invoiced': 'Sur la facture',
  'agency.difference': 'Écart',
  'agency.decision': 'Décision',
  'agency.decision.open': 'À décider',
  'agency.decision.accepted': 'Acceptée',
  'agency.decision.disputed': 'Contestée',
  'agency.ended': 'occupation terminée le {date}',
  'agency.hoursFor': 'Heures sur la facture pour {name}',
  'agency.saveLines': 'Enregistrer les heures de la facture',
  'agency.decidedBy': '{name} le {date}',
  'agency.decidedOnOther':
    'Décidé quand {hours} était approuvé ; les heures approuvées ont changé depuis. Décidez à nouveau.',
  'agency.nothingApproved': 'rien',
  'agency.decideFor': 'Décision sur les heures de {name}',
  'agency.note': 'Note (nécessaire pour contester)',
  'agency.noteNeeded': 'Pour contester, écrivez pourquoi, en au moins 3 caractères.',
  'agency.accept': 'Accepter',
  'agency.dispute': 'Contester',
  'agency.decideAgain': 'Décider à nouveau',
  'agency.withdraw': 'Retirer la ligne',
  'agency.withdrawFor': 'Retirer la ligne de facture de {name}',
  'agency.noAgencies': 'Aucun employeur n’est encore indiqué comme agence d’intérim.',
  'agency.which': 'Agences d’intérim',
  'agency.whichHint':
    'Cochez chaque employeur qui est une agence d’intérim. Ses travailleurs sont enregistrés sous Travailleurs avec l’agence comme employeur et l’occupation datée.',
  'agency.noEmployers':
    'Il n’y a pas encore d’autre employeur. Ajoutez l’agence sous Travailleurs.',
  'agency.limits': 'Avant de demander des intérimaires',
  'agency.limits.cases':
    'Dans la construction, l’intérim n’est permis que dans trois cas : remplacer un ouvrier permanent en incapacité de travail, un surcroît temporaire de travail et un poste vacant (CCT CP 124 du 4 décembre 2014, art. 3).',
  'agency.limits.union':
    'Associez d’abord la délégation syndicale. Un surcroît de travail demande l’accord de sa majorité ; pour un poste vacant, elle est informée et consultée ; pour un remplacement, elle est informée. Sans délégation, l’agence signale un surcroît de travail au fonds social du travail intérimaire (CCT, art. 4 à 6).',
  'agency.limits.agency':
    'Ne faites appel qu’à une agence agréée pour la construction, et seulement si aucune obligation de retenue ne s’applique à votre entreprise (CCT, art. 7 et 8).',
  'agency.limits.unemployment':
    'En cas de chômage temporaire par manque de travail ou intempéries, des intérimaires ne peuvent pas faire le travail que font normalement vos ouvriers en chômage temporaire (loi du 24 juillet 1987, art. 1er, § 2, 1° ; CCT CP 124 du 4 décembre 2014, art. 12).',
  'agency.limits.dismissal':
    'Pendant les 6 mois qui suivent un licenciement collectif, l’entreprise ne peut pas faire appel à des intérimaires (CCT, art. 12).',
  'agency.limits.former':
    'Une personne licenciée par votre entreprise dans les 12 mois avant la demande ne peut pas revenir comme intérimaire (CCT, art. 13).',
  'agency.limits.length':
    'Un contrat d’une seule journée n’est pas permis. Pour un surcroît temporaire de travail, un intérimaire peut rester 6 mois au maximum, et une entreprise de plus de 10 ouvriers peut utiliser au maximum 10 % des jours ouvrables de l’année précédente (CCT, art. 10 et 11).',
  'agency.limits.user':
    'Tant qu’un intérimaire travaille chez vous, votre entreprise répond des règles du travail sur le lieu de travail, comme la durée du travail, les jours fériés et le règlement de travail (loi du 24 juillet 1987, art. 19).',
  'agency.limits.sanction':
    'Si ces règles ne sont pas respectées, l’intérimaire peut être considéré comme engagé à durée indéterminée par votre entreprise, qui ne peut alors pas recourir à l’intérim pendant 12 mois (CCT, art. 15).',
  'agency.limits.source':
    'Des rappels pour la construction (CP 124), pas des contrôles : Flie n’enregistre pas pourquoi vous demandez un intérimaire. Il n’a pas été vérifié si la CCT a changé après 2015. Non validé par un spécialiste.',
  'agency.notes':
    'Flie garde la référence de la facture et les heures que vous saisissez, jamais une copie de la facture. La réception des factures via Peppol viendra plus tard. Les enregistrements officiels de présence d’un intérimaire utilisent le numéro enregistré pour l’agence sous Numéros officiels ; demandez à votre conseiller si les vôtres doivent mentionner l’agence. Dans la construction (CP 124), l’utilisateur doit veiller à ce que l’intérimaire puisse présenter un passeport de sécurité attestant une formation à la sécurité d’au moins 16 heures, sauf exception (CCT CP 124 du 4 décembre 2014, art. 3). Une lecture par une IA, pas un avis juridique.',
  'agency.noTime': 'Aucun temps enregistré',
  'agency.notApproved': 'Pas encore approuvé',
  'agency.matches': 'Concorde',
  'agency.referenceNeeded': 'Saisissez d’abord le numéro ou la référence de la facture.',
  'agency.hoursWrong':
    'Les heures de {name} ne sont pas un nombre d’heures, comme 38, 38,5 ou 37:30.',
  'agency.nothingTyped': 'Saisissez les heures d’au moins un travailleur.',
  'agency.refused.not-an-agency': 'Cet employeur n’est pas indiqué comme agence d’intérim.',
  'agency.refused.no-agency-engagement':
    'Ce travailleur n’était pas occupé par l’agence cette semaine.',
  'agency.refused.line-exists':
    'Ce travailleur a déjà une ligne pour cette agence et cette semaine. Retirez-la d’abord pour la saisir à nouveau.',
  'agency.refused.stale-approval':
    'Les heures approuvées ont changé pendant que vous regardiez. Vérifiez la ligne et décidez à nouveau.',
  'agency.refused.stale-version':
    'Quelqu’un a modifié cette ligne entre-temps. Elle montre maintenant ce qui est enregistré.',
  'agency.refused.withdrawn': 'Cette ligne a été retirée.',
  'agency.refused.own-company': 'Votre propre entreprise ne peut pas être une agence d’intérim.',
  'payroll.kind.worked': 'Heures travaillées',
  'payroll.kind.public-holiday': 'Jour férié pendant des vacances',
  'payroll.kind.rest-day': 'Jour de repos pendant des vacances (CP 124)',
  'payroll.kind.construction-catch-up-rest': 'Repos compensatoire construction (CP 124)',
  'payroll.kind.weather-stop': 'Arrêt pour intempéries après le début du travail (construction)',
  'payroll.mappingTitle': 'Correspondance de paie',
  'payroll.mappingIntro':
    'Saisissez le code que votre prestataire de paie utilise pour chaque type d’heures ; Flie ne connaît les codes d’aucun prestataire. Une version enregistrée ne change jamais : pour modifier un code, enregistrez une nouvelle version à partir d’un lundi ultérieur.',
  'payroll.versions': 'Versions',
  'payroll.noVersions': 'Aucune correspondance enregistrée.',
  'payroll.versionLine': 'Version {version} · à partir du {date} · {format}',
  'payroll.notMapped': 'sans code',
  'payroll.newVersion': 'Nouvelle version',
  'payroll.effectiveFrom': 'En vigueur à partir du',
  'payroll.effectiveHint': 'Un lundi après le début de la dernière version.',
  'payroll.formatName': 'Nom du format de paie',
  'payroll.codes': 'Codes',
  'payroll.codeHint':
    'Jusqu’à 20 lettres, chiffres, points, tirets bas, traits d’union ou barres obliques, commençant par une lettre ou un chiffre. Laissez vide un type que vous n’utilisez pas.',
  'payroll.save': 'Enregistrer comme nouvelle version',
  'payroll.saved': 'Version {version} enregistrée.',
  'payroll.notMonday': 'Choisissez un lundi.',
  'payroll.notAfterLatest': 'Choisissez un lundi après le début de la dernière version.',
  'payroll.noCodes': 'Saisissez au moins un code.',
  'payroll.badCode':
    'Un code compte au plus 20 lettres, chiffres, points, tirets bas, traits d’union ou barres obliques et commence par une lettre ou un chiffre.',
  'payroll.badName': 'Saisissez un nom de 60 caractères au plus.',
  'payroll.staleVersion':
    'Quelqu’un a enregistré une autre version entre-temps. La liste est à jour ; vérifiez-la et enregistrez à nouveau.',
  'scope.region': 'Région : {region}',
  'scope.noRegion': 'Aucune région enregistrée',
  'scope.region.flanders': 'Flandre',
  'scope.region.brussels': 'Bruxelles-Capitale',
  'scope.region.wallonia': 'Wallonie',
  'scope.value': 'valeur du contrat {amount} hors TVA',
  'scope.noValue': 'aucune valeur de contrat enregistrée',
  'scope.role.main-contractor': 'entrepreneur principal',
  'scope.role.subcontractor': 'sous-traitant',
  'scope.noRole': 'place dans la chaîne non enregistrée',
  'scope.levels0': 'aucun sous-traitant',
  'scope.levels1': 'un niveau de sous-traitants',
  'scope.levels2': 'deux niveaux de sous-traitants ou plus',
  'scope.noLevels': 'sous-traitance non enregistrée',
  'scope.priorNotice': 'travaux avec notification préalable',
  'scope.noPriorNoticeNeeded': 'travaux sans notification préalable',
  'scope.noPriorNotice': 'notification préalable non enregistrée',
  'scope.project': 'Projet : {facts}',
  'scope.changed.declaration': 'déclaration de travaux',
  'scope.changed.ciaoStart': 'date de début de CIaO',
  'scope.changed.region': 'région',
  'scope.changed.project': 'projet',
  'scope.changed.value': 'valeur du contrat',
  'scope.changed.chain': 'chaîne de sous-traitance',
  'scope.changed.priorNotice': 'notification préalable',
  'compliance.changed': 'Modifié depuis sa conservation : {facts}.',
  'compliance.changedRule': 'La règle ou son résultat a changé depuis sa conservation.',
  'region.title': 'Pays et région',
  'region.hint':
    'Une règle régionale ne s’applique qu’une fois la région du chantier enregistrée. D’ici là, elle reste inconnue.',
  'region.label': 'Région de ce chantier',
  'region.unknown': 'Non enregistrée',
  'region.save': 'Enregistrer',
  'region.saved': 'Région enregistrée.',
  'region.cleared': 'Région supprimée.',
  'region.country': 'Pays de ce chantier',
  'region.abroad':
    'Un chantier hors de Belgique n’a pas de région belge. Les obligations de Flie sont écrites pour des chantiers en Belgique, aucune n’est donc affichée ; le contrôle prêt à démarrer demande si un certificat A1 belge est renseigné pour vos propres travailleurs planifiés ici.',
  'region.savedAbroad': 'Pays enregistré.',
  'projectScope.title': 'Contrat et chaîne',
  'projectScope.hint':
    'La déclaration de travaux lit ces données, ainsi que la chaîne d’entreprises ci-dessous si elle est enregistrée. Tant qu’une donnée n’est pas enregistrée, une règle qui en a besoin reste inconnue.',
  'projectScope.value': 'Valeur du contrat hors TVA (€)',
  'projectScope.valueHint':
    'Le total de tous vos contrats pour les travaux de ce chantier, hors TVA ; pour des travaux continus sans fin fixée, le montant annuel (indication de l’ONSS). Ne divisez pas une même commande en plusieurs projets.',
  'projectScope.priorNoticeHint':
    'Oui pour un chantier de plus de 30 jours ouvrables avec plus de 20 travailleurs en même temps, ou de plus de 500 hommes-jours, pour des travaux à risque accru pendant plus de cinq jours ouvrables, pour un enlèvement d’amiante, ou pour la première utilisation d’agents biologiques des groupes 2 à 4. Les travaux en milieu hyperbare et sous rayonnements ionisants sont des travaux à risque accru (art. 26). On ne sait pas si d’autres travaux demandent une notification : demandez-le au SPF Emploi. En cas de doute : laissez-le non enregistré.',
  'projectScope.role': 'Votre entreprise est',
  'projectScope.levels': 'Sous-traitance sous votre entreprise',
  'projectScope.priorNotice':
    'Les travaux exigent une notification préalable selon la loi sur le bien-être',
  'projectScope.yes': 'Oui',
  'projectScope.no': 'Non',
  'projectScope.notRecorded': 'Non enregistré',
  'projectScope.save': 'Enregistrer',
  'projectScope.saved': 'Enregistré.',
  'projectScope.valueInvalid':
    'Indiquez un montant de 0 à 10 milliards d’euros, avec au plus deux décimales.',
  'complianceSettings.title': 'Données de conformité',
  'complianceSettings.supervisorsSeeContractValue':
    'Les chefs d’équipe voient la valeur du contrat de leurs projets',
  'complianceSettings.supervisorsHint':
    'Sur la carte Obligations, parmi les données avec lesquelles chacun de leurs chantiers a été évalué. Les administrateurs la voient toujours.',
  'complianceSettings.exportIncludesEvidence':
    'L’export des données d’une personne liste les évaluations qu’elle a conservées comme preuve',
  'complianceSettings.exportHint':
    'Ainsi que celles dont elle a enregistré le statut, avec le chantier, le jour, l’obligation, le statut et la référence.',
  'complianceSettings.saved': 'Enregistré.',
  'payroll.agencyChoice.leave-out':
    'Intérimaires : les jours payés par une agence d’intérim ne sont pas dans ce fichier et sont listés ci-dessous. C’est le choix de l’entreprise dans les Paramètres ; confirmez-le avec votre secrétariat social.',
  'payroll.agencyChoice.mark':
    'Intérimaires : les jours payés par une agence d’intérim sont dans ce fichier, avec l’agence dans une colonne « agency » en plus, et sont listés ci-dessous. C’est le choix de l’entreprise dans les Paramètres ; confirmez-le avec votre secrétariat social.',
  'payroll.agencyChoice.include':
    'Intérimaires : les jours payés par une agence d’intérim sont dans ce fichier comme tout autre jour. C’est le choix de l’entreprise dans les Paramètres ; confirmez-le avec votre secrétariat social.',
  'payroll.agencyTitle': 'Payés par une agence d’intérim',
  'payroll.agencyIntro.leave-out':
    'L’agence est leur employeur et les paie : ces heures ne sont donc pas dans le fichier de paie. Comparez-les avec la facture de l’agence.',
  'payroll.agencyIntro.mark':
    'L’agence est leur employeur et les paie. Ces heures sont dans le fichier, marquées avec l’agence, pour que votre secrétariat social puisse les distinguer.',
  'payroll.agencyName': 'Agence',
  'payroll.agencyDays': 'Jours',
  'payroll.agencyHours': 'Heures',
  'payroll.agencyOnly': 'uniquement avec l’agence cette semaine',
  'payroll.agencyNotApproved': 'pas encore approuvées',
  'payroll.agencyLeftOut':
    'Les heures des jours payés par une agence ne sont dans aucune des deux colonnes.',
  'payrollSettings.title': 'Fichier de paie',
  'payrollSettings.agencyWorkers': 'Intérimaires dans le fichier de paie',
  'payrollSettings.choice.leave-out':
    'Les laisser de côté et les lister comme payés par l’agence (par défaut)',
  'payrollSettings.choice.mark': 'Les inclure, avec l’agence dans une colonne en plus',
  'payrollSettings.choice.include': 'Les inclure comme tout autre travailleur',
  'payrollSettings.hint':
    'Une agence d’intérim est l’employeur des travailleurs qu’elle met à votre disposition, et les paie. Le choix s’applique à chaque jour où l’engagement d’un travailleur est avec une agence. Demandez à votre secrétariat social quel fichier il attend avant de le changer ; la page de paie montre le choix en vigueur.',
  'payrollSettings.saved': 'Enregistré.',
  'chain.agencyGuidance':
    'Intérimaires : une agence qui met des travailleurs à disposition est, pour l’art. 30bis, un sous-traitant de l’entreprise qui les utilise (loi du 27 juin 1969, art. 30bis § 1, 4°) ; l’agence a donc sa place dans cette chaîne. Il n’a pas encore été vérifié, dans la simulation officielle, si les enregistrements de présence officiels sous le numéro d’entreprise de l’agence sont acceptés.',
  'chain.agencySource': 'ONSS : qui enregistre la présence (Checkinatwork, en néerlandais)',
  'agency.chainGuidance':
    'Selon la CCT CP 124 du 4 décembre 2014, art. 7, une agence d’intérim de la construction est, pour l’article 30bis de la loi du 27 juin 1969, sous-traitante de l’entreprise de construction qui utilise ses intérimaires ; les instructions de l’ONSS disent de même pour la déclaration de travaux. L’agence peut donc devoir figurer dans la chaîne d’entreprises d’un projet (sous Projets). L’art. 31octies de la loi sur le bien-être met les obligations d’enregistrement des présences à charge de l’utilisateur. L’acceptation des enregistrements officiels de présence sous le numéro d’entreprise de l’agence n’a pas encore été testée dans la simulation officielle.',
  'agency.chainSource': 'ONSS : qui enregistre la présence (Checkinatwork, en néerlandais)',
  'scope.valueHidden': 'valeur du contrat non visible pour les chefs d’équipe',
  'customers.title': 'Clients',
  'customers.intro':
    'Les clients se connectent pour voir les passages que vous confirmez sur leurs projets. Ils ne voient jamais les ouvriers, les heures ni les coûts.',
  'customers.add': 'Ajouter un client',
  'customers.name': 'Nom',
  'customers.email': 'Adresse e-mail',
  'customers.emailHint':
    'Pour que le bureau puisse le contacter. Elle ne sert jamais à se connecter.',
  'customers.create': 'Ajouter le client',
  'customers.list': 'Clients',
  'customers.count': '{count} clients',
  'customers.none': 'Aucun client pour l’instant.',
  'customers.signedIn': 'S’est connecté',
  'customers.notSignedIn': 'Ne s’est pas encore connecté',
  'customers.invitationPending': 'Invitation en attente, jusqu’au {date}',
  'customers.invite': 'Créer une invitation',
  'customers.inviteAgain': 'Nouvelle invitation',
  'customers.inviteReady':
    'Envoyez vous-même ce lien à {name} ; Flie n’envoie aucun e-mail. Il fonctionne une fois et expire après 7 jours. Il n’est affiché que maintenant.',
  'customers.inviteLink': 'Lien d’invitation pour {name}',
  'customers.revoke': 'Révoquer l’invitation',
  'customers.edit': 'Modifier',
  'customers.editFor': 'Modifier {name}',
  'customers.deactivate': 'Désactiver',
  'customers.confirmDeactivate':
    'Désactiver {name} ? Le client est déconnecté partout et son invitation ne fonctionne plus.',
  'customers.projects': 'Projets',
  'customers.noProjects': 'Aucun projet pour l’instant.',
  'customers.grant': 'Donner accès à un projet',
  'customers.grantFor': 'Donner à {name} accès à un projet',
  'customers.project': 'Projet',
  'customers.startsOn': 'À partir du',
  'customers.endsOn': 'Jusqu’au (facultatif)',
  'customers.grantButton': 'Donner accès',
  'customers.endAccess': 'Mettre fin à l’accès de {name} à {project}',
  'customers.gone': 'Cet élément n’existe plus. La liste affiche maintenant l’état le plus récent.',
  'customers.reactivateHint':
    'Désactivé pendant la nuit dès qu’il ne reste aucun accès à un projet, ou par vous. Donner un accès qui court aujourd’hui ou plus tard le réactive, et il se connecte comme avant.',
  'customers.grantAgain': 'Redonner l’accès',
  'customers.exportData': 'Exporter les données',
  'customers.exportDataFor': 'Exporter toutes les données sur {name}',
  'customers.erase': 'Effacer',
  'customers.eraseFor': 'Effacer {name}',
  'customers.eraseExplain':
    'Son nom devient une étiquette neutre. Son adresse e-mail, sa connexion, ses invitations, ses accès aux projets et ses notes « Je ne serai pas là » sont supprimés. Les visites restent dans vos données. C’est irréversible.',
  'customers.eraseConfirmLabel': 'Tapez {name} pour confirmer',
  'customers.eraseConfirm': 'Effacer définitivement',
  'customers.eraseMismatch': 'Le nom saisi ne correspond pas.',
  'customers.eraseActive': 'Désactivez d’abord ce client.',
  'customers.erased': 'Effacé',
  'customers.eraseDone': 'Effacé. La fiche s’appelle maintenant {label}.',
  'visits.title': 'Passages chez le client',
  'visits.intro':
    'Dès que vous confirmez un passage, le client voit sa date, le matin ou l’après-midi et ce qu’il faut préparer. Jamais qui vient ni pour combien de temps.',
  'visits.none': 'Aucun passage pour l’instant.',
  'visits.window': 'Moment de la journée',
  'visits.window.morning': 'matin',
  'visits.window.afternoon': 'après-midi',
  'visits.window.day': 'toute la journée',
  'visits.slot': '{date}, {window}',
  'visits.state.planned': 'Prévu',
  'visits.state.confirmed': 'Confirmé',
  'visits.state.done': 'Effectué',
  'visits.state.cancelled': 'Annulé',
  'visits.notShown': 'pas encore visible pour le client',
  'visits.movedFrom': 'Déplacé du {slot}',
  'visits.prepare': 'À préparer',
  'visits.flag': '{name} ne peut pas être présent',
  'visits.resolve': 'Marquer comme traité',
  'visits.confirm': 'Confirmer',
  'visits.done': 'Marquer comme effectué',
  'visits.move': 'Déplacer',
  'visits.moveFor': 'Déplacer le passage du {slot}',
  'visits.newDate': 'Nouvelle date',
  'visits.editNote': 'Modifier la note',
  'visits.editNoteFor': 'Modifier ce qu’il faut préparer pour le {slot}',
  'visits.cancel': 'Annuler le passage',
  'visits.cancelFor': 'Annuler le passage du {slot}',
  'visits.confirmCancel': 'Annuler le passage du {slot} ? Le client le voit comme annulé.',
  'visits.add': 'Ajouter un passage',
  'visits.site': 'Chantier',
  'visits.date': 'Date',
  'visits.note': 'À préparer (facultatif)',
  'visits.noteHint': 'Le client lit ceci, par exemple « Merci de déplacer la voiture de l’allée. »',
  'visits.showCustomer': 'Montrer au client',
  'visits.addPlanned': 'Pas encore : prévu',
  'visits.addConfirmed': 'Oui : confirmé',
  'visits.addButton': 'Ajouter le passage',
  'visits.gone': 'Ce passage n’existe plus. La liste affiche maintenant l’état le plus récent.',
  'customerArea.title': 'Vos passages',
  'customerArea.intro': 'Quand {company} passe, et ce qu’il faut préparer.',
  'customerArea.noProjects': 'Il n’y a encore rien à afficher. {company} ajoutera votre projet.',
  'customerArea.noVisits': 'Aucun passage n’est encore confirmé.',
  'customerArea.slot': '{date} {window}',
  'customerArea.window.morning': 'le matin',
  'customerArea.window.afternoon': 'l’après-midi',
  'customerArea.window.day': 'toute la journée',
  'customerArea.state.confirmed': 'Confirmé',
  'customerArea.state.done': 'Effectué',
  'customerArea.state.cancelled': 'Annulé',
  'customerArea.movedFrom': 'Déplacé du {from} au {to}.',
  'customerArea.prepare': 'Merci de préparer',
  'customerArea.cantBeThere': 'Je ne peux pas être là',
  'customerArea.flagNote': 'Une courte note pour le bureau',
  'customerArea.flagHint':
    'Par exemple quand vous êtes disponible. Le passage reste tel quel jusqu’à ce que le bureau le modifie.',
  'customerArea.flagSend': 'Prévenir le bureau',
  'customerArea.flagged': 'Le bureau sait depuis le {date} que vous ne pouvez pas être là :',
  'customerArea.flagAlready': 'Vous avez déjà prévenu le bureau pour ce passage.',
  'customerArea.gone':
    'Ce passage ne peut plus être modifié. La liste affiche maintenant l’état le plus récent.',
  'customerInvite.title': 'Suivez votre projet avec {company}',
  'customerInvite.body':
    '{company} invite {name} à voir quand l’équipe passe et ce qu’il faut préparer.',
  'customerInvite.expires': 'Cette invitation peut être utilisée une fois, jusqu’au {date}.',
  'customerInvite.invalid':
    'Ce lien d’invitation n’est pas valide, a expiré ou a déjà été utilisé. Demandez-en un nouveau à {company}.',
  'review.title': 'À vérifier',
  'review.intro':
    'Documents trouvés par l’agent de votre entreprise. Rien n’entre au dossier avant que vous l’enregistriez. Ouvrez le document là où votre entreprise le conserve et comparez avant de décider.',
  'review.none': 'Rien à vérifier. Ce qu’un agent propose apparaît ici.',
  'review.waiting': 'Documents de votre agent à vérifier : {count}',
  'review.open': 'Vérifier',
  'review.gone': 'Ce document a déjà été traité ou retiré. La liste a été relue.',
  'review.paperOf': '{paper} de {name}',
  'review.worksFor': 'travaille pour {name}',
  'review.by': 'proposé par {name} le {date}',
  'review.source': 'Où l’agent dit l’avoir trouvé :',
  'review.current': 'Au dossier actuellement, même type :',
  'review.currentNone': 'Rien de ce type.',
  'review.same': 'Semble identique',
  'review.check': 'Corrigez ce qui est faux, puis enregistrez.',
  'review.unread': 'L’agent n’a pas pu lire cette date.',
  'review.record': 'Enregistrer au dossier',
  'review.reject': 'Refuser',
  'review.confirmReject': 'Refuser {paper} ? Ce que l’agent a proposé est supprimé.',
  'review.recorded': 'Enregistré : {paper}.',
  'review.rejected': 'Refusé : {paper}.',
  'agents.title': 'Agents',
  'agents.linkHint': 'une clé pour l’assistant IA de votre entreprise',
  'agents.back': 'Paramètres',
  'agents.intro':
    'Connectez l’assistant IA de votre entreprise par adresse web, ou donnez-lui sa propre clé. Un agent lit seulement les champs ci-dessous et propose des documents pour le dossier. Rien ne compte avant que vous l’enregistriez sous À vérifier.',
  'agents.active': 'Actif',
  'agents.expired': 'Clé expirée',
  'agents.revoked': 'Retiré',
  'agents.none': 'Pas encore d’agent.',
  'agents.list': 'Vos agents',
  'agents.until': 'clé valable jusqu’au {date}',
  'agents.lastUsed': 'utilisé la dernière fois le {date}',
  'agents.neverUsed': 'pas encore utilisé',
  'agents.madeBy': 'créé par {name}',
  'agents.company': 'Documents des entreprises',
  'agents.worker': 'Documents des travailleurs',
  'agents.companyShares':
    'Partage les noms de vos sous-traitants et, pour leurs assurances et autres documents, le type, le nom, la référence et les dates.',
  'agents.workerShares':
    'Partage les noms des travailleurs occupés maintenant ou qui commencent dans les 30 jours, leur employeur et, pour leurs Limosa, A1, permis de travail et qualifications, la référence, les dates et le pays d’un A1.',
  'agents.new': 'Nouvel agent',
  'agents.name': 'Nom',
  'agents.nameHint': 'Par exemple le nom de l’assistant. Il figure dans la piste d’audit.',
  'agents.may': 'Ce qu’il peut lire et proposer',
  'agents.days': 'Clé valable pendant',
  'agents.daysOption': '{days} jours',
  'agents.confirm':
    'Je comprends que ce que l’agent lit est transmis au fournisseur d’IA choisi par notre entreprise, et que notre entreprise décide si c’est permis.',
  'agents.create': 'Créer l’agent',
  'agents.key': 'Clé de {name}',
  'agents.keyReady':
    'Copiez cette clé maintenant et conservez-la là où votre agent lit ses secrets. Flie ne l’affiche qu’une seule fois. Le fichier docs/agent-connector.md du dépôt de Flie explique comment connecter votre agent (en anglais).',
  'agents.copy': 'Copier la clé',
  'agents.keyLost':
    'L’agent existe, mais sa clé ne peut plus être affichée. Donnez-lui une nouvelle clé.',
  'agents.replace': 'Nouvelle clé',
  'agents.replaceFor': 'Nouvelle clé pour {name}',
  'agents.confirmReplace':
    'Donner une nouvelle clé à {name} ? L’ancienne clé cesse aussitôt de fonctionner.',
  'agents.revoke': 'Retirer',
  'agents.revokeFor': 'Retirer {name}',
  'agents.confirmRevoke':
    'Retirer {name} ? Sa clé cesse aussitôt de fonctionner et l’agent ne pourra plus être utilisé. Ce qu’il a proposé et qui attend encore est supprimé.',
  'agents.tooMany': 'Cinq agents au maximum. Retirez-en un que vous n’utilisez plus.',
  'agents.paused': 'En pause : la personne qui l’a connecté n’est plus administrateur',
  'agents.connectedWith': 'connecté avec {host}',
  'agents.connectedUntil': 'connecté jusqu’au {date}',
  'agents.address': 'Connecter par adresse web',
  'agents.addressSignIn':
    'Ajoutez cette adresse à votre assistant comme connecteur. Dans Claude ou ChatGPT, vous vous connectez ensuite à Flie et choisissez ce qu’il peut lire. Pour d’autres assistants, créez une clé ci-dessous et donnez-la à l’assistant avec cette adresse.',
  'agents.addressKey':
    'Ajoutez cette adresse à votre assistant comme connecteur, avec une clé que vous créez ci-dessous.',
  'agents.addressShared':
    'Toute personne qui peut utiliser le connecteur dans l’assistant peut lire ce que l’agent peut lire, même si elle ne peut pas le voir dans Flie. Ne le partagez qu’avec les personnes autorisées. Le fournisseur d’IA conserve la clé ou la connexion.',
  'agents.copyAddress': 'Copier l’adresse',
  'connect.title': 'Connecter un assistant',
  'connect.asks':
    'Cet assistant, publié par {host}, demande à se connecter à Flie. Il peut seulement proposer des documents : un administrateur enregistre ou refuse chacun d’eux.',
  'connect.returns':
    'Vous retournez vers {host}. Ne continuez que si vous venez de lancer cette demande depuis votre propre assistant.',
  'connect.local':
    'Vous retournez vers un programme sur cet ordinateur. Ne continuez que si vous venez de le lancer vous-même.',
  'connect.ends':
    'La connexion dure 90 jours, ou jusqu’à ce que vous la révoquiez sous Paramètres, Agents. Elle s’arrête aussitôt si vous n’êtes plus administrateur.',
  'connect.allow': 'Connecter',
  'connect.refuse': 'Ne pas connecter',
  'connect.none': 'Aucun assistant n’attend. Commencez dans votre assistant et ajoutez-y Flie.',
  'connect.unknown':
    'Flie ne connaît pas cet assistant et ne l’a pas connecté. Créez une clé pour lui sous Paramètres, Agents.',
  'connect.invalid':
    'Cette demande de connexion n’est pas valable. Recommencez depuis votre assistant.',
  'connect.unreachable':
    'Flie n’a pas pu vérifier qui est cet assistant. Réessayez plus tard depuis votre assistant.',
  'links.title': 'Partager un lien en lecture seule',
  'links.intro':
    'Pour un petit chantier, envoyez au client un lien plutôt qu’une invitation. Il montre les passages confirmés, ce qu’il faut préparer et les photos choisies pour le client, rien d’autre, et ne permet aucune modification.',
  'links.none': 'Pas encore de lien.',
  'links.label': 'Note pour vous',
  'links.labelHint': 'Par exemple à qui vous l’envoyez. Le client ne la voit pas.',
  'links.expiresOn': 'Valable jusqu’au',
  'links.expiresHint': 'Au plus {days} jours à partir d’aujourd’hui.',
  'links.create': 'Créer le lien',
  'links.ready':
    'Toute personne qui a ce lien voit les dates des passages, ce qu’il faut préparer et les photos choisies pour le client : partagez-le uniquement avec le client. Flie n’envoie aucun e-mail. Le lien n’est affiché que maintenant.',
  'links.url': 'Lien en lecture seule « {label} »',
  'links.state.active': 'Valable',
  'links.state.expired': 'Expiré',
  'links.state.revoked': 'Retiré',
  'links.until': 'jusqu’au {date}',
  'links.opened': 'ouvert {count}×, la dernière fois le {date}',
  'links.neverOpened': 'pas encore ouvert',
  'links.revoke': 'Retirer',
  'links.revokeFor': 'Retirer le lien « {label} »',
  'links.confirmRevoke':
    'Retirer le lien « {label} » ? Il cesse aussitôt de fonctionner pour tous ceux qui l’ont.',
  'links.gone': 'Ce lien n’existe plus. La liste affiche maintenant l’état le plus récent.',
  'projectLink.readOnly':
    'Cette page montre uniquement les passages et les photos. Pour modifier un passage ou signaler que vous ne pouvez pas être là, contactez {company}.',
  'projectLink.unusableTitle': 'Ce lien ne fonctionne plus',
  'projectLink.unusable': 'Il a expiré ou a été retiré. Demandez-en un nouveau à {company}.',
  // Zones de basses émissions (BC21, ADR 0035).
  'emissions.summary': 'Émissions : {facts}',
  'emissions.notRecorded': 'non renseignées',
  'emissions.hint':
    'D’après le certificat d’immatriculation. Encodez un hybride selon son carburant thermique, comme la Flandre et Bruxelles le jugent. Le décret wallon admet un hybride émettant au maximum 50 g de CO2 par km, quel que soit son moteur ; indiquez le CO₂ pour cela.',
  'emissions.fuel': 'Carburant',
  'emissions.category': 'Catégorie',
  'emissions.euro': 'Norme Euro',
  'emissions.unknown': 'Non renseigné',
  'emissions.save': 'Enregistrer les émissions',
  'emissions.saveFor': 'Enregistrer les émissions de {vehicle}',
  'emissions.saved': 'Émissions enregistrées.',
  'fuel.diesel': 'Diesel',
  'fuel.petrol': 'Essence',
  'fuel.gas': 'Gaz (GPL ou GNC)',
  'fuel.electric': 'Électrique',
  'fuel.hydrogen': 'Hydrogène',
  'category.m1': 'Voiture (M1)',
  'category.n1': 'Camionnette (N1)',
  'category.n2': 'Camion jusqu’à 12 t (N2)',
  'category.n3': 'Camion de plus de 12 t (N3)',
  'zones.title': 'Zones de basses émissions',
  'zones.hint':
    'Flie ne contient aucune règle de zone. Renseignez chaque zone où entrent vos véhicules et, d’après la source publiée par la ville, quels véhicules peuvent y entrer à partir de quel jour. La page Planning signale alors quand un véhicule qui ne peut pas entrer est prévu pour un chantier dans une zone.',
  'zones.add': 'Ajouter une zone',
  'zones.name': 'Zone, par exemple la ville',
  'zones.addButton': 'Ajouter la zone',
  'zones.added': 'Zone ajoutée.',
  'zones.none': 'Aucune zone renseignée. Sans zone, rien n’est vérifié.',
  'zones.archived': 'Archivée',
  'zones.archivedDone': 'Zone archivée.',
  'zones.restored': 'Zone restaurée.',
  'zones.sites': 'Chantiers dans cette zone : {sites}',
  'zones.noSites': 'Aucun chantier dans cette zone. Choisissez la zone sur la page d’un chantier.',
  'zones.versions': 'Versions de la règle',
  'zones.noVersions':
    'Aucune règle renseignée : les véhicules prévus pour ses chantiers ne sont pas vérifiés.',
  'zones.from': 'À partir du {date}',
  'zones.source': 'Source : {title}, lue le {date}',
  'zones.addVersion': 'Ajouter une version de la règle',
  'zones.addVersionHint':
    'Une version s’applique à partir de son jour jusqu’à une version plus récente. Les versions ne sont jamais modifiées : pour en corriger une, ajoutez une nouvelle version à partir du même jour.',
  'zones.effectiveFrom': 'S’applique à partir du',
  'zones.sourceCheckedOn': 'Source lue le',
  'zones.sourceTitle': 'Titre de la source publiée',
  'zones.sourceUrl': 'Adresse web de la source (https)',
  'zones.criteria': 'Critères',
  'zones.criterion': 'Critère {n}',
  'zones.categories': 'Catégories de véhicules',
  'zones.access': 'Peut entrer',
  'zones.access.allowed': 'Oui',
  'zones.access.banned': 'Non',
  'zones.access.minimum': 'À partir d’une norme Euro',
  'zones.minimum': 'Norme Euro minimale',
  'zones.addCriterion': 'Ajouter un critère',
  'zones.removeCriterion': 'Retirer le critère {n}',
  'zones.saveVersion': 'Enregistrer la version',
  'zones.versionAdded': 'Version de la règle enregistrée.',
  'zones.rule.allowed': '{fuel} — {categories} : peut entrer',
  'zones.rule.banned': '{fuel} — {categories} : ne peut pas entrer',
  'zones.rule.minimum': '{fuel} — {categories} : à partir de {euro}',
  'zones.error.inUse':
    'Un chantier actif se trouve encore dans cette zone. Retirez-le d’abord de la zone.',
  'zones.error.archived': 'Cette zone est archivée. Restaurez-la d’abord.',
  'zones.error.overlapping':
    'Deux critères portent sur le même carburant et la même catégorie. Gardez-en un.',
  'zones.error.url': 'Indiquez l’adresse web de la source, commençant par https://.',
  'zones.error.title': 'Donnez à la source un titre de 3 à 200 caractères.',
  'zones.error.checkedOn': 'Le jour où vous avez lu la source ne peut pas être dans le futur.',
  'zones.error.minimum':
    'Choisissez la norme Euro minimale pour chaque critère qui en demande une.',
  'zones.error.name': 'Donnez à la zone un nom de 80 caractères au plus.',
  'siteZone.title': 'Zone de basses émissions',
  'siteZone.hint':
    'Les véhicules prévus pour ce chantier sont vérifiés selon les règles de la zone sur la page Planning. Sans zone, rien n’est vérifié.',
  'siteZone.label': 'Zone de ce chantier',
  'siteZone.none': 'Dans aucune zone renseignée',
  'siteZone.save': 'Enregistrer la zone',
  'siteZone.saved': 'Zone enregistrée.',
  'siteZone.cleared': 'Chantier retiré de la zone.',
  'siteZone.manage': 'Gérer les zones sur la page Véhicules',
  'planZones.title': 'Zones de basses émissions cette semaine',
  'planZones.hint':
    'Vérifié selon les règles de zone renseignées par votre entreprise, pas selon un registre officiel.',
  'planZones.allClear': 'Aucun véhicule prévu n’est exclu d’une zone cette semaine.',
  'planZones.notAllowed': '{vehicle} ne peut pas entrer dans {zone} pour {site} le {date}',
  'planZones.why.minimum':
    'La règle à partir du {date} demande {euro} ou plus propre ; ce véhicule est {actual}.',
  'planZones.why.banned': 'La règle à partir du {date} exclut {fuel}, {category}.',
  'planZones.who': 'Prévu avec : {names}',
  'planZones.source': 'Source : {title}',
  'planZones.otherVehicle': 'Choisir un autre véhicule',
  'planZones.keep': 'Garder avec une raison',
  'planZones.reason': 'Raison, par exemple un pass journalier',
  'planZones.keepSave': 'Garder le planning',
  'planZones.kept': 'Gardé : {reason}',
  'planZones.keptDone': 'Planning gardé avec votre raison.',
  'planZones.notChecked': 'Non vérifié ({count})',
  'planZones.notCheckedItem': '{vehicle} pour {site} le {date} : {why}',
  'planZones.why.no-rule': 'aucune règle de {zone} ne s’applique ce jour-là',
  'planZones.why.vehicle-facts': 'les émissions du véhicule ne sont pas renseignées',
  'planZones.why.not-covered': 'la règle de {zone} ne couvre pas ce carburant et cette catégorie',
  'planZones.error.stale': 'La règle de la zone a changé. Vérifiez à nouveau l’avertissement.',
  'planZones.error.reason': 'Donnez une raison de 3 à 500 caractères.',
  'emissions.classShort': 'classe {n1Class}',
  'emissions.registeredShort': 'première immatriculation {date}',
  'emissions.n1Class': 'Classe de poids (camionnette)',
  'emissions.n1ClassOption': 'Classe {n1Class}',
  'emissions.firstRegistered': 'Première immatriculation',
  'emissions.estimateHint':
    'Sans norme Euro, la page Planning en estime une à partir de la date de première immatriculation. Une estimation peut avertir, mais ne compte jamais comme autorisée.',
  'region.flanders': 'Flandre',
  'region.brussels': 'Bruxelles',
  'region.wallonia': 'Wallonie',
  'zones.region': 'Région dont la zone suit les règles',
  'zones.regionUnknown': 'Non renseignée',
  'zones.noRegion':
    'Région non renseignée : aucune norme Euro n’est estimée là où les tableaux des régions diffèrent.',
  'zones.regionIs': 'Région : {region}',
  'zones.regionSaved': 'Région enregistrée.',
  'zones.classes': 'classe {classes}',
  'zones.n1Classes': 'Classes de poids des camionnettes',
  'zones.passesPerYear': 'Pass journaliers par véhicule et année civile : {count}',
  'zones.passesUnknown': 'Pass journaliers par véhicule et année : non renseigné',
  'zones.dayPasses': 'Pass journaliers par véhicule et année civile (facultatif)',
  'zones.dayPassesHint':
    'Tel que vous le lisez dans la source. Laissez vide si la source ne donne pas de nombre : Flie affiche alors la limite comme inconnue.',
  'zones.error.passes': 'Indiquez un nombre de pass journaliers de 0 à 366, ou laissez vide.',
  'planZones.estimate': 'estimé {euro} d’après sa date de première immatriculation ({table})',
  'planZones.estimate.allRegions': 'les tableaux flamand, bruxellois et wallon concordent',
  'planZones.estimate.flanders': 'tableau flamand',
  'planZones.estimate.brussels': 'tableau bruxellois',
  'planZones.estimate.wallonia': 'tableau wallon',
  'planZones.readCertificate':
    'Ceci repose sur une estimation. Lisez la norme Euro sur le certificat d’immatriculation et enregistrez-la.',
  'planZones.passes':
    'Pass journaliers enregistrés dans {zone} cette année civile : {count} sur les {limit} de la source.',
  'planZones.passesReached':
    'Pass journaliers enregistrés dans {zone} cette année civile : {count}. Les {limit} de la source sont atteints.',
  'planZones.passesUnknown':
    'Pass journaliers enregistrés dans {zone} cette année civile : {count}. Le nombre autorisé n’est pas renseigné.',
  'planZones.recordDayPass': 'Enregistrer un pass journalier',
  'planZones.dayPassHint':
    'Enregistrez un pass après l’avoir acheté auprès de l’autorité. Flie n’achète rien et ne vérifie pas que le pass est valable. Le compte ne couvre que les pass enregistrés ici.',
  'planZones.dayPassReference': 'Référence (facultatif)',
  'planZones.dayPassSave': 'Enregistrer le pass journalier',
  'planZones.dayPass': 'Pass journalier enregistré.',
  'planZones.dayPassRef': 'Pass journalier enregistré : {reference}',
  'planZones.dayPassDone': 'Pass journalier enregistré.',
  'planZones.why.n1-class':
    'la règle de {zone} distingue les camionnettes par classe de poids et la classe du véhicule n’est pas renseignée',
  'planZones.why.n2-mass':
    'la règle de {zone} distingue les camions N2 à 2 610 kg et la masse de référence du véhicule n’est pas enregistrée',
  'planZones.why.derogation':
    'La règle du {date} n’admet une grue mobile qu’avec une dérogation, et aucune n’est enregistrée pour ce jour.',
  'emissions.n2Mass': 'Masse de référence (camion N2)',
  'emissions.n2Mass.light': 'jusqu’à 2 610 kg',
  'emissions.n2Mass.heavy': 'plus de 2 610 kg',
  'emissions.crane': 'Grue mobile',
  'emissions.craneHint':
    'Uniquement un véhicule de catégorie N3 non équipé pour le transport de marchandises et muni d’une grue d’un moment de levage d’au moins 400 kNm. Un camion avec une grue de chargement n’en est pas une.',
  'emissions.lettersHint':
    'Sur le certificat de conformité, rubrique 47, l’Euro VI d’un camion porte une lettre. Choisissez Euro VI-D ou VI-E si elle est D ou E, et Euro 6 pour A, B ou C.',
  'emissions.hybridCo2': 'CO₂ en g/km (hybrides uniquement)',
  'emissions.hybridShort': 'hybride, {co2} g CO₂/km',
  'zones.hybridUpTo': 'hybrides jusqu’à {co2} g CO₂/km',
  'zones.hybridMaxCo2':
    'Uniquement les hybrides jusqu’à ce CO₂ en g/km (laisser vide pour tous les véhicules)',
  'zones.onlyCranes': 'Uniquement les grues mobiles',
  'zones.access.derogation': 'Uniquement avec une dérogation',
  'zones.rule.derogation': '{fuel} — {categories} : uniquement avec une dérogation',
  'zones.error.accessForKind':
    'Une grue mobile peut entrer, ne peut pas entrer, ou uniquement avec une dérogation.',
  'zones.error.hybrid': 'Saisissez le CO₂ en nombre entier de 0 à 999.',
  'planZones.why.no-estimate':
    'la norme Euro n’est pas renseignée et ne peut pas être estimée pour {zone} d’après la date de première immatriculation ; lisez-la sur le certificat d’immatriculation',
  'planZones.why.estimated':
    '{estimate} permettrait l’accès, mais une estimation ne compte jamais ; lisez la norme Euro sur le certificat d’immatriculation',
  'planZones.error.dayPassExists':
    'Un pass journalier est déjà enregistré pour ce véhicule, cette zone et ce jour.',
  'planZones.error.reference': 'Limitez la référence à 100 caractères.',
  'planZones.withdraw': 'Retirer le pass journalier',
  'planZones.withdrawHint':
    'Retirez un pass enregistré par erreur. Il ne compte plus pour cette année et l’avertissement réapparaît. Flie le garde dans l’historique d’audit.',
  'planZones.withdrawReason': 'Raison (facultatif)',
  'planZones.withdrawSave': 'Retirer',
  'planZones.withdrawDone': 'Pass journalier retiré.',
  'planZones.error.withdrawn': 'C’est déjà retiré.',
  'planZones.error.withdrawReason': 'Limitez la raison à 200 caractères.',
  'planZones.recordDerogation': 'Enregistrer une dérogation ou une autorisation',
  'planZones.derogationHint':
    'Enregistrez-la seulement quand l’autorité l’a accordée, avec le premier et le dernier jour de la décision. Une demande encore en cours ne compte pas. Flie ne vérifie pas la décision.',
  'planZones.firstDay': 'Premier jour',
  'planZones.lastDay': 'Dernier jour',
  'planZones.derogationSave': 'Enregistrer',
  'planZones.derogation': 'Dérogation ou autorisation enregistrée du {from} au {to} inclus.',
  'planZones.derogationRef':
    'Dérogation ou autorisation enregistrée du {from} au {to} inclus : {reference}',
  'planZones.derogationDone': 'Dérogation ou autorisation enregistrée.',
  'planZones.derogationWithdraw': 'Retirer la dérogation ou l’autorisation',
  'planZones.derogationWithdrawHint':
    'Retirez-la si elle a été enregistrée par erreur. L’avertissement réapparaît alors. Flie la garde dans l’historique d’audit.',
  'planZones.derogationWithdrawn': 'Dérogation ou autorisation retirée.',
  'planZones.error.lastDay': 'Le dernier jour ne peut pas précéder le premier jour.',
  'crewMessages.title': 'Messages pour l’équipe',
  'crewMessages.waiting': '{count} à confirmer',
  'crewMessages.offline': 'Pas de connexion : voici les messages de votre dernière visite.',
  'crewMessages.kind.instruction': 'Consigne',
  'crewMessages.kind.safety': 'Sécurité',
  'crewMessages.untranslated': 'Pas de traduction en {language}. Voici l’original en {original}.',
  'crewMessages.otherVersions': 'Lire en :',
  'crewMessages.confirm': 'J’ai lu ce message',
  'crewMessages.confirmOnline':
    'Connectez-vous pour confirmer : Flie enregistre l’heure à laquelle il reçoit votre confirmation.',
  'crewMessages.confirmedAt': 'Vous avez confirmé le {time}, en {language}.',
  'crewMessages.showIn': 'Afficher les messages en',
  'crewMessages.appLanguage': 'La langue de l’application ({language})',
  'crewMessages.showInHint':
    'Gardé sur ce téléphone uniquement. Un message sans votre langue s’affiche dans l’original.',
  'crewMessages.siteTitle': 'Messages pour l’équipe',
  'crewMessages.intro':
    'Envoyez une consigne ou une note de sécurité aux personnes qui travaillent ici aujourd’hui ou demain. Ajoutez les versions que votre équipe lit ; Flie ne traduit rien.',
  'crewMessages.none': 'Aucun message ces 14 derniers jours.',
  'crewMessages.versions': 'En : {languages}',
  'crewMessages.confirmedCount': '{confirmed} sur {total} ont confirmé',
  'crewMessages.noLogin': 'pas de connexion : prévenez-le en personne',
  'crewMessages.readAt': 'lu le {time}, en {language}',
  'crewMessages.notYet': 'pas encore confirmé',
  'crewMessages.sentTo': 'envoyé',
  'crewMessages.new': 'Nouveau message',
  'crewMessages.day': 'Pour l’équipe de',
  'crewMessages.today': 'Aujourd’hui',
  'crewMessages.tomorrow': 'Demain',
  'crewMessages.kind': 'Type',
  'crewMessages.writtenIn': 'Rédigé en',
  'crewMessages.text': 'Message',
  'crewMessages.translationLanguage': 'Version {number} : langue',
  'crewMessages.translationText': 'Message en {language}',
  'crewMessages.removeTranslation': 'Retirer',
  'crewMessages.removeTranslationFor': 'Retirer la version en {language}',
  'crewMessages.addTranslation': 'Ajouter une version dans une autre langue',
  'crewMessages.instructionsNote':
    'Destinataires qui travaillent ce jour-là pour une autre entreprise : {count} ({employers}). Aucun contrat de la chaîne du projet de ce chantier auquel votre entreprise est partie n’indique qu’il détermine les instructions que vous pouvez leur donner. Les instructions aux travailleurs d’un autre employeur ne sont permises que si un contrat écrit entre les deux entreprises les détermine expressément et en détail ; les obligations en matière de bien-être au travail, comme les consignes de sécurité, sont exceptées (loi du 24 juillet 1987, art. 31). Un administrateur peut enregistrer la clause dans la chaîne du projet sous Chantiers. Vous pouvez quand même envoyer le message ; Flie ne décide rien, et ceci n’a pas été vérifié par un spécialiste.',
  'crewMessages.translateHint':
    'Tapez ou collez chaque version vous-même, ou faites-la vérifier par quelqu’un qui parle la langue. Si ce navigateur a un traducteur intégré, il peut proposer une version sur cet appareil ; relisez-la et corrigez-la avant l’envoi. Un message envoyé ne peut plus être modifié.',
  'crewMessages.dutch':
    'Votre entreprise a-t-elle un siège d’exploitation dans la région de langue néerlandaise ? Alors les consignes écrites au personnel doivent être en néerlandais (décret flamand du 19 juillet 1973, art. 2, 4 et 5) : ajoutez une version néerlandaise à côté de celles que votre équipe lit. Pour Bruxelles, la Wallonie et les communes à régime linguistique spécial, demandez à votre conseiller.',
  'crewMessages.duplicateLanguage': 'Chaque langue ne peut avoir qu’une version.',
  'crewMessages.emptyTranslation': 'Remplissez chaque version, ou retirez celle qui est vide.',
  'crewMessages.askConfirmation': 'Demander à chacun de confirmer la lecture',
  'crewMessages.send': 'Envoyer à l’équipe',
  'crewMessages.sentNotice': 'Envoyé à {count} personnes.',
  'crewMessages.error.no-crew': 'Personne d’autre n’est affecté à ce chantier ce jour-là.',
  // Ground works and utility plans (BC27, ADR 0066).
  'groundWorks.title': 'Terrassements et plans des impétrants',
  'groundWorks.back': 'Retour',
  'groundWorks.offline':
    'Pas de connexion : vous voyez ce que ce téléphone a vu en dernier. Ce que vous enregistrez maintenant est envoyé dès le retour de la connexion.',
  'groundWorks.recordTitle': 'Terrassements mécaniques',
  'groundWorks.recordHint':
    'Saisi par le bureau à partir de la demande de plans (KLIP en Flandre). Flie ne consulte aucun service de plans, ne garde aucun plan et ne décide pas si le travail peut commencer.',
  'groundWorks.flagged': 'Ce bon comprend des terrassements mécaniques',
  'groundWorks.reference': 'Référence de la demande de plans',
  'groundWorks.requestedOn': 'Plans demandés le',
  'groundWorks.plansReceivedOn': 'Plans reçus le',
  'groundWorks.notRecorded': 'Non indiqué',
  'groundWorks.save': 'Enregistrer',
  'groundWorks.saved': 'Enregistré.',
  'groundWorks.updated': 'Dernière modification par {name} le {date}.',
  'groundWorks.findingsTitle': 'Câbles et conduites imprévus',
  'groundWorks.findingsHint':
    "Enregistrez un câble ou une conduite absent des plans, ou pas à l'endroit indiqué. Il reste sur ce téléphone et est envoyé dès qu'il y a une connexion.",
  'groundWorks.noFindings': "Rien n'est enregistré pour ce bon.",
  'groundWorks.newFinding': 'Enregistrer un câble ou une conduite',
  'groundWorks.installation': 'Ce qui a été trouvé',
  'groundWorks.installation.electricity': 'Câble électrique',
  'groundWorks.installation.gas': 'Conduite de gaz',
  'groundWorks.installation.water': "Conduite d'eau",
  'groundWorks.installation.sewer': 'Égout',
  'groundWorks.installation.telecom': 'Câble de télécommunication',
  'groundWorks.installation.other': 'Autre câble ou conduite',
  'groundWorks.installation.unknown': 'Inconnu',
  'groundWorks.situation': 'Par rapport aux plans',
  'groundWorks.situation.not-on-plan': 'Absent des plans',
  'groundWorks.situation.elsewhere': "Pas à l'endroit indiqué sur les plans",
  'groundWorks.elsewhereBy': "À {cm} cm de l'endroit indiqué sur les plans",
  'groundWorks.offset': 'Écart par rapport aux plans (cm, si mesuré)',
  'groundWorks.damagedField': 'Il a été endommagé',
  'groundWorks.damaged': 'Endommagé',
  'groundWorks.note': 'Remarque (facultatif)',
  'groundWorks.withPhoto': 'Ajouter une photo',
  'groundWorks.photoChosen': 'Photo ajoutée',
  'groundWorks.recordFinding': 'Enregistrer',
  'groundWorks.recordedNotice': "Enregistré. Il est envoyé dès qu'il y a une connexion.",
  'groundWorks.recorded': 'Enregistré par {name}, {date}',
  'groundWorks.waiting': "En attente d'envoi",
  'groundWorks.photoAlt': 'Photo {n} du constat {finding}',
  'groundWorks.notTold': "Personne n'est encore indiqué comme prévenu",
  'groundWorks.told': '{whom} prévenu le {date} (enregistré par {name})',
  'groundWorks.recordTold': 'Indiquer qui nous avons prévenu',
  'groundWorks.correctTold': 'Corriger qui nous avons prévenu',
  'groundWorks.toldWhom': 'Organisation prévenue',
  'groundWorks.toldWhomHint':
    "Le gestionnaire de réseau ou le service, par exemple sa ligne de dépannage. Pas le nom d'une personne.",
  'groundWorks.toldAt': 'Prévenu le',
  'groundWorks.toldSaved': 'Enregistré qui le bureau a prévenu.',
  'groundWorks.notSent': "Un constat n'a pas été envoyé : {reason}",
  'groundWorks.workerLink': 'Câble ou conduite imprévu ?',
  'groundWorks.siteLink': 'Terrassements et plans des impétrants',
  'groundWorks.siteLinkMarked': 'Terrassements mécaniques',
  'fire.siteLink': 'Chez un client en activité ou risque d’incendie',
  'installed.siteLink': 'Appareils placés et déclarations',
  'installed.title': 'Appareils placés',
  'installed.off':
    'Votre entreprise n’enregistre pas les appareils placés dans Flie. Un administrateur peut l’activer dans les choix de l’entreprise.',
  'installed.noRegion':
    'Ce chantier n’a pas encore de région. Flie ne peut donc pas dire quelle déclaration est due. Notez la région sur le chantier.',
  'installed.list': 'Sur ce bon de travail',
  'installed.on': 'placé le {date}',
  'installed.sent': 'Marqué comme envoyé le {date}',
  'installed.changedAfterSent': 'Modifié après l’envoi',
  'installed.missing': 'Manque encore : {list}',
  'installed.edit': 'Modifier',
  'installed.remove': 'Supprimer',
  'installed.removeSure': 'Supprimer définitivement',
  'installed.removed': 'Supprimé.',
  'installed.cancel': 'Annuler',
  'installed.add': 'Ajouter un appareil',
  'installed.change': 'Modifier l’appareil',
  'installed.device': 'Type d’appareil',
  'installed.device.solar': 'Panneaux solaires',
  'installed.device.battery': 'Batterie',
  'installed.device.heat-pump': 'Pompe à chaleur',
  'installed.device.charging-point': 'Point de recharge',
  'installed.device.oil-boiler': 'Chaudière au mazout',
  'installed.installedOn': 'Placé le',
  'installed.inServiceOn': 'En service depuis le',
  'installed.placement': 'Nouveau ou une extension ?',
  'installed.placement.new': 'Nouvelle installation',
  'installed.placement.extension': 'Extension d’une installation existante',
  'installed.ean': 'Code EAN du raccordement',
  'installed.eanHint': '18 chiffres, sur la facture d’énergie du client. Déjà tapés : {count}.',
  'installed.inverterVa': 'Puissance de l’onduleur (kVA)',
  'installed.panelsWp': 'Puissance des panneaux (kWc)',
  'installed.capacityWh': 'Capacité utilisable (kWh)',
  'installed.powerW': 'Puissance (kW)',
  'installed.customer': 'Client',
  'installed.customerHint':
    'Pour un particulier : prénom et nom. Pour une entreprise : un nom ou un numéro de TVA. Aussi une adresse e-mail ou un numéro de téléphone.',
  'installed.boiler.flanders':
    'Flandre : pas de chaudière au mazout dans une construction neuve ou une rénovation énergétique lourde dont le permis est demandé à partir du 1er janvier 2022. Dans les autres bâtiments, seulement si le réseau de gaz n’est pas dans la rue ou ne peut pas être raccordé (décret flamand sur l’énergie, art. 11.1/1.3).',
  'installed.boiler.brussels':
    'Bruxelles : depuis le 1er juin 2025, une nouvelle chaudière à combustible liquide ne peut fonctionner qu’avec un combustible liquide renouvelable, avec un rendement et des émissions de particules équivalents à une chaudière gaz à condensation. Une construction neuve dont le permis est demandé à partir du 1er janvier 2025 se chauffe uniquement à l’électricité ou aux énergies renouvelables. Des dérogations existent : demandez à Bruxelles Environnement (code bruxellois de l’air, du climat et de l’énergie, art. 2.2.28).',
  'installed.boiler.wallonia':
    'Wallonie : à partir du 1er janvier 2031, une chaudière au mazout ne peut plus être placée dans un bâtiment existant (décret sur la performance énergétique des bâtiments, art. 71/1, inséré par le décret du 2 juillet 2026). Demandez à la région les règles pour les constructions neuves.',
  'installed.customerName': 'Nom ou entreprise',
  'installed.customerFirstName': 'Prénom',
  'installed.customerEmail': 'E-mail',
  'installed.customerPhone': 'Téléphone',
  'installed.customerVat': 'Numéro de TVA',
  'installed.route': 'Comment Fluvius est-elle informée ?',
  'installed.route.own-list':
    'Nous le mettons sur notre liste mensuelle ; le client le déclare aussi',
  'installed.route.in-customer-name': 'Nous faisons la déclaration complète au nom du client',
  'installed.route.customer-declares': 'Pas encore décidé, ou le client commence',
  'installed.more': 'Marque, numéro de série et contrôle',
  'installed.make': 'Marque',
  'installed.model': 'Modèle',
  'installed.serial': 'Numéro de série',
  'installed.inspectedOn': 'Contrôlé le',
  'installed.inspectionReport': 'Numéro du rapport',
  'installed.inspectorVat': 'Numéro de TVA de l’organisme de contrôle',
  'installed.noNational':
    'Ne tapez jamais de numéro de registre national. Flie ne le demande pas et l’omet de chaque liste.',
  'installed.sheet.title': 'Feuille pour le client : ce que vous devez encore déclarer',
  'installed.sheet.hint':
    'Établie à partir de ce qui est enregistré ci-dessus. Imprimez-la ou enregistrez-la en PDF.',
  'installed.gap.installedOn': 'jour du placement',
  'installed.gap.address': 'adresse du chantier',
  'installed.gap.ean': 'code EAN',
  'installed.gap.eanLength': 'code EAN sans 18 chiffres',
  'installed.gap.placement': 'nouveau ou extension',
  'installed.gap.inServiceOn': 'jour de mise en service',
  'installed.gap.inverter': 'puissance de l’onduleur',
  'installed.gap.panels': 'puissance des panneaux',
  'installed.gap.capacity': 'capacité utilisable',
  'installed.gap.power': 'puissance',
  'installed.gap.customer': 'nom ou numéro de TVA du client',
  'installed.gap.contact': 'e-mail ou téléphone du client',
  'installed.error.stale':
    'Quelqu’un d’autre a enregistré cet appareil avant vous. Vous voyez maintenant ce qui est enregistré.',
  'installed.error.tooMany': 'Ce bon de travail a déjà 50 appareils.',
  'installed.error.future': 'Ce jour est encore à venir.',
  'installed.error.sentOn': 'Une référence demande le jour de l’envoi.',
  'installed.error.amount': 'Tapez un nombre comme 4,6.',
  'installed.error.ean': 'Le code EAN n’a que des chiffres, 18 au plus.',
  'installed.error.inspectorVat': 'Le numéro de TVA de l’organisme de contrôle n’est pas correct.',
  'installed.error.customerVat': 'Le numéro de TVA du client n’est pas correct.',
  'installed.error.customerEmail': 'L’adresse e-mail du client n’est pas correcte.',
  'notices.title': 'Déclarations de l’installateur',
  'notices.hint':
    'Ce que vous avez placé : en Flandre par mois pour Fluvius et par trimestre pour l’agence de l’énergie VEKA, à Bruxelles par chantier pour Sibelga. Pour la Wallonie, vous voyez qui doit encore déclarer. Vous envoyez tout vous-même ; Flie n’envoie rien.',
  'notices.elsewhere':
    'Les pompes à chaleur et points de recharge flamands n’y figurent pas, ni les chaudières au mazout hors de Flandre. La feuille du client, sur l’ordre de travail, dit ce qui est connu. Les appareils sont conservés {years} ans.',
  'notices.list.fluvius': 'Panneaux solaires et batteries pour Fluvius : {period}',
  'notices.list.veka': 'Chaudières au mazout pour VEKA : {period}',
  'notices.list.sibelga': 'Bruxelles, à annoncer à Sibelga : {period}',
  'notices.list.wallonia': 'Wallonie, le client déclare lui-même : {period}',
  'notices.period.none': 'pas encore de jour',
  'notices.period.quarter': 'trimestre {quarter} de {year}',
  'notices.noDay': 'Notez le jour du placement pour les mettre sur une liste.',
  'notices.allSent': 'Tout est marqué comme envoyé.',
  'notices.open': 'Pas marqué comme envoyé : {count}.',
  'notices.running':
    'Pas marqué comme envoyé : {count}. Cette période est encore en cours ; d’autres peuvent suivre.',
  'notices.fluvius':
    'Fluvius décrit son fichier pour les panneaux solaires seulement : saisissez les batteries une par une dans son portail. Après un fichier ou une déclaration partielle, le client doit encore déclarer lui-même.',
  'notices.fileHint':
    'Comparez d’abord le fichier avec la liste d’exemple du portail : Fluvius ne publie pas les noms exacts des colonnes, la forme des dates ni le séparateur. Le numéro de registre national reste vide, car Flie ne le conserve jamais. N’enregistrez pas le fichier dans Excel : cela peut modifier les codes EAN.',
  'notices.veka':
    'VEKA demande la date, le lieu et l’installateur. Les chaudières d’occasion et les corps de chaudière comptent aussi.',
  'notices.sibelga':
    'Sibelga demande une annonce par chantier, pas une liste. Le règlement bruxellois cite l’installateur avec le client : panneaux solaires, points de recharge et, par prudence, batteries avant le placement (art. 3.25, § 7, et 3.71, § 3), et tout avant la mise en service (art. 2.5). Ce même article cite aussi trente jours après ; lequel prévaut n’est pas clair. Si rien n’est encore annoncé, faites-le tout de suite. Des panneaux de plus de 10,8 kW, une batterie plus grande, et des points de recharge de plus de 25 kVA au total ou qui réinjectent demandent d’abord une demande de travaux.',
  'notices.wallonia':
    'En Wallonie, le règlement technique demande l’annonce au client (art. I.15, § 1), avant la mise en service : panneaux solaires, batteries, points de recharge, et pompes à chaleur à partir de 4 kW de chaleur. Au-delà de 10 kVA, le gestionnaire de réseau doit d’abord autoriser le raccordement. Nous n’avons trouvé aucune obligation pour l’installateur. Donnez au client la feuille de l’ordre de travail, et notez ici le jour où il l’a déclaré. Selon la CWaPE, ce texte s’applique depuis le 30 novembre 2026.',
  'notices.installer': 'Installateur : {name}',
  'notices.copy': 'Copier la liste',
  'notices.copied': 'Copié.',
  'notices.copyFailed':
    'La copie n’a pas fonctionné. Sélectionnez la liste et copiez-la vous-même.',
  'notices.download': 'Télécharger le fichier pour Fluvius (panneaux solaires : {count})',
  'notices.linkFluvius': 'Ouvrir la page de Fluvius (nouvel onglet)',
  'notices.linkVeka': 'Ouvrir la page de VEKA (nouvel onglet)',
  'notices.linkSibelga': 'Ouvrir la page de Sibelga (nouvel onglet)',
  'notices.sentOn': 'Envoyé le',
  'notices.declaredOn': 'Déclaré par le client le',
  'notices.reference': 'Référence (facultatif)',
  'notices.markSent': 'Marquer comme envoyé ({count})',
  'notices.marked': 'Marqué comme envoyé : {count}.',
  'notices.stale':
    'Quelqu’un a modifié un appareil entre-temps. Rien n’est donc marqué. Vérifiez la liste et réessayez.',
  'notices.none':
    'Aucun appareil à placer sur une liste pour l’instant. Ajoutez-les sur un ordre de travail, depuis la page du chantier.',
  'notices.due.fluvius': '{period}, pour Fluvius : liste pas marquée comme envoyée ({count})',
  'notices.due.veka': '{period}, pour VEKA : liste pas marquée comme envoyée ({count})',
  'notices.due.sibelga': '{period}, pour Sibelga : pas noté comme annoncé ({count})',
  'notices.openPage': 'Ouvrir les listes',
  'fire.back': 'Retour au chantier',
  'fire.title': 'Travaux dans l’entreprise d’un client',
  'fire.recordTitle': 'Ce bon de travail',
  'fire.inBusiness':
    'Dans l’entreprise d’un client qui reste en activité (magasin, usine, bureau, école)',
  'fire.fireRisk': 'Ce travail peut causer un incendie',
  'fire.advice.home':
    'Les règles sur le permis de feu d’un client valent pour les entreprises qui occupent des travailleurs. Votre propre prévention incendie reste nécessaire.',
  'fire.advice.abroad':
    'Ce chantier est hors de Belgique. Flie ne connaît que les règles belges ; demandez à votre conseiller en prévention.',
  'fire.advice.noEmployees':
    'Les règles sur les entreprises extérieures valent pour un client qui y occupe des travailleurs (loi sur le bien-être, art. 8). Le client ou son assureur peut quand même demander un permis de feu.',
  'fire.advice.otherContractors':
    'D’autres entrepreneurs sont enregistrés sur ce projet : les règles des chantiers s’appliquent peut-être à la place. Demandez à votre conseiller en prévention.',
  'fire.advice.employsUnknown':
    'Demandez au client s’il occupe des travailleurs sur place : ces règles ne valent que dans ce cas.',
  'fire.advice.information':
    'Informez le client des risques de votre travail, demandez ses informations de sécurité et transmettez-les à l’équipe (loi sur le bien-être, art. 10, § 1er ; Code du bien-être au travail, art. III.3-27).',
  'fire.advice.permission':
    'Si votre travail ajoute un risque d’incendie, le client donne d’abord son autorisation dans un document signé par lui, son conseiller en prévention et vous (Code, art. III.3-28). C’est le client qui en décide. Non validé par un spécialiste.',
  'fire.employs': 'Le client occupe-t-il des travailleurs ici ?',
  'fire.employs.yes': 'Oui',
  'fire.employs.no': 'Non',
  'fire.employs.unknown': 'Pas encore connu',
  'fire.kinds': 'Type de travail',
  'fire.kind.welding': 'Soudage',
  'fire.kind.cutting': 'Oxycoupage',
  'fire.kind.grinding': 'Meulage',
  'fire.kind.soldering': 'Brasage',
  'fire.kind.open-flame': 'Flamme nue',
  'fire.kind.other': 'Autre',
  'fire.risks': 'Risques propres à notre travail',
  'fire.measures': 'Mesures que nous prenons',
  'fire.addAssessment': 'Renvoyer à l’analyse des risques « {subject} »',
  'fire.assessmentLine': 'Voir notre analyse des risques « {subject} » du {date}.',
  'fire.papers': 'Ce qui a été échangé',
  'fire.risksSentOn': 'Nos risques transmis au client le',
  'fire.informationReceivedOn': 'Informations de sécurité du client reçues le',
  'fire.crewToldOn': 'Transmises à l’équipe le',
  'fire.signedOn': 'Permis de feu signé reçu le',
  'fire.signedInfoOn': 'Fiche signée reçue le',
  'fire.validFrom': 'Valable du',
  'fire.validUntil': 'Valable jusqu’au',
  'fire.validHint':
    'Reprenez les jours du document signé. Le Code ne fixe pas de durée de validité ; les assureurs souvent si.',
  'fire.paperPlace': 'Où le document est conservé',
  'fire.save': 'Enregistrer',
  'fire.saved': 'Enregistré.',
  'fire.updated': 'Dernière modification par {name} le {date}.',
  'fire.noHold':
    'Rien n’attend cette fiche : le travail peut toujours être planifié et les heures enregistrées.',
  'fire.sheet.title': 'Fiche pour le client',
  'fire.sheet.hint':
    'Votre partie reprend ce qui figure ci-dessus. Le client complète le reste à la main et chacun signe sur papier. On ignore si une signature électronique suffit.',
  'fire.sheet.language': 'Langue de la fiche',
  'fire.sheet.language.nl': 'Néerlandais',
  'fire.sheet.language.fr': 'Français',
  'fire.sheet.language.en': 'Anglais',
  'fire.sheet.letter':
    'Avec une lettre d’accompagnement qui demande au client de remplir sa partie',
  'fire.sheet.print': 'Imprimer',
  'fire.error.stale':
    'Quelqu’un d’autre a enregistré avant vous. Voici sa version ; refaites votre modification.',
  'fire.error.future': 'Pour ce qui est déjà fait, il faut un jour passé ou aujourd’hui.',
  'fire.error.beforeStart': '« Valable jusqu’au » ne peut pas précéder « valable du ».',
  'groundWorks.openFindings': '{count} non signalé(s)',
  'groundWorks.error.stale-version':
    "Quelqu'un a modifié ceci entre-temps. La page montre maintenant la dernière version.",
  'groundWorks.error.mutation-reused':
    'Ceci a déjà été envoyé avec un autre contenu. Supprimez-le et enregistrez-le à nouveau.',
  'groundWorks.error.too-many-findings': 'Ce bon a déjà 50 constats.',
  'groundWorks.error.too-many-photos': 'Un constat peut avoir au plus 6 photos.',
  'groundWorks.error.future':
    "Ce jour ou cette heure est encore à venir. Enregistrez ce qui s'est passé.",
  'groundWorks.error.before-request':
    "Les plans ne peuvent pas être reçus avant d'avoir été demandés.",
  'groundWorks.error.before-notice':
    'Les transporteurs ne peuvent pas répondre avant d’avoir été avertis.',
  'groundWorks.pipeline.near':
    'Travaux à moins de 15 mètres d’une canalisation de transport (par exemple gaz à haute pression ou pétrole)',
  'groundWorks.pipeline.hint':
    'Indiquez ce que votre entreprise a fait. Flie ne contacte aucun transporteur ni point de contact et ne dit pas si le travail peut commencer.',
  'groundWorks.pipeline.notifiedOn': 'Transporteurs avertis le',
  'groundWorks.pipeline.answeredOn': 'Réponses de tous les transporteurs reçues le',
  'groundWorks.pipeline.confirmedOn': 'Début confirmé par téléphone le',
  'groundWorks.pipeline.findingsOn': 'Document de constatation signé le',
  'groundWorks.pipeline.answersEnd':
    'Les transporteurs ont quinze jours ouvrables pour répondre : jusqu’au {date}.',
  'groundWorks.pipeline.confirmBy':
    'Confirmez le début aux transporteurs par téléphone au plus tard le {date} : au moins trois jours ouvrables avant le jour prévu.',
  'groundWorks.pipeline.count':
    'Arrêté royal du 21 septembre 1988, art. 4. L’arrêté ne définit pas le jour ouvrable ; Flie ne compte ni les samedis, ni les dimanches, ni les jours fériés. Non validé par un spécialiste.',
  'groundWorks.pipeline.title': 'Près d’une canalisation de transport',
  'groundWorks.pipeline.onSite':
    'Le document de constatation, signé par le transporteur et l’entrepreneur, doit pouvoir être consulté à tout moment sur le chantier. Laissez en place le marquage de la canalisation.',
  'groundWorks.pipeline.source':
    'Arrêté royal du 21 septembre 1988, art. 5. Demandez le document au bureau. Non validé par un spécialiste.',
  'groundWorks.gas.near': 'Travaux près d’une conduite de distribution de gaz naturel en Flandre',
  'groundWorks.gas.title': 'Près d’une conduite de gaz (Flandre)',
  'groundWorks.gas.plans':
    'Ne commencez pas avant l’arrivée des plans KLIP, et gardez-les sur le chantier pendant toute la durée des travaux (art. 42 et 46).',
  'groundWorks.gas.brief':
    'Ceux qui creusent connaissent ces étapes avant la première tranchée (art. 47).',
  'groundWorks.gas.trench':
    'Déterminez l’emplacement exact par des tranchées d’essai, creusées uniquement avec des outils à main (art. 42).',
  'groundWorks.gas.machines':
    'Pas de terrassement mécanique tout près de la conduite s’il risque de l’endommager, sauf avec une protection adaptée (art. 48, § 5).',
  'groundWorks.gas.mismatch':
    'Les plans ne correspondent pas à ce que vous voyez : avertissez tout de suite le gestionnaire du réseau de gaz (art. 43).',
  'groundWorks.gas.unknown':
    'Vous trouvez une conduite absente des plans : les gestionnaires de la zone sont contactés pour l’identifier (art. 44).',
  'groundWorks.gas.damage':
    'Tout dégât, même au revêtement : avertissez tout de suite le gestionnaire du réseau de gaz (art. 50 et 53).',
  'groundWorks.gas.source':
    'Arrêté du Gouvernement flamand du 29 mai 2026 sur la distribution de gaz naturel, chapitre 8, en vigueur depuis le 26 juillet 2026. Une sélection, pas le texte complet. Non validé par un spécialiste.',
  'groundWorks.walloon':
    'Wallonie : la personne qui exécute les travaux en avise, au plus tard dans les 24 heures, le maître de l’ouvrage, le coordinateur-pilote et le bénéficiaire de l’autorisation d’exécution de chantier lorsqu’elle découvre une installation non renseignée sur les documents ou absente de l’endroit indiqué (décret du 30 avril 2009, art. 34, § 1er, en vigueur depuis le 1er avril 2018). S’applique aux chantiers sous, sur ou au-dessus des voiries ou des cours d’eau. Non validé par un spécialiste.',
  'groundWorks.receivedAt':
    'Flie a reçu ce constat le {date}. Les 24 heures courent à partir de la découverte, que Flie ne connaît pas.',
  'groundWorks.early':
    'Demande faite plus de 40 jours ouvrables avant le jour prévu ; le décret KLIP demande d’introduire la demande au plus tôt 40 jours ouvrables à l’avance (art. 8). Non validé par un spécialiste.',
  'groundWorks.registration':
    'Ne pas demander les plans, ou les demander trop tard, peut aussi entraîner la suspension ou la suppression de l’enregistrement KLIP d’un demandeur professionnel (arrêté du Gouvernement flamand du 20 mars 2009, art. 4, § 2). Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'snags.title': 'Réserves',
  'snags.titleFor': 'Réserves sur {site}',
  'snags.cardTitle': 'Réserves',
  'snags.cardHint': 'Défauts à corriger avant la réception, par chantier où vous êtes aujourd’hui.',
  'snags.show': 'Ouvrir les réserves',
  'snags.hide': 'Fermer les réserves',
  'snags.openCount': '{count} ouvertes',
  'snags.fixedCount': '{count} levées, à accepter',
  'snags.acceptedCount': '{count} acceptées',
  'snags.projectOpen': '{count} ouvertes sur tout le projet',
  'snags.offline':
    'Pas de connexion : voici la liste de votre dernière visite. Les nouvelles réserves et les changements sont envoyés dès votre retour en ligne.',
  'snags.rejected': 'Un changement n’a pas été accepté : {reason}',
  'snags.waiting': 'en attente d’envoi',
  'snags.recorded': 'Notée par {name} le {date}',
  'snags.workOrder': 'bon de travail {title}',
  'snags.photoAlt': 'Photo {n} de la réserve à {location}',
  'snags.responsible': 'À corriger par',
  'snags.responsibleIs': 'Corrigée par {name}',
  'snags.nobody': 'personne n’est encore désigné',
  'snags.ownCompany': '{name} (notre entreprise)',
  'snags.none': 'Aucune réserve notée.',
  'snags.new': 'Noter une réserve',
  'snags.location': 'Où',
  'snags.description': 'Ce qui ne va pas',
  'snags.linkWorkOrder': 'Bon de travail',
  'snags.withPhoto': 'Ajouter une photo',
  'snags.photoChosen': 'Photo ajoutée, la changer',
  'snags.record': 'Noter la réserve',
  'snags.recordedNotice': 'Réserve notée. Elle est envoyée dès qu’il y a une connexion.',
  'snags.printSite': 'Imprimer la liste de réception',
  'snags.printProject': 'Imprimer la liste du projet',
  'snags.handoverTitle': 'Réserves à la réception',
  'snags.printedOn': 'Imprimée le {date}.',
  'snags.state': 'État',
  'snags.photos': 'Photos',
  'snags.since': 'depuis le {date}',
  'snags.summary': '{open} ouvertes, {fixed} levées et à accepter, {accepted} acceptées.',
  'snags.knownDefects':
    'L’assurance décennale obligatoire exclut les défauts visibles ou connus de l’assuré à la réception provisoire (loi du 31 mai 2017, art. 3, 5°). Gardez la liste que vous imprimez ce jour-là. Flie n’en tire aucune conclusion juridique. Non validé par un spécialiste.',
  'snags.noLegal':
    'Une liste tenue dans Flie pour la réception. Ce n’est pas une réception formelle des travaux.',
  'snags.state.open': 'Ouverte',
  'snags.state.fixed': 'Levée',
  'snags.state.accepted': 'Acceptée',
  'snags.action.assign': 'Désigner qui corrige',
  'snags.action.fix': 'Marquer levée',
  'snags.action.accept': 'Accepter',
  'snags.action.reopen': 'Rouvrir',
  'snags.error.site-archived': 'Ce chantier est archivé.',
  'snags.error.too-many-snags': 'Ce chantier a déjà 500 réserves.',
  'snags.error.snag-accepted': 'Cette réserve est déjà acceptée.',
  'snags.error.too-many-photos': 'Cette réserve a déjà 6 photos.',
  'snags.error.stale-version':
    'Quelqu’un a modifié cette réserve entre-temps. Regardez-la à nouveau.',
  'snags.error.invalid-transition': 'Cette réserve n’est plus dans cet état.',
  'snags.printFor': 'Imprimer pour',
  'snags.printAll': 'Toutes les entreprises',
  'snagLinks.title': 'Liens pour les sous-traitants',
  'snagLinks.intro':
    'Envoyez à un sous-traitant un lien vers les réserves qu’il doit lever sur ce chantier. Il montre où se trouve chaque réserve, ce qui ne va pas, son état, les dates et les photos, rien sur d’autres entreprises ou des personnes, et ne permet aucune modification.',
  'snagLinks.employer': 'Entreprise',
  'snagLinks.choose': 'Choisissez une entreprise',
  'snagLinks.employerOption': '{name} ({count} réserves)',
  'snagLinks.noEmployers':
    'Aucune autre entreprise n’est encore désignée pour lever une réserve sur ce chantier. Désignez d’abord qui corrige une réserve.',
  'snagLinks.labelHint': 'Par exemple à qui vous l’envoyez. Le sous-traitant ne la voit pas.',
  'snagLinks.ready':
    'Toute personne qui a ce lien voit les réserves de cette entreprise sur ce chantier et leurs photos : ne le partagez qu’avec cette entreprise. Flie n’envoie pas d’e-mail. Le lien n’est affiché que maintenant.',
  'snagLinks.url': 'Lien vers les réserves « {label} »',
  'snagLinks.for': 'pour {company}',
  'snagLinks.error.no-snags': 'Cette entreprise n’a pas de réserve sur ce chantier.',
  'snagLink.title': 'Réserves sur {site}',
  'snagLink.intro': '{company} partage les réserves que {employer} doit lever sur ce chantier.',
  'snagLink.recorded': 'notée le {date}',
  'snagLink.none':
    'Aucune réserve de ce chantier n’est attribuée à votre entreprise pour le moment.',
  'snagLink.readOnly':
    'Cette page montre seulement les réserves. Pour signaler qu’une réserve est levée ou poser une question, contactez {company}.',
  'crewMessages.error.too-many-messages': 'Ce chantier a déjà 20 messages ce jour-là.',
  'sharedPhotos.title': 'Photos',
  'sharedPhotos.none': 'Aucune photo n’est encore partagée.',
  'sharedPhotos.alt': 'Photo {n} à {site}',
  'sharedPhotos.unavailable': 'Cette photo n’a pas pu être chargée.',
  'dossier.title': 'Dossier',
  'dossier.hint':
    'Les documents qui montrent qui travaille pour qui sur vos chantiers. Flie garde des références et des dates, pas de copies, et ne décide pas quels documents sont obligatoires.',
  'dossier.reminder':
    'Documents qui expirent dans les 30 jours (permis de travail : 120 jours) : {ending}. Expirés : {ended}.',
  'dossier.renewPermitBy':
    'Demandez le renouvellement au plus tard le {day} : deux mois avant la fin, dernier jour en Flandre et en Wallonie. Pour certains permis, c’est un mois ; le délai pour Bruxelles n’a pas été trouvé.',
  'dossier.own': 'notre entreprise',
  'dossier.onward':
    'Sous-traite à son tour sur : {projects}. Dans la construction, un sous-traitant ne peut pas sous-traiter la totalité de son contrat, ni n’en garder que la coordination (loi du 15 mai 2024, art. 147). Vérifiez que cette entreprise exécute elle-même une partie ; le contrat peut limiter davantage.',
  'dossier.companyDocuments': 'Documents de l’entreprise',
  'dossier.postingOf': 'Comment {name} est occupé',
  'dossier.posting': 'Occupé comme',
  'dossier.posting.unknown': 'Non renseigné',
  'dossier.posting.domestic': 'Occupé en Belgique',
  'dossier.posting.posted': 'Détaché en Belgique',
  'dossier.posting.exempt': 'Dispensé, selon le conseiller',
  'dossier.postingNote': 'Pourquoi dispensé (facultatif)',
  'dossier.save': 'Enregistrer',
  'dossier.cancel': 'Annuler',
  'dossier.askAdviser':
    'Détaché en Belgique, sans {kinds} valable renseigné. Une déclaration Limosa est due avant le début du travail d’un travailleur détaché, sauf dispense, et votre entreprise doit signaler un travailleur qui ne peut pas montrer l’accusé de réception (le formulaire L-1). Pour un A1, demandez à votre conseiller.',
  'dossier.longPosting':
    'À partir du {from}, quand ce détachement dépasse douze mois, davantage de conditions belges de salaire et de travail s’appliquent. Si l’employeur qui détache envoie une notification motivée au plus tard le {notice}, ce sera à partir du {later}. Demandez-lui ce qu’il prévoit.',
  'dossier.longPostingPassed':
    'Ce détachement dépasse douze mois : davantage de conditions belges de salaire et de travail s’appliquent depuis le {from}, ou à partir du {later} si l’employeur qui détache a envoyé une notification motivée au plus tard le {notice}. Demandez-lui ce qu’il en est.',
  'dossier.longPostingLimit':
    'Compté depuis le début enregistré ici. Un détachement antérieur compte aussi, tout comme les mois d’un collègue détaché que cette personne remplace pour la même tâche au même endroit (loi du 5 mars 2002, art. 5, § 2).',
  'dossier.limosaSeen': 'Récépissé Limosa vu le',
  'dossier.limosaToday': 'Vu aujourd’hui',
  'dossier.limosaOf': 'Récépissé Limosa de {name}',
  'dossier.limosaHint':
    'Seul le jour est conservé, pas le récépissé. Si la déclaration prend fin et que le travail continue, demandez le nouveau récépissé.',
  'dossier.noWorkers':
    'Personne ne travaille pour cette entreprise aujourd’hui ni ne commence dans les 30 jours.',
  'dossier.noRule':
    'Renseigné à la main. Flie n’envoie rien et ne vérifie aucune référence auprès d’un service public.',
  'dossier.limosaService': 'Ouvrir Limosa',
  'dossier.kboService': 'Ouvrir la Banque-Carrefour des Entreprises',
  'dossier.reference': 'Référence (facultatif)',
  'dossier.validFrom': 'Valable à partir du',
  'dossier.validUntil': 'Valable jusqu’au (facultatif)',
  'dossier.checkedToday': 'J’ai vu l’original aujourd’hui',
  'dossier.change': 'Modifier',
  'dossier.changeOf': 'Modifier {document}',
  'dossier.withdraw': 'Retirer',
  'dossier.withdrawOf': 'Retirer {document}',
  'dossier.none': 'Aucun document renseigné.',
  'dossier.add': 'Ajouter un document',
  'dossier.addButton': 'Ajouter',
  'dossier.kind': 'Document',
  'dossier.kind.limosa': 'Déclaration Limosa',
  'dossier.kind.a1': 'Attestation A1',
  'dossier.kind.work-permit': 'Permis de travail',
  'dossier.kind.qualification': 'Qualification',
  'dossier.kind.liability-insurance': 'Assurance responsabilité',
  'dossier.kind.accident-insurance': 'Assurance accidents du travail',
  'dossier.kind.ten-year-insurance': 'Assurance responsabilité décennale',
  'dossier.kind.recognition': 'Agréation d’entrepreneur',
  'dossier.label.ten-year-insurance': 'Assureur et son numéro d’entreprise (facultatif)',
  'dossier.label.recognition': 'Catégorie et classe (facultatif)',
  'dossier.reference.ten-year-insurance': 'Numéro de police (facultatif)',
  'dossier.reference.recognition': 'Numéro d’enregistrement (facultatif)',
  'dossier.hint.ten-year-insurance':
    'Pour des travaux à une habitation qui exigent un architecte, l’entrepreneur remet l’attestation au maître de l’ouvrage et à l’architecte avant de commencer (loi du 31 mai 2017, art. 12).',
  'dossier.hint.recognition':
    'Pour des travaux d’un pouvoir public, chaque sous-traitant doit respecter les règles d’agréation pour sa part (arrêté royal du 14 janvier 2013, art. 78/1).',
  'dossier.kind.other': 'Autre',
  'dossier.label': 'Nom',
  'dossier.country': 'Délivré par (facultatif)',
  'dossier.countryUnknown': 'Non renseigné',
  'dossier.issuedIn': 'délivré en {country}',
  'dossier.fromOpen': 'à partir du {from}',
  'dossier.fromTo': 'du {from} au {to}',
  'dossier.notChecked': 'original non vu',
  'dossier.checkedOn': 'original vu le {date}',
  'dossier.validity.valid': 'Valable',
  'dossier.validity.ending': 'Expire bientôt',
  'dossier.validity.ended': 'Expiré',
  'dossier.validity.future': 'Pas encore valable',
  'dossier.refused.too-many-documents':
    'Au plus 20 documents par travailleur ou entreprise. Retirez-en un d’abord.',
  'dossier.refused.stale-version': 'Quelqu’un a modifié ceci entre-temps ; c’est relu.',
  'dossier.refused.future': 'Ce jour est encore à venir.',
  'dossier.refused.choice-off':
    'Le choix de votre entreprise d’enregistrer ceci est désactivé sous Paramètres, Choix de l’entreprise.',
  'dossier.refused.withdrawn': 'Ce document a été retiré.',
  'dossier.refused.label': 'Donnez un nom au document.',
  'dossier.refused.validFrom': 'Indiquez le premier jour de validité.',
  'dossier.refused.validUntil': 'Le dernier jour ne peut pas précéder le premier.',
  'dossier.refused.field': 'Vérifiez les champs et réessayez.',
  'safety.title': 'Qualifications de sécurité',
  'safety.none': 'Aucune qualification de sécurité enregistrée.',
  'safety.add': 'Ajouter une qualification de sécurité',
  'safety.addFor': 'Ajouter une qualification de sécurité pour {name}',
  'safety.kind': 'Qualification',
  'safety.kind.basic-safety': 'Formation de base à la sécurité (comme VCA)',
  'safety.kind.work-at-height': 'Travail en hauteur',
  'safety.kind.scaffolding': 'Échafaudages',
  'safety.kind.forklift': 'Chariot élévateur',
  'safety.kind.crane': 'Grue',
  'safety.kind.first-aid': 'Premiers secours',
  'safety.kind.other': 'Autre',
  'safety.label': 'Nom de la formation (facultatif)',
  'safety.labelRequired': 'Nom de la formation',
  'safety.exemption': 'Il s’agit d’une dispense',
  'safety.exemptionReason': 'Motif de la dispense',
  'safety.exempt': 'Dispensé',
  'safety.exemptBecause': 'dispensé : {reason}',
  'safety.issuer': 'Délivré par (facultatif)',
  'safety.reference': 'Numéro du certificat (facultatif)',
  'safety.obtainedOn': 'Obtenu le',
  'safety.exemptFrom': 'Dispensé à partir du',
  'safety.validUntil': 'Valable jusqu’au (facultatif)',
  'safety.noFixedValidity':
    'Pas de date fixe dans l’arrêté royal ; à répéter régulièrement, sauf si l’employeur peut démontrer que les connaissances restent à jour par une formation et une information régulières ou continues, et par l’expérience pratique (art. 50bis § 3). Ouvriers de la CP 124 : un recyclage tous les 10 ans. Laissez le dernier jour vide, sauf si l’attestation en indique un.',
  'safety.exemptionChoice': 'Motif (facultatif)',
  'safety.exemptionChoice.own': 'Mes propres mots',
  'safety.exemptionChoice.other-training':
    'Attestation que les connaissances ont été acquises par une autre formation (art. 50bis, § 2), preuve nécessaire',
  'safety.exemptionChoice.experience':
    'Au moins cinq ans d’expérience de travaux sur des chantiers temporaires ou mobiles au cours des dix dernières années (art. 50bis, § 2), preuve nécessaire',
  'safety.exemptionChoice.established-abroad':
    'Employeur ou indépendant établi dans un autre État membre de l’UE qui peut démontrer que des conditions comparables de formation de base à la sécurité fixées dans un autre État membre de l’UE sont remplies (art. 50septies), preuve requise',
  'safety.law.citation':
    'Arrêté royal du 25 janvier 2001, art. 50bis à 50septies, insérés par l’arrêté royal du 7 avril 2023, en vigueur le 15 avril 2023',
  'safety.lack.none': '{kind} : non enregistré',
  'safety.lack.ended': '{kind} : expiré le {date}',
  'safety.lack.future': '{kind} : valable seulement à partir du {date}',
  'safety.lack.due':
    '{kind} : formation à suivre au plus tard le {date}, dans le mois qui suit le premier jour sur un chantier connu de Flie ; si le travailleur a commencé plus tôt sur des chantiers, le mois est déjà écoulé',
  'safety.lack.dueFirst':
    '{kind} : informations sur le chantier nécessaires avant le premier jour ; formation à suivre dans le mois qui suit le premier jour sur un chantier connu de Flie, si possible avant le début',
  'siteSafety.decreeAsks':
    'L’arrêté royal le demande pour les travailleurs qui effectuent des travaux de construction sur un chantier temporaire ou mobile : {kind} ({citation}). Lecture par IA du texte enregistré, pas un avis juridique. Un avertissement ne bloque jamais.',
  'safety.refresher.source':
    'Source : CCT de la CP 124 du 12 mai 2022, art. 11/1, inséré par la CCT du 19 mars 2026 et rendue obligatoire par l’arrêté royal du 3 septembre 2026 (Moniteur belge du 28 septembre 2026) ; pour les ouvriers des employeurs de la CP 124 ; la CCT entre en vigueur le 1er avril 2026 (art. 5) et lie à partir de ce jour (loi du 5 décembre 1968, art. 32) ; lecture par IA, pas un avis juridique.',
  'safety.refresher.past': 'Recyclage CP 124 à suivre depuis le {date}.',
  'safety.refresher.soon': 'Recyclage CP 124 à suivre dans les 30 jours, au plus tard le {date}.',
  'safety.refresher.later': 'Recyclage CP 124 à suivre au plus tard le {date}.',
  'safety.refresher.unknown-entry':
    'Premier recyclage CP 124 à suivre : inconnu, dépend de la date d’entrée dans le secteur (au plus tard le 31 décembre 2035 si elle précède le 1er avril 2026, sinon dix ans après l’entrée).',
  'safety.refresher.not-known': 'Recyclage CP 124 : pas connu comme applicable.',
  'safety.refresher.not-art6':
    'Recyclage CP 124 : inconnu, le motif de dispense enregistré n’est pas un motif de l’art. 6 de la CCT CP 124.',
  'safety.refresher.early.by-2035':
    'Premier recyclage CP 124 à suivre : inconnu ; au plus tard le {date} si cette formation relève de l’art. 6. La formation est antérieure au 1er avril 2022 ; elle ne relève de l’art. 6 qu’avec un certificat VCA valide ou une attestation ou formation délivrée ou validée par Constructiv, ce que Flie ignore. Si c’est le cas, enregistrez ce motif.',
  'safety.refresher.early.after-entry':
    'Premier recyclage CP 124 à suivre : inconnu ; dix ans après l’entrée dans le secteur, au plus tard le {date}, si cette formation relève de l’art. 6. La formation est antérieure au 1er avril 2022 ; elle ne relève de l’art. 6 qu’avec un certificat VCA valide ou une attestation ou formation délivrée ou validée par Constructiv, ce que Flie ignore. Si c’est le cas, enregistrez ce motif.',
  'safety.refresher.early.entry-unknown':
    'Premier recyclage CP 124 à suivre : inconnu ; si cette formation relève de l’art. 6, cela dépend de la date d’entrée dans le secteur (au plus tard le 31 décembre 2035 si elle précède le 1er avril 2026, sinon dix ans après l’entrée). La formation est antérieure au 1er avril 2022 ; elle ne relève de l’art. 6 qu’avec un certificat VCA valide ou une attestation ou formation délivrée ou validée par Constructiv, ce que Flie ignore. Si c’est le cas, enregistrez ce motif.',
  'safety.refresher.newVca':
    'Un nouveau diplôme VCA vaut recyclage (art. 11/1 § 4) ; enregistrez-le comme formation avec sa date.',
  'safety.sectorEntry': 'Entré dans le secteur de la construction le (facultatif)',
  'safety.pc124': 'Ouvrier relevant de la CP 124',
  'safety.profileHint':
    'Indiquez un ouvrier relevant de la CP 124 pour voir quand le recyclage du secteur est à suivre. Une donnée de votre entreprise ; Flie ne la vérifie pas.',
  'safety.profile': 'Recyclage CP 124',
  'safety.exemptionChoice.sector-experience':
    'Au moins cinq ans dans le secteur au cours des dix dernières années (CCT CP 124, art. 6, modifié le 14 septembre 2023), preuve nécessaire',
  'safety.exemptionChoice.constructiv':
    'Attestation de Constructiv ou formation validée (CCT CP 124, art. 6), preuve nécessaire',
  'safety.exemptionChoice.vca-certificate':
    'Certificat VCA en cours de validité (CCT CP 124, art. 6), preuve nécessaire',
  'safety.exemptionChoice.agency-safety-pass':
    'Intérimaire qui remplit les conditions de l’article 3 de la CCT du 4 décembre 2014 relative au travail intérimaire dans la construction (125614/CO/124), comme un passeport de sécurité d’au moins 16 heures (CCT CP 124, art. 6), preuve nécessaire',
  'safety.attestationDate': 'Indiquez la date de l’attestation comme jour d’obtention.',
  'safety.noFixedDate':
    'pas de date fixe dans l’arrêté royal ; à répéter régulièrement, sauf si l’employeur peut démontrer que les connaissances restent à jour par une formation et une information régulières ou continues, et l’expérience pratique',
  'safety.lack.infoFirst':
    '{kind} : informations sur le chantier nécessaires avant le premier jour sur ce chantier ; l’arrêté royal ne dit pas si c’est une fois ou par chantier, Flie le rappelle donc pour chaque chantier',
  'safety.lack.info':
    '{kind} : informations sur le chantier nécessaires avant le premier jour sur ce chantier ({date}) ; l’arrêté royal ne dit pas si c’est une fois ou par chantier, Flie le rappelle donc pour chaque chantier',
  'safety.refused.too-many':
    'Ce travailleur a déjà 30 enregistrements de sécurité en cours. Retirez-en un d’abord.',
  'safety.refused.label': 'Donnez un nom à la formation.',
  'safety.refused.obtainedOn': 'Indiquez le jour où elle a été obtenue.',
  'safety.refused.exemptionReason': 'Indiquez le motif de la dispense.',
  'siteSafety.title': 'Qualifications de sécurité sur ce chantier',
  'siteSafety.hint':
    'Choisissez les qualifications que votre entreprise exige ici. C’est le choix de votre entreprise : En dehors de la formation de base en sécurité affichée plus bas, Flie ne dit pas quelle formation la loi exige pour ce travail. Le planning avertit quand un travailleur planifié n’en a pas ; les heures peuvent toujours être enregistrées.',
  'siteSafety.readHint':
    'Ce que votre entreprise exige sur ce chantier, et où en est l’équipe aujourd’hui. Demandez au bureau d’enregistrer ce qui manque.',
  'siteSafety.required': 'Exigé ici par votre entreprise',
  'siteSafety.requiredList': 'Exigé ici : {kinds}.',
  'siteSafety.noneRequired':
    'Votre entreprise n’exige aucune qualification de sécurité sur ce chantier.',
  'siteSafety.save': 'Enregistrer',
  'siteSafety.saved': 'Enregistré.',
  'siteSafety.crew': 'Équipe le {date}',
  'siteSafety.allHeld': 'A ce qui est exigé',
  'siteSafety.lacks': 'Manque',
  'siteSafety.noCrew': 'Personne n’est affecté à ce chantier.',
  'siteSafety.record': 'Enregistrer les qualifications dans le dossier',
  'siteSafety.temporaryMobile': 'Chantier temporaire ou mobile ?',
  'siteSafety.temporaryMobile.yes': 'Oui',
  'siteSafety.temporaryMobile.no': 'Non',
  'siteSafety.temporaryMobile.unknown': 'Inconnu',
  'siteSafety.temporaryMobileHint': 'Une donnée sur ce chantier. Un seul geste l’enregistre.',
  'siteSafety.lawUnknown':
    'Indiquez s’il s’agit d’un chantier temporaire ou mobile, pour savoir si l’arrêté royal demande la formation de base en sécurité.',
  'siteSafety.due': 'À suivre',
  // Avis préalable et coordination de sécurité par chantier (BC23, ADR 0046).
  // Risk assessments and toolbox talks per site (BC37, ADR 0089).
  'safetyRecords.title': 'Analyses des risques et réunions toolbox',
  'safetyRecords.hint':
    'Ce qui a été analysé ou discuté sur ce chantier, et où vous le conservez. Flie ne garde ni copie ni liste de présence. Le code du bien-être au travail demande une analyse des risques pour l’organisation, par groupe de postes de travail et par personne (art. I.2-6) ; Flie ne dit pas si ce chantier a besoin de sa propre analyse.',
  'safetyRecords.none': 'Rien n’est renseigné pour ce chantier.',
  'safetyRecords.group.risk-assessment': 'Analyses des risques',
  'safetyRecords.group.toolbox-talk': 'Réunions toolbox',
  'safetyRecords.kind': 'Type',
  'safetyRecords.kind.risk-assessment': 'Analyse des risques',
  'safetyRecords.kind.toolbox-talk': 'Réunion toolbox',
  'safetyRecords.add': 'Renseigner une analyse des risques ou une réunion toolbox',
  'safetyRecords.addTalk': 'Renseigner une réunion toolbox',
  'safetyRecords.subject': 'Sujet',
  'safetyRecords.subjectHint':
    'Le travail ou le risque, par exemple le travail sur le toit plat. Aucun nom et rien sur la santé de quelqu’un.',
  'safetyRecords.heldOn': 'Tenue le',
  'safetyRecords.madeOn': 'Établie le',
  'safetyRecords.reviewOn': 'À revoir le (facultatif)',
  'safetyRecords.reference': 'Référence, où vous la conservez (facultatif)',
  'safetyRecords.save': 'Renseigner',
  'safetyRecords.saved': 'Renseigné.',
  'safetyRecords.heldShown': 'tenue le {date}',
  'safetyRecords.madeShown': 'établie le {date}',
  'safetyRecords.reviewShown': 'à revoir le {date}',
  'safetyRecords.referenceShown': 'référence {reference}',
  'safetyRecords.recordedShown': 'renseigné le {date}',
  'safetyRecords.reviewDue': 'À revoir',
  'safetyRecords.remove': 'Supprimer',
  'safetyRecords.removeOne': 'Supprimer « {subject} »',
  'safetyRecords.confirmRemove':
    'Supprimer « {subject} » ? Ne supprimez qu’une ligne renseignée par erreur.',
  'safetyRecords.removed': 'Supprimé.',
  'safetyRecords.siteArchived': 'Ce chantier est archivé ; plus rien ne peut y être renseigné.',
  'safetyRecords.tooMany': '300 lignes sont déjà renseignées pour ce chantier.',
  'safetyRecords.future': 'Le jour ne peut pas être après aujourd’hui.',
  'safetyRecords.window':
    'Vous pouvez renseigner une réunion d’aujourd’hui ou des six jours précédents. Demandez au bureau de renseigner une réunion plus ancienne.',
  'safetyRecords.notSupervised':
    'Vous n’étiez pas responsable de ce chantier ce jour-là. Demandez au bureau de la renseigner.',
  'safetyRecords.reviewOrder':
    'Le jour où la revoir ne peut pas précéder le jour où elle a été établie.',
  'coordination.title': 'Avis préalable et coordination de sécurité',
  'coordination.hint':
    'Conseil tiré de l’arrêté royal du 25 janvier 2001 concernant les chantiers temporaires ou mobiles, calculé à partir des faits enregistrés ici. Les jours sont des jours calendrier. Flie ne dépose rien, ne décide rien et ne bloque rien, et aucun spécialiste n’a vérifié cette lecture.',
  'coordination.notice.title': 'Avis préalable à l’inspection du travail',
  'coordination.notice.likelyRisk':
    'Un avis préalable semble nécessaire : une activité à risque sur un chantier de plus de cinq jours ouvrables (art. 45, 1°). Envoyez-le au plus tard le {sendBy} et affichez-en une copie sur le chantier au plus tard le {postBy} (art. 46). Le maître d’œuvre chargé de l’exécution, comme l’entrepreneur, l’envoie ; s’il y en a plusieurs, chacun qui commence en premier (art. 45).',
  'coordination.notice.likelyRiskDays':
    'Un avis préalable semble nécessaire : les activités à risque durent ensemble {days} jours ouvrables, soit plus de cinq (art. 45, 1°). Envoyez-le au plus tard le {sendBy} et affichez-en une copie sur le chantier au plus tard le {postBy} (art. 46). Le maître d’œuvre chargé de l’exécution, comme l’entrepreneur, l’envoie ; s’il y en a plusieurs, chacun qui commence en premier (art. 45).',
  'coordination.notice.readings':
    'Les activités à risque enregistrées durent ensemble {days} jours ouvrables, soit cinq au plus, mais le chantier dure plus longtemps. L’art. 45, 1° peut viser l’une ou l’autre durée : vérifiez auprès de votre conseiller en prévention ou de l’inspection du travail.',
  'coordination.notice.likelySize':
    'Un avis préalable semble nécessaire : l’importance présumée de l’art. 26, § 2 (art. 45, 2°). Envoyez-le au plus tard le {sendBy} et affichez-en une copie sur le chantier au plus tard le {postBy} (art. 46). Le maître d’œuvre chargé de l’exécution, comme l’entrepreneur, l’envoie ; s’il y en a plusieurs, chacun qui commence en premier (art. 45).',
  'coordination.notice.notIndicated':
    'D’après les faits enregistrés, le chantier ne remplit aucun des deux motifs de l’art. 45 pour un avis préalable.',
  'coordination.notice.unknown':
    'On ne sait pas si un avis préalable est nécessaire (art. 45) : un fait qui le décide n’est pas enregistré.',
  'coordination.notice.recorded': 'Avis préalable enregistré comme envoyé le {date}.',
  'coordination.notice.recordedWithReference':
    'Avis préalable enregistré comme envoyé le {date}, référence {reference}.',
  'coordination.notice.late':
    'Enregistré comme envoyé moins de 15 jours avant le début prévu. L’art. 47 n’admet une communication avec les mêmes données, au plus tard le premier jour, que pour des travaux imprévus et urgents ou quand le délai entre la commande et le début ne permet pas 15 jours.',
  'coordination.notice.urgent':
    'Pour des travaux imprévus et urgents, ou si la commande laisse moins de 15 jours, une communication avec les mêmes données au plus tard le premier jour le remplace, affichée sur le chantier le même jour (art. 47).',
  'coordination.coordinator.title': 'Coordinateur-réalisation',
  'coordination.coordinator.needed':
    'Un coordinateur semble nécessaire : deux entrepreneurs ou plus (art. 4 et 4septiesdecies). Les travaux ne peuvent commencer qu’après la désignation, donc avant le {date} (art. 4undecies et 16). {appointer}',
  'coordination.coordinator.neededNoDate':
    'Un coordinateur semble nécessaire : deux entrepreneurs ou plus (art. 4 et 4septiesdecies). Les travaux ne peuvent commencer qu’après la désignation (art. 4undecies et 16). {appointer}',
  'coordination.coordinator.notIndicated':
    'Avec un seul entrepreneur enregistré, l’arrêté ne demande pas de coordinateur.',
  'coordination.coordinator.oneMore':
    'Dès qu’un entrepreneur supplémentaire intervient, un coordinateur doit être désigné (art. 4nonies et 14).',
  'coordination.chainNote.one':
    'La chaîne du projet mentionne {count} entrepreneurs, mais un seul est enregistré ici. Si un autre travaille sur ce chantier, corrigez le nombre : dès que des circonstances imprévues amènent à faire appel à un entrepreneur supplémentaire, un coordinateur doit être désigné, sauf force majeure (art. 4nonies et 14).',
  'coordination.chainNote.unrecorded':
    'La chaîne du projet mentionne {count} entrepreneurs, mais aucun nombre n’est enregistré ici. Notez combien travaillent sur ce chantier : à partir de deux, un coordinateur doit être désigné (art. 4decies et 15).',
  'coordination.coordinator.unknown':
    'On ne sait pas si un coordinateur est nécessaire : le nombre d’entrepreneurs n’est pas enregistré (art. 4 et 4septiesdecies). {appointer}',
  'coordination.coordinator.recorded': 'Coordinateur enregistré comme désigné le {date}.',
  'coordination.coordinator.recordedWithCompany':
    'Coordinateur enregistré comme désigné le {date} ({company}).',
  'coordination.coordinator.late':
    'Enregistré comme désigné après le début prévu : les travaux ne peuvent commencer qu’après la désignation, sauf force majeure (art. 4undecies et 16, § 2).',
  'coordination.appointer.principal':
    'Le maître d’ouvrage désigne, à partir de 500 m² ou pour les ouvrages de l’annexe V (art. 15).',
  'coordination.appointer.execution-management':
    'Sous 500 m², le maître d’œuvre chargé du contrôle de l’exécution désigne, comme un architecte qui la contrôle, ou à défaut le maître d’œuvre chargé de l’exécution, comme l’entrepreneur (art. 4decies).',
  'coordination.appointer.unknown':
    'On ne sait pas qui désigne tant que la superficie et l’annexe V ne sont pas enregistrées (art. 4decies et 15).',
  'coordination.records':
    'Avec un coordinateur, le plan de sécurité et de santé ou, sur les plus petits chantiers, un accord écrit (art. 26 à 29), le journal de coordination (art. 31 à 33) et le dossier d’intervention ultérieure (art. 34 et 43) sont des documents que l’entreprise tient ou auxquels elle contribue.',
  'coordination.missing': 'Non enregistré, donc affiché comme inconnu : {facts}.',
  'coordination.unknownDay': 'un jour inconnu',
  'coordination.unknown': 'Inconnu',
  'coordination.yes': 'Oui',
  'coordination.no': 'Non',
  'coordination.fact.startsOn': 'Premier jour de travail prévu',
  'coordination.fact.surface': 'Superficie de l’ouvrage',
  'coordination.fact.annexV': 'Ouvrages de l’annexe V',
  'coordination.fact.riskActivities': 'Activités à risque (art. 26, § 1)',
  'coordination.fact.workingDays': 'Jours ouvrables prévus',
  'coordination.fact.peakWorkers': 'Le plus de travailleurs en même temps',
  'coordination.fact.manDays': 'Hommes-jours prévus',
  'coordination.fact.contractors': 'Entrepreneurs sur le chantier, le vôtre compris',
  'coordination.fact.noticeSentOn': 'Avis préalable envoyé le',
  'coordination.fact.noticeReference': 'Référence de l’avis',
  'coordination.fact.coordinatorAppointedOn': 'Coordinateur désigné le',
  'coordination.fact.coordinatorCompany': 'Entreprise du coordinateur',
  'coordination.surface.under-500': 'Moins de 500 m²',
  'coordination.surface.500-or-more': '500 m² ou plus',
  'coordination.annexVHint':
    'Annexe V : construire ou démolir des ponts, tunnels, viaducs, aqueducs, châteaux d’eau, tours, pylônes ou cheminées d’usine.',
  'coordination.risk.none': 'Aucune',
  'coordination.risk.some': 'Une ou plusieurs',
  'coordination.risk.which': 'Quelles activités',
  'coordination.risk.days': 'Jours ouvrables prévus : {activity}',
  'coordination.risk.burial-sinking-falling':
    'Risque d’ensevelissement, d’enlisement ou de chute, comme des tranchées de plus de 1,20 m, un travail près de sables mouvants ou de vase, ou une chute de 5 m ou plus',
  'coordination.risk.chemical-biological':
    'Agents chimiques ou biologiques présentant un risque particulier',
  'coordination.risk.ionising-radiation':
    'Rayonnements ionisants avec zones contrôlées ou surveillées',
  'coordination.risk.high-voltage-or-pressure':
    'À proximité de lignes ou câbles à haute tension, ou de conduites de 15 bar ou plus',
  'coordination.risk.drowning': 'Risque de noyade',
  'coordination.risk.underground-tunnel': 'Travaux souterrains et de tunnels',
  'coordination.risk.diving': 'Travaux en plongée',
  'coordination.risk.overpressure': 'Travaux en surpression',
  'coordination.risk.explosives': 'Utilisation d’explosifs',
  'coordination.risk.heavy-prefabricated': 'Montage ou démontage d’éléments préfabriqués lourds',
  'coordination.count.button': 'Compter à partir du planning et de la chaîne',
  'coordination.count.plan':
    'Planifié ici du {from} au {to} : {days} jours de travail, au plus {peak} personnes en même temps, {manDays} hommes-jours.',
  'coordination.count.noPlan': 'Rien n’est planifié ici dans les 36 semaines à partir du {date}.',
  'coordination.count.chain': 'Entrepreneurs dans la chaîne du projet : {count}.',
  'coordination.count.noChain': 'Aucun entrepreneur n’est enregistré dans la chaîne du projet.',
  'coordination.count.hint':
    'Ceci ne compte que ce qui est déjà dans Flie. Augmentez les chiffres pour les travaux et équipes pas encore planifiés.',
  'coordination.count.take': 'Reprendre ces chiffres',
  'coordination.annex.button': 'Afficher les données de l’avis préalable',
  'coordination.annex.title': 'Données de l’avis préalable (annexe II)',
  'coordination.annex.hint':
    'Les douze données que demande l’annexe II de l’arrêté royal du 25 janvier 2001, avec ce que Flie sait par cette carte, le chantier et la chaîne du projet. Vérifiez chaque ligne. Flie n’envoie aucun avis et ne sait pas par quel service il se fait aujourd’hui ; ceci n’a pas été vérifié par un spécialiste.',
  'coordination.annex.sentOn': 'Date de l’avis',
  'coordination.annex.address': 'Adresse complète du chantier',
  'coordination.annex.principal': 'Maître(s) d’ouvrage : nom, adresse, téléphone et fax',
  'coordination.annex.nature': 'Nature de l’ouvrage',
  'coordination.annex.management': 'Maître(s) d’œuvre : nom, adresse, téléphone et fax',
  'coordination.annex.designCoordinator':
    'Coordinateur(s) en matière de sécurité et de santé pendant l’élaboration du projet : nom, adresse, téléphone et fax',
  'coordination.annex.coordinator':
    'Coordinateur(s) en matière de sécurité et de santé pendant la réalisation : nom, adresse, téléphone et fax',
  'coordination.annex.startsOn': 'Date présumée du début des travaux sur le chantier',
  'coordination.annex.duration': 'Durée présumée des travaux sur le chantier',
  'coordination.annex.peakWorkers': 'Nombre maximum présumé de travailleurs sur le chantier',
  'coordination.annex.companies': 'Nombre prévu d’entreprises et d’indépendants sur le chantier',
  'coordination.annex.selected': 'Identification des entreprises déjà sélectionnées',
  'coordination.annex.days': '{count} jours ouvrables',
  'coordination.annex.missing': 'Inconnu dans Flie ; à compléter.',
  'coordination.annex.addContact': 'Complétez les autres données ; Flie n’a que le nom.',
  'coordination.annex.checkManagement':
    'L’entrepreneur principal dans la chaîne. Vérifiez s’il s’agit du maître d’œuvre visé, et ajoutez les autres et les coordonnées.',
  'coordination.annex.copy': 'Copier comme texte',
  'coordination.annex.copied': 'Copié.',
  'coordination.annex.copyFailed':
    'La copie a été refusée. Sélectionnez la liste et copiez-la vous-même.',
  'coordination.count.taken': 'Repris ci-dessous. Corrigez-les et enregistrez.',
  'coordination.save': 'Enregistrer',
  'coordination.saved': 'Enregistré.',
  'coordination.person': 'Coordinateur dans Flie (facultatif)',
  'coordination.person.none': 'Personne n’est lié',
  'coordination.person.workers': 'Travailleurs',
  'coordination.person.members': 'Membres',
  'coordination.person.hint':
    'Seulement si le coordinateur est déjà un travailleur ou un membre dans Flie. Le chef de chantier voit le nom, pour savoir qui contacter. Effacer la personne retire le lien ; l’entreprise reste.',
  'coordination.person.contact': 'Coordinateur à contacter sur le chantier : {name}.',
  'siteDust.title': 'Poussière sur le chantier (Flandre)',
  'siteDust.scope':
    'Pour les travaux de construction, de démolition et d’infrastructure en plein air exécutés par un entrepreneur.',
  'siteDust.oneOf':
    'Pour concasser, sabler, polir, meuler, forer, fraiser, scier ou démolir, prenez au moins une de ces mesures, pour autant que la sécurité le permette. Cela ne vaut pas si les travaux du chantier durent moins d’un jour au total (art. 6.12.3).',
  'siteDust.screen': 'Isoler l’endroit des travaux avec des toiles ou des bâches',
  'siteDust.mist': 'Brumiser l’endroit des travaux',
  'siteDust.wet': 'Humidifier à hauteur de l’appareil qui produit la poussière',
  'siteDust.extract':
    'Utiliser une aspiration directe sur les marteaux-piqueurs, polisseuses, disques à meuler, foreuses, fraiseuses et ponceuses',
  'siteDust.more': 'Autres règles sur la poussière',
  'siteDust.low': 'Limitez autant que possible la poussière des travaux.',
  'siteDust.demolition':
    'Démolition par temps sec, ou par un vent qui répand visiblement la poussière : brumisez ou humidifiez pour autant que la sécurité le permette, sauf si la démolition dure moins d’un jour.',
  'siteDust.speed':
    'Les véhicules roulent à 20 km/h au plus sur un chantier de construction. Pour les travaux routiers : 30 km/h au plus à partir de 3 500 kg de poids brut et 40 km/h au plus en dessous.',
  'siteDust.equipment':
    'Entretenez et contrôlez les installations qui produisent ou réduisent la poussière, et remplacez les filtres à temps.',
  'siteDust.instructions':
    'Donnez à votre personnel et à celui des tiers des procédures et des instructions pour les travaux poussiéreux et pour le transport, le chargement et le déchargement de matières pulvérulentes, avec les points utiles de l’annexe 6.12.',
  'siteDust.article': '(art. {articles})',
  'siteDust.source':
    'VLAREM II, chapitre 6.12, obligatoire pour les entrepreneurs depuis le 1er janvier 2017, tel que lu le 23 décembre 2026. Non validé par un spécialiste. Flie n’enregistre rien ici et ne bloque rien.',
  'siteWater.title': 'Rabattement de nappe (Flandre)',
  'siteWater.scope':
    'Pour un rabattement techniquement nécessaire à l’exécution de travaux ou à la pose d’équipements d’utilité publique.',
  'siteWater.free':
    'Ni notification ni permis selon la rubrique 53 si les quatre limites sont respectées :',
  'siteWater.day': 'moins de 1 000 m³ pompés par jour',
  'siteWater.year': 'moins de 10 000 m³ pompés par an',
  'siteWater.depth': 'nappe rabattue à 4 m au plus sous le niveau du sol',
  'siteWater.duration': '14 jours au plus après le début du rabattement',
  'siteWater.zone':
    'Ceci ne vaut pas dans une zone de protection de type III autour d’un captage d’eau potable.',
  'siteWater.classes': 'Sinon, le volume net pompé décide :',
  'siteWater.class.small': 'jusqu’à 30 000 m³ : classe 3, une notification',
  'siteWater.class.middle':
    'plus de 30 000 et jusqu’à 180 000 m³ : classe 3 si la nappe reste à 4 m au plus sous le niveau du sol et si 1 000 m³ au plus sont pompés par jour, sinon classe 2, un permis',
  'siteWater.class.large': 'plus de 180 000 m³ : classe 1, un permis',
  'siteWater.more': 'Conditions pour un rabattement de classe 1, 2 ou 3',
  'siteWater.pump':
    'Une entreprise de forage agréée place la pompe et signale chaque débitmètre au plus tard le troisième jour ouvrable après la pose, puis de nouveau après l’enlèvement.',
  'siteWater.meter':
    'Notez le relevé de chaque débitmètre les cinq premiers jours ouvrables, puis chaque semaine.',
  'siteWater.well':
    'Placez au moins un piézomètre : un de plus par tranche supplémentaire de 150 m de périmètre d’une fouille, et un par 400 m pour un rabattement en ligne. Pas nécessaire si l’eau s’écoule par gravité vers un puits collecteur.',
  'siteWater.control':
    'Les pompes sont commandées automatiquement, pour que la nappe ne baisse pas plus que chaque phase ne l’exige.',
  'siteWater.cascade':
    'Dans cet ordre : pomper moins ou rendre l’eau au sol, l’utiliser, la rejeter dans une eau de surface ou une évacuation d’eau de pluie, et seulement ensuite à l’égout.',
  'siteWater.return':
    'De l’eau est-elle pompée d’une fouille pendant plus de 30 jours, et est-elle assez propre ? Alors une partie au moins retourne au sol si c’est possible à moins de 200 m de conduite (500 m pour la classe 1 de plus de six mois). Si la nappe est aussi rabattue à plus de 6 m sous le sol : au moins 75 %. Le permis peut en décider autrement. Pas pour des travaux autorisés ou notifiés avant le 1er juillet 2025 et commencés au plus tard le 31 décembre 2026.',
  'siteWater.sewer':
    'Pas de rejet à l’égout public si une eau de surface ou une évacuation d’eau de pluie se trouve à moins de 200 m. Plus de 10 m³ par heure à l’égout public exige l’autorisation expresse de l’exploitant de la station d’épuration à laquelle il est raccordé.',
  'siteWater.stop':
    'Ne rabattez pas la nappe plus longtemps que la phase ne l’exige. Si le projet s’arrête plus de quatre semaines, adaptez le rabattement selon un plan approuvé par un expert.',
  'siteWater.sample':
    'À moins de 20 m d’une parcelle présentant un risque connu ou possible de pollution du sol, un laboratoire agréé prélève et analyse l’eau.',
  'siteWater.permit':
    'Le permis peut fixer d’autres conditions, et certaines dates diffèrent pour un rabattement autorisé ou notifié avant le 1er juillet 2025.',
  'siteWater.source':
    'VLAREM II, annexe 1, rubrique 53 (version à partir du 3 novembre 2026) et art. 5.53.6.1.1 à 5.53.6.1.6 (à partir du 8 avril 2025), lus le 23 décembre 2026. Non validé par un spécialiste. Flie ne classe, n’enregistre et n’introduit rien.',
  'siteCrusher.jump': 'Concasseur',
  'siteWaste.jump': 'Déchets de construction',
  'siteWaste.title': 'Déchets de construction (Bruxelles)',
  'siteWaste.hazardous':
    'Gardez toujours les déchets dangereux à part, même sur un chantier sans permis ni déclaration.',
  'siteWaste.sort':
    'Triez les autres déchets de construction, ou faites-les conduire vers une installation autorisée qui les trie.',
  'siteWaste.document':
    'Les déchets partent avec un document de traçabilité, rempli et signé avant le départ. Il est dans le véhicule, ou vous pouvez le montrer immédiatement.',
  'siteWaste.own':
    'Vos propres déchets, jusqu’à 500 kg, vers une installation de collecte ou de traitement : pas de document dans le véhicule ni d’enregistrement comme transporteur. Au-delà de 500 kg, il faut les deux.',
  'siteWaste.depot':
    'Vers le point de collecte de votre propre entreprise à Bruxelles, sous le même numéro d’entreprise : pas de document ni d’enregistrement comme transporteur. Tenez une liste des lieux d’où viennent les déchets.',
  'siteWaste.office': 'Ce que le bureau organise et conserve',
  'siteWaste.fields':
    'Le document indique la date, vous comme détenteur et le lieu de collecte, le collecteur et le transporteur avec leurs numéros, l’installation, le code de traitement (D ou R), la quantité, la description et le code déchet. Les déchets dangereux demandent davantage. Une facture qui reprend tout cela peut le remplacer.',
  'siteWaste.handover':
    'Celui qui accepte les déchets signe le document. Pour des déchets non dangereux collectés chez vous, au moins un document par an suffit.',
  'siteWaste.customer':
    'Si vous prenez en charge les déchets de travaux chez un client, remettez un document de traçabilité au propriétaire ou au gestionnaire du lieu.',
  'siteWaste.register':
    'Conservez les documents dans votre registre de déchets à votre siège d’exploitation, au moins cinq ans (ordonnance, art. 45, § 3).',
  'siteWaste.source':
    'Arrêté du gouvernement bruxellois du 1er décembre 2016 (Brudalex) et ordonnance déchets du 14 juin 2012, lus dans le texte néerlandais conservé pour Flie. Une sélection : les terres excavées et les granulats recyclés ont leurs propres règles, et les règles sur les déchets d’amiante n’y figurent pas. Non validé par un spécialiste.',
  'siteWaste.flanders.title': 'Déchets de construction (Flandre)',
  'siteWaste.flanders.sort':
    'Séparez chaque type de déchets, entre autres gravats, bois, métal, verre, béton cellulaire, plaques de plâtre, plastiques durs et films, et toujours les déchets dangereux et tout ce qui contient ou pourrait contenir de l’amiante. À partir du 1er janvier 2027 aussi la laine de verre, la laine de roche et les revêtements de toiture bitumineux.',
  'siteWaste.flanders.mixed':
    'Un conteneur pour déchets de construction mélangés n’est permis que pour des déchets secs et non dangereux venant directement du chantier, jamais avec de l’amiante, et seulement si l’une de ces conditions est remplie : l’espace d’un seul tenant pour les conteneurs est de 40 m² au plus, tout le chantier donne moins de 40 m³ de déchets de construction et de démolition mélangés, ou le coordinateur de sécurité a déclaré avec motifs pourquoi ils ne peuvent pas être séparés.',
  'siteWaste.flanders.refused':
    'Le collecteur regarde dans le conteneur mélangé avant de charger. S’il y a des déchets dangereux, un appareil électrique ou de l’amiante, le conteneur est refusé et vous les en retirez.',
  'siteWaste.flanders.form':
    'Les déchets voyagent avec un formulaire d’identification, numérique depuis 2023, aussi quand vous transportez vos propres déchets.',
  'siteWaste.flanders.own':
    'Aucun formulaire n’est nécessaire quand un petit entrepreneur de moins de dix travailleurs apporte ses propres déchets à un point de collecte, ni pour les déchets d’un entretien chez un client. Demandez quand même le récépissé.',
  'siteWaste.flanders.responsible':
    'L’entrepreneur des travaux est responsable de la collecte séparée et de l’évacuation correcte des déchets.',
  'siteWaste.flanders.plan':
    'Préparez un plan de gestion des déchets et de démolition avant le début de travaux soumis à un permis d’environnement flamand, au-delà de 1 000 m³ pour des bâtiments non résidentiels ou de 5 000 m³ pour des bâtiments surtout résidentiels, sauf les maisons unifamiliales. Pour la démolition, la rénovation ou le démontage dans des travaux d’infrastructure et l’entretien d’infrastructures, la limite est de 250 m³.',
  'siteWaste.flanders.demolition':
    'Pour une démolition, une rénovation ou un démontage au-delà de ces limites : avant la réception, envoyez à l’organisme de gestion de la démolition les récépissés des déchets dangereux ou peut-être pollués, et remettez l’attestation de démolition au titulaire du permis.',
  'siteWaste.flanders.receipt':
    'Demandez un récépissé à chaque remise de déchets et soyez en mesure de le montrer pendant au moins cinq ans.',
  'siteWaste.flanders.register':
    'Tenez un registre des déchets que vous produisez et complétez-le au moins chaque mois. Une collection de formulaires d’identification peut suffire, complétée par les évacuations qui n’en demandaient pas.',
  'siteWaste.flanders.source':
    'VLAREMA (arrêté du Gouvernement flamand du 17 février 2012) et décret flamand sur les matériaux du 23 décembre 2011, lus dans le texte néerlandais conservé pour Flie. Une sélection : les terres excavées et l’inventaire amiante ont leurs propres règles. Non validé par un spécialiste.',
  'siteWaste.wallonia.title': 'Déchets de construction (Wallonie)',
  'siteWaste.wallonia.sort':
    'Triez les déchets comme les règles en vigueur le demandent. Flie n’a pas lu la liste détaillée de ce qu’il faut séparer : demandez au bureau ou au collecteur.',
  'siteWaste.wallonia.hazardous':
    'Ne mélangez jamais des déchets dangereux avec autre chose, même avec d’autres déchets dangereux, sauf si un permis l’autorise. Ils partent avec un document de traçabilité.',
  'siteWaste.wallonia.abandon':
    'N’abandonnez aucun déchet et apportez-les seulement à des endroits prévus ou autorisés.',
  'siteWaste.wallonia.storage':
    'Si le stockage de déchets non triés sur le chantier est une activité classée (rubrique 45.92.01) : aires délimitées, rien ne brûle, déchets autres qu’inertes dans un conteneur ou de façon à ne pas polluer le sol et l’eau, conteneur plein évacué dans les deux jours ouvrables, et déchets inertes rangés proprement.',
  'siteWaste.wallonia.handover':
    'Remettez les déchets à un collecteur, un négociant ou une installation qui a l’agrément, l’enregistrement ou l’autorisation requis, sauf si vous les traitez vous-même.',
  'siteWaste.wallonia.own':
    'Vous pouvez transporter vos propres déchets dangereux sans agrément de transporteur jusqu’à 250 kg par mois, vers un collecteur ou une installation autorisés.',
  'siteWaste.wallonia.register':
    'Celui qui produit des déchets dangereux tient un registre de déchets.',
  'siteWaste.wallonia.classified':
    'Pour ce stockage classé : un panneau lisible à l’entrée, une personne responsable désignée, un plan de travail, et un registre ou la collection des bons, conservés jusqu’à trois ans au moins après la fin du chantier.',
  'siteWaste.wallonia.source':
    'Décret wallon du 9 mars 2023 relatif aux déchets et arrêté du Gouvernement wallon du 27 mai 2004 sur le stockage sur chantier (coordination officieuse), lus dans le texte conservé pour Flie. Une sélection : la quantité à partir de laquelle le stockage est classé et les règles de tri détaillées n’ont pas été lues. Non validé par un spécialiste.',
  'siteRules.office': 'Ce que le bureau organise',
  'siteAsbestosFlanders.title': 'Enlever de l’amiante (Flandre)',
  'siteAsbestosFlanders.release':
    'Aucune fibre ni poussière d’amiante ne peut se libérer pendant le transport, le chargement ou le déchargement des déchets. Emballez-les ou couvrez-les.',
  'siteAsbestosFlanders.method':
    'Mouillez ou fixez d’abord le matériau. Enlevez les éléments un par un, de préférence à la main avec des outils manuels, et seulement en dernier recours avec des outils à rotation lente. Ne les jetez pas, ne les cassez pas et stockez-les dans un emballage fermé. Portez un masque antipoussière P3 ou équivalent. Aucun mineur ne peut être présent.',
  'siteAsbestosFlanders.tools':
    'N’utilisez jamais sur l’amiante des outils rapides comme des disques à poncer, meuleuses ou foreuses, ni un nettoyeur à haute pression ou un compresseur d’air.',
  'siteAsbestosFlanders.apart':
    'Stockez l’amiante à part et ne le mélangez jamais avec d’autres déchets de démolition.',
  'siteAsbestosFlanders.who':
    'Sans entreprise spécialisée, vous ne pouvez enlever que ce qui se détache par des gestes simples, comme dévisser : l’amiante lié qui n’est pas abîmé ou qui ne montre pas de fibres libres ; l’amiante lié abîmé dans une application extérieure, sans tiers présents ; et les cordons, joints, garnitures et garnitures de frein. L’état de l’amiante lié ne peut pas changer pendant l’enlèvement. Une entreprise spécialisée fait tout le reste.',
  'siteAsbestosFlanders.federal':
    'Les règles fédérales sur la sécurité des travailleurs, comme l’inventaire, la notification et la formation, s’appliquent aussi. Elles peuvent être plus strictes.',
  'siteAsbestosFlanders.source':
    'VLAREM II, art. 6.4.0.1, lu le 24 décembre 2026. Les règles sur les déchets d’amiante et l’inventaire amiante ne figurent pas ici. Non validé par un spécialiste. Flie ne notifie rien et n’arrête aucun travail.',
  'siteDischarge.title': 'Rejeter l’eau pompée (Flandre)',
  'siteDischarge.order':
    'Ne rejetez que ce que vous ne pouvez ni pomper en moins, ni rendre au sol, ni utiliser. N’utilisez pas l’eau pompée sur ou près d’une parcelle peut-être polluée. Pas d’égout si une eau de surface ou un égout pluvial est accessible par le domaine public avec une conduite d’au plus 200 m, sauf si le permis en dispose autrement.',
  'siteDischarge.surface':
    'Tout rejet non classé, même vers un égout, et tout rejet classé sauf vers un égout relié à une station d’épuration : un pH de 6,5 à 9, ou le pH naturel de l’eau souterraine, au plus 60 mg/l de matières en suspension et une DBO d’au plus 25 mg/l. Un tel rejet classé contient aussi au plus 0,5 ml/l de matières décantables, 5 mg/l d’huiles et substances semblables et 3 mg/l de détergents. Le permis peut fixer d’autres valeurs.',
  'siteDischarge.sewer':
    'Classé, vers un égout public relié à une station d’épuration : un pH de 6 à 9,5, au plus 1 g/l de matières en suspension et 0,5 g/l de graisses et d’huiles, et rien qui mette en danger le personnel des égouts, bouche ou abîme les conduites, ou gêne les pompes et l’épuration.',
  'siteDischarge.flow':
    'Pour rejeter plus de 10 m³ par heure dans un égout public relié à une station d’épuration, il faut d’abord l’accord exprès de l’exploitant de la station.',
  'siteDischarge.measure': 'Pour un rejet classé, le volume et la qualité de l’eau sont mesurés.',
  'siteDischarge.class':
    'Le rejet a sa propre classe, en plus du pompage lui-même (rubrique 3.8). S’il faut une notification ou un permis dépend entre autres des substances dangereuses, du volume par jour et de la durée.',
  'siteDischarge.hazardous':
    'Les substances dangereuses (annexe 2C) ne peuvent être rejetées que dans les limites du permis, ou sous la valeur de contrôle de l’annexe 2.3.1, article 3. Faites analyser l’eau près d’une parcelle polluée.',
  'siteDischarge.source':
    'VLAREM II, art. 4.2.9.1 (depuis le 8 avril 2025), art. 5.53.6.1.3 et 6.2.2.1.2, § 5, et annexe 1, rubrique 3.8 (version du 3 novembre 2026), lus le 24 décembre 2026. Une sélection. Non validé par un spécialiste. Flie ne mesure et ne notifie rien.',
  'siteHours.title': 'Horaires d’un chantier (Bruxelles)',
  'siteHours.hours':
    'Travaillez seulement du lundi au vendredi entre 7 h et 19 h, et pas les jours fériés. Cela vaut aussi pour les livraisons et la mise en marche du chantier.',
  'siteHours.loud':
    'Battre des pieux ou des palplanches, concasser des débris et utiliser des marteaux-piqueurs : seulement entre 7 h et 16 h.',
  'siteHours.posted':
    'Si d’autres horaires s’appliquent, la décision ou la demande est affichée sur le chantier.',
  'siteHours.trees':
    'Arbres et haies à conserver à l’intérieur de l’îlot : ne stockez pas de matériaux, ne manœuvrez pas et n’installez pas de baraques au-dessus des racines, et protégez les racines, le tronc et la couronne.',
  'siteHours.scope':
    'Ces horaires ne valent pas pour les particuliers qui travaillent à leur propre habitation avec des nuisances normales, pour les voies de chemin de fer, de métro et de tram, ni pour les travaux soumis aux règles des chantiers en voirie.',
  'siteHours.other':
    'D’autres horaires sont possibles pour un chantier hors des zones habitées, pour un travail sans nuisance sonore, et pour un travail qui ne peut pas être interrompu pour des raisons techniques, de sécurité ou de trafic. Si le chantier a un permis d’environnement, consultez ce permis.',
  'siteHours.request':
    'Le maître de l’ouvrage demande d’autres horaires au bourgmestre par lettre recommandée, au moins dix jours ouvrables avant. Sans décision dans les sept jours ouvrables, les horaires demandés ne s’appliquent que si le travail est réellement un de ces cas.',
  'siteHours.permit':
    'Certains chantiers demandent aussi une déclaration environnementale à la commune avant le début (classe 3) : entre autres avec plus de 50 kW de puissance installée, ou si plus de 500 m² sont transformés ou démolis dans un bâtiment, un ouvrage d’art ou une conduite autorisés avant le 1er octobre 1998. Voir la rubrique 28-1 de la liste bruxelloise.',
  'siteHours.source':
    'Règlement régional d’urbanisme du 21 novembre 2006, titre III, lu le 24 décembre 2026. La Région prépare un nouveau règlement : vérifiez s’il s’applique déjà. La commune ou le permis peut demander plus. Non validé par un spécialiste. Flie n’envoie rien.',
  'siteWaterBrussels.title': 'Rabattre la nappe (Bruxelles)',
  'siteWaterBrussels.before':
    'Ne démarrez pas de pompe à moteur pour rabattre la nappe pour des travaux avant que la déclaration ou le permis soit en ordre. Il n’y a pas de volume minimal.',
  'siteWaterBrussels.follow':
    'Suivez le permis : le volume maximal par jour, les relevés du compteur, la destination de l’eau, la durée et ce qu’il faut faire à la fin. Surveillez les puits, conduites et bâtiments proches.',
  'siteWaterBrussels.meter':
    'Pompez à travers un compteur conforme et conservez ses relevés. Un compteur mobile est vérifié chaque année par un organisme agréé.',
  'siteWaterBrussels.which':
    'Le dossier va toujours à Bruxelles Environnement, pas à la commune : une déclaration (classe 1C), ou un permis (classe 1D) dans un site Natura 2000 ou une réserve naturelle ou forestière. Le volume ne change rien (rubrique 62-1).',
  'siteWaterBrussels.outside':
    'Hors de ces règles : pomper sans moteur, traiter une eau souterraine polluée, et les pompes qui gardent au sec la cave d’un bâtiment qui existait déjà le 1er avril 2019. L’eau souterraine polluée a ses propres règles : un expert en pollution du sol doit d’abord préparer le dossier.',
  'siteWaterBrussels.file':
    'Le dossier contient entre autres un plan avec les points exacts, le nombre et la profondeur des puits, le niveau de la nappe mesuré sur le chantier, l’abaissement attendu, le volume maximal par jour avec son calcul, l’analyse du sous-sol par un géologue, la pollution connue à proximité, la destination de l’eau, les mesures pour les environs et le planning.',
  'siteWaterBrussels.consent':
    'Si la pompe se trouve sur la parcelle d’autrui, joignez l’accord écrit du propriétaire.',
  'siteWaterBrussels.polluted':
    'Si la parcelle est en catégorie 3 ou 4 de l’inventaire de l’état du sol, consultez d’abord un expert en pollution du sol.',
  'siteWaterBrussels.driller':
    'Une entreprise de forage agréée ne devient obligatoire qu’à partir d’une date que le ministre doit encore fixer, selon les explications lues.',
  'siteWaterBrussels.source':
    'Arrêté bruxellois du 8 novembre 2018 sur les captages d’eau souterraine (en vigueur depuis le 1er avril 2019, la liste des classes et explications de Bruxelles Environnement, lus le 24 décembre 2026. Les modifications ultérieures n’ont pas été vérifiées. Non validé par un spécialiste. Flie n’enregistre et n’introduit rien.',
  'siteFinds.jump': 'Découvertes archéologiques',
  'siteFinds.stop':
    'Vous avez trouvé dans le sol quelque chose qui peut être archéologique, comme un vieux mur, une tombe, de la poterie ou des monnaies ? Arrêtez à cet endroit et prévenez tout de suite votre chef de chantier. Ce conseil et ces exemples viennent de Flie ; les lignes ci-dessous viennent du texte.',
  'siteFinds.office': 'Ce que cela peut signifier pour les travaux',
  'siteFinds.flanders.title': 'Découvertes archéologiques (Flandre)',
  'siteFinds.flanders.leave':
    'Laissez la découverte et le sol qui l’entoure inchangés, protégez-les des dégâts et gardez-les accessibles pour l’agence flamande du patrimoine immobilier.',
  'siteFinds.flanders.report':
    'Celui qui trouve quelque chose dont il sait ou doit raisonnablement supposer qu’il a une valeur archéologique le déclare à l’agence dans les trois jours.',
  'siteFinds.flanders.period':
    'Cela vaut jusqu’au dixième jour après la déclaration. L’agence peut raccourcir ou prolonger ce délai. Ensuite, l’obligation de préserver la découverte déclarée prend fin.',
  'siteFinds.flanders.compensation':
    'Si l’agence prolonge les dix jours, le titulaire d’un droit réel ou l’utilisateur du terrain peut demander une indemnité pour le dommage prouvé à partir du 31e jour après la déclaration, sauf s’il n’a pas respecté ces obligations.',
  'siteFinds.flanders.source':
    'Décret flamand du 12 juillet 2013 sur le patrimoine immobilier et, pour l’indemnité, arrêté du Gouvernement flamand du 16 mai 2014, lus dans le texte néerlandais conservé pour Flie. Une sélection : les recherches archéologiques exigées avant un permis n’y figurent pas. Non validé par un spécialiste.',
  'siteFinds.brussels.title': 'Découvertes archéologiques (Bruxelles)',
  'siteFinds.brussels.leave':
    'Laissez la découverte et son emplacement en l’état, protégez-les des dégâts et gardez-les accessibles pour la Région.',
  'siteFinds.brussels.report':
    'L’auteur de la découverte la déclare dans les trois jours au propriétaire du site et à la Région, et aussi au titulaire du permis si les travaux sont exécutés sous un permis d’urbanisme ou de lotir.',
  'siteFinds.brussels.period':
    'La Région dispose d’au plus vingt et un jours ouvrables à partir de la déclaration pour examiner et fouiller. Ce délai peut être suspendu, et le gouvernement peut le prolonger pour des découvertes de valeur exceptionnelle.',
  'siteFinds.brussels.permit':
    'Un permis dont l’exécution risque de détruire tout ou partie de la découverte est suspendu pendant ces délais. Il est périmé si le site est inscrit ou classé.',
  'siteFinds.brussels.source':
    'Code bruxellois de l’aménagement du territoire (CoBAT), lu dans le texte néerlandais conservé pour Flie. Une sélection. Non validé par un spécialiste.',
  'siteFinds.wallonia.title': 'Découvertes archéologiques (Wallonie)',
  'siteFinds.wallonia.leave':
    'Laissez la découverte et le périmètre qui l’entoure en l’état, protégez-les des dégâts et gardez-les accessibles pour une visite du service du patrimoine.',
  'siteFinds.wallonia.report':
    'L’auteur de la découverte la déclare dans les trois jours ouvrables à la commune où elle a eu lieu et au service désigné par le Gouvernement wallon.',
  'siteFinds.wallonia.period':
    'Cela vaut jusqu’au quinzième jour après la réception de la déclaration par le service. Le service peut raccourcir ou renouveler ce délai.',
  'siteFinds.wallonia.permit':
    'Pour une découverte pendant la mise en œuvre d’un permis, le Gouvernement peut suspendre le permis pour soixante jours au plus, jours d’intempérie non comptés, ou le retirer.',
  'siteFinds.wallonia.compensation':
    'La Région indemnise certains dommages prouvés, par exemple dus à un permis suspendu. Aucune indemnité n’est due si le propriétaire et l’entrepreneur n’ont pas déclaré la découverte.',
  'siteFinds.wallonia.source':
    'Code wallon du Patrimoine du 28 septembre 2023, lu dans le texte conservé pour Flie. Une sélection. Non validé par un spécialiste.',
  'siteAsbestos.title': 'Amiante avant et pendant les travaux',
  'siteAsbestos.jump': 'Amiante',
  'siteAsbestos.scope':
    'Pour l’entretien, les réparations, l’enlèvement de matériaux et la démolition, chez tout client, même un particulier.',
  'siteAsbestos.identify':
    'Avant de commencer, prenez toutes les mesures nécessaires pour identifier les matériaux susceptibles de contenir de l’amiante.',
  'siteAsbestos.inventory':
    'Si le client est un employeur, demandez les parties de l’inventaire amiante utiles pour vos travaux. Vous ne pouvez pas commencer sans elles. Pour une démolition ou des travaux qui peuvent exposer à l’amiante, le client y ajoute d’abord les parties difficiles d’accès.',
  'siteAsbestos.doubt': 'Au moindre doute, traitez le matériau comme de l’amiante.',
  'siteAsbestos.found': 'Si vous trouvez un matériau suspect qui n’est pas dans l’inventaire',
  'siteAsbestos.stop':
    'Prévenez tout de suite le client. Arrêtez le travail partout où il peut y en avoir d’autre et dans chaque zone peut-être contaminée.',
  'siteAsbestos.close':
    'Signalez et délimitez ces zones et tenez à l’écart les personnes non autorisées.',
  'siteAsbestos.resume':
    'Ne reprenez que lorsque le matériau est analysé, l’inventaire et le programme de gestion à jour, le plan de travail adapté si nécessaire et vos travailleurs protégés.',
  'siteAsbestos.works': 'Si les travaux mêmes concernent l’amiante',
  'siteAsbestos.who':
    'Seules des entreprises agréées peuvent démolir ou enlever de l’amiante. Une entreprise reprise sur la liste du SPF Emploi peut aussi effectuer les « traitements simples » de l’annexe VI.3-2. Cette liste indique les matériaux ou applications autorisés pour l’entreprise : vérifiez que le vôtre y figure.',
  'siteAsbestos.notify':
    'Avant le début, notifiez les travaux à la direction locale du Contrôle du bien-être au travail (CBE) et à votre médecin du travail ; pour la démolition et l’enlèvement, au moins 15 jours civils à l’avance. Transmettez aussi la notification à l’employeur chez qui vous travaillez. Des travaux urgents demandent l’accord écrit de la direction.',
  'siteAsbestos.plan':
    'Établissez d’abord un plan de travail. L’amiante est enlevé avant la démolition, sauf si le risque est alors plus grand.',
  'siteAsbestos.training':
    'Les travailleurs qui peuvent être exposés sont formés avant la première fois, puis chaque année. Ceux qui démolissent ou enlèvent de l’amiante suivent une formation de base distincte et un recyclage annuel.',
  'siteAsbestos.health': 'Chaque travailleur passe une évaluation de santé avant d’être exposé.',
  'siteAsbestos.source':
    'Code du bien-être au travail, livre VI, titres 3 et 4, tel que modifié à partir du 22 décembre 2025 et lu le 23 décembre 2026. Les régions ont leurs propres règles sur l’amiante, qui ne figurent pas ici. Non validé par un spécialiste. Flie ne notifie personne et n’arrête aucun travail.',
  'asbestos.title': 'Amiante',
  'asbestos.workerLink': 'Matériau suspect ? (amiante)',
  'asbestos.siteLink': 'Amiante : réponse donnée',
  'asbestos.siteLinkOpen': 'Amiante : pas encore examiné',
  'asbestos.siteLinkDoubt': 'Amiante : en doute',
  'asbestos.openFinds': '{count} non signalé(s)',
  'asbestos.off':
    'La question sur l’amiante est désactivée. Un administrateur peut l’activer sous Paramètres, Choix de l’entreprise.',
  'asbestos.before': 'Avant les travaux',
  'asbestos.question': 'Que sait-on de l’amiante à l’endroit des travaux ?',
  'asbestos.answer.none': 'Pas encore examiné',
  'asbestos.answer.inventory': 'L’inventaire amiante du client a été reçu',
  'asbestos.answer.identified':
    'Une identification antérieure ou un résultat de laboratoire est utilisé',
  'asbestos.answer.none-suspect': 'Nous ne touchons à aucun matériau suspect dans ce travail',
  'asbestos.answer.no-existing': 'Le travail ne touche à rien d’existant',
  'asbestos.answer.doubt': 'En doute',
  'asbestos.answeredOn': 'Jour',
  'asbestos.reference': 'Référence (numéro du rapport ou du certificat)',
  'asbestos.noClaim':
    'Ceci note ce que votre bureau sait. Cela ne veut pas dire qu’il n’y a pas d’amiante ni que le travail peut commencer.',
  'asbestos.request': 'Demande au client',
  'asbestos.request.subject': 'Amiante : informations nécessaires pour {site}',
  'asbestos.request.job': 'Travaux : {job}, prévus à partir du {date}.',
  'asbestos.request.ask':
    'Pourriez-vous nous envoyer, avant cette date, l’inventaire ou le certificat amiante des parties où nous travaillerons, ou un résultat de laboratoire si vous en avez un ? Si vous n’avez rien, dites-le-nous : nous conviendrons de qui fait examiner les matériaux suspects.',
  'asbestos.request.law':
    'Nous le demandons parce qu’un entrepreneur doit, avant de commencer, prendre les mesures nécessaires pour identifier les matériaux suspects (code du bien-être au travail, art. VI.3-10, § 1).',
  'asbestos.copy': 'Copier le texte',
  'asbestos.print': 'Imprimer',
  'asbestos.copied': 'Copié.',
  'asbestos.copyFailed': 'La copie a échoué. Sélectionnez le texte et copiez-le vous-même.',
  'asbestos.finds': 'Matériau suspect trouvé pendant les travaux',
  'asbestos.noFinds': 'Rien d’enregistré.',
  'asbestos.newFind': 'Enregistrer un matériau suspect',
  'asbestos.note': 'Quoi et où ?',
  'asbestos.noNote': 'Matériau suspect',
  'asbestos.damaged': 'Cassé ou coupé',
  'asbestos.damagedField': 'Il a été cassé, percé ou coupé',
  'asbestos.record': 'Enregistrer',
  'asbestos.recorded': 'Enregistré. Appelez aussi votre bureau : Flie ne prévient personne.',
  'asbestos.notTold': 'Client : pas enregistré comme prévenu',
  'asbestos.followUp': 'Client, analyse et reprise',
  'asbestos.toldWhom': 'Qui a été prévenu ? (entreprise ou fonction, pas de nom de personne)',
  'asbestos.toldAt': 'Quand',
  'asbestos.saveTold': 'Enregistrer qui a été prévenu',
  'asbestos.result': 'Analyse',
  'asbestos.result.none': 'Pas encore de résultat',
  'asbestos.result.asbestos': 'L’échantillon contient de l’amiante',
  'asbestos.result.not-in-sample': 'Pas d’amiante trouvé dans cet échantillon',
  'asbestos.resultOn': 'Jour du résultat',
  'asbestos.restartOn': 'Travail repris le',
  'asbestos.restartBy': 'Qui a décidé ? (fonction ou entreprise, pas de nom de personne)',
  'asbestos.saveOutcome': 'Enregistrer analyse et reprise',
  'asbestos.restarted': 'Travail repris le {date}, décidé par {by}.',
  'asbestos.notice': 'Avis au client',
  'asbestos.notice.subject': 'Matériau suspect trouvé sur {site}',
  'asbestos.notice.found':
    'Pendant les travaux « {job} », nous avons trouvé un matériau susceptible de contenir de l’amiante. Enregistré le {date}.',
  'asbestos.notice.stopped':
    'Le travail doit s’arrêter partout où il peut y en avoir d’autre et dans chaque zone peut-être contaminée. Ces zones doivent être signalées et délimitées, et les personnes non autorisées tenues à l’écart.',
  'asbestos.notice.ask':
    'Dites-nous qui fait analyser le matériau et qui met à jour l’inventaire et le programme de gestion. Le travail ne peut y reprendre qu’après cela, avec un plan de travail adapté si nécessaire et des travailleurs protégés.',
  'asbestos.notice.law': 'Code du bien-être au travail, art. VI.3-10, § 2.',
  'asbestos.source':
    'Code du bien-être au travail, art. VI.3-10, tel qu’en vigueur depuis le 22 décembre 2025. On ne sait pas s’il s’applique de la même façon à un indépendant sans personnel. Les régions ont leurs propres règles, qui ne figurent pas ici. Non validé par un spécialiste. Flie n’envoie rien et n’arrête aucun travail.',
  'quoteAsbestos.title': 'Amiante sur le toit ou la façade ?',
  'quoteAsbestos.question':
    'Avant de proposer des travaux sur un toit ou une façade en Flandre, demandez si le revêtement, ou une couche en dessous, contient de l’amiante.',
  'quoteAsbestos.fix':
    'Il est interdit de fixer quelque chose sur ou par-dessus un revêtement contenant de l’amiante, par exemple des panneaux solaires, une surtoiture ou un panneau publicitaire. C’est aussi interdit sur un autre revêtement si cela abîme de l’amiante en dessous, tout comme enfermer ou couvrir un revêtement de toit ou de façade contenant de l’amiante (décret matériaux, art. 33/1).',
  'quoteAsbestos.clean':
    'Il est interdit de nettoyer ou de démousser un revêtement en amiante-ciment (art. 33/2).',
  'quoteAsbestos.source':
    'Affiché parce que ce projet a un chantier en Flandre. Vous pouvez toujours envoyer le devis. Non validé par un spécialiste.',
  'siteCrusher.title': 'Concasseur sur chantier (Flandre)',
  'siteCrusher.scope':
    'Stocker et concasser les débris du chantier même ne demande qu’une notification (classe 3) si tout ceci est vrai :',
  'siteCrusher.own':
    'les déchets proviennent d’un seul chantier de construction ou de démolition, ou de travaux routiers bien déterminés',
  'siteCrusher.half': 'au moins la moitié des matières y est réutilisée après traitement',
  'siteCrusher.near':
    'l’installation se trouve sur la parcelle ou une parcelle voisine, ou à 1.000 m au plus des travaux routiers',
  'siteCrusher.year': 'elle fonctionne un an au plus',
  'siteCrusher.other':
    'Si l’une de ces conditions n’est pas remplie, une autre classe s’applique. Renseignez-vous avant l’arrivée du concasseur.',
  'siteCrusher.then': 'Sous cette notification :',
  'siteCrusher.hours':
    'Pas d’apport, de traitement ni d’évacuation entre 19 h et 7 h en semaine, ni les samedis, dimanches et jours fériés.',
  'siteCrusher.days':
    'Traitez pendant soixante jours ouvrables au plus sur un an. Stockez débris et granulats un an au plus après la notification. Aucun de ces délais ne peut être prolongé.',
  'siteCrusher.material':
    'Uniquement des débris pierreux et de l’asphalte sans goudron. Rien qui contienne du goudron, de l’amiante ou d’autres déchets dangereux, et aucun autre déchet.',
  'siteCrusher.fence':
    'Une clôture empêche l’accès des véhicules pendant toute la période, et la voie d’accès peut être fermée.',
  'siteCrusher.person':
    'Une personne suffisamment compétente, qui connaît les conditions, est toujours présente pendant l’apport, l’évacuation et le concassage. L’autorité de surveillance reçoit son nom par écrit.',
  'siteCrusher.dust':
    'Évitez la poussière : arrosez si nécessaire les tas et le terrain poussiéreux, pendant le stockage et le concassage. Couvrez ou humidifiez les chargements.',
  'siteCrusher.more': 'Avant le début, équipement et fin',
  'siteCrusher.before':
    'Avant le concassage, l’exploitant transmet à l’autorité qui a reçu la notification et à l’autorité de surveillance la date de début et la durée, les distances jusqu’aux travaux et jusqu’à l’habitation et l’institution sensible au bruit les plus proches, ainsi que l’identification, le certificat et la puissance acoustique du concasseur.',
  'siteCrusher.board':
    'Un panneau lisible depuis la voie publique mentionne l’exploitant avec son adresse et son téléphone, la nature de l’installation, les heures d’ouverture, les dates de début et de fin, l’autorité de surveillance et le numéro des pompiers, et l’accès interdit aux personnes non autorisées.',
  'siteCrusher.register':
    'Le registre des déchets indique aussi les quantités estimées de débris et de granulats stockés, ainsi que les jours et heures de concassage.',
  'siteCrusher.equipment':
    'Un sol plat et stabilisé, un empilage sûr, une installation de pesage étalonnée à enregistrement automatique, des machines placées de façon à éviter les vibrations, et un concasseur doté d’un système web relié au GPS, actif dès qu’il fonctionne.',
  'siteCrusher.noise':
    'Des normes de bruit s’appliquent. De jour, le concassage peut dépasser la valeur guide de 20 dB(A) au plus, mais pas près des institutions qui ont besoin de calme.',
  'siteCrusher.end':
    'Évacuez régulièrement ce qui n’y est pas réutilisé. Nettoyez entièrement le terrain dans les trente jours suivant la fin, et dans cette même année.',
  'siteCrusher.source':
    'VLAREM II, annexe 1, rubrique 2.2.2, h), et art. 5.2.2.4bis.1 à 5.2.2.4bis.10, lus le 23 décembre 2026. Le règlement unique sur les granulats recyclés et les règles locales sur le bruit n’ont pas été lus. Non validé par un spécialiste. Flie ne compte aucun jour, et ne notifie ni n’enregistre rien.',
  'siteSoil.jump': 'Terres excavées',
  'siteSoil.others':
    'Il existe d’autres exceptions, par exemple pour les routes, les chemins de fer et les terres issues d’un assainissement.',
  'siteSoil.flanders.title': 'Terres excavées (Flandre)',
  'siteSoil.flanders.scope':
    'Pour les terres excavées sur ce chantier et réutilisées, ici ou ailleurs : comme sol, dans un ouvrage ou une route, ou dans un produit lié.',
  'siteSoil.flanders.free': 'Quand aucun rapport technique n’est requis',
  'siteSoil.flanders.small': 'Au total, moins de 250 m³ sont excavés, sur un terrain non suspect.',
  'siteSoil.flanders.zone':
    'Moins de 250 m³ sont excavés sur un terrain suspect et réutilisés dans la zone de travail cadastrale délimitée, selon le code de bonne pratique.',
  'siteSoil.flanders.back':
    'Les terres sont remises au même endroit dans une zone délimitée, par exemple lors de la pose de conduites d’utilité publique, selon le code de bonne pratique.',
  'siteSoil.flanders.cleanup':
    'Les terres sont excavées et utilisées dans le cadre d’un projet d’assainissement du sol approuvé.',
  'siteSoil.flanders.report':
    'Le maître d’ouvrage fait établir un rapport technique avant l’utilisation des terres, sous la direction d’un expert en assainissement du sol. L’organisation de gestion du sol agréée se prononce dans les trente jours ouvrables.',
  'siteSoil.flanders.contract':
    'Le maître d’ouvrage veille à ce que le rapport technique et sa déclaration de conformité fassent partie des documents de marché ou contractuels.',
  'siteSoil.flanders.registered':
    'L’entrepreneur et le transporteur sont tous deux inscrits auprès d’une organisation de gestion du sol agréée.',
  'siteSoil.flanders.start':
    'Avant le début des travaux, l’entrepreneur communique la date de début à l’organisation.',
  'siteSoil.flanders.permit':
    'Avant de déplacer les terres, l’entrepreneur demande une autorisation de mouvement de terres (grondverzettoelating). L’organisation la délivre dans les cinq jours ouvrables si les terres conviennent à l’usage prévu.',
  'siteSoil.flanders.transport':
    'Un document de transport accompagne les terres. L’entrepreneur conserve le document complété pendant au moins cinq ans.',
  'siteSoil.flanders.receipt':
    'Le destinataire confirme les quantités livrées. L’entrepreneur remet cet accusé à l’organisation, reçoit le rapport de gestion du sol et en donne une copie au maître d’ouvrage et à l’utilisateur final.',
  'siteSoil.flanders.noReport':
    'Pas de rapport requis ? L’entrepreneur notifie quand même le transport à l’organisation avant qu’il commence, puis la quantité, et dispose de la déclaration du maître d’ouvrage selon laquelle aucun rapport n’est requis. Les véhicules d’une masse maximale autorisée de moins de 3,5 tonnes sont dispensés de la notification du transport.',
  'siteSoil.flanders.mix':
    'Ne mélangez pas des lots de qualité différente pour les rendre utilisables.',
  'siteSoil.flanders.others':
    'La voie publique, un ancien lit de route et un accotement sont aussi des terrains suspects. Si de petits lots d’origines différentes sont réunis en plus de 250 m³, un rapport est quand même requis.',
  'siteSoil.flanders.source':
    'VLAREBO (arrêté du Gouvernement flamand du 14 décembre 2007), art. 158 à 200, lus le 23 décembre 2026. Les codes de bonne pratique n’ont pas été lus. Non validé par un spécialiste. Flie ne sait pas si un terrain est suspect, et ne notifie ni n’enregistre rien.',
  'siteSoil.wallonia.title': 'Terres excavées (Wallonie)',
  'siteSoil.wallonia.scope': 'Pour les terres excavées sur ce chantier et évacuées.',
  'siteSoil.wallonia.free': 'Quand ces règles ne s’appliquent pas',
  'siteSoil.wallonia.small':
    'Les terres évacuées ne dépassent pas 20 m³ au total, le site n’est pas suspect et l’origine peut être démontrée à tout moment.',
  'siteSoil.wallonia.stays':
    'Les terres sont réutilisées sur le site même, dans une zone d’usage identique ou moins sensible, et le site n’est pas suspect.',
  'siteSoil.wallonia.check':
    'Faites contrôler la qualité des terres avant qu’elles quittent le site, ou dans l’installation autorisée où elles vont. Le maître d’ouvrage choisit et supporte les frais.',
  'siteSoil.wallonia.noCheck':
    'Aucun contrôle n’est requis lorsque 400 m³ au plus au total quittent un site non suspect, vers un site d’usage identique ou moins sensible.',
  'siteSoil.wallonia.notify':
    'Notifiez le mouvement par voie électronique avant qu’il commence. C’est à la personne qui décide de la destination et organise le transport de le faire.',
  'siteSoil.wallonia.answer':
    'Attendez le document de transport : dans les 24 heures pour une installation autorisée ou un centre d’enfouissement, sinon dans les deux jours. Sans réponse après un rappel, il est réputé refusé.',
  'siteSoil.wallonia.transport':
    'Chaque véhicule transporte le document de transport en deux exemplaires, avec les heures de départ et d’arrivée. Le transporteur en conserve un exemplaire signé pendant au moins cinq ans.',
  'siteSoil.wallonia.end':
    'Notifiez la fin du mouvement vers chaque destination dans les huit jours ouvrables.',
  'siteSoil.wallonia.pollution':
    'Si vous découvrez une pollution, avertissez aussitôt le maître d’ouvrage, l’exploitant ou le gardien du terrain. Le site est alors considéré comme suspect.',
  'siteSoil.wallonia.cost':
    'L’offre et la facture mentionnent le coût de la gestion des terres ; une copie des documents est jointe à la facture.',
  'siteSoil.wallonia.source':
    'Arrêté du Gouvernement wallon du 5 juillet 2018 relatif à la gestion et à la traçabilité des terres, texte mis à jour au 17 juin 2026, lu le 23 décembre 2026. Non validé par un spécialiste. Flie ne sait pas si un site est suspect, et ne notifie ni n’enregistre rien.',
  'siteSoil.brussels.title': 'Terres excavées (Bruxelles)',
  'siteSoil.brussels.scope':
    'Pour les terres utilisées dans ou sur le sol : pour remblayer, niveler, stabiliser ou rehausser un terrain, hors construction.',
  'siteSoil.brussels.free': 'Quand aucun rapport technique n’est requis',
  'siteSoil.brussels.small':
    'Au total, moins de 250 m³ sont excavés sur une parcelle qui ne figure pas à l’inventaire de l’état du sol, ou seulement en catégorie 1.',
  'siteSoil.brussels.outside':
    'Les terres viennent de l’extérieur de Bruxelles, font moins de 250 m³ au total et ne présentent aucun indice de pollution.',
  'siteSoil.brussels.report':
    'Avant l’utilisation des terres, un expert en pollution du sol établit un rapport technique. L’organisation de gestion des terres enregistrée dispose de 30 jours pour l’approuver ou demander des compléments.',
  'siteSoil.brussels.who':
    'Le rapport est à charge du premier détenteur des terres : le donneur d’ordre des travaux de terrassement ou, à défaut, l’entrepreneur qui en est responsable.',
  'siteSoil.brussels.registered':
    'Le donneur d’ordre du transport et le transporteur sont tous deux inscrits auprès d’une organisation de gestion des terres.',
  'siteSoil.brussels.declare':
    'Déclarez le transport avant qu’il commence, de même que la réutilisation sur la même parcelle. L’organisation répond dans les cinq jours ; attendez son autorisation.',
  'siteSoil.brussels.mix':
    'Ne mélangez pas des lots de qualité différente pour les rendre utilisables, et gardez-les séparés dans le camion.',
  'siteSoil.brussels.documents':
    'Le donneur d’ordre du transport remet les documents de traçabilité à l’organisation dans les cinq jours suivant chaque transport.',
  'siteSoil.brussels.receipt':
    'Là où les terres sont utilisées, l’utilisateur final ou son entrepreneur confirme dans les quinze jours les quantités reçues et leur usage.',
  'siteSoil.brussels.contract':
    'Les documents de marché ou contractuels contiennent des clauses garantissant ces règles.',
  'siteSoil.brussels.source':
    'Brudalex (arrêté du 1er décembre 2016), art. 4.9.1 à 4.9.14, en vigueur depuis le 1er août 2025, lus le 23 décembre 2026. L’échange électronique des documents devient obligatoire le 13 août 2027. Non validé par un spécialiste. Flie ne consulte pas l’inventaire de l’état du sol, et ne déclare ni n’enregistre rien.',
  'siteDossier.title': 'Documents au dossier',
  'siteDossier.hint':
    'Le bureau tient le dossier. Les références et les copies ne sont pas affichées ici. Demandez au bureau d’enregistrer ou de corriger un document.',
  'siteDossier.asOf': 'Validité le {date}.',
  'siteDossier.crew': 'Équipe',
  'siteDossier.employers': 'Employeurs',
  'siteDossier.noCrew': 'Personne n’est affecté à ce chantier.',
  'siteDossier.engagement': 'Employeur : {employer}. Occupé comme : {posting}.',
  'siteDossier.noEngagement': 'Aucune occupation renseignée.',
  'siteDossier.papersOf': 'Documents de {name}',
  'siteDossier.notRecorded': 'Non renseigné : {kinds}.',
  'siteDossier.askOffice':
    'Détaché en Belgique, mais sans {kinds} valable renseigné. Demandez au bureau avant le début du travail.',
  'siteDossier.noPapers': 'Aucun document renseigné.',
  'planSafety.title': 'Qualifications de sécurité',
  'planSafety.hint':
    'Travailleurs planifiés à qui il manque une qualification que votre entreprise exige ce jour-là sur ce chantier. Un avertissement ne bloque jamais le planning ni les heures prestées.',
  'planSafety.allClear':
    'Toutes les personnes planifiées cette semaine ont ce que votre entreprise exige sur leurs chantiers.',
  'planSafety.item': '{name} à {site} le {date}',
  'planSafety.itemDays': '{name} à {site} : {days} jours planifiés, du {from} au {to}',
  'planSafety.open': 'Enregistrez-la pour {name} dans le dossier',
  'planLending.title': "Vos travailleurs sur le projet d'une autre entreprise",
  'planLending.question': "{name} est-il mis à disposition d'une autre entreprise ?",
  'planLending.item':
    "Planifié à {site} le {date} ; la chaîne d'entreprises enregistrée pour son projet ne comprend pas votre entreprise.",
  'planLending.itemDays':
    "Planifié à {site} : {days} jours, du {from} au {to} ; la chaîne d'entreprises enregistrée pour son projet ne comprend pas votre entreprise.",
  'planLending.hint':
    "Mettre vos propres travailleurs à la disposition d'une autre entreprise demande l'autorisation préalable du fonctionnaire désigné par le Roi ou, dans deux cas limités, un avertissement de l'utilisateur au moins 24 heures à l'avance, et un écrit signé avant le début de la mise à disposition (loi du 24 juillet 1987, art. 32). Si votre entreprise travaille sur ce projet, ajoutez-la à la chaîne ; si le travailleur est mis à disposition, enregistrez une note de mise à disposition. Flie ne décide rien, ne déclare rien et ne bloque jamais le planning ; ceci n'a pas été vérifié par un spécialiste.",
  'planLending.sector':
    'Dans la construction (CP 124), la CCT sectorielle obligatoire du 12 juin 2014 ajoute des conditions. La mise à disposition n’est possible qu’entre entreprises de la CP 124 pour lesquelles aucune obligation de retenue ne s’applique, seulement pour un surcroît temporaire de travail ou une assistance technique, et pour trois mois au maximum. La demande passe par l’organisation patronale locale, sur le modèle de la CCT, que signent aussi le travailleur et la délégation syndicale de l’utilisateur (à défaut, les syndicats locaux). Elle ne commence qu’après l’autorisation de l’inspection du travail (art. 4 à 6 et 10 à 13). Demandez à l’inspection si l’avertissement de 24 heures suffit encore dans la construction. Le travailleur ne peut pas recevoir moins que ceux qui font le même travail chez l’utilisateur, et l’utilisateur répond aussi du salaire (loi, art. 32, § 4). Si les règles ne sont pas suivies, le travailleur peut être considéré comme engagé à durée indéterminée par l’utilisateur, et les deux entreprises répondent du salaire (loi, art. 31, § 3 et § 4).',
  'planLending.long':
    'C’est plus que trois mois, le maximum de la CCT de la construction du 12 juin 2014 (art. 6). Demandez à votre conseiller avant de continuer.',
  'planLending.answered': 'Répondu : une note de mise à disposition couvre chaque jour planifié.',
  'planLending.partly':
    '{open} des {days} jours planifiés ne sont pas couverts par une note de mise à disposition.',
  'planLending.record': 'Enregistrer une note de mise à disposition',
  'planLending.recordFor': 'Enregistrer une note de mise à disposition pour {name}',
  'planLending.change': 'Corriger',
  'planLending.changeFor': 'Corriger la note de mise à disposition de {name}',
  'planLending.remove': 'Supprimer',
  'planLending.removeFor': 'Supprimer la note de mise à disposition de {name}',
  'planLending.confirmRemove':
    "Supprimer cette note de mise à disposition ? Le journal d'audit garde la trace de son existence.",
  'planLending.borrower': 'Entreprise utilisatrice',
  'planLending.byNumber': "Une autre entreprise, par numéro d'entreprise",
  'planLending.companyNumber': "Numéro d'entreprise",
  'planLending.startsOn': 'Premier jour',
  'planLending.endsOn': 'Dernier jour',
  'planLending.referenceKind': 'Référence',
  'planLending.kind.none': 'Pas encore de référence',
  'planLending.kind.permission': 'Autorisation préalable',
  'planLending.kind.notice': "Avertissement de l'utilisateur",
  'planLending.reference': 'Numéro de référence',
  'planLending.save': 'Enregistrer la note',
  'planLending.saved': 'Note de mise à disposition enregistrée.',
  'planLending.removed': 'Note de mise à disposition supprimée.',
  'planLending.note': 'Mis à disposition de {company} du {from} au {to}.',
  'planLending.noteKind': '{kind}, sans référence.',
  'planLending.noteReference': '{kind} : {reference}.',
  'planLending.numbered': "numéro d'entreprise {number}",
  'planLending.notOwnEmployee':
    "Ce travailleur n'a pas d'engagement avec votre entreprise le premier jour ; l'entreprise ne peut donc pas le mettre à disposition.",
  'planLending.ownCompany': 'Choisissez une autre entreprise que la vôtre.',
  'planLending.tooMany':
    'Ce travailleur a déjà 100 notes de mise à disposition. Supprimez-en d’anciennes d’abord.',
  'planLending.noteHint':
    "Une note de mise à disposition enregistre l'entreprise utilisatrice, le premier et le dernier jour et, si vous l'avez, la référence de l'autorisation préalable du fonctionnaire ou de l'avertissement de l'utilisateur (art. 32, § 1). Elle répond à cette question pour les jours qu'elle couvre. Flie ne vérifie aucune autorisation et ne garde aucune copie de l'écrit demandé par l'art. 32, § 2. Seuls les administrateurs voient ces notes ; le travailleur les retrouve dans l'export de ses données personnelles.",
  'planLending.openChain': 'Ouvrir les chaînes des projets dans Chantiers',
  'planInstructions.title': 'Travailleurs d’une autre entreprise dans ce planning',
  'planInstructions.item':
    '{site} : {employer}, travailleurs planifiés : {count}, du {from} au {to}.',
  'planInstructions.rule':
    'Aucun contrat des chaînes de projet de ces chantiers auquel votre entreprise est partie n’indique qu’il détermine les instructions que vous pouvez donner à ces travailleurs. Un planning peut être une telle instruction. Les instructions aux travailleurs d’un autre employeur ne sont permises que si un contrat écrit entre les deux entreprises les détermine expressément et en détail ; les obligations en matière de bien-être au travail, comme les consignes de sécurité, sont exceptées (loi du 24 juillet 1987, art. 31). Vous pouvez enregistrer la clause dans la chaîne du projet. Vous pouvez quand même publier le planning ; Flie ne décide rien, et ceci n’a pas été vérifié par un spécialiste.',
  'mySafety.title': 'Mes qualifications de sécurité',
  'mySafety.hint':
    'Telles que votre entreprise les a enregistrées. Demandez au bureau si quelque chose est faux ou manque.',
  'overview.dossier':
    'Dossier : {ending} documents expirent dans les 30 jours (permis de travail : 120) et {ended} ont expiré.',
  'overview.dossierLink': 'Ouvrir le dossier',
  'ready.title': 'Prêt à commencer',
  'ready.hint':
    'Qui et quoi est planifié, et ce qui n’est pas prêt : les lacunes dans ce qui est renseigné dans Flie, et les questions que Flie ne peut pas trancher parce que la loi correspondante n’est pas enregistrée.',
  'ready.day': 'Jour à vérifier',
  'ready.today': 'Aujourd’hui',
  'ready.tomorrow': 'Demain',
  'ready.summary': '{date} : {gaps} lacunes et {unknowns} questions ouvertes.',
  'ready.unpublished':
    'Le planning a des modifications non publiées ; cette vérification lit le brouillon.',
  'ready.nothingPlanned': 'Personne n’est planifié ce jour-là.',
  'ready.gap': 'Lacune',
  'ready.unknown': 'Non tranché',
  'ready.next': 'Étape suivante : {action}.',
  'ready.readyWorkers': 'Prêts : {names}.',
  'ready.readySites': 'Chantiers prêts : {names}.',
  'startNotices.title': 'Avis avant le début d’un chantier',
  'startNotices.hint':
    'Pour les chantiers dont le premier jour planifié tombe dans les 60 jours. Le dernier jour est compté en jours calendrier à rebours de ce premier jour du planning, et bouge donc avec lui. Non compté ici : à Bruxelles, le titulaire d’une autorisation d’exécution de chantier en voirie annonce le début, ou l’abandon du chantier, au moins cinq jours ouvrables avant (ordonnance du 3 mai 2018, art. 56). Flie n’envoie rien et ne décide pas si l’avis s’applique à vos travaux. Non validé par un spécialiste.',
  'startNotices.due': 'Au plus tard le {date}',
  'startNotices.late': 'Devait être fait le {date} au plus tard',
  'startNotices.doneOn': 'Fait le {date}',
  'startNotices.done': 'Fait aujourd’hui',
  'startNotices.rule.gipod-entered':
    'encodez les travaux dans GIPOD, pour « {permit} ». Début prévu le {start}. Quatre semaines avant, pour des travaux de plus d’un jour qui occupent une bande de circulation ou ferment une rue, ou qui ouvrent plus de 3 m² ou 10 mètres de voirie (arrêté du 9 décembre 2016, art. 3/1 et 3/4). Les plus grands travaux : deux mois avant, ou six si d’autres conduites doivent peut-être être déplacées. Terrassements plus petits : le jour ouvrable précédent ; les urgents ont leurs propres délais. Pour des travaux de plus de 50 m², aussi une demande de projet 60 jours avant, sauf si une réunion de coordination a eu lieu six mois avant (décret GIPOD, art. 11/1).',
  'startNotices.rule.brussels-notice':
    'affichez l’avis sur le chantier, si « {permit} » est un permis d’urbanisme. Début prévu le {start}. Au moins huit jours avant l’ouverture du chantier (arrêté du 8 septembre 2011, art. 4).',
  'startNotices.rule.brussels-letter':
    'envoyez la lettre de début par recommandé, si « {permit} » est un permis d’urbanisme. Début prévu le {start}. Au moins huit jours avant (CoBAT, art. 194/2).',
  'startNotices.rule.wallonia-letter':
    'le titulaire du permis avertit le collège communal et le fonctionnaire délégué du début, si « {permit} » est un permis d’urbanisme. Début prévu le {start}. Quinze jours avant (CoDT, art. D.IV.71). Pour une construction nouvelle ou une emprise au sol plus grande, le collège communal valide aussi l’implantation indiquée sur place, avant le jour du début (art. D.IV.72) ; en Communauté germanophone, la commune l’indique elle-même.',
  'startNotices.rule.wallonia-notice':
    'affichez l’avis sur le chantier, si « {permit} » est un permis d’urbanisme. Début prévu le {start}. Avant l’ouverture du chantier (CoDT, art. D.IV.70).',
  'ready.noClaim':
    'Flie vérifie uniquement ce qui est renseigné ici. Il ne vérifie rien auprès d’un service public et ne dit jamais qu’une déclaration, une déclaration Limosa ou une Dimona existe. La nécessité d’une déclaration de travaux figure sur la page Obligations ; ce contrôle ne la liste pas encore.',
  'ready.openSite': 'Ouvrir le chantier',
  'ready.openAsbestos': 'Ouvrir la question sur l’amiante',
  'ready.code.asbestos-open':
    'Personne n’a enregistré ce que l’on sait de l’amiante pour ce travail sur {site}. Avant un entretien, une réparation, un enlèvement ou une démolition, l’entrepreneur doit prendre les mesures nécessaires pour identifier les matériaux suspects (code du bien-être au travail, art. VI.3-10, § 1). Non validé par un spécialiste.',
  'ready.code.asbestos-doubt':
    'Pour ce travail sur {site}, l’amiante est enregistré comme en doute. Au moindre doute, un matériau suspect est traité comme de l’amiante (code du bien-être au travail, art. VI.3-10, § 1). Non validé par un spécialiste.',
  'ready.openGroundWorks': 'Ouvrir les terrassements',
  'ready.code.ground-plans-missing':
    'Terrassements prévus sur {site}, aucun plan enregistré comme reçu. En Flandre, les terrassements ne peuvent commencer qu’après la réception des plans KLIP (décret KLIP, art. 11, § 2, en vigueur au moins depuis le 1er janvier 2016). Les travaux manuels et la force majeure ne demandent pas de demande de plans (art. 8) ; Flie n’en décide pas. Non validé par un spécialiste.',
  'ready.code.ground-region-unknown':
    'Terrassements prévus sur {site} ; la région du chantier n’est pas enregistrée. En Flandre, les terrassements ne commencent qu’après la réception des plans KLIP (décret KLIP, art. 11, § 2). Non validé par un spécialiste.',
  'ready.code.pipeline-steps':
    'Travaux près d’une canalisation de transport sur {site}, prévus le {date}. Non enregistré : {steps}.',
  'ready.pipeline.answers': 'les réponses de tous les transporteurs',
  'ready.pipeline.confirmation': 'la confirmation du début par téléphone',
  'ready.pipeline.findings': 'le document de constatation signé',
  'ready.pipeline.by': 'Téléphonez aux transporteurs au plus tard le {date}.',
  'ready.pipeline.source':
    'Arrêté royal du 21 septembre 1988, art. 4 et 5. Les réparations urgentes et les travaux pour un transporteur ou un gestionnaire de réseau suivent d’autres étapes ; Flie ne décide pas lesquelles. Non validé par un spécialiste.',
  'ready.code.fire-permission-missing':
    'Travail pouvant causer un incendie dans l’entreprise d’un client à {site} : le permis de feu n’est pas enregistré. Le client veut-il d’abord en donner un ?',
  'ready.code.fire-permission-ended':
    'Travail pouvant causer un incendie dans l’entreprise d’un client à {site} : le permis de feu enregistré était valable jusqu’au {date}. Y en a-t-il un nouveau ?',
  'ready.code.fire-permission-early':
    'Travail pouvant causer un incendie dans l’entreprise d’un client à {site} : le permis de feu enregistré n’est pas encore valable ce jour-là. Le jour est-il correct ?',
  'ready.code.fire-employer-unknown':
    'Travail pouvant causer un incendie dans l’entreprise d’un client à {site} : aucun permis de feu n’est enregistré, ni si le client y occupe des travailleurs. Demandez au client.',
  'ready.fire.source':
    'Code du bien-être au travail, art. III.3-28. Le client décide si c’est nécessaire ; Flie ne bloque pas le travail prévu. Non validé par un spécialiste.',
  'ready.openFire': 'Ouvrir le permis de feu',
  'ready.openWorkers': 'Ouvrir Ouvriers',
  'ready.openDossier': 'Ouvrir le dossier',
  // A supervisor's check and the Overview's count (BC11, ADR 0032 amendment).
  'ready.published':
    "Cette vérification lit le planning publié, pour les chantiers dont vous êtes chef d'équipe ce jour-là.",
  'ready.askOffice':
    'Le bureau enregistre les engagements et le dossier : demandez-lui de combler une lacune concernant une personne.',
  'ready.overview': 'Pas encore prêt à commencer :',
  'ready.overviewToday': "Aujourd'hui : {gaps} lacunes et {unknowns} questions ouvertes",
  'ready.overviewTomorrow': 'Demain : {gaps} lacunes et {unknowns} questions ouvertes',
  'ready.code.no-engagement':
    'aucun engagement ce jour-là, ou désactivé. Prolongez l’engagement ou déplacez le service.',
  'ready.code.posting-unknown':
    'la façon dont cette personne est occupée n’est pas renseignée. Renseignez-la dans le dossier.',
  'ready.code.posted-without':
    'détaché en Belgique, sans {kinds} valable renseigné. Demandez à votre conseiller s’il en faut un, et renseignez la référence dans le dossier.',
  // A posted worker without a current Limosa reference (ADR 0032 amendment of 5 December 2026).
  'ready.code.chain-check':
    'pour votre sous-traitant direct « {name} », aucun jour n’est renseigné pour {parts}. Demandez-le avant le début du travail et indiquez le jour dans la chaîne du projet (loi du 30 avril 1999, art. 12/4 flamand, § 1 ; arrêté du Gouvernement flamand du 7 décembre 2018, art. 79/1 à 79/3). Conseil uniquement, non validé par un spécialiste.',
  'ready.chain.statement': 'sa déclaration écrite',
  'ready.chain.documents': 'ses documents sur les travailleurs de pays hors UE',
  'ready.openChain': 'Ouvrir la chaîne sous Chantiers',
  'ready.code.limosa-missing':
    'détaché en Belgique, sans déclaration Limosa valable renseignée. Demandez le récépissé Limosa de cette personne, le document L-1, avant le premier jour, et renseignez sa référence dans le dossier. Si aucun n’est présenté avant le début du travail, votre entreprise déclare elle-même les données d’identification de cette personne : sur le portail de la sécurité sociale, rubrique Limosa, la déclaration que les instructions de l’ONSS appellent « ontbreken van formulier L-1 » (absence du formulaire L-1).',
  'ready.code.limosa-own':
    'renseigné comme détaché en Belgique avec votre entreprise comme employeur, sans déclaration Limosa valable. Selon l’ONSS, Limosa concerne en principe les travailleurs qui ne sont pas assujettis à la sécurité sociale belge ; la loi vise une personne qui travaille habituellement dans un autre pays ou y a été recrutée. Vérifiez d’abord que cette personne est vraiment détachée en Belgique ; si c’est le cas, faites la déclaration Limosa avant le début du travail, et renseignez sa référence dans le dossier.',
  'ready.limosa.today':
    'La déclaration était due avant le début du travail. Si le travail a déjà commencé sans récépissé, faites-la immédiatement.',
  'ready.limosa.notes': 'À propos de Limosa :',
  'ready.limosa.employee':
    'Pour un salarié, cela vaut aussi pour les travailleurs des sous-traitants plus loin dans la chaîne. Votre déclaration ne remplace pas celle de l’employeur.',
  'ready.limosa.selfEmployed':
    'Un indépendant, ou son mandataire, fait la déclaration. La construction et le nettoyage sont des secteurs à risque, donc la même chose s’applique, auprès de l’INASTI au lieu de l’ONSS. Pour d’autres travaux, Limosa peut ne pas s’appliquer : vérifiez avant de vous y fier.',
  'ready.limosa.exemptions':
    'La dispense de 8 jours pour l’installation de biens livrés ne couvre pas les travaux de construction. Les autres dispenses sont étroites, par exemple un technicien d’un fournisseur étranger qui fait une réparation urgente sur une machine livrée par ce fournisseur, avec un séjour d’au plus 5 jours par mois civil : vérifiez les conditions, puis indiquez l’engagement comme dispensé dans le dossier.',
  'ready.code.qualification-ended':
    'la qualification {label} a expiré le {date}. Renseignez la nouvelle, ou vérifiez avec le travailleur.',
  'ready.code.safety-missing':
    'n’a pas ce que votre entreprise exige à {site} : {lacks}. Enregistrez-le dans le dossier, ou planifiez quelqu’un d’autre.',
  'ready.code.site-closed':
    'ce chantier n’est pas ouvert au travail. Déplacez le service ou rouvrez le chantier.',
  'ready.code.no-declaration':
    'aucune déclaration de travaux renseignée pour ce jour, donc ses obligations ne peuvent pas être tranchées. Renseignez la déclaration sur la page du chantier.',
  'ready.code.no-ciao-link':
    'l’enregistrement CIaO est obligatoire ici et le chantier n’a pas de lien d’enregistrement officiel. Ajoutez le lien sur la page du chantier.',
  // Site permits (BC16, ADR 0036).
  'sitePermits.title': 'Autorisations',
  'sitePermits.hint':
    'Autorisations délivrées pour ce chantier par une commune ou un gestionnaire de voirie, par exemple pour occuper la voie publique avec un conteneur, un échafaudage ou une grue. Flie garde la référence et les dates, et l’autorisation en PDF si vous l’ajoutez. Il ne demande aucune autorisation.',
  'sitePermits.none': 'Aucune autorisation renseignée pour ce chantier.',
  'sitePermits.kind.container': 'Conteneur sur la voie publique',
  'sitePermits.kind.scaffold': 'Échafaudage sur la voie publique',
  'sitePermits.kind.crane': 'Grue ou élévateur sur la voie publique',
  'sitePermits.kind.parking-ban': 'Interdiction de stationner',
  'sitePermits.kind.road-closure': 'Fermeture de voirie',
  'sitePermits.kind.signalling': 'Autorisation de signalisation',
  'sitePermits.kind.other': 'Autre autorisation',
  'sitePermits.state.not-yet': 'Pas encore valable',
  'sitePermits.state.valid': 'Valable',
  'sitePermits.state.ending': 'Expire bientôt',
  'sitePermits.state.ended': 'Expirée',
  'sitePermits.issuedBy': 'Délivrée par {authority}',
  'sitePermits.referenceShown': 'référence {reference}',
  'sitePermits.kindField': 'Type d’autorisation',
  'sitePermits.label': 'Nom de l’autorisation',
  'sitePermits.authority': 'Délivrée par (facultatif)',
  'sitePermits.authorityHint': 'La commune ou le gestionnaire de voirie, comme sur l’autorisation.',
  'sitePermits.reference': 'Référence',
  'sitePermits.validFrom': 'Premier jour',
  'sitePermits.validUntil': 'Dernier jour',
  'sitePermits.conditions': 'Conditions',
  'sitePermits.conditionsHint':
    'Horaires, signalisation ou autres conditions de l’autorisation, telles que l’équipe doit les connaître.',
  'sitePermits.add': 'Renseigner une autorisation',
  'sitePermits.save': 'Enregistrer l’autorisation',
  'sitePermits.saved': 'Autorisation renseignée.',
  'sitePermits.extend': 'Prolonger',
  'sitePermits.extendOne': 'Prolonger « {name} »',
  'sitePermits.extendLabel': 'Nouveau dernier jour de « {name} »',
  'sitePermits.extendSave': 'Enregistrer le nouveau dernier jour',
  'sitePermits.extended': 'Dernier jour modifié.',
  'sitePermits.remove': 'Supprimer',
  'sitePermits.removeOne': 'Supprimer « {name} »',
  'sitePermits.confirmRemove':
    'Supprimer « {name} » ? Ne supprimez qu’une autorisation renseignée par erreur ; prolongez celle qui a été renouvelée. Son PDF est supprimé aussi.',
  'sitePermits.removed': 'Autorisation supprimée.',
  'sitePermits.siteArchived':
    'Ce chantier est archivé : aucune autorisation ne peut y être renseignée.',
  'sitePermits.tooMany':
    'Ce chantier a déjà 50 autorisations renseignées. Supprimez d’abord les anciennes.',
  'sitePermits.endBeforeStart': 'Le dernier jour ne peut pas précéder le premier jour.',
  'sitePermits.reminder': 'Autorisations qui expirent dans les {days} jours : {count}.',
  'sitePermits.reminderItem': '« {name} » sur {site} expire le {date}.',
  'sitePermits.gapsTitle': 'Postes après la fin d’une autorisation',
  'sitePermits.gap':
    '{site} : l’autorisation « {name} » renseignée pour ce chantier a expiré le {date}, et des postes sont planifiés le {dates} sans autorisation ultérieure de ce type renseignée. Prolongez l’autorisation sur la page du chantier, ou déplacez les postes.',
  'sitePermits.gapsHint':
    'Calculé à partir des autorisations renseignées dans Flie pour la semaine affichée. Flie ne décide pas si un chantier a besoin d’une autorisation.',
  'sitePermits.openSite': 'Ouvrir le chantier',
  'sitePermits.settingsTitle': 'Rappels d’autorisations',
  'sitePermits.settingsHint':
    'Combien de jours avant le dernier jour d’une autorisation ou d’un document de véhicule la Vue d’ensemble le rappelle au bureau.',
  // A vehicle's papers (BC45, ADR 0049).
  'vehiclePapers.summary': 'Documents : {status}',
  'vehiclePapers.noCertificate': 'aucun certificat de contrôle technique enregistré',
  'vehiclePapers.certificateUntil': 'certificat de contrôle technique jusqu’au {date}',
  'vehiclePapers.certificateEnded': 'certificat de contrôle technique expiré le {date}',
  'vehiclePapers.hint':
    'Saisissez les dates imprimées sur les documents. Flie garde une référence et des dates, jamais une copie, et ne calcule aucun délai de contrôle ni aucune validité : les régions ont modifié les règles et les textes lus mélangent leurs versions. La Vue d’ensemble vous le rappelle avant qu’un document expire et le Planning signale un véhicule planifié après l’expiration de son certificat ; rien ne bloque un trajet. Non vérifié par un spécialiste.',
  'vehiclePapers.kind': 'Document',
  'vehiclePapers.kind.inspection-certificate': 'Certificat de contrôle technique',
  'vehiclePapers.kind.exceptional-transport': 'Autorisation de transport exceptionnel',
  'vehiclePapers.withCategory': '{kind}, catégorie {category}',
  'vehiclePapers.validUntil': 'Valable jusqu’au',
  'vehiclePapers.reference': 'Référence (facultatif)',
  'vehiclePapers.category': 'Catégorie (facultatif)',
  'vehiclePapers.noCategory': 'Non indiquée',
  'vehiclePapers.categoryOption': 'Catégorie {category}',
  'vehiclePapers.categoryHint':
    'Telle que l’autorisation l’indique. Flie ne déduit aucune validité de la catégorie : saisissez la date de fin imprimée sur l’autorisation.',
  // The Walloon on-board line (ADR 0049 amendment of 7 December 2026).
  'vehiclePapers.onBoardHint':
    'L’autorisation et ses annexes éventuelles doivent être à bord du véhicule exceptionnel, ou à bord du véhicule accompagnateur du coordinateur de la circulation s’il y en a un. En Flandre, ce doit être l’original (arrêté royal du 2 juin 2010, art. 36) ; en Wallonie, le décret du 4 avril 2019 s’applique (art. 8, § 2). Pour Bruxelles, demandez à l’autorité qui a délivré l’autorisation. Flie ne le vérifie pas. Non vérifié par un spécialiste.',
  'vehiclePapers.regionalPages': 'Pages officielles des Régions sur ce document :',
  'vehiclePapers.item': '{name}, jusqu’au {date}',
  'vehiclePapers.itemRef': '{name} {reference}, jusqu’au {date}',
  'vehiclePapers.state.valid': 'Valable',
  'vehiclePapers.state.ending': 'Expire bientôt',
  'vehiclePapers.state.ended': 'Expiré',
  'vehiclePapers.add': 'Enregistrer le document',
  'vehiclePapers.addFor': 'Enregistrer un document pour {vehicle}',
  'vehiclePapers.save': 'Enregistrer le document',
  'vehiclePapers.saveFor': 'Enregistrer le document de {vehicle}',
  'vehiclePapers.change': 'Modifier',
  'vehiclePapers.changeFor': 'Modifier {name} de {vehicle}',
  'vehiclePapers.remove': 'Supprimer',
  'vehiclePapers.removeFor': 'Supprimer {name} de {vehicle}',
  'vehiclePapers.confirmRemove':
    'Supprimer « {name} » ? À faire seulement pour un document enregistré par erreur.',
  'vehiclePapers.saved': 'Document enregistré.',
  'vehiclePapers.removed': 'Document supprimé.',
  'vehiclePapers.archived': 'Ce véhicule est archivé ; n’y enregistrez pas de nouveau document.',
  'vehiclePapers.tooMany':
    'Ce véhicule a déjà 50 documents enregistrés. Supprimez d’abord les anciens.',
  'vehiclePapers.reminder': 'Documents de véhicules qui expirent dans les {days} jours : {count}.',
  'vehiclePapers.reminderItem': '{name} de {vehicle} expire le {date}.',
  'vehiclePapers.derogation': 'Dérogation ou autorisation pour la zone de basses émissions {zone}',
  'vehiclePapers.openVehicles': 'Ouvrir Véhicules',
  'vehiclePapers.notesTitle':
    'Véhicules planifiés après l’expiration de leur certificat de contrôle',
  'vehiclePapers.note':
    '{vehicle} : certificat de contrôle technique expiré le {date}, et le véhicule est planifié le {dates} avec {names}. Enregistrez le nouveau certificat dans Véhicules, ou planifiez un autre véhicule.',
  'vehiclePapers.notesHint':
    'Calculé à partir des dates de fin saisies dans Véhicules, pour la semaine affichée. Simple conseil : le planning est tout de même publié et aucun trajet n’est bloqué.',
  'sitePermits.reminderDays': 'Jours avant le dernier jour',
  'sitePermits.settingsSaved': 'Rappel enregistré.',
  // Permit reminders by e-mail (BC16, ADR 0052).
  'permitReminders.title': 'Rappels par e-mail',
  'permitReminders.linkHint':
    'un e-mail au bureau avant la fin d’une autorisation ou d’un document de véhicule',
  'permitReminders.back': 'Paramètres',
  'permitReminders.intro':
    'Chaque nuit, Flie peut écrire à la boîte de l’entreprise, l’adresse d’où votre installation envoie les e-mails, une seule fois pour chaque autorisation ou document de véhicule dont le dernier jour tombe dans le délai de rappel sans document ultérieur du même type enregistré. Simple conseil : il reprend ce que le bureau a enregistré.',
  'permitReminders.settingTitle': 'Écrire au bureau',
  'permitReminders.enable': 'Écrire au bureau avant la fin d’une autorisation',
  'permitReminders.enableHint':
    'Une fois par autorisation et par dernier jour, au plus {days} jours à l’avance, comme réglé dans Paramètres. Une autorisation prolongée donne un nouveau rappel.',
  'permitReminders.enablePapers': 'Écrire au bureau avant la fin d’un document de véhicule',
  'permitReminders.enablePapersHint':
    'Un certificat de contrôle technique ou une autorisation de transport exceptionnel d’un véhicule actif, une fois par document et par dernier jour, au plus {days} jours à l’avance. L’e-mail nomme le véhicule, le document et son dernier jour ; jamais la plaque ni qui le conduit.',
  'permitReminders.papersLogTitle': 'Rappels de documents de véhicule envoyés',
  'permitReminders.papersAdvice':
    'Flie reprend la date recopiée du document : il ne calcule aucun délai de contrôle ni aucune validité, et ne bloque aucun trajet.',
  'permitReminders.mail.configured':
    'Un fournisseur d’e-mail est configuré : les rappels vont à l’adresse d’où votre installation envoie.',
  'permitReminders.mail.notConfigured':
    'Aucun fournisseur d’e-mail n’est configuré pour cette installation : rien n’est envoyé. La Vue d’ensemble liste toujours les autorisations qui se terminent bientôt. La personne qui gère l’installation peut en configurer un (guide d’installation, fournisseur d’e-mail).',
  'permitReminders.mail.demo':
    'Ceci est une démo : elle n’envoie jamais d’e-mail. La liste ci-dessous est inventée.',
  'permitReminders.saved': 'Rappels par e-mail enregistrés.',
  'permitReminders.logTitle': 'Rappels d’autorisations envoyés',
  'permitReminders.none': 'Aucun rappel n’a été envoyé.',
  'permitReminders.sent': 'Envoyé le {when}.',
  'permitReminders.pending': 'En cours d’envoi.',
  'permitReminders.failed':
    'Non envoyé le {when} : {reason} Flie réessaie la nuit suivante jusqu’à ce que le dernier jour soit passé.',
  'permitReminders.failure.unauthorized': 'le fournisseur d’e-mail a refusé la clé.',
  'permitReminders.failure.rejected': 'le fournisseur d’e-mail a refusé le message.',
  'permitReminders.failure.rate-limited': 'la limite du fournisseur d’e-mail était atteinte.',
  'permitReminders.failure.unavailable': 'le fournisseur d’e-mail était injoignable.',
  'permitReminders.advice':
    'Flie ne sait pas si une autorisation est nécessaire, ni si elle est encore valable auprès de l’autorité. Rien ici n’empêche la planification ou le travail.',
  'permitReminders.linkOn': 'e-mail activé',
  'permitReminders.linkOff': 'e-mail désactivé',
  // Les dates de suivi du bureau et la vue de l’équipe sur Aujourd’hui (modification de l’ADR 0036, 5 décembre 2026).
  'sitePermits.officeDates': 'Dates pour votre propre suivi (facultatif)',
  'sitePermits.officeDatesHint':
    'Utile pour un permis d’urbanisme ou d’environnement, renseigné comme autre autorisation. Les explications ci-dessous sont une lecture par IA des textes régionaux, pas un avis juridique. Flie ne calcule aucun délai à partir de ces dates, ne dit jamais qu’un permis peut être utilisé, et une date vide ne donne aucun avertissement.',
  'sitePermits.noticePostedOn': 'Avis affiché le',
  'sitePermits.noticePostedHint':
    'Bruxelles : sur le chantier au moins huit jours avant l’ouverture du chantier et pendant toute la durée des travaux (arrêté du Gouvernement du 8 septembre 2011, art. 4). Wallonie : sur le chantier avant l’ouverture du chantier et pendant toute sa durée. Flandre : dans les dix jours de la réception de la décision, pendant trente jours, et la date est encodée dans l’omgevingsloket ; le permis ne peut normalement être utilisé qu’après trente-cinq jours à compter du premier jour d’affichage sans notification d’un recours suspensif. Gardez une photo datée de l’affiche.',
  'sitePermits.startLetterSentOn': 'Lettre de début envoyée le',
  'sitePermits.startLetterHint':
    'Bruxelles : au moins huit jours avant le début, par lettre recommandée. Wallonie : quinze jours avant le début. Flandre : rien trouvé dans les textes lus.',
  'sitePermits.mustStartBy': 'Commencer au plus tard le',
  'sitePermits.mustStartHint':
    'Flandre : le permis est périmé si les travaux ne commencent pas dans les deux ans du permis définitif, sont interrompus plus de trois années consécutives, ou si le bâtiment n’est pas clos au vent dans les cinq ans. Bruxelles : sans début significatif (le gros œuvre, pour des constructions) dans les trois ans de la notification, ou en cas d’interruption des travaux pendant plus d’un an. Wallonie : pour ce qui n’est pas achevé dans les cinq ans de l’envoi du permis. Des prorogations existent ; saisissez le jour vous-même.',
  'sitePermits.noticePostedShown': 'avis affiché le {date}',
  'sitePermits.startLetterShown': 'lettre de début envoyée le {date}',
  'sitePermits.mustStartShown': 'commencer au plus tard le {date}',
  'sitePermits.gipodReference': 'Référence GIPOD',
  'sitePermits.gipodReferenceHint':
    'Flandre : le numéro que GIPOD a donné aux travaux ou à l’occupation de la voie publique. Flie ne demande rien à GIPOD.',
  'sitePermits.gipodRequestedOn': 'Demande de projet introduite dans GIPOD le',
  'sitePermits.gipodRequestedHint':
    'Flandre, depuis le 23 juillet 2026 : pour des travaux de plus de 50 m², au plus tard soixante jours avant le début prévu, sauf si une réunion de coordination a eu lieu au plus tard six mois avant le début (décret GIPOD du 4 avril 2014, art. 11/1).',
  'sitePermits.gipodEnteredOn': 'Introduit dans GIPOD le',
  'sitePermits.gipodEnteredHint':
    'Flandre : les travaux de plus d’un jour qui demandent une autorisation de signalisation et occupent une bande de circulation, modifient un sens unique, ferment une rue ou créent une déviation, au plus tard quatre semaines avant le début prévu. Terrassements sur la voie publique : quatre semaines avant si plus de 3 m² ou 10 mètres sont ouverts ou forés, le jour ouvrable précédent pour les plus petits, deux ou six mois avant pour les plus grands (catégorie 1), et au plus tard le premier jour ouvrable après le début s’ils sont urgents (arrêté du 9 décembre 2016, art. 3/1, 3/4 et 3/7). Depuis le 23 juillet 2026, les travaux de plus de 50 m² sur une infrastructure physique y sont aussi introduits (décret GIPOD, art. 9, § 1/1). C’est la personne qui fait exécuter les travaux qui les introduit, ou une personne qu’elle désigne.',
  'sitePermits.gipodReferenceShown': 'GIPOD {reference}',
  'sitePermits.gipodRequestedShown': 'demande de projet introduite dans GIPOD le {date}',
  'sitePermits.gipodEnteredShown': 'introduit dans GIPOD le {date}',
  'sitePermits.editDates': 'Dates de suivi',
  'sitePermits.editDatesOne': 'Dates de suivi de « {name} »',
  'sitePermits.saveDates': 'Enregistrer les dates',
  'sitePermits.datesSaved': 'Dates enregistrées.',
  'sitePermits.signalling.flanders-brussels-until':
    'Flandre et Bruxelles, jusqu’au 31 mai 2027 : celui qui exécute les travaux les signale. Les signaux de priorité, d’interdiction, d’obligation et de stationnement et les marquages temporaires demandent une autorisation du bourgmestre ou de son délégué, ou pour une autoroute du ministre ou de son délégué. Gardez-la sur le chantier et montrez-la à chaque demande de l’autorité compétente, et retirez les signaux à la fin des travaux (Code de la route du 1er décembre 1975, art. 78 ; arrêté ministériel du 7 mai 1999, art. 1.2.1).',
  'sitePermits.signalling.flanders-from':
    'Flandre, à partir du 1er juin 2027 : celui qui exécute les travaux les signale. Les signaux de priorité, d’interdiction, d’obligation et de stationnement et les marquages temporaires demandent une autorisation du bourgmestre ou de son délégué, ou pour une autoroute du ministre flamand ou de son délégué. L’autorisation fixe les signaux utilisés ; retirez-les dès la fin des travaux (règlement flamand de la circulation du 19 juillet 2024, art. 55). La règle de l’arrêté ministériel de 1999 de garder l’autorisation sur le chantier et de la montrer sur demande n’est pas enregistrée comme abrogée pour la Flandre dans les versions lues ; continuez à le faire.',
  'sitePermits.signalling.brussels-from':
    'Bruxelles, à partir du 1er juin 2027 : règle non enregistrée. Le code bruxellois qui remplace le Code de la route de 1975 n’a pas d’article sur la signalisation des travaux dans la version lue. La règle de l’arrêté ministériel de 1999 de garder l’autorisation sur le chantier et de la montrer sur demande n’est pas enregistrée comme abrogée pour Bruxelles dans les versions lues ; continuez à le faire.',
  'sitePermits.signalling.wallonia':
    'Wallonie : montrez l’autorisation à chaque demande de l’autorité compétente, et contrôlez la signalisation chaque jour et après des intempéries qui peuvent la perturber, comme une tempête ou la neige (arrêté du Gouvernement wallon du 16 décembre 2020, art. 2 et 4).',
  'sitePermits.signalling.wallonia-from':
    'Wallonie, à partir du 1er juin 2027 : l’arrêté de 2020 n’est pas enregistré comme abrogé dans les versions lues ; ses règles de présentation sur demande et de contrôle quotidien continuent.',
  'sitePermits.signalling.about':
    'Une lecture par IA des textes régionaux, pas un avis juridique. Cet enregistrement n’est pas l’autorisation elle-même.',
  'crewPermits.title': 'Autorisations pour ce chantier',
  'crewPermits.signs':
    'Signalisation, jusqu’au 31 mai 2027 : gardez l’autorisation sur le lieu des travaux et montrez-la à toute demande d’une autorité. Le travail ne commence qu’une fois les panneaux en place, et ils sont retirés dès qu’il est terminé (arrêté ministériel du 7 mai 1999, art. 1.2.1, 1.2.2 et 1.5.1 ; code de la route, art. 78). Non validé par un spécialiste.',
  'crewPermits.container':
    'Conteneur sur la voie publique : bandes rouges et blanches à l’avant et à l’arrière, un panneau D1 avec un feu clignotant jaune-orange du côté où passe la circulation, et le nom et le numéro de téléphone du responsable de la signalisation (même arrêté, art. 8).',
  'crewPermits.notThePermit':
    'Recopiées par le bureau pour que vous connaissiez les conditions. Cet écran n’est ni l’autorisation, ni son dossier, ni une copie certifiée conforme ; demandez l’autorisation elle-même au bureau.',
  'crewPermits.note':
    'Pour un permis d’urbanisme : à Bruxelles et en Wallonie, le permis et tout son dossier, ou une copie certifiée conforme, doivent se trouver sur le lieu des travaux. Un permis bruxellois de chantier sur la voie publique est présenté sur demande avec ses modifications, ses conditions particulières et l’avis de démarrage. Pour la Flandre, aucune obligation de ce type n’a été trouvée dans les textes lus ; les conditions du permis ou d’autres règles peuvent tout de même l’exiger.',
  'ready.code.permit-ended':
    'l’autorisation « {name} » renseignée pour ce chantier a expiré le {date} et aucune autorisation ultérieure n’est renseignée. Prolongez l’autorisation sur la page du chantier, ou déplacez le poste.',
  // Sites outside Belgium (BC28, ADR 0048).
  'ready.code.a1-abroad':
    'planifié sur un chantier hors de Belgique ({country}), sans certificat A1 délivré par la Belgique renseigné comme valable ce jour-là. Demandez à votre secrétariat social ou à votre conseiller s’il en faut un, et renseignez-le dans le dossier avec la Belgique comme pays de délivrance.',
  'ready.code.welcome-missing':
    'nouveau travailleur : accueil non enregistré. Indiquez ci-dessous qui l’accompagne et que les informations et instructions ont été données. Le planning et l’enregistrement du temps continuent sans cela.',
  'ready.code.sheet-unknown':
    'intérimaire : aucune fiche de poste de travail renseignée, et l’application de la surveillance de santé au poste n’est pas renseignée. L’utilisateur établit une fiche pour l’intérimaire occupé à un poste ou une fonction soumis à une surveillance de santé obligatoire (code, art. X.2-3, § 2) ; les postes concernés découlent de votre analyse des risques. Demandez à l’agence ou à votre conseiller en prévention, puis renseignez la fiche ci-dessous ; Flie ne le décide pas.',
  'ready.code.sheet-due':
    'intérimaire : la surveillance de santé s’applique au poste et aucun numéro de fiche de poste de travail n’est enregistré. L’utilisateur établit la fiche avant le début du travail (Code, art. X.2-3, § 2) ; enregistrez son numéro ci-dessous. Sans fiche, l’intérimaire ne peut pas travailler à ce poste, ni à un autre poste avec d’autres risques (art. X.2-17 et X.2-18). L’utilisateur vérifie aussi que l’intérimaire a été déclaré apte pour le poste (art. X.2-10). Flie ne bloque pas la planification.',
  'ready.code.health-surveillance-unknown':
    'intérimaire : l’application de la surveillance de santé est renseignée comme inconnue. Demandez à l’agence ou à votre conseiller en prévention ; Flie ne le décide pas.',
  'welcome.title': 'Accueil des nouveaux travailleurs',
  'welcome.hint':
    'Pour un engagement commencé dans les 30 derniers jours. Le code du bien-être au travail demande à l’employeur d’accueillir un nouveau travailleur, de désigner un collègue expérimenté pour l’accompagner et de donner les informations et instructions. Simple conseil : rien n’est bloqué.',
  'welcome.for': 'Accueil de {name}',
  'welcome.recorded': 'Accueilli le {date}, organisé par {organiser}, accompagné par {colleague}.',
  'welcome.colleagueGone': 'un ancien travailleur',
  'welcome.print': 'Imprimer la déclaration',
  'welcome.withdraw': 'Retirer',
  'welcome.confirmWithdraw':
    'Retirer l’accueil enregistré pour {name} ? Faites-le uniquement pour un accueil enregistré par erreur.',
  'welcome.statementTitle': 'Accueil d’un nouveau travailleur',
  'welcome.statementBody':
    '{organiser} a organisé l’accueil de {name} le {date}. {colleague}, travailleur expérimenté, a été désigné pour l’accompagner. Les informations et instructions ont été données.',
  'welcome.statementStart': 'Premier jour de l’engagement : {date}.',
  'welcome.statementSheet':
    'Fiche de poste de travail n° {number} du {date}. Surveillance de santé applicable : {health}.',
  'welcome.statementRecorded': 'Enregistré dans Flie le {date}.',
  'welcome.statementSign': 'Signature de {organiser} :',
  'welcome.statementModel':
    'Établi à partir de ce qui est enregistré dans Flie ; ce n’est pas le modèle du SPF ETCS. Une entreprise qui n’utilise pas le modèle est responsable de la conformité à son contenu (code du bien-être au travail, art. I.1-5, § 2). Qu’une déclaration électronique sous le nom de l’organisateur suffise n’a pas été confirmé.',
  'welcome.missing': 'Accueil non enregistré.',
  'welcome.colleague': 'Collègue expérimenté qui l’accompagne',
  'welcome.pick': 'Choisissez un collègue',
  'welcome.day': 'Jour de l’accueil',
  'welcome.given': 'Les informations et instructions ont été données',
  'welcome.organiserHint':
    'Vous êtes enregistré comme organisateur, et la déclaration porte votre nom.',
  'welcome.save': 'Enregistrer l’accueil',
  'welcome.sheetHint':
    'Intérimaire : renseignez le numéro et la date de la fiche de poste de travail, jamais son contenu. Une fiche est due pour un poste ou une fonction soumis à une surveillance de santé obligatoire (code, art. X.2-3, § 2) ; sa forme est libre (art. X.2-5, § 1). La fiche, ou un registre avec son numéro, peut servir de document d’accueil.',
  'welcome.sheetNumber': 'Numéro de la fiche de poste de travail (si une fiche est due)',
  'welcome.sheetDate': 'Date de la fiche',
  'welcome.health': 'Surveillance de santé applicable',
  'welcome.health.unknown': 'Inconnu',
  'welcome.health.yes': 'Oui',
  'welcome.health.no': 'Non',
  'welcome.saveSheet': 'Enregistrer la fiche',
  'welcome.exists': 'Un accueil est déjà enregistré pour cet engagement. Rechargez la page.',
  'welcome.colleagueInactive': 'Ce collègue n’est plus actif. Choisissez-en un autre.',
  'welcome.erased': 'Les données de ce travailleur ont été effacées.',
  'welcome.stale': 'Quelqu’un a modifié ceci entre-temps. Rouvrez le contrôle et réessayez.',
  'welcome.notAgency': 'Cet engagement n’est pas auprès d’une agence d’intérim.',
  'ready.code.prior-notice-missing':
    'd’après les données de ce chantier, un avis préalable à l’inspection du travail semble nécessaire (arrêté royal du 25 janvier 2001, art. 45), et aucun n’est enregistré. Vérifiez les données sur la page du chantier, envoyez l’avis s’il s’applique au moins 15 jours calendrier avant le début (art. 46) et enregistrez-en le jour. Si 15 jours n’étaient pas possibles, l’art. 47 demande une communication avec les mêmes données au plus tard le premier jour.',
  'ready.code.coordinator-missing':
    'deux entrepreneurs ou plus sont enregistrés pour ce chantier : un coordinateur-réalisation semble donc nécessaire avant le début des travaux (art. 4undecies et 16), et aucune désignation n’est enregistrée. Enregistrez la désignation sur la page du chantier.',
  'ready.abroad':
    'Hors de Belgique : {names}. Les obligations de Flie sont écrites pour des chantiers en Belgique ; aucune n’est donc affichée pour ces chantiers, et Flie ne contrôle aucune règle du pays où le travail est effectué.',
  'ready.abroad.host':
    'Ce pays peut demander à votre entreprise de déclarer le détachement avant le début du travail, d’y tenir des documents à disposition et de désigner une personne de contact (directive 2014/67/UE, art. 9). Demandez à l’autorité de ce pays. Un A1 ne règle pas cela.',
  'ready.abroad.document':
    'Un travailleur travaille-t-il à l’étranger plus de quatre semaines consécutives ? Remettez-lui avant le départ un document avec, entre autres, le pays, la durée, la monnaie du salaire et le retour (loi du 7 octobre 2022, art. 6). Un détachement au sein de l’UE demande davantage de données.',
  'ready.months.title': 'Mois sur des chantiers à l’étranger',
  'ready.months.line':
    '{name} ({country}) : mois avec un jour planifié ou travaillé dans ce pays depuis {from} : {count} (encore à venir : {ahead}).',
  'ready.months.limit':
    'Selon le règlement (CE) n° 883/2004, art. 12, un travailleur détaché reste soumis à la sécurité sociale du pays d’envoi si la durée prévisible du travail n’excède pas {months} mois, et pas s’il est envoyé en remplacement d’une autre personne détachée.',
  'ready.months.unknown':
    'La limite d’un détachement est inconnue ici : son texte n’est pas conservé dans Flie.',
  'ready.months.how':
    'Flie compte les mois civils avec un jour planifié, ou un jour travaillé dans une semaine approuvée, sur un chantier de ce pays. Les 24 mois sont la durée prévisible d’un seul détachement, pas un total cumulé : ce décompte n’est donc qu’une indication. Flie ne sait pas où un détachement commence ou se termine et ne décide rien : demandez à votre secrétariat social ou à votre conseiller. Ce ne sont pas les 24 mois d’une déclaration Limosa, qui concerne le travail effectué en Belgique.',
  'ready.replace.title': 'Remplacement possible d’un travailleur détaché',
  'ready.replace.line':
    'Le premier jour planifié ou presté de {name} à {site} est le {first}, après le dernier jour planifié de {earlier} sur ce chantier ({last}).',
  'ready.replace.rule':
    'S’il s’agit d’un remplacement, demandez conseil à votre secrétariat social ou à votre conseiller avant le début du travail : selon l’art. 12 du règlement (CE) n° 883/2004, tel qu’il s’applique aux détachements commencés avant le 2 novembre 2028, un travailleur envoyé en remplacement d’une autre personne détachée ne reste pas soumis à la sécurité sociale du pays d’envoi. Le planning ne dit pas qui remplace qui ; Flie compare seulement ces jours et ne décide rien. Non vérifié par un spécialiste.',
  'ready.a1.request':
    'Un employeur demande une attestation A1 à l’ONSS via le service en ligne de l’ONSS, avec une connexion sécurisée. Flie ne demande rien. Faites-le si possible avant le début du travail (règlement (CE) n° 987/2009, art. 15). Vérifiez aussi qu’un A1 enregistré couvre ce pays : Flie ne le voit pas.',
  'ready.a1.link': 'ONSS : travailler à l’étranger',
  // Expense receipts by photo (BC14, ADR 0037).
  'purchases.title': 'Achats',
  'purchases.intro':
    'Demandez du matériel, commandez-le et voyez ce qui est arrivé. Flie n’envoie rien au fournisseur.',
  'purchases.askTitle': 'Demander du matériel',
  'purchases.ask': 'Envoyer la demande',
  'purchases.asked':
    'Enregistré sur cet appareil. La demande part au bureau dès qu’il y a du réseau.',
  'purchases.noSite': 'Vous n’avez pas de chantier actif pour lequel faire une demande.',
  'purchases.neededOnLabel': 'Nécessaire le (facultatif)',
  'purchases.neededOn': 'nécessaire le {date}',
  'purchases.line': 'Ligne {number}',
  'purchases.addLine': 'Ajouter une ligne',
  'purchases.removeLine': 'Supprimer la ligne {number}',
  'purchases.differences': 'Écarts par projet',
  'purchases.noDifferences': 'Ce qui est arrivé correspond à ce qui a été commandé.',
  'purchases.stillExpected':
    '{ordered} commandés, {received} livrés, encore {difference} attendus de {supplier}',
  'purchases.short': '{ordered} commandés, {received} livrés, il manque {difference} de {supplier}',
  'purchases.extra': '{ordered} commandés, {received} livrés, {difference} de trop de {supplier}',
  'purchases.requests': 'Demandes à commander ({count})',
  'purchases.noRequests': 'Aucune demande ouverte.',
  'purchases.askedBy': 'demandé par {name}, {date}',
  'purchases.requestLine': '{item} : {asked} demandés, {ordered} commandés',
  'purchases.order': 'Commander',
  'purchases.done': 'Terminé sans commande',
  'purchases.decline': 'Refuser',
  'purchases.confirm': 'Confirmer',
  'purchases.supplier': 'Fournisseur',
  'purchases.supplierNumber': 'Numéro d’entreprise (facultatif)',
  'purchases.numberInvalid': 'Ce numéro d’entreprise n’est pas correct. Vérifiez les chiffres.',
  'purchases.reference': 'Référence de commande (facultatif)',
  'purchases.orderedOnLabel': 'Commandé le',
  'purchases.orderedOn': 'commandé le {date}',
  'purchases.expectedOnLabel': 'Attendu le (facultatif)',
  'purchases.expectedOn': 'attendu le {date}',
  'purchases.unitPrice': 'Prix unitaire hors TVA, en euros (facultatif)',
  'purchases.pricePerUnit': '{amount} par unité',
  'purchases.total': '{amount} hors TVA. Seuls les administrateurs voient les prix.',
  'purchases.completes': 'Il n’y a plus rien à commander pour cette demande',
  'purchases.saveOrder': 'Enregistrer la commande',
  'purchases.orderSaved': 'La commande est enregistrée. Passez-la vous-même auprès du fournisseur.',
  'purchases.orderWithoutRequest': 'Commander sans demande',
  'purchases.newOrder': 'Nouvelle commande',
  'purchases.orders': 'Commandes',
  'purchases.from': 'Du',
  'purchases.to': 'Au',
  'purchases.periodHint':
    'Les commandes attendues sont toujours affichées ; les autres si elles ont été clôturées ou livrées pendant cette période.',
  'purchases.incomplete':
    'Il y a plus que ce que cette page affiche. Choisissez une période plus courte.',
  'purchases.noOrders': 'Aucune commande pendant cette période.',
  'purchases.finished': 'Demandes traitées pendant cette période',
  'purchases.copy': 'Copier en texte',
  'purchases.copied': 'La commande est copiée, sans les prix. Collez-la dans votre message.',
  'purchases.copyFailed': 'Votre navigateur n’a pas autorisé la copie.',
  'purchases.textReference': 'Commande {reference}',
  'purchases.textSite': 'À livrer à : {site}',
  'purchases.textExpected': 'Attendu le {date}',
  'purchases.close': 'Clôturer la commande',
  'purchases.reopen': 'Rouvrir',
  'purchases.cancelOrder': 'Annuler la commande',
  'purchases.showNote': 'Voir le bon de livraison',
  'purchases.noNotePhoto': 'Pas de photo du bon de livraison.',
  'purchases.saved': 'Enregistré.',
  'purchases.changedMeanwhile': 'Ceci a changé entre-temps. Rechargez la page et vérifiez.',
  'purchases.hasDeliveries':
    'Quelque chose est déjà arrivé pour cette commande. Clôturez-la plutôt.',
  'purchases.orderState.ordered': 'Attendue',
  'purchases.orderState.closed': 'Clôturée',
  'purchases.orderState.cancelled': 'Annulée',
  'purchases.requestState.open': 'Ouverte',
  'purchases.requestState.done': 'Terminée',
  'purchases.requestState.declined': 'Refusée',
  'purchases.requestState.withdrawn': 'Retirée',
  'purchases.reason.decline': 'Pourquoi ce refus ? La personne qui a demandé le voit.',
  'purchases.reason.close': 'Pourquoi cet écart ? (facultatif)',
  'purchases.reason.cancel': 'Pourquoi la commande est-elle annulée ?',
  'purchases.reason.withdraw-delivery': 'Qu’est-ce qui ne va pas avec cette livraison ?',
  'purchases.refused.delivery-already-recorded':
    'Ce bon de livraison était déjà noté pour la commande. Rien n’a été compté deux fois.',
  'purchases.refused.order-cancelled':
    'Le bureau a annulé cette commande. Dites-leur ce qui est arrivé.',
  'purchases.refused.storage-budget':
    'L’espace photo de l’entreprise est plein. Prévenez le bureau.',
  'purchases.refused.demo-disabled': 'La démo n’accepte pas de photos. Notez-le sans photo.',
  'purchases.refused.no-photo-storage':
    'Cette installation ne conserve pas de photos. Notez-le sans photo.',
  'purchases.refused.site-archived': 'Ce chantier est archivé.',
  'purchases.refused.too-many-requests': 'Vous avez 50 demandes ouvertes. Retirez-en d’abord.',
  'purchases.refused.too-many-deliveries': 'Cette commande a déjà 50 livraisons.',
  'purchases.refused.mutation-reused': 'Autre chose a déjà été envoyé à sa place. Réessayez.',
  'purchases.refused.http-404': 'Vous n’étiez pas sur ce chantier ce jour-là, ou il n’existe plus.',
  'purchases.refused.other': 'C’est refusé. Vérifiez et réessayez.',
  'purchases.invoicesOpen': 'Factures pas encore approuvées',
  'invoiceOrder.open': 'Commande',
  'invoiceOrder.openNamed': 'Lier {number} à une commande',
  'invoiceOrder.title': 'Facture et commande',
  'invoiceOrder.hint':
    'Choisissez la commande de ce document et ce qu’il facture. Flie le compare avec ce qui est arrivé et avec les prix de la commande. Approuver ne paie et ne comptabilise rien.',
  'invoiceOrder.back': 'Retour aux factures de fournisseurs',
  'invoiceOrder.toPurchases': 'Achats',
  'invoiceOrder.choose': 'Commande',
  'invoiceOrder.none': 'Choisissez une commande',
  'invoiceOrder.sameSupplier': 'Commandes à ce fournisseur',
  'invoiceOrder.others': 'Autres commandes',
  'invoiceOrder.noOrders':
    'Il n’y a pas de commande de l’année écoulée. Enregistrez-la d’abord sous Achats.',
  'invoiceOrder.quantity': '{item} : quantité sur le document, en {unit}',
  'invoiceOrder.lineHint':
    '{ordered} commandés, {received} livrés. Laissez vide si ce n’est pas sur le document.',
  'invoiceOrder.save': 'Enregistrer',
  'invoiceOrder.quantityInvalid': 'Tapez une quantité comme 8 ou 2,5, ou laissez le champ vide.',
  'invoiceOrder.empty': 'Tapez la quantité d’au moins une ligne.',
  'invoiceOrder.compare': 'Comparaison',
  'invoiceOrder.state.open': 'Pas approuvée',
  'invoiceOrder.state.approved': 'Approuvée',
  'invoiceOrder.approvedBy': 'Approuvée par {name}, {date}',
  'invoiceOrder.excess': '{item} : {invoiced} facturés au total, {received} livrés',
  'invoiceOrder.amount':
    'Le document demande {asked} hors TVA ; ces quantités coûtent {expected} aux prix de la commande.',
  'invoiceOrder.noPrice':
    'La commande n’a pas de prix pour chaque ligne ; le montant n’a donc pas été comparé.',
  'invoiceOrder.matches': 'Les quantités et le montant correspondent.',
  'invoiceOrder.quantitiesMatch': 'On n’a pas facturé plus que ce qui est arrivé.',
  'invoiceOrder.otherDocuments': 'Autres documents de cette commande',
  'invoiceOrder.reason': 'Pourquoi l’approuvez-vous quand même ?',
  'invoiceOrder.reasonNeeded': 'Il y a une différence. Dites pourquoi vous l’approuvez quand même.',
  'invoiceOrder.approve': 'Approuver',
  'invoiceOrder.reopen': 'Retirer l’approbation',
  'invoiceOrder.clear': 'Détacher de cette commande',
  'invoiceOrder.saved': 'Enregistré.',
  'deliveries.title': 'Livraisons',
  'deliveries.cardHint':
    'Du matériel commandé est arrivé ? Notez les quantités et photographiez le bon de livraison.',
  'deliveries.cardWaiting': 'Livraisons sur ce téléphone, pas encore envoyées : {count}',
  'deliveries.open': 'Noter une livraison',
  'deliveries.intro':
    'Choisissez la commande, notez ce qui est vraiment arrivé et photographiez le bon de livraison. Cela marche aussi sans réseau.',
  'deliveries.expected': 'Attendu sur vos chantiers',
  'deliveries.none': 'Aucune commande n’est attendue.',
  'deliveries.from': 'Livraison de {supplier}',
  'deliveries.progress': '{ordered} commandés, {received} livrés',
  'deliveries.record': 'Noter la livraison',
  'deliveries.recordFor': 'Noter la livraison de {supplier}',
  'deliveries.everything': 'Tout est arrivé',
  'deliveries.photo': 'Photo du bon de livraison',
  'deliveries.noteNumber': 'Numéro du bon de livraison (facultatif)',
  'deliveries.date': 'Arrivé le',
  'deliveries.note': 'Remarque, par exemple un dégât (facultatif)',
  'deliveries.save': 'Enregistrer la livraison',
  'deliveries.saved':
    'Enregistré sur ce téléphone. La livraison part dès qu’il y a du réseau et compte une seule fois.',
  'deliveries.amountInvalid':
    'Notez ce qui est arrivé pour chaque ligne ; tapez 0 si rien n’est venu.',
  'deliveries.nothing': 'D’après ces quantités, rien n’est arrivé. Il n’y a rien à noter.',
  'deliveries.dateInvalid': 'Choisissez le jour de la livraison, aujourd’hui ou avant.',
  'deliveries.phoneFull': 'Dix livraisons attendent sur ce téléphone. Envoyez-les d’abord.',
  'deliveries.on': 'Arrivé le {date}',
  'deliveries.withdraw': 'Retirer',
  'deliveries.withdrawReason': 'Qu’est-ce qui n’allait pas ?',
  'deliveries.withdrawConfirm': 'Retirer cette livraison',
  'deliveries.withdrawn': 'La livraison ne compte plus.',
  'deliveries.wasWithdrawn': 'retirée : {reason}',
  'expenseReceipts.reviewLink': 'Notes de frais à examiner',
  'expenseReceipts.cardTitle': 'Frais',
  'expenseReceipts.cardHint':
    'Payé un parking, du carburant ou un petit achat ? Photographiez le ticket.',
  'expenseReceipts.cardWaiting': 'Tickets sur ce téléphone, pas encore envoyés : {count}',
  'expenseReceipts.cardOpen': 'Ajouter un ticket',
  'expenseReceipts.title': 'Notes de frais',
  'expenseReceipts.intro':
    'Photographiez un ticket et indiquez à quoi il a servi. Un chef de chantier du chantier l’approuve ; les tickets approuvés comptent comme coûts du projet.',
  'expenseReceipts.back': 'Retour à Aujourd’hui',
  'expenseReceipts.new': 'Nouveau ticket',
  'expenseReceipts.photo': 'Photo du ticket',
  'expenseReceipts.takePhoto': 'Prendre une photo',
  'expenseReceipts.retakePhoto': 'Prendre une autre photo',
  'expenseReceipts.photoReady': 'Photo prête ({size} ko).',
  'expenseReceipts.amount': 'Montant en euros',
  'expenseReceipts.date': 'Payé le',
  'expenseReceipts.category': 'Pour quoi',
  'expenseReceipts.site': 'Chantier',
  'expenseReceipts.workOrder': 'Bon de travail (facultatif)',
  'expenseReceipts.noWorkOrder': 'Aucun bon de travail',
  'expenseReceipts.supplier': 'Fournisseur (facultatif)',
  'expenseReceipts.invoiceNumber': 'Numéro de facture (facultatif)',
  'expenseReceipts.note': 'Remarque (facultatif)',
  'expenseReceipts.submit': 'Envoyer le ticket',
  'expenseReceipts.noSite':
    'Vous n’avez été sur aucun chantier cette dernière année, vous ne pouvez donc pas ajouter de ticket ici. Demandez à votre chef de chantier.',
  'expenseReceipts.waitingTitle': 'Sur ce téléphone',
  'expenseReceipts.refused': 'Refusé',
  'expenseReceipts.waiting': 'En attente d’envoi. Il part dès qu’il y a du réseau.',
  'expenseReceipts.retry': 'Réessayer',
  'expenseReceipts.discard': 'Supprimer',
  'expenseReceipts.mine': 'Mes tickets',
  'expenseReceipts.noneYet': 'Pas encore de tickets.',
  'expenseReceipts.reasonWas': 'Motif : {reason}',
  'expenseReceipts.photoUnreadable': 'Cette photo n’a pas pu être lue. Reprenez-la.',
  'expenseReceipts.photoMissing': 'Prenez d’abord une photo du ticket.',
  'expenseReceipts.amountInvalid': 'Indiquez le montant en euros, par exemple 12,50.',
  'expenseReceipts.dateInvalid': 'Choisissez le jour du paiement, aujourd’hui ou avant.',
  'expenseReceipts.phoneFull':
    'Ce téléphone contient déjà 10 tickets non envoyés. Envoyez-les d’abord, quand il y a du réseau.',
  'expenseReceipts.saved':
    'Enregistré sur ce téléphone. Il est envoyé dès qu’il y a du réseau, et compté une seule fois.',
  'expenseReceipts.category.parking': 'Parking',
  'expenseReceipts.category.fuel': 'Carburant',
  'expenseReceipts.category.toll': 'Péage',
  'expenseReceipts.category.public-transport': 'Transports en commun',
  'expenseReceipts.category.small-material': 'Petit achat de matériel',
  'expenseReceipts.category.tools': 'Outillage',
  'expenseReceipts.category.meal': 'Repas',
  'expenseReceipts.category.other': 'Autre',
  'expenseReceipts.state.submitted': 'En attente de décision',
  'expenseReceipts.state.approved': 'Approuvé',
  'expenseReceipts.state.rejected': 'Refusé',
  'expenseReceipts.refused.worker-inactive': 'Votre fiche de travailleur n’est plus active.',
  'expenseReceipts.refused.storage-budget':
    'L’espace photo de l’entreprise est plein. Prévenez un administrateur.',
  'expenseReceipts.refused.too-many-receipts':
    'Vous avez 50 tickets en attente de décision. Demandez à votre chef de chantier de les traiter d’abord.',
  'expenseReceipts.refused.demo-disabled':
    'La démo ne conserve pas de photos, on ne peut donc pas ajouter de ticket ici.',
  'expenseReceipts.refused.no-photo-storage':
    'Cette installation n’a pas d’espace photo. Prévenez un administrateur.',
  'expenseReceipts.refused.mutation-reused':
    'Ce ticket a déjà été envoyé avec d’autres données. Supprimez-le et ajoutez-le à nouveau.',
  'expenseReceipts.refused.http-404':
    'Vous n’étiez pas sur ce chantier ce jour-là, ou le bon de travail n’est pas le vôtre.',
  'expenseReceipts.refused.already-decided':
    'Quelqu’un a déjà décidé de ce ticket. La liste est mise à jour.',
  'expenseReceipts.refused.version-mismatch':
    'Ce ticket a changé entre-temps. La liste est mise à jour.',
  'expenseReceipts.refused.other': 'Le ticket a été refusé.',
  'expenseReceipts.reviewTitle': 'Tickets de vos chantiers',
  'expenseReceipts.from': 'Payé à partir du',
  'expenseReceipts.to': 'Payé jusqu’au',
  'expenseReceipts.show': 'Afficher',
  'expenseReceipts.download': 'Télécharger pour le comptable (CSV)',
  'expenseReceipts.invoiceExport':
    'Factures d’une période, pour un contrôleur (zip avec les fichiers)',
  'expenseReceipts.costs': 'Coûts approuvés par projet sur cette période',
  'expenseReceipts.noCosts': 'Aucun ticket approuvé sur cette période.',
  'expenseReceipts.noProject': 'Aucun projet',
  'expenseReceipts.approvedCount': '{count} tickets',
  'expenseReceipts.toDecide': 'À décider ({count})',
  'expenseReceipts.imageAlt': 'Ticket envoyé par {name}',
  'expenseReceipts.rejectReason': 'Pourquoi est-il refusé ? Le travailleur voit ce motif.',
  'expenseReceipts.hideImage': 'Masquer la photo',
  'expenseReceipts.showImage': 'Afficher la photo',
  'expenseReceipts.confirmReject': 'Refuser avec ce motif',
  'expenseReceipts.approve': 'Approuver',
  'expenseReceipts.reject': 'Refuser',
  'expenseReceipts.nothingToDecide': 'Rien à décider.',
  'expenseReceipts.repaidOn': 'Remboursé le {date}',
  'expenseReceipts.repay.title': 'À rembourser sur cette période',
  'expenseReceipts.repay.intro':
    'Tickets approuvés sans remboursement enregistré, par personne. Flie ne paie rien et ne sait pas comment un ticket a été payé : décochez ceux payés avec la carte de l’entreprise.',
  'expenseReceipts.repay.day': 'Remboursé le',
  'expenseReceipts.repay.record': 'Enregistrer comme remboursé',
  'expenseReceipts.repay.recordFor': 'Enregistrer comme remboursé à {name} : {amount}',
  'expenseReceipts.repay.none': 'Rien à rembourser sur cette période.',
  'expenseReceipts.repay.done': 'Remboursés sur cette période ({count})',
  'expenseReceipts.repay.line': '{name} : {amount} du {spent}, remboursé le {date}',
  'expenseReceipts.repay.undo': 'Annuler',
  'expenseReceipts.repay.undoFor': 'Annuler : {receipt}',
  'expenseReceipts.repay.recorded': 'Enregistré comme remboursé à {name} : {amount}.',
  'expenseReceipts.repay.undone': 'Le remboursement est effacé.',
  'expenseReceipts.repay.dayMissing': 'Indiquez le jour du remboursement.',
  'expenseReceipts.repay.beforeExpense':
    'Ce jour précède une des dépenses. Choisissez un jour ultérieur.',
  'expenseReceipts.decided': 'Décidés sur cette période',
  'expenseReceipts.noneDecided': 'Aucun.',
  'expenseReceipts.incomplete':
    'Il y a plus de tickets que cette liste n’en montre. Choisissez une période plus courte.',
  'expenseReceipts.reasonMissing': 'Indiquez un motif de refus.',
  'expenseReceipts.approved': 'Le ticket de {name} est approuvé.',
  'expenseReceipts.rejected': 'Le ticket de {name} est refusé. Cette personne voit votre motif.',
  'expenseReceipts.downloaded': 'Le fichier reprend les tickets approuvés de cette période.',
  // Correcting a rejected receipt and other days (BC14, ADR 0037 amendment).
  'expenseReceipts.noSiteThatDay':
    'Vous n’étiez sur aucun chantier ce jour-là. Choisissez le jour où vous avez payé.',
  'expenseReceipts.correct': 'Corriger et renvoyer',
  'expenseReceipts.correctTitle': 'Corriger un ticket refusé',
  'expenseReceipts.correctHint':
    'Il a été refusé pour la raison suivante : {reason}. Modifiez ce qui n’allait pas. Sans nouvelle photo, la photo envoyée reste avec le ticket.',
  'expenseReceipts.resubmit': 'Renvoyer',
  'expenseReceipts.cancel': 'Annuler',
  'expenseReceipts.correctSaved':
    'Enregistré sur ce téléphone. Il est renvoyé dès qu’il y a du réseau ; le refus reste dans son historique.',
  'expenseReceipts.correction': 'Correction',
  'expenseReceipts.sentAt': 'Envoyé le {date}',
  'expenseReceipts.history':
    'Refusé auparavant ({round}) : {amount}, {date}, {site}. {name} : {reason}',
  'expenseReceipts.resubmitted': 'Renvoyé',
  'expenseReceipts.refused.not-rejected':
    'Ce ticket n’est plus refusé et ne peut donc pas être corrigé. Supprimez la correction.',
  'expenseReceipts.refused.too-many-resubmissions':
    'Ce ticket a déjà été renvoyé cinq fois. Parlez-en à votre chef de chantier.',
  // Suggestions from the browser's built-in translator (BC20, ADR 0034 amendment).
  'crewMessages.suggest': 'Proposer une traduction',
  'crewMessages.suggesting': 'Traduction sur cet appareil…',
  'crewMessages.suggestedNote':
    'Proposée par le traducteur de ce navigateur, sur cet appareil. Relisez-la et corrigez-la avant l’envoi ; l’équipe voit qu’elle a été proposée.',
  'crewMessages.suggestFailed':
    'Ce navigateur n’a pas pu proposer de traduction. Rédigez la version vous-même.',
  'crewMessages.suggestedShown': 'Traduction proposée par un traducteur et envoyée par {name}.',
  // Contrôles de l’obligation de retenue (BC3, ADR 0041).
  'wageCategories.back': 'Export de paie',
  'wageCategories.title': 'Catégories salariales',
  'wageCategories.intro':
    'Enregistrez la catégorie de chaque ouvrier d’un employeur de la construction (CP 124), et depuis quand. Le fichier de paie la répète sur les lignes du travailleur. L’employeur décide de la catégorie ; Flie n’en propose aucune et ne conserve aucun salaire.',
  'wageCategories.addTitle': 'Enregistrer une catégorie',
  'wageCategories.worker': 'Travailleur',
  'wageCategories.workerChoose': 'Choisissez un travailleur',
  'wageCategories.category': 'Catégorie',
  'wageCategories.named': 'Catégorie {category}',
  'wageCategories.foreman': 'Contremaître',
  'wageCategories.none': 'Aucune catégorie indiquée',
  'wageCategories.crewLeader':
    'Est chef d’équipe : aidé de plusieurs ouvriers, il participe au travail',
  'wageCategories.crewLeaderPay':
    'Le chef d’équipe a droit à au moins 10 % de plus que le salaire horaire de sa propre qualification. Si les ouvriers de l’équipe ont des qualifications différentes, il a aussi droit au moins au salaire conventionnel de l’ouvrier le plus qualifié, plus 10 % (art. 14).',
  'wageCategories.from': 'À partir du',
  'wageCategories.add': 'Enregistrer',
  'wageCategories.listTitle': 'Enregistré',
  'wageCategories.noneToday': 'Aucune catégorie aujourd’hui',
  'wageCategories.leads': '{category}, chef d’équipe',
  'wageCategories.since': '{value}, à partir du {from}',
  'wageCategories.remove': 'Supprimer',
  'wageCategories.removeOne': 'Supprimer pour {name} : {value}',
  'wageCategories.empty': 'Aucune catégorie enregistrée.',
  'wageCategories.unknownWorker': 'Travailleur inconnu',
  'wageCategories.added': 'Enregistré pour {name} : {value}.',
  'wageCategories.removed': 'Supprimé pour {name} : {value}.',
  'wageCategories.dateTaken':
    'Ce travailleur a déjà une catégorie à partir de cette date. Supprimez-la d’abord pour la corriger.',
  'wageCategories.minimum':
    'Flie n’affiche pas le salaire horaire minimum : il change chaque trimestre, et Flie n’a pas de convention qui donne les montants actuels. Consultez le SPF Emploi :',
  'wageCategories.minimumLink': 'minimumlonen.be',
  'wageCategories.starter.assess':
    'Si cette personne débute dans le métier : évaluez-la le {by} au plus tard, 9 mois après le {from} (art. 4).',
  'wageCategories.starter.trained':
    'Si cette personne débute avec un diplôme construction ou après une formation individuelle : au moins la catégorie II à partir du {second}, et II A le {secondA} au plus tard (art. 5, compté à partir du {from}).',
  'wageCategories.starter.secondA':
    'Si cette personne a débuté avec un diplôme construction ou après une formation individuelle : II A le {secondA} au plus tard (art. 5, compté à partir du {from}).',
  'wageCategories.starter.note':
    'Les dates pour une personne qui débute se comptent à partir de la première catégorie enregistrée ici. Flie ne sait pas qui débute ni quand la personne a été engagée : si l’engagement est antérieur, les dates tombent plus tôt. Pour le travail avec de l’amiante, l’art. 6 prévoit ses propres évaluations, que Flie n’affiche pas.',
  'wageCategories.source':
    'Source : convention collective du 12 juin 2014 sur les catégories d’ouvriers (123570/CO/124), modifiée en 2019, 2020 et 2022. Les descriptions sont abrégées et n’ont pas été validées par un spécialiste.',
  'wageCategories.hint.I':
    'Travaux très simples, ou début de carrière sans diplôme construction de l’enseignement à temps plein. L’employeur évalue un débutant après 9 mois au plus tard et paie au moins la catégorie I A en cas d’évaluation positive (art. 4).',
  'wageCategories.hint.I-A':
    'Travail de catégorie I avec une aptitude supérieure à la moyenne, ou début de carrière avec un diplôme construction de l’enseignement à temps plein ou après une formation individuelle en entreprise. Ces débutants gagnent au moins la catégorie II après 6 mois et passent en II A dans les 24 mois (art. 5).',
  'wageCategories.hint.II':
    'Connaissance incomplète d’un des métiers des catégories III et IV, ou une certaine habileté dans le travail habituel (art. 6).',
  'wageCategories.hint.II-A':
    'Travail de catégorie II avec une aptitude supérieure à la moyenne ; aussi les chauffeurs de véhicules de moins de 18 tonnes de charge utile (art. 7), sauf les chauffeurs de camion qui ont au moins trois ans d’expérience : ils relèvent de la catégorie III (art. 8).',
  'wageCategories.hint.III':
    'Connaissance approfondie d’un métier, exercé depuis au moins trois ans avec une habileté et un rendement normaux ; aussi les chauffeurs de véhicules de 18 tonnes et plus de charge utile, et les autres chauffeurs de camion ayant au moins trois ans d’expérience (art. 8).',
  'wageCategories.hint.IV':
    'Aptitudes nettement supérieures à la catégorie III ; aussi certains conducteurs d’engins avec deux ans de pratique (art. 9).',
  'wageCategories.hint.foreman':
    'Organise et dirige plusieurs équipes. Le salaire horaire dépasse d’au moins 20 % celui de la catégorie IV (art. 13).',
  'wageCategories.hint.none':
    'À partir de cette date, le fichier de paie n’indique aucune catégorie pour le travailleur, par exemple après un passage à un travail de bureau.',
  'travelDays.title': 'Déplacements journaliers',
  'travelDays.intro':
    'Enregistrez comment chaque ouvrier d’un employeur de la construction (CP 124) s’est déplacé et combien de kilomètres ce jour-là, aller et retour. Le mois se télécharge en fichier pour le secrétariat social. Flie ne conserve aucune adresse et ne calcule aucune indemnité.',
  'travelDays.addTitle': 'Enregistrer un jour',
  'travelDays.date': 'Jour',
  'travelDays.role': 'Mode de déplacement',
  'travelDays.km': 'Kilomètres ce jour-là',
  'travelDays.kmHint':
    'Le total réellement parcouru, aller et retour, avec une décimale au plus. Pour le train : les kilomètres de la carte-train. Enregistrez un trajet mixte séparément par mode de déplacement.',
  'travelDays.badKm':
    'Indiquez les kilomètres par un nombre jusqu’à 2 000, avec une décimale au plus.',
  'travelDays.listTitle': 'Enregistrés',
  'travelDays.month': 'Mois',
  'travelDays.monthTotal': '{km} km ce mois',
  'travelDays.dayTotal': '{date} : {km} km',
  'travelDays.short':
    'Moins de 10 km ce jour-là : l’indemnité de mobilité commence à 10 km par jour (art. 5 § 1).',
  'travelDays.value': '{role}, {km} km',
  'travelDays.on': '{value}, le {date}',
  'travelDays.empty': 'Aucun déplacement enregistré pour ce mois.',
  'travelDays.download': 'Télécharger ce mois (CSV)',
  'travelDays.roleTaken':
    'Ce travailleur a déjà des kilomètres pour ce jour et ce mode de déplacement. Supprimez-les d’abord pour les corriger.',
  'travelDays.future':
    'Choisissez aujourd’hui ou un jour passé : seuls les kilomètres réellement parcourus comptent.',
  'travelDays.source':
    'Source : convention collective de travail du 30 septembre 2019 sur les frais de déplacement (156421/CO/124), modifiée en 2023 et 2026. Les descriptions sont abrégées et n’ont pas été validées par un spécialiste.',
  'travelYear.title': 'Kilomètres en {year}',
  'travelYear.intro':
    'Compte pour le jour de mobilité, que la CCT du secteur accorde à partir de {limit} km par an avec une indemnité de mobilité.',
  'travelYear.total': '{km} sur {limit} km',
  'travelYear.reached':
    'Selon ces kilomètres, l’ouvrier a droit à un jour de mobilité, à prendre en accord avec vous au plus tard le 31 mars {next}.',
  'travelYear.empty': 'Aucun kilomètre qui compte cette année.',
  'travelYear.limits':
    'Seuls les jours enregistrés dans Flie et encore conservés comptent : les jours de transport de personnel en entier, les autres à partir de 10 km, le vélo jamais. Source : CCT de la CP 124 du 5 février 2026 (198496/CO/124), art. 5, et du 30 septembre 2019, art. 10. Selon le registre du SPF Emploi du 24 décembre 2026, aucun arrêté royal ne rend la CCT de 2026 obligatoire. Elle lie les membres des organisations signataires et, depuis le 16 avril 2026, les autres employeurs de la CP 124, sauf si un contrat individuel écrit y déroge (loi du 5 décembre 1968, art. 19 et 26). Aucun spécialiste n’a vérifié ceci.',
  'travelDays.role.passenger': 'Passager d’un véhicule de l’entreprise',
  'travelDays.role.driver-staff': 'A conduit du personnel avec un véhicule de l’entreprise',
  'travelDays.role.driver-alone': 'A conduit seul à la demande de l’employeur',
  'travelDays.role.driver-other': 'A conduit autrement un véhicule de l’entreprise sans personnel',
  'travelDays.role.own': 'Transport propre, hors train',
  'travelDays.role.train': 'Train',
  'travelDays.role.bicycle': 'Vélo',
  'travelDays.hint.passenger':
    'Transporté jusqu’au chantier et retour ; le tarif passager ({article}).',
  'travelDays.hint.driver-staff':
    'A conduit du personnel en dehors des heures de travail avec un véhicule de l’employeur. Le tarif chauffeur vaut pour tout le trajet, y compris la partie parcourue seul ({article}). Si un trajet dépasse 2 heures, il doit y avoir deux chauffeurs.',
  'travelDays.hint.driver-alone':
    'S’est rendu seul au chantier avec un véhicule de l’entreprise à la demande de l’employeur, un transport collectif n’étant pas possible ({article}).',
  'travelDays.hint.driver-other':
    'N’a pas conduit de personnel, et ce n’était pas à la demande de l’employeur ou un transport collectif était possible ; le tarif passager ({article}).',
  'travelDays.hint.own':
    'Par leurs propres moyens autres que le train, comme la voiture ou le bus ({article}).',
  'travelDays.hint.train': 'Les kilomètres de la carte-train ou du site de la SNCB ({article}).',
  'travelDays.hint.bicycle':
    'Une indemnité vélo remplace les frais de déplacement et l’indemnité de mobilité ({article}).',
  'withholding.title': 'Contrôles de retenue',
  'withholding.hint':
    'Enregistrez ce que le service officiel de l’obligation de retenue a indiqué pour une entreprise que vous payez. Un contrôle n’est jamais modifié : enregistrez-en un nouveau pour corriger une erreur.',
  'withholding.never':
    'Flie ne consulte pas le service, ne calcule aucun montant à retenir et ne dit pas qu’un paiement peut être fait. Il montre ce qui a été enregistré ici et depuis quand.',
  'withholding.neverService':
    'Flie n’interroge le service que lorsque vous appuyez sur le bouton. Cette page ne calcule aucun montant à retenir et ne dit pas qu’un paiement peut être fait.',
  'withholdingConsult.title': 'Interroger le service de l’ONSS',
  'withholdingConsult.hint':
    'N’envoie que ce numéro d’entreprise à l’ONSS. Interrogez uniquement une entreprise avec laquelle vous avez ou envisagez un contrat.',
  'withholdingConsult.paymentHint':
    'Envoie uniquement ce numéro d’entreprise à l’ONSS et indique pour quelles dettes retenir aujourd’hui. N’interrogez que sur une entreprise avec laquelle vous avez ou envisagez un contrat.',
  'withholdingConsult.useDebts': 'Cocher ces dettes',
  'withholdingConsult.noDebts':
    'Le service n’indique plus d’obligation, contrairement à votre contrôle enregistré. Enregistrez un nouveau contrôle avant de payer.',
  'withholdingConsult.unknownDebts':
    'L’ONSS ne décrit pas cette combinaison de pourcentages. Consultez le service officiel et cochez vous-même les dettes.',
  'withholdingConsult.ask': 'Interroger le service',
  'withholdingConsult.busy': 'Demande en cours…',
  'withholdingConsult.numberFirst': 'Indiquez d’abord un numéro d’entreprise valable.',
  'withholdingConsult.answer': 'Réponse pour {number}, {when}',
  'withholdingConsult.social': 'Dettes sociales (ONSS et INASTI)',
  'withholdingConsult.tax': 'Dettes fiscales',
  'withholdingConsult.obligation': 'obligation de retenue, {percentage} %',
  'withholdingConsult.no-obligation': 'pas d’obligation',
  'withholdingConsult.not-in-domain': 'hors du champ d’application du service (gris)',
  'withholdingConsult.until': 'selon le service jusqu’au {day}',
  'withholdingConsult.reference': 'Référence {reference}',
  'withholdingConsult.use': 'Reprendre cette réponse',
  'withholdingConsult.useHint':
    'Rien n’est enregistré tant que vous n’enregistrez pas le contrôle.',
  'withholdingConsult.mock': 'Données de test : rien ne vient de l’ONSS',
  'withholdingConsult.simulation':
    'Simulation de l’ONSS : données inventées, à ne pas enregistrer comme contrôle',
  'withholdingConsult.refused': 'L’ONSS a refusé la demande ({code}). Il n’y a pas de réponse.',
  'withholdingConsult.unreadable':
    'La réponse de l’ONSS n’avait pas la forme publiée : Flie n’en montre rien. Consultez vous-même le service.',
  'withholdingConsult.unavailable':
    'L’ONSS n’a pas répondu. Cela ne signifie pas « pas d’obligation » : réessayez ou consultez vous-même le service.',
  'withholdingConsult.noToken':
    'L’ONSS n’a pas donné accès. La personne qui gère cette installation vérifie les réglages de BillRetainment.',
  'withholding.service': 'Ouvrir le service officiel de l’obligation de retenue',
  'withholding.counterparties': 'Entreprises que vous payez',
  'withholding.staleRule':
    'La loi regarde les dettes de l’entreprise le jour de chaque paiement : contrôlez donc le jour où vous payez. Un contrôle de plus de {days} jours est périmé ; vous pouvez le changer plus bas. Contrôlez aussi avant de signer : la responsabilité solidaire regarde les dettes au moment de la conclusion du contrat (art. 30bis, § 3).',
  'withholding.unknownLine':
    'Entreprises sans contrôle : {count}. Flie ne sait pas s’il faut retenir pour elles ; consultez le service officiel le jour où vous payez.',
  'withholding.companyNumber': 'Numéro d’entreprise {number}',
  'withholding.freshness.unknown': 'Inconnu',
  'withholding.freshness.fresh': 'Contrôlé',
  'withholding.freshness.stale': 'Périmé',
  'withholding.outcome.obligation': 'Indiqué : obligation de retenue',
  'withholding.outcome.no-obligation': 'Indiqué : pas d’obligation de retenue',
  'withholding.outcome.unavailable': 'Service indisponible, pas de réponse',
  'withholding.checkedWhen': 'contrôlé le {when} ({age}) par {name}',
  'withholding.age.today': 'il y a moins d’un jour',
  'withholding.age.one': 'il y a 1 jour',
  'withholding.age.many': 'il y a {count} jours',
  'withholding.evidenceShown': 'Preuve : {evidence}',
  'withholding.noneRecorded': 'Aucun contrôle enregistré.',
  'withholding.noCounterparties':
    'Aucune entreprise pour l’instant. Les entreprises engagées dans la chaîne d’un projet apparaissent ici, comme toute entreprise pour laquelle vous enregistrez un contrôle.',
  'withholding.record': 'Enregistrer un contrôle',
  'withholding.recordFor': 'Enregistrer un contrôle pour {name}',
  'withholding.noObligationToday': 'Pas d’obligation aujourd’hui',
  'withholding.noObligationTodayFor':
    'Le service n’indique pas d’obligation aujourd’hui pour {name}',
  'withholding.obligationToday': 'Obligation aujourd’hui',
  'withholding.obligationTodayFor': 'Le service indique une obligation aujourd’hui pour {name}',
  'withholding.quickSaved': 'Contrôle enregistré pour {name}, maintenant.',
  'withholding.history': 'Contrôles précédents',
  'withholding.historyOf': 'Contrôles précédents de {name}',
  'withholding.recordedAt': 'enregistré le {when}',
  'withholding.recordTitle': 'Enregistrer un contrôle',
  'withholding.recordHint':
    'Saisissez ce que le service officiel affichait quand vous l’avez consulté. Vous êtes enregistré comme la personne qui a contrôlé.',
  'withholding.numberField': 'Numéro d’entreprise',
  'withholding.nameField': 'Nom de l’entreprise (facultatif)',
  'withholding.checkedAt': 'Contrôlé le',
  'withholding.outcome': 'Ce que le service a indiqué',
  'withholding.evidence': 'Preuve officielle (facultatif)',
  'withholding.evidenceHint':
    'La référence ou le texte donné par le service, si vous voulez le garder ici.',
  'withholding.save': 'Enregistrer le contrôle',
  'withholding.saved': 'Contrôle enregistré.',
  'withholding.badCompanyNumber': 'Ce n’est pas un numéro d’entreprise belge valide.',
  'withholding.future': 'Un contrôle ne peut pas être dans le futur.',
  'withholding.settingTitle': 'Quand un contrôle est périmé',
  'withholding.staleDays': 'Périmé après (jours)',
  'withholding.staleHint':
    'De 1 à 365 jours. La loi regarde le jour de chaque paiement : 1 jour convient à la plupart des bureaux.',
  'withholding.settingSaved': 'Enregistré.',
  'withholding.linkedProjects': 'Projet : {projects}',
  'withholding.noProjectLink':
    'Aucun projet ne relie cette entreprise. À partir du 1er janvier 2027, les données de l’ONSS ne peuvent être consultées que pour une entreprise avec laquelle vous avez ou envisagez un contrat (loi du 27 juin 1969, art. 12, § 4).',
  'withholding.forProject': 'pour {project}',
  'withholding.projectField': 'Projet (facultatif)',
  'withholding.noProjectOption': 'Aucun projet',
  'withholding.projectHint':
    'Le contrat pour lequel vous contrôlez, ou un contrat que vous envisagez.',
  'withholding.projectAdvice':
    'À partir du 1er janvier 2027, vous devez pouvoir justifier chaque consultation : indiquez le projet.',
  'withholding.unknownProject': 'Ce projet n’existe plus. Choisissez-en un autre.',
  'scope.chain.none': 'aucun sous-traitant (selon la chaîne)',
  'scope.chain.one': 'un sous-traitant (selon la chaîne)',
  'scope.chain.several': 'deux sous-traitants ou plus (selon la chaîne)',
  'scope.chain.unclear': 'un sous-traitant avec ses propres sous-traitants (selon la chaîne)',
  'projectScope.fromChain':
    'Selon la chaîne d’entreprises ci-dessous : votre entreprise est {role}, avec {levels}. Modifiez la chaîne pour les changer.',
  'projectScope.chainWithoutOwn':
    'La chaîne d’entreprises ci-dessous ne désigne pas encore votre entreprise, donc les sous-traitants en dessous ne sont pas connus. Ajoutez-y votre entreprise avec « C’est notre entreprise ».',
  'projectScope.chainClient':
    'La chaîne d’entreprises ci-dessous désigne votre entreprise comme maître d’ouvrage ; la déclaration de travaux reste donc non décidée. Un maître d’ouvrage qui construit pour son propre compte, ou pour aliéner le bien, est assimilé à un entrepreneur et déclare les travaux (art. 30bis, § 7) ; sinon, l’entrepreneur déclare. Corrigez la chaîne ou demandez à votre conseiller.',
  'chain.refused.reference':
    'Une référence de déclaration compte 13 chiffres ou lettres, sans I ni O.',
  'declarations.prefilled':
    'Rempli à partir du contrat du projet et de sa chaîne d’entreprises. Vérifiez avant d’enregistrer.',
  'officialIds.placePrefilled':
    'Rempli à partir de l’adresse et de la position du chantier. Vérifiez avant d’enregistrer.',
  'officialIds.numberFromChain':
    'Rempli à partir de la chaîne d’entreprises. Vérifiez avant d’enregistrer.',
  'workers.numberFromChain':
    'Enregistrer aussi le numéro d’entreprise {number} de la chaîne d’entreprises',
  'dossier.startsOn': 'commence le {date}',
  'dossier.withholdingLatest': 'Contrôle de retenue : {outcome}, {date}.',
  'dossier.withholdingNone': 'Aucun contrôle de retenue enregistré.',
  'choices.title': 'Choix de l’entreprise',
  'choices.linkHint': 'questions que la loi laisse ouvertes, tranchées pour votre entreprise',
  'settings.pages': 'Autres réglages',
  'choices.intro':
    'La loi laisse certaines questions ouvertes, et seule votre entreprise peut y répondre, avec les personnes nommées sur chaque carte. Flie part de la lecture prudente, indiquée comme valeur par défaut. Un choix modifie les conseils, les textes et les valeurs par défaut de Flie ; il n’empêche jamais personne de travailler. Rien sur cette page n’est un avis juridique.',
  'choices.back': 'Retour aux paramètres',
  'choices.law': 'Ce que dit la loi',
  'choices.who': 'Qui peut répondre pour votre entreprise',
  'choices.default': 'par défaut',
  'choices.changed': 'Modifié en dernier le {when} par {name}.',
  'choices.changedNoName': 'Modifié en dernier le {when}.',
  'choices.neverChanged': 'Pas encore modifié : Flie utilise la valeur par défaut.',
  'choices.save': 'Enregistrer les choix',
  'choices.saved': 'Choix enregistrés.',
  'choices.counting.title': 'Déclaration de travaux : « un seul sous-traitant »',
  'choices.counting.question':
    'Sous 5 000 €, un entrepreneur principal qui fait appel à un seul sous-traitant ne doit pas déclarer les travaux. Si votre sous-traitant direct en engage un lui-même, combien y a-t-il de sous-traitants ?',
  'choices.counting.law':
    'L’art. 31 de l’arrêté royal du 27 décembre 2007 exempte les entrepreneurs qui « font appel à un seul sous-traitant » pour des travaux inférieurs à 5 000 €. L’art. 30bis, § 1er, 4°, de la loi du 27 juin 1969 appelle sous-traitant quiconque travaille au contrat « directement ou indirectement, à quelque stade que ce soit », et un arrêté ne peut exempter plus que la loi ne le permet. Aucun texte ni instruction de l’ONSS ne dit quelle lecture s’applique.',
  'choices.counting.every-level':
    'Compter les sous-traitants à tous les niveaux : un sous-traitant direct avec le sien fait deux, et les travaux sont déclarés (la lecture de la loi)',
  'choices.counting.direct-only':
    'Compter seulement les sous-traitants directs (une lecture possible de l’arrêté royal)',
  'choices.counting.who': 'L’ONSS, votre secrétariat social ou un avocat en droit du travail.',
  'choices.agency.title': 'Présence officielle des intérimaires et des travailleurs détachés',
  'choices.agency.question':
    'Où votre entreprise enregistre-t-elle la présence officielle des intérimaires et des travailleurs détachés de l’étranger ?',
  'choices.agency.law':
    'Pour les intérimaires, l’art. 31octies de la loi sur le bien-être met les obligations d’enregistrement de l’employeur à charge de l’entreprise où ils travaillent, pas de l’agence. Il ne le dit pas pour les travailleurs détachés de l’étranger par leur propre employeur. Le numéro d’entreprise à indiquer n’est pas fixé : l’ONSS cite celui de l’agence, et l’arrêté royal peut se lire de deux façons. Personne ne l’a encore testé dans la simulation de l’ONSS.',
  'choices.agency.rsz-service':
    'Dans le service gratuit de l’ONSS, en dehors de Flie, jusqu’à ce qu’un test tranche',
  'choices.agency.flie': 'Par Flie, comme les autres travailleurs',
  'choices.agency.who': 'L’ONSS, l’agence ou votre secrétariat social.',
  'choices.agencyAdvice.rsz-service':
    'Intérimaires et travailleurs détachés : votre entreprise enregistre leur présence officielle dans le service gratuit de l’ONSS, en dehors de Flie.',
  'choices.agencyAdvice.flie':
    'Intérimaires et travailleurs détachés : votre entreprise les enregistre par Flie comme les autres travailleurs. Le numéro d’entreprise que l’ONSS accepte sur leur enregistrement n’a pas encore été testé.',
  'choices.withholding.title': 'Contrôles de l’obligation de retenue : durée et preuve',
  'choices.withholding.question':
    'Combien d’années votre entreprise conserve-t-elle un contrôle de l’obligation de retenue, et chaque contrôle doit-il porter la preuve du service ?',
  'choices.withholding.law':
    'Aucun texte lu ne fixe de durée pour conserver une vérification. Pour comparaison : les créances de l’ONSS se prescrivent par 3 ans (10 en cas de fraude) ; l’INASTI peut recouvrer une amende pendant 5 ans après que la décision est définitive ; les pièces comptables se conservent 7 ans. Un résultat vert reste valable jusqu’à la prochaine mise à jour mensuelle de l’ONSS. Selon l’ONSS, sa base de données fait preuve pour le volet social ; pour le volet fiscal, demandez une attestation à l’entrepreneur lorsque vous devez retenir sur une facture de 7 143 € ou plus (Code du recouvrement art. 55 § 5).',
  'choices.withholding.years': 'Conserver chaque contrôle (années)',
  'choices.withholding.yearsHint':
    'De 1 à 30. S’applique dès le prochain nettoyage de nuit après l’enregistrement.',
  'choices.withholding.rule':
    'Chaque contrôle est conservé jusqu’au 31 décembre, {years} ans après l’année de sa consultation, puis supprimé par le nettoyage de nuit. Le dernier contrôle d’une entreprise est conservé tant qu’il nomme un projet encore actif.',
  'choices.withholding.deletesNone':
    'Avec {years} ans, le prochain nettoyage de nuit ne supprime aucun contrôle.',
  'choices.withholding.deletesOne':
    'Avec {years} ans, le prochain nettoyage de nuit supprime 1 contrôle consulté avant le 1er janvier {year}. L’enregistrement seul ne supprime rien.',
  'choices.withholding.deletesMany':
    'Avec {years} ans, le nettoyage de nuit supprime {count} contrôles consultés avant le 1er janvier {year}, dès la nuit prochaine et au plus 100 par nuit. L’enregistrement seul ne supprime rien.',
  'choices.withholding.evidence': 'Preuve pour chaque contrôle',
  'choices.withholding.optional': 'Facultative',
  'choices.withholding.every-check': 'La demander à chaque contrôle (un rappel, jamais un blocage)',
  'choices.withholding.who': 'Votre comptable.',
  'choices.archive.title': 'Factures : Flie comme archive de l’entreprise',
  'choices.archive.question':
    'Flie doit-il conserver les fichiers de factures qu’il stocke comme archive de votre entreprise pendant la durée TVA de sept ans ?',
  'choices.archive.law':
    'Les factures se conservent 7 ans à partir du 1er janvier qui suit la date de la facture (Code TVA art. 60, depuis la loi du 18 décembre 2025). Le lieu est libre si elles peuvent être produites sur demande sans retard indu ; hors de Belgique uniquement sous forme électronique, avec un accès complet en ligne depuis la Belgique. L’origine, le contenu et la lisibilité doivent rester garantis pendant toute la durée. Le scan d’une facture papier n’est présumé être une copie fidèle, permettant de détruire le papier, que s’il est réalisé et conservé par un service d’archivage électronique qualifié (Code de droit économique art. XII.25 § 6), ce que Flie n’est pas.',
  'choices.archive.where':
    'Le lieu de stockage des fichiers a été choisi à la création du compte Cloudflare de l’installation ; la juridiction UE est recommandée en raison du RGPD, pas de la loi TVA. Voir le guide d’installation pour les entreprises (docs/company-deployment.md).',
  'choices.archive.off':
    'Non : Flie garde des copies de travail ; l’entreprise conserve son archive ailleurs',
  'choices.archive.on':
    'Oui : conserver les fichiers de factures dans Flie pendant la durée TVA de sept ans',
  'choices.archive.onNote':
    'Les factures et notes de crédit émises dans Flie sont alors marquées comme conservées jusqu’au 31 décembre de la septième année qui suit l’année de leur émission ; Flie ne supprime de toute façon aucune facture émise. Les tickets de frais approuvés sont alors conservés jusqu’au 31 décembre de la septième année qui suit la plus tardive de l’année de leur paiement et de l’année de leur envoi, car le Code TVA compte à partir de la date de la facture, que Flie n’enregistre pas. Ils gardent l’empreinte SHA-256 prise à l’envoi ; ni la conservation automatique ni l’effacement d’une personne ne les supprime plus tôt. Gardez aussi les originaux papier : la photo d’une facture papier dans Flie n’est pas présumée être une copie fidèle ; gardez le papier. C’est la durée TVA. Si votre exercice comptable ne correspond pas à l’année civile, ou si un ticket concerne un bâtiment sur lequel l’entreprise a déduit la TVA, la durée légale est plus longue : gardez-les dans votre propre comptabilité. Une facture reçue en PDF ou en XML peut être conservée sous forme électronique (Code TVA art. 60 § 6).',
  'choices.archive.offNote':
    'Désactiver ce choix plus tard ne supprime rien de ce qui est déjà conservé ; cela cesse seulement de prolonger la conservation des nouveaux fichiers.',
  'choices.archive.who': 'Votre comptable.',
  'choices.archive.export':
    'Pour une demande d’un contrôleur, exportez les factures d’une période : chaque fichier tel que conservé, avec un index de l’empreinte SHA-256 enregistrée à l’envoi et de celle calculée maintenant. L’export contient ce que Flie détient, que ce choix soit activé ou non ; seulement activé, les tickets approuvés sont conservés pendant la durée TVA de sept ans.',
  'choices.equipment.question':
    'L’entreprise tient-elle son registre des contrôles d’équipements dans Flie ?',
  'choices.equipment.off': 'Non : le bureau le tient ailleurs',
  'choices.equipment.on': 'Oui : le bureau note chaque contrôle dans Flie',
  'choices.equipment.note':
    'Les administrateurs notent ce qui a été contrôlé, par quelle entreprise, le jour, la conclusion du rapport et où il est conservé. Pas de copie ni de noms de personnes ; seuls les administrateurs le voient. Le désactiver masque le registre et ne supprime rien.',
  'choices.equipment.link': 'Ouvrir le registre',
  'equipment.title': 'Contrôles d’équipements',
  'equipment.hint':
    'Ce qui a été contrôlé, par quelle entreprise, et où le bureau conserve le rapport. Flie ne sait pas quel équipement doit être contrôlé ni à quelle fréquence, et ne bloque rien.',
  'equipment.off':
    'L’entreprise ne tient pas ce registre dans Flie. Un administrateur peut l’activer.',
  'equipment.add': 'Noter un contrôle',
  'equipment.kind': 'Type d’équipement',
  'equipment.kind.lifting': 'Engins et accessoires de levage',
  'equipment.kind.scaffold': 'Échafaudage',
  'equipment.kind.fall-protection': 'Protection contre les chutes',
  'equipment.kind.electrical': 'Installation électrique',
  'equipment.kind.other': 'Autre équipement',
  'equipment.name': 'Équipement',
  'equipment.identifier': 'Numéro de série ou de parc (facultatif)',
  'equipment.inspectedOn': 'Contrôlé le',
  'equipment.nextOn': 'Prochain contrôle au plus tard le (facultatif)',
  'equipment.nextHint': 'Le jour indiqué par le rapport. Flie n’en calcule aucun.',
  'equipment.liftingHint':
    'Engins qui lèvent des personnes, ou des charges au-dessus ou près de personnes : un contrôle par un organisme agréé avant la première utilisation et après une modification qui compte pour la sécurité, et un examen complet au moins tous les 12 mois. Câbles, chaînes, crochets et accessoires semblables au moins tous les trois mois. Cet organisme peut accepter une période plus longue, de 12 mois au plus, pour des engins pour marchandises peu utilisés (RGPT, art. 280 et 281).',
  'equipment.inspectedBy': 'Contrôlé par',
  'equipment.inspectedByHint': 'L’entreprise ou le service, pas le nom d’une personne.',
  'equipment.result': 'Ce que dit le rapport',
  'equipment.result.clear': 'Sans remarque',
  'equipment.result.remarks': 'Remarques à traiter',
  'equipment.result.out-of-use': 'À ne pas utiliser',
  'equipment.site': 'Chantier (facultatif)',
  'equipment.noSite': 'Aucun chantier',
  'equipment.reference': 'Où le rapport est conservé (facultatif)',
  'equipment.save': 'Noter le contrôle',
  'equipment.list': 'Contrôles notés',
  'equipment.none': 'Aucun contrôle noté.',
  'equipment.nextPassed': 'Jour du prochain contrôle dépassé',
  'equipment.inspectedShown': 'contrôlé le {date} par {company}',
  'equipment.nextShown': 'prochain au plus tard le {date}',
  'equipment.remove': 'Supprimer',
  'equipment.removeOne': 'Supprimer {name}, {date}',
  'equipment.confirmRemove':
    'Supprimer ce contrôle de {name} ? Uniquement pour une ligne notée par erreur.',
  'equipment.saved': 'Contrôle noté.',
  'equipment.removed': 'Contrôle supprimé.',
  'equipment.tooMany': 'Le registre est plein. Supprimez les lignes devenues inutiles.',
  'equipment.future': 'Choisissez aujourd’hui ou un jour antérieur.',
  'equipment.nextOrder': 'Le prochain contrôle doit suivre celui-ci.',
  'choices.accidents.question':
    'L’entreprise tient-elle un journal des accidents et des premiers secours dans Flie ?',
  'choices.accidents.off': 'Non : le bureau le tient ailleurs',
  'choices.accidents.on': 'Oui : les administrateurs notent chaque accident dans Flie',
  'choices.accidents.note':
    'Ce sont des données sur la santé d’un travailleur nommé. Le journal contient qui, quand, où, ce qui s’est passé et la décision du bureau, sans lésion, soins, incapacité ni salaire. Seuls les administrateurs le voient, et chaque consultation est enregistrée. Demandez à votre conseiller ce que la législation sur la vie privée exige avant de l’activer. Le désactiver masque le journal et ne supprime rien.',
  'choices.accidents.years': 'Années de conservation d’une ligne',
  'choices.accidents.yearsHint':
    'De 1 à 30. Les lignes plus anciennes sont supprimées la nuit, même si le journal est désactivé.',
  'choices.accidents.law':
    'Le Code du bien-être au travail demande un registre des premiers secours (art. I.5-6, § 3) et ne cite aucun délai dans le texte lu. Les fiches d’accident ou les copies de la déclaration sont conservées au moins dix ans (art. I.6-12). Ce journal ne remplace ni l’un ni l’autre.',
  'choices.accidents.who':
    'Votre conseiller en prévention, et votre conseiller en protection des données pour le délai.',
  'choices.accidents.link': 'Ouvrir le journal',
  'choices.installed.title': 'Déclarations de l’installateur',
  'choices.installed.question':
    'L’entreprise note-t-elle dans Flie les panneaux solaires, batteries, pompes à chaleur, points de recharge et chaudières au mazout placés ?',
  'choices.installed.off': 'Non : le bureau prépare les déclarations ailleurs',
  'choices.installed.on': 'Oui : les administrateurs les notent sur le bon de travail',
  'choices.installed.note':
    'Ceci conserve le nom, les coordonnées et le code EAN du client. Seuls les administrateurs les voient. Flie ne demande jamais le numéro de registre national. La désactivation masque les listes et ne supprime rien.',
  'choices.installed.years': 'Années de conservation d’un appareil',
  'choices.installed.yearsHint':
    'De 1 à 30. Les appareils plus anciens sont supprimés la nuit, même si ceci est désactivé.',
  'choices.installed.law':
    'En Flandre, l’installateur communique chaque mois au gestionnaire de réseau les panneaux solaires et batteries placés (décret sur l’énergie, art. 4.1.18/2), et chaque trimestre à VEKA les chaudières au mazout (art. 11.1/1.4). Les textes lus ne citent aucun délai de conservation.',
  'choices.installed.who': 'Votre conseiller en protection des données, pour le délai.',
  'choices.installed.link': 'Ouvrir les déclarations',
  'accidents.title': 'Accidents et premiers secours',
  'accidents.hint':
    'Les faits dont le bureau a besoin pour déclarer un accident à l’assureur. Flie ne déclare rien et ne conserve ni lésion, ni soins, ni incapacité, ni salaire.',
  'accidents.off':
    'L’entreprise ne tient pas ce journal dans Flie. Un administrateur peut l’activer.',
  'accidents.serious':
    'Après un accident grave, consultez tout de suite votre service de prévention : certains doivent être signalés immédiatement à l’inspection du travail. Flie ne juge pas de la gravité d’un accident. Un rapport circonstancié sur un accident grave doit parvenir à l’inspection dans les dix jours qui suivent l’accident (loi bien-être, art. 94ter).',
  'accidents.add': 'Noter un accident ou des premiers secours',
  'accidents.change': 'Modifier cette ligne',
  'accidents.worker': 'Travailleur',
  'accidents.chooseWorker': 'Choisissez un travailleur',
  'accidents.day': 'Jour de l’accident',
  'accidents.time': 'Heure',
  'accidents.told': 'L’entreprise l’a appris le',
  'accidents.otherEmployer':
    'Ce jour-là, ce travailleur était employé par {employer}. L’employeur déclare un accident à son propre assureur.',
  'accidents.kind': 'Type',
  'accidents.atWork': 'Au travail',
  'accidents.commuting': 'Sur le chemin du travail',
  'accidents.site': 'Chantier (facultatif)',
  'accidents.noSite': 'Aucun chantier',
  'accidents.place': 'Lieu',
  'accidents.activity': 'Ce que faisait le travailleur, et avec quoi',
  'accidents.event': 'Ce qui s’est mal passé',
  'accidents.eventHint': 'Ne décrivez ni la lésion ni les soins, et ne nommez personne.',
  'accidents.protection': 'Équipements de protection portés',
  'accidents.protection.helmet': 'Casque',
  'accidents.protection.gloves': 'Gants',
  'accidents.protection.glasses': 'Lunettes de sécurité',
  'accidents.protection.face-shield': 'Écran facial',
  'accidents.protection.vest': 'Veste de protection',
  'accidents.protection.high-visibility': 'Tenue de signalisation',
  'accidents.protection.hearing': 'Protection de l’ouïe',
  'accidents.protection.shoes': 'Chaussures de sécurité',
  'accidents.protection.fresh-air-mask': 'Masque respiratoire à apport d’air frais',
  'accidents.protection.filter-mask': 'Masque respiratoire à filtre',
  'accidents.protection.face-mask': 'Masque antiseptique',
  'accidents.protection.fall-protection': 'Protection contre les chutes',
  'accidents.protection.other': 'Autre',
  'accidents.police': 'Procès-verbal dressé',
  'accidents.thirdParty': 'Un tiers peut être responsable',
  'accidents.witnesses': 'Témoins présents',
  'accidents.known.yes': 'Oui',
  'accidents.known.no': 'Non',
  'accidents.known.unknown': 'Inconnu',
  'accidents.measures': 'Mesures pour éviter que cela se reproduise (facultatif)',
  'accidents.handling': 'Décision du bureau',
  'accidents.handling.undecided': 'Pas encore décidé',
  'accidents.handling.first-aid': 'Premiers secours seulement, pas de déclaration',
  'accidents.handling.declare': 'À déclarer à l’assureur',
  'accidents.handlingHint':
    'Un accident léger inscrit au registre des premiers secours n’est pas déclaré : pas de perte de salaire, pas d’incapacité, et des soins seulement sur le lieu de travail sans médecin (arrêté royal du 12 mars 2003, art. 1 et 2).',
  'accidents.firstAidRegister':
    'Notez-le aussi dans votre registre des premiers secours (Code du bien-être au travail, art. I.5-6, § 3). Ce journal n’est pas ce registre.',
  'accidents.worsened':
    'Accident léger du registre des premiers secours qui s’est aggravé : appris le (facultatif)',
  'accidents.worsenedHint':
    'Uniquement pour un accident noté d’abord comme léger. Dans tous les autres cas, les huit jours courent à partir de l’accident, même si vous l’avez appris plus tard (même arrêté, art. 2).',
  'accidents.declaredOn': 'Déclaré le (facultatif)',
  'accidents.reference': 'Référence de l’assureur (facultatif)',
  'accidents.save': 'Noter',
  'accidents.saveChange': 'Enregistrer la modification',
  'accidents.list': 'Noté',
  'accidents.kept':
    'Les lignes sont conservées {years} ans après l’année de l’accident, puis supprimées.',
  'accidents.none': 'Rien n’est noté.',
  'accidents.status.declared': 'Déclaré le {date}',
  'accidents.status.first-aid': 'Premiers secours seulement',
  'accidents.status.due': 'À déclarer au plus tard le {date}',
  'accidents.status.decide': 'À décider ; une déclaration est due au plus tard le {date}',
  'accidents.status.passed': 'Aucune déclaration notée ; le dernier jour était le {date}',
  'accidents.facts': 'Faits pour le formulaire de l’assureur',
  'accidents.factsHint':
    'Préparation seulement, avec les numéros du formulaire Fedris utilisé depuis le 1er juillet 2022.',
  'accidents.field.8': 'Nom de la victime',
  'accidents.field.16': 'Date d’entrée en service',
  'accidents.field.21': 'Jour et heure de l’accident',
  'accidents.field.22': 'Notification à l’employeur',
  'accidents.field.23': 'Nature de l’accident',
  'accidents.field.25': 'Lieu de l’accident',
  'accidents.field.28': 'Activité spécifique',
  'accidents.field.30': 'Événements déviants',
  'accidents.field.33': 'Procès-verbal',
  'accidents.field.34': 'Tiers responsable',
  'accidents.field.35': 'Témoins',
  'accidents.field.45': 'Moyens de protection',
  'accidents.field.46': 'Mesures de prévention prises',
  'accidents.notRecorded': 'non noté',
  'accidents.formOnly': 'À remplir sur le formulaire de l’assureur :',
  'accidents.formOnly.employer': 'numéros, adresse et compte bancaire de l’entreprise',
  'accidents.formOnly.person':
    'numéro national, adresse, langue, profession et contrat du travailleur',
  'accidents.formOnly.injury': 'la lésion, les soins et les conséquences',
  'accidents.formOnly.witnesses': 'noms et adresses des témoins et d’un tiers responsable',
  'accidents.formOnly.pay': 'salaire',
  'accidents.formOnly.fund': 'la mutualité',
  'accidents.changeButton': 'Modifier',
  'accidents.changeOne': 'Modifier {name}',
  'accidents.remove': 'Supprimer',
  'accidents.removeOne': 'Supprimer {name}',
  'accidents.confirmRemove': 'Supprimer la ligne de {name} ? C’est irréversible.',
  'accidents.saved': 'Enregistré.',
  'accidents.removed': 'Supprimé.',
  'accidents.tooMany': 'Le journal est plein. Supprimez les lignes devenues inutiles.',
  'accidents.future': 'Choisissez aujourd’hui ou un jour antérieur.',
  'accidents.before': 'Ce jour ne peut pas précéder l’accident.',
  'accidents.stale': 'Quelqu’un a modifié cette ligne entre-temps. Rouvrez-la.',
  'accidentNext.look': 'Chercher les heures de ce jour',
  'accidentNext.planned': 'Heures prévues ce jour-là',
  'accidentNext.recorded': 'Temps enregistré ce jour-là',
  'accidentNext.committee': 'Commission paritaire',
  'accidentNext.time.start': 'début',
  'accidentNext.time.break': 'pause',
  'accidentNext.time.resume': 'reprise',
  'accidentNext.time.stop': 'fin',
  'accidentNext.title': 'Que demande encore la loi ?',
  'accidentNext.hint':
    'Vos réponses restent sur cet écran. Flie ne les enregistre pas et ne les envoie pas.',
  'accidentNext.outcome': 'Ce que l’accident a causé',
  'accidentNext.outcome.unknown': 'Pas encore connu',
  'accidentNext.outcome.death': 'Le travailleur est décédé',
  'accidentNext.outcome.permanent': 'Une lésion permanente',
  'accidentNext.outcome.listed': 'Une lésion temporaire de la liste ci-dessous',
  'accidentNext.outcome.other': 'Une autre lésion temporaire, ou aucune',
  'accidentNext.injuries': 'Lésions temporaires de la liste',
  'accidentNext.injury.wound': 'une plaie avec perte de tissu et plusieurs jours d’incapacité',
  'accidentNext.injury.fracture': 'une fracture',
  'accidentNext.injury.amputation': 'une amputation',
  'accidentNext.injury.internal':
    'une commotion ou lésion interne qui peut menacer la vie sans traitement',
  'accidentNext.injury.electricity':
    'un effet nocif de l’électricité et plusieurs jours d’incapacité',
  'accidentNext.injury.burn':
    'une brûlure avec plusieurs jours d’incapacité, une brûlure chimique ou interne, ou une gelure',
  'accidentNext.injury.poisoning': 'une intoxication aiguë',
  'accidentNext.injury.suffocation': 'une asphyxie ou une noyade',
  'accidentNext.injury.radiation':
    'un rayonnement autre que la chaleur et plusieurs jours d’incapacité',
  'accidentNext.onList': 'Ce qui s’est passé, ou un objet concerné, figure-t-il sur la liste ?',
  'accidentNext.lists': 'Les événements et objets de la liste',
  'accidentNext.event.electric': 'une panne électrique, une explosion ou un incendie',
  'accidentNext.event.spill': 'un débordement, un renversement, une fuite ou un dégagement',
  'accidentNext.event.collapse': 'un objet qui s’est rompu, a glissé, est tombé ou s’est effondré',
  'accidentNext.event.control':
    'la perte de contrôle d’une machine, d’un véhicule, d’un outil à main ou d’un objet',
  'accidentNext.event.height': 'une chute de hauteur',
  'accidentNext.event.caught': 'le fait d’être happé ou entraîné par un objet',
  'accidentNext.object.scaffold': 'un échafaudage ou une construction en surface',
  'accidentNext.object.trench': 'une excavation, une tranchée, un puits ou un tunnel',
  'accidentNext.object.installation': 'une installation',
  'accidentNext.object.machine': 'une machine ou un appareil',
  'accidentNext.object.conveyor': 'un dispositif de convoyage, de transport et de stockage',
  'accidentNext.object.vehicle': 'un véhicule de transport terrestre',
  'accidentNext.object.substance': 'une substance chimique, explosive, radioactive ou biologique',
  'accidentNext.object.safety': 'des dispositifs ou équipements de sécurité',
  'accidentNext.object.weapon': 'une arme',
  'accidentNext.object.animal': 'un animal, un micro-organisme ou un virus',
  'accidentNext.fourDays': 'Le travailleur est ou était en incapacité quatre jours ou plus',
  'accidentNext.step.inspection-now':
    'Signalez-le maintenant à l’inspection Contrôle du bien-être au travail : nom et numéro d’entreprise de la société, nom du travailleur, jour et lieu, conséquences probables et, brièvement, ce qui s’est passé (Code, art. I.6-3).',
  'accidentNext.step.report-ten-days':
    'Faites-le examiner tout de suite par votre service de prévention. Le rapport circonstancié doit parvenir à l’inspection au plus tard le {date} (loi bien-être, art. 94ter). Cela vaut pour tout accident grave.',
  'accidentNext.step.inspection-maybe':
    'Pas encore clair. Appelez votre service de prévention aujourd’hui : un décès, ou une lésion permanente avec un événement ou un objet de la liste, doit être signalé immédiatement à l’inspection.',
  'accidentNext.step.sheet':
    'Quatre jours ou plus : le service de prévention établit une fiche d’accident. Un formulaire de l’assureur entièrement rempli peut la remplacer. Conservez-la au moins dix ans au siège d’exploitation concerné (Code, art. I.6-12).',
  'accidentNext.step.not-serious':
    'Avec ces réponses, ce n’est pas un accident grave au sens du Code (art. I.6-2). Votre service de prévention peut le confirmer.',
  'accidentNext.step.commuting':
    'Les règles sur les accidents graves visent le lieu de travail même, pas le chemin du travail (loi bien-être, art. 94bis). La déclaration à l’assureur reste due.',
  'accidentNext.source':
    'Code du bien-être au travail, art. I.6-2, I.6-3 et I.6-12 et annexes I.6-1 à I.6-3. La page de Fedris, qui n’est pas une loi, dit de signaler immédiatement tout accident grave. Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'choices.workerFields.title': 'Tickets : fournisseur et numéro de facture par les travailleurs',
  'choices.workerFields.question':
    'Le formulaire de ticket sur le téléphone d’un travailleur demande-t-il le fournisseur et le numéro de facture ?',
  'choices.workerFields.off':
    'Non : le formulaire reste court ; le bureau les complète lors du contrôle',
  'choices.workerFields.on': 'Oui : les travailleurs peuvent les saisir, jamais obligatoires',
  'choices.workerFields.note':
    'Dans les deux cas, le bureau peut compléter ou corriger les deux lors de l’approbation, et ils figurent dans le fichier du comptable et dans les factures d’une période. Les écrans d’un travailleur restent simples, sauf si l’entreprise a besoin de plus.',
  'choices.mobility.title': 'Déplacements journaliers : kilomètres de l’année',
  'choices.mobility.question': 'Que totalise la page des déplacements journaliers ?',
  'choices.mobility.count':
    'Les kilomètres de chaque ouvrier sur l’année, pour le jour de mobilité',
  'choices.mobility.note':
    'Désactivé par défaut. Seuls les administrateurs voient le total. Il utilise les déplacements déjà enregistrés et ne conserve rien de plus ; le désactiver ne supprime rien.',
  'choices.regional.title': 'Règles par région et pour la Belgique',
  'choices.regional.question': 'Quelles règles Flie montre-t-il ?',
  'choices.regional.dust': 'Flandre : poussière des travaux en plein air',
  'choices.regional.dewatering': 'Flandre : rabattement de nappe',
  'choices.regional.walloonSoil': 'Wallonie : terres excavées',
  'choices.regional.brusselsSoil': 'Bruxelles : terres excavées',
  'choices.regional.flemishSoil': 'Flandre : terres excavées',
  'choices.regional.flemishCrusher': 'Flandre : concasseur sur chantier',
  'choices.regional.brusselsWaste': 'Bruxelles : déchets de construction',
  'choices.regional.flemishWaste': 'Flandre : déchets de construction',
  'choices.regional.walloonWaste': 'Wallonie : déchets de construction',
  'choices.regional.finds': 'Chaque région : une découverte archéologique pendant les travaux',
  'choices.regional.flemishAsbestos': 'Flandre : enlever soi-même de l’amiante',
  'choices.regional.flemishDischarge': 'Flandre : rejeter l’eau pompée',
  'choices.regional.brusselsHours': 'Bruxelles : horaires d’un chantier',
  'choices.regional.brusselsDewatering': 'Bruxelles : rabattre la nappe',
  'choices.regional.gasProof':
    'Nouvelle installation de gaz : ce que demande le gestionnaire de réseau',
  'choices.regional.energyPapers': 'Performance énergétique : ce que l’entrepreneur transmet',
  'choices.regional.asbestos': 'Belgique : amiante avant et pendant les travaux',
  'choices.regional.electrical': 'Belgique : contrôle d’une installation électrique avant usage',
  'choices.regional.note':
    'Les administrateurs et les responsables du chantier voient les règles de chantier sur la page d’un chantier actif : les règles régionales si cette région est enregistrée, celle sur l’amiante sur chaque chantier en Belgique. Les règles sur le gaz, l’électricité et la performance énergétique figurent avec les certificats d’un projet, pour les administrateurs seulement. Ce sont des conseils : rien n’est enregistré ni bloqué.',
  'choices.diary.title': 'Journal de chantier : journées froides et chaudes',
  'choices.diary.question': 'Que propose le journal de chantier ?',
  'choices.diary.temperature':
    'Une liste de mesures à cocher pour une journée marquée froide ou chaude',
  'choices.diary.note':
    'Désactivé par défaut. Le chef d’équipe ou le bureau marque la journée ; Flie ne mesure rien et n’affiche aucune température. Les journées déjà marquées restent dans le journal si vous désactivez ce choix.',
  'choices.workerScreens.title': 'Ce que montre le téléphone d’un travailleur',
  'choices.workerScreens.question':
    'Pointer l’arrivée et le départ est la tâche principale d’un travailleur : Aujourd’hui ne montre que cela et les obligations du jour. Activez ce que vos travailleurs font aussi sur le téléphone.',
  'choices.workerScreens.expenseReceipts': 'Les travailleurs remettent leurs tickets de frais',
  'choices.workerScreens.timeOff': 'Les travailleurs demandent leurs congés dans Flie',
  'choices.workerScreens.snags': 'Les travailleurs voient et notent les réserves',
  'choices.workerScreens.trips': 'Les conducteurs notent leurs trajets sur le téléphone',
  'choices.workerScreens.materials': 'Les travailleurs notent le matériel sur les bons de travail',
  'choices.workerScreens.signature': 'Le client signe sur le téléphone du travailleur',
  'choices.workerScreens.firstAid': 'Les travailleurs voient une carte de premiers secours',
  'choices.workerScreens.firstAidLink': 'Ce que dit la carte de premiers secours',
  'firstAid.title': 'Premiers secours',
  'firstAid.people': 'Qui donne les premiers secours',
  'firstAid.reach': 'Comment les joindre',
  'firstAid.boxPlace': 'Où se trouve la boîte de secours',
  'firstAid.prevention': 'Conseillers en prévention',
  'firstAid.workRulesPlace': 'Où lire le règlement de travail',
  'firstAidSettings.title': 'Carte de premiers secours',
  'firstAidSettings.back': 'Choix de l’entreprise',
  'firstAidSettings.intro':
    'Ce que les travailleurs lisent sur leur téléphone, aussi sans connexion une fois Aujourd’hui chargé. Une ligne laissée vide n’est pas affichée.',
  'firstAidSettings.on':
    'La carte est activée : toute personne ayant une fiche de travailleur la voit sur Aujourd’hui dès que vous remplissez une ligne.',
  'firstAidSettings.off':
    'La carte est désactivée : personne ne la voit encore. Vous pouvez la préparer ici et l’activer dans Choix de l’entreprise.',
  'firstAidSettings.peopleHint':
    'Toute personne qui voit la carte voit ces noms. Une personne désactivée ou effacée quitte la carte d’elle-même.',
  'firstAidSettings.tooMany': 'Choisissez au plus 20 personnes.',
  'firstAidSettings.reachHint':
    'Par exemple un numéro de l’entreprise, ou l’endroit où elles se trouvent d’habitude sur le chantier. N’indiquez pas un numéro privé sans l’accord de la personne.',
  'firstAidSettings.boxPlaceHint':
    'Par exemple : dans chaque camionnette, derrière le siège du conducteur.',
  'firstAidSettings.preventionHint':
    'Le conseiller interne et le service externe, avec leur numéro de téléphone ou adresse e-mail professionnels.',
  'firstAidSettings.workRulesPlaceHint': 'Par exemple : au bureau et dans la baraque de chantier.',
  'firstAidSettings.law':
    'Le règlement de travail indique où joindre la personne qui donne les premiers secours et où se trouve la boîte de secours (loi sur les règlements de travail, art. 6, § 1er, 8° et 9°), et un avis affiché à un endroit visible dit où consulter le règlement de travail (art. 15). Cette carte ne remplace ni l’un ni l’autre. Un spécialiste n’a pas relu ce texte.',
  'firstAidSettings.saved':
    'Enregistré. Les téléphones l’affichent au prochain chargement d’Aujourd’hui.',
  'choices.workerScreens.deliveries': 'Les travailleurs notent les livraisons de matériel',
  'choices.workerScreens.vehiclePapers':
    'Les conducteurs voient jusqu’à quand le certificat de contrôle de leur véhicule est valable (sur la carte des trajets)',
  'choices.workerScreens.serviceJobs':
    'Les travailleurs ouvrent l’appareil ou la plainte de leur bon de travail, et notent la visite ou la réparation',
  'choices.workerScreens.productSheets':
    'Les travailleurs ouvrent les fiches de données de sécurité de leurs chantiers du jour',
  'choices.workerScreens.note':
    'Chaque choix est désactivé par défaut. Le désactiver le masque sur le téléphone et ne refuse rien : un ticket, trajet, demande ou réserve déjà sur un téléphone est toujours accepté, et les tickets d’un travailleur en attente de décision ou refusés ainsi que ses demandes de congé récentes restent visibles. Les superviseurs et administrateurs gardent toutes les cartes.',
  'crewPermits.until': 'jusqu’au {date}',
  'schedule.daysOffSoon': "Jours de congé de l'entreprise, six prochaines semaines",
  'choices.archive.exportLink': 'Factures d’une période',
  'choices.receipts.title': 'Durée de conservation des tickets de frais décidés',
  'choices.receipts.question':
    'Combien d’années les tickets décidés et leurs photos sont-ils conservés ?',
  'choices.receipts.law':
    'Sept ans : Code TVA art. 60 (depuis la loi du 18 décembre 2025) et Code de droit économique art. III.86. Un ticket pour la construction, l’achat ou la rénovation durable d’un bâtiment utilisé par l’entreprise et sur lequel la TVA a été déduite se conserve 15 ans, ou 25 si le bâtiment est loué avec TVA (AR n° 3, art. 11 § 4). Remettez-les à votre comptable.',
  'choices.receipts.current': 'Actuellement : {years} ans après l’année de la décision.',
  'choices.receipts.link': 'Le modifier dans les paramètres, sous Durées de conservation',
  'choices.receipts.who': 'Votre comptable.',
  'choices.payroll.title': 'Intérimaires dans le fichier de paie',
  'choices.payroll.question':
    'Les jours payés par une agence d’intérim doivent-ils figurer dans votre fichier de paie ?',
  'choices.payroll.law':
    'L’agence est l’employeur (loi du 24 juillet 1987, art. 7). Pendant qu’ils travaillent chez vous, votre entreprise reste responsable des règles sur la durée du travail (art. 19). Laisser ces jours hors de votre fichier de paie ne veut pas dire ne pas les communiquer : convenez avec l’agence de la façon dont elle reçoit les heures prestées.',
  'choices.payroll.current': 'Actuellement : {choice}',
  'choices.payroll.link': 'Le modifier dans les paramètres, sous Fichier de paie',
  'choices.payroll.who': 'Votre bureau de paie ou secrétariat social.',
  'compliance.reason.subcontractors-every-level':
    'Votre entreprise compte les sous-traitants à tous les niveaux : avec celui d’un sous-traitant, il y en a deux ou plus, et aucun montant n’est exempté.',
  'compliance.reason.below-threshold-direct-only':
    'Sous 5 000 € avec un seul sous-traitant direct : votre entreprise ne compte que les sous-traitants directs. Comptés à tous les niveaux, comme le lit la loi, il y en a deux et les travaux seraient déclarés.',
  'scope.changed.counting': 'choix de l’entreprise sur le comptage des sous-traitants',
  'withholding.evidenceReminder':
    'Votre entreprise demande la preuve du service à chaque contrôle. Vous pouvez quand même enregistrer sans elle.',
  'withholding.keptYears':
    'Votre entreprise conserve les contrôles {years} ans (Choix de l’entreprise) : jusqu’au 31 décembre de l’année située autant d’années après le contrôle, puis le nettoyage de nuit les supprime.',
  // Advice before a payment to a counterparty (BC3, ADR 0053).
  'withholding.beforePayment':
    'Avant un paiement : ce que disent vos contrôles le jour où vous payez',
  'paymentAdvice.earlierReading': 'Lecture des vérifications antérieures de cette entreprise…',
  'paymentAdvice.earlierFailed':
    'Les vérifications antérieures de cette entreprise n’ont pas pu être lues : Flie ne dit rien sur ce jour.',
  'paymentAdvice.earlierCut':
    'Flie a lu les {count} dernières vérifications de cette entreprise, toutes postérieures à ce jour. Une vérification plus ancienne peut exister : Flie ne dit rien sur ce jour.',
  'paymentAdvice.title': 'Avant un paiement',
  'paymentAdvice.titleFor': 'Avant un paiement à {name}',
  'paymentAdvice.hint':
    'Choisissez l’entreprise que vous allez payer, ou que vous avez payée, et le jour du paiement. Flie montre ce que vos contrôles de retenue enregistrés disent de ce jour. Rien n’est enregistré ici.',
  'paymentAdvice.never':
    'Un conseil seulement. Flie ne bloque ni n’effectue aucun paiement et ne dit jamais qu’un paiement est autorisé. Un montant à retenir est une proposition que vous confirmez.',
  'paymentAdvice.paymentTitle': 'Le paiement',
  'paymentAdvice.company': 'Entreprise que vous payez',
  'paymentAdvice.chooseCompany': 'Choisissez une entreprise',
  'paymentAdvice.day': 'Jour du paiement',
  'paymentAdvice.badDay': 'Choisissez le jour du paiement.',
  'paymentAdvice.adviceFor': 'Payer {name}',
  'paymentAdvice.beforePaying': 'Avant de payer',
  'paymentAdvice.line.none':
    'Aucun contrôle de retenue n’est enregistré pour cette entreprise à cette date ou avant, donc Flie ne peut pas dire si vous devez retenir. Consultez le service officiel et enregistrez ce qu’il indique.',
  'paymentAdvice.line.stale':
    'Le dernier contrôle est, à cette date, plus ancien que la période de {days} jours choisie par votre entreprise. Contrôlez à nouveau le jour où vous payez.',
  'paymentAdvice.line.other-day':
    'Le dernier contrôle date d’un jour antérieur. La loi regarde les dettes de l’entreprise le jour de chaque paiement : un contrôle le jour où vous payez est le choix prudent.',
  'paymentAdvice.line.obligation':
    'Le dernier contrôle indiquait une obligation de retenue. Après un contrôle récent, Flie propose les montants ci-dessous.',
  'paymentAdvice.line.unavailable':
    'Lors du dernier contrôle, le service n’a pas répondu. Ce n’est pas « pas d’obligation » : contrôlez à nouveau.',
  'paymentAdvice.line.same-day':
    'Un contrôle ce jour-là indiquait pas d’obligation de retenue. C’est ce qui a été enregistré, pas une autorisation.',
  'paymentAdvice.line.later':
    'Contrôles enregistrés après ce jour : {count}. Ils ne montrent pas les dettes de ce jour.',
  'paymentAdvice.age.same': 'le jour du paiement',
  'paymentAdvice.age.one': '1 jour avant le paiement',
  'paymentAdvice.age.many': '{count} jours avant le paiement',
  'paymentAdvice.record': 'Enregistrer un contrôle pour {name}',
  'paymentAdvice.staleSetting':
    'Votre entreprise considère un contrôle comme périmé après {days} jours. Modifiez-le sous Contrôles de retenue ; c’est votre choix, pas un délai légal.',
  'paymentAdvice.back': 'Retour aux contrôles de retenue',
  // A proposed withholding on a payment (BC34, ADR 0073).
  'withholdingProposal.title': 'Retenue proposée',
  'withholdingProposal.hint':
    'Indiquez le paiement et ce que le service officiel affiche le jour où vous payez. Flie propose les montants ; vous les confirmez ou les modifiez. Convenez-en avec votre comptable. Flie n’envoie et ne paie rien, et ne conserve les montants que si vous enregistrez le paiement.',
  'withholdingProposal.kind': 'Ce que vous payez',
  'withholdingProposal.kind.invoice': 'Une facture, ou une partie',
  'withholdingProposal.kind.advance': 'Un acompte sans facture',
  'withholdingProposal.kind.credit-note': 'Une facture avec une note de crédit',
  'withholdingProposal.reference': 'Numéro de facture (facultatif)',
  'withholdingProposal.invoice': 'Facture entière, hors TVA (€)',
  'withholdingProposal.payment': 'Ce paiement, hors TVA (€)',
  'withholdingProposal.vat': 'TVA payée en même temps (€)',
  'withholdingProposal.shown': 'Le service affiche une obligation pour',
  'withholdingProposal.regime.rsz': 'Dettes sociales (ONSS)',
  'withholdingProposal.regime.tax': 'Dettes fiscales (SPF Finances)',
  'withholdingProposal.regime.rsvz': 'Cotisations d’indépendant (INASTI)',
  'withholdingProposal.certificateDebt': 'Dette sur l’attestation (€, facultatif) : {name}',
  'withholdingProposal.certificateDay': 'Attestation délivrée le : {name}',
  'withholdingProposal.confirm': 'Retenir (€) : {name}',
  'withholdingProposal.why': 'Proposition : {amount}, {percent} % hors TVA. {source}.',
  'withholdingProposal.note.limited-by-certificate': 'Limité à la dette sur l’attestation.',
  'withholdingProposal.note.certificate-not-valid':
    'L’attestation n’est pas utilisée : elle est valable 20 jours après sa délivrance.',
  'withholdingProposal.note.invoice-below-certificate':
    'L’attestation n’est pas utilisée : elle compte à partir d’une facture de 7 143 €.',
  'withholdingProposal.note.dropped-both-debts':
    'Rien pour l’INASTI tant que des dettes sociales et fiscales sont affichées.',
  'withholdingProposal.note.before-start':
    'Cette retenue n’avait pas encore commencé le jour du paiement.',
  'withholdingProposal.refusal.advance':
    'Aucun montant proposé. La loi demande une retenue à chaque paiement d’une partie du prix, et un acompte semble en faire partie. Demandez à votre comptable avant de payer.',
  'withholdingProposal.refusal.credit-note':
    'Aucun montant proposé : les textes lus par le projet ne disent rien des notes de crédit. Demandez à votre comptable.',
  'withholdingProposal.refusal.bad-amount':
    'Indiquez la facture et le paiement, par exemple 1250,50.',
  'withholdingProposal.refusal.part-exceeds-invoice':
    'Le paiement dépasse la facture entière. Vérifiez les deux montants.',
  'withholdingProposal.refusal.none-shown': 'Cochez ce que le service affiche.',
  'withholdingProposal.badConfirmed':
    'Indiquez chaque montant à retenir ; ensemble, ils ne peuvent pas dépasser le paiement hors TVA.',
  'withholdingProposal.rest':
    'Retenu : {withheld}. Reste pour l’entreprise : {rest}, TVA comprise.',
  'withholdingProposal.download': 'Télécharger la liste pour votre banque ou comptable',
  'withholdingProposal.record': 'Enregistrer ce paiement',
  'withholdingProposal.rates':
    'Taux version {version}, d’après des textes lus jusqu’au {day}. Aucun spécialiste ne les a validés.',
  'inventory.link': 'Toutes les obligations et ce que Flie couvre',
  'agreements.title': 'Conventions collectives de travail',
  'agreements.linkHint':
    'les conventions derrière les montants et dates de Flie, et depuis quand elles lient',
  'agreements.back': 'Paramètres',
  'agreements.intro':
    'Les conventions de la construction (commission paritaire 124) derrière les montants et dates que Flie propose, et depuis quand chacune lie.',
  'agreements.never':
    'Cette liste n’est pas complète et aucun spécialiste ne l’a vérifiée. Votre secrétariat social sait quelles conventions s’appliquent à votre entreprise.',
  'agreements.used': 'Utilisées par Flie',
  'agreements.unused': 'Dans la liste, pas encore utilisées par Flie',
  'agreements.number': 'N° {number}/CO/124 du {date}',
  'agreements.changes': 'Modifie le n° {number}/CO/124.',
  'agreements.state.not-yet': 'Pas encore en vigueur',
  'agreements.state.in-force': 'En vigueur',
  'agreements.state.ending': 'Expire bientôt',
  'agreements.state.ended': 'Expirée',
  'agreements.runs': 'Court du {from} au {until}.',
  'agreements.runsOpen': 'Court à partir du {from}, sans date de fin.',
  'agreements.followed': 'Suivie par le n° {number}/CO/124.',
  'agreements.successorUnknown':
    'Successeur inconnu : vérifiez auprès de votre secrétariat social.',
  'agreements.binds.decree':
    'Lie tous les employeurs de la CP 124 à partir du {from} : arrêté royal du {signed}, Moniteur belge du {published}.',
  'agreements.checkMonth':
    'Si vous n’appliquiez pas encore cette convention avant la publication de l’arrêté, demandez à votre service de paie de vérifier les salaires de {month}.',
  'agreements.checkMonths':
    'Si vous n’appliquiez pas encore cette convention avant la publication de l’arrêté, demandez à votre service de paie de vérifier les salaires de {from} à {to}.',
  'agreements.binds.noDecree': 'Arrêté royal la rendant obligatoire pour tous : inconnu.',
  'agreements.binds.notice':
    'Sans cet arrêté, elle lie les employeurs non membres des organisations signataires à partir du {from}, sauf clause contraire écrite d’un contrat individuel : avis au Moniteur belge du {published}.',
  'agreements.binds.noNotice': 'Date de l’avis au Moniteur belge : inconnue.',
  'agreements.usedIn': 'Utilisée dans',
  'agreements.law':
    'Calcul des dates : loi du 5 décembre 1968, art. 25, 26, 31 et 32. Un arrêté royal rétroagit au début de la convention, au plus un an avant sa publication. Un avis compte quinze jours après sa publication.',
  'agreements.behind': 'Convention collective derrière ces chiffres :',
  'ownAgreements.title': 'Ajoutées par votre entreprise',
  'ownAgreements.intro':
    'Les conventions qui ne sont pas dans la liste ci-dessus, comme une convention de votre propre entreprise. Recopiez-les de la convention elle-même ; Flie ne recherche rien, et aucun chiffre dans Flie ne change à cause d’elles.',
  'ownAgreements.none': 'Aucune convention ajoutée.',
  'ownAgreements.add': 'Ajouter une convention',
  'ownAgreements.name': 'Son objet',
  'ownAgreements.number': 'Numéro d’enregistrement, s’il est connu (par exemple 123456/CO/124)',
  'ownAgreements.concludedOn': 'Conclue le',
  'ownAgreements.startsOn': 'En vigueur à partir du',
  'ownAgreements.endsOn': 'Dernier jour (laisser vide sans date de fin)',
  'ownAgreements.noticeOn': 'Avis au Moniteur belge, s’il est connu',
  'ownAgreements.decreeSignedOn': 'Arrêté royal du, s’il existe',
  'ownAgreements.decreePublishedOn': 'Arrêté royal publié le',
  'ownAgreements.record': 'Ajouter la convention',
  'ownAgreements.recorded': 'Ajoutée : {title}.',
  'ownAgreements.remove': 'Supprimer',
  'ownAgreements.removeOne': 'Supprimer {title}',
  'ownAgreements.removed': 'Supprimée : {title}.',
  'ownAgreements.concluded': 'Conclue le {date}',
  'ownAgreements.numbered': 'N° {number} du {date}',
  'ownAgreements.taken': 'Une convention avec ce numéro est déjà dans votre liste.',
  'ownAgreements.full':
    'Votre liste est pleine (100 conventions). Supprimez-en une dont vous n’avez plus besoin.',
  'ownAgreements.titleNeeded': 'Indiquez l’objet de la convention, en 160 caractères au maximum.',
  'ownAgreements.daysNeeded': 'Indiquez le jour de la conclusion et le jour du début.',
  'ownAgreements.endBeforeStart': 'Le dernier jour précède le premier jour.',
  'ownAgreements.decreeDays':
    'Indiquez les deux jours de l’arrêté royal, ou aucun. Il est publié le jour de sa signature ou après.',
  'ownAgreements.binds.decree':
    'Lie tous les employeurs de sa commission paritaire à partir du {from} : arrêté royal du {signed}, Moniteur belge du {published}.',
  'ownAgreements.binds.notice':
    'Si elle a été conclue en commission paritaire, elle lie les employeurs non membres des organisations signataires à partir du {from}, sauf clause contraire écrite d’un contrat individuel : avis au Moniteur belge du {published}. Un employeur qui l’a signée est lié dès le début.',
  'ownAgreements.binds.unknown':
    'Un employeur qui l’a signée, ou membre d’une organisation signataire, est lié dès le début (loi du 5 décembre 1968, art. 19). Aucun avis ni arrêté royal n’est indiqué.',
  'agreements.version': 'Liste version {number} du {date}.',
  'allowances.title': 'Suppléments et indemnités du secteur',
  'allowances.link': 'Suppléments, chèques-repas, outillage, et nourriture et logement',
  'allowances.intro':
    'Ce que les conventions de la construction (commission paritaire 124) ajoutent au salaire horaire des ouvriers, avec la convention derrière chaque chiffre.',
  'allowances.never':
    'Flie ne calcule aucun salaire. Les heures avec supplément et l’usage d’outils personnels peuvent être notés par ouvrier si vous l’activez dans Choix de l’entreprise. La liste n’est pas complète et aucun spécialiste ne l’a vérifiée : demandez à votre secrétariat social. Les déplacements et la mobilité ont leur propre convention.',
  'allowances.article': 'n° {agreement}/CO/124, art. {articles}',
  'allowances.supplements': 'Suppléments sur le salaire horaire',
  'allowances.supplements.source':
    'Convention du 12 juin 2014, en vigueur depuis le 1er juillet 2014 et obligatoire pour tout employeur de la CP 124 par l’arrêté royal du 10 avril 2015. Lue le 23 décembre 2026.',
  'allowances.rule.time':
    'Un supplément pour travaux spéciaux n’est dû que pour le temps réellement consacré à ces travaux (art. 2 et 3).',
  'allowances.rule.combine':
    'Deux suppléments d’un même article ne peuvent être cumulés, et ensemble les suppléments pour travaux spéciaux ne dépassent jamais 50 % du salaire normal (art. 4). Dans d’autres langues, l’explication du SPF Emploi parle de la même « rubrique », ce qui permettrait plus de cumuls : renseignez-vous avant de cumuler travaux insalubres et pénibles.',
  'allowances.search': 'Chercher le type de travail',
  'allowances.none':
    'Aucun supplément de cette liste ne correspond. Cela ne signifie pas qu’aucun n’est dû.',
  'allowances.hours': 'Équipes, nuit et marée',
  'allowances.danger': 'Travaux spéciaux : hauteur et danger',
  'allowances.unhealthy': 'Travaux insalubres',
  'allowances.heavy': 'Travaux incommodes ou pénibles',
  'allowances.meals': 'Chèques-repas',
  'allowances.meals.count':
    'Un chèque par jour réellement travaillé. Une entreprise qui applique plusieurs régimes de travail peut compter les heures à la place, selon les règles de la sécurité sociale.',
  'allowances.meals.employer':
    'Si l’entreprise n’accordait pas de chèques avant le 1er avril 2026 : l’employeur paie 1,50 € par chèque dès ce jour et 2,00 € dès le 1er juillet 2026 ; l’ouvrier au moins 1,09 €.',
  'allowances.meals.already':
    'Si elle en accordait déjà : la part patronale augmente des mêmes montants, jusqu’au maximum légal. Des exceptions valent pour les entreprises qui les ont instaurés ou augmentés en 2026 avant le 1er avril (art. 10). Celle qui avait converti les écochèques en un avantage équivalent et le maintient intégralement peut limiter l’instauration ou l’augmentation du 1er avril 2026 à 1,00 € par chèque (art. 20).',
  'allowances.meals.when':
    'Crédités chaque mois. Le nombre est corrigé au plus tard le dernier jour du mois qui suit le trimestre.',
  'allowances.meals.note':
    'Pas pour les étudiants ni les flexi-jobs. Le registre du SPF ETCS mentionne un arrêté royal du 17 décembre 2026 pour la convention 199088, pas encore trouvé au Moniteur belge ; aucun n’est connu pour la 200904. Lu le 24 décembre 2026.',
  'allowances.kit': 'Outillage, vêtements, et nourriture et logement',
  'allowances.kit.tools':
    'Outillage personnel, 0,04 € par heure travaillée : marbriers et tailleurs de pierres, menuisiers, charpentiers et escaliéteurs en menuiserie, plombiers-zingueurs, charpentiers et coffreurs d’entreprises de gros œuvre sur chantier, et scieurs et tailleurs de pierres blanches et sculpteurs.',
  'allowances.kit.toolsLess':
    'Outillage personnel, 0,035 € par heure travaillée : plafonneurs, maçons sur chantier et carreleurs.',
  'allowances.kit.when':
    'Seulement pour l’ouvrier qui possède tous les outils de la liste du secteur pour ce métier. Payée le 15 avril et le 15 octobre, ou avec le décompte final.',
  'allowances.kit.provided':
    'Les entreprises de gros œuvre fournissent aux terrassiers et aux ferrailleurs tous les outils nécessaires.',
  'allowances.kit.clothing':
    'L’employeur fournit des vêtements contre la pluie et le froid aux ouvriers qui y sont exposés.',
  'allowances.kit.lodging':
    'Un ouvrier qui ne peut pas rentrer chaque jour chez lui reçoit la nourriture et le logement, ou par jour de travail 16,9503 € pour le logement et 35,4838 € pour la nourriture. Ce sont les montants d’octobre à décembre 2026, adaptés au début de chaque trimestre. Pour 2027, consultez minimumlonen.be.',
  'allowances.kit.note':
    'Convention du 12 juin 2014, rendue obligatoire par l’arrêté royal du 10 avril 2015. Les montants pour la nourriture et le logement viennent de la base de données des salaires du SPF Emploi, modifiée le 8 octobre 2026. Les listes d’outils du secteur n’ont pas été lues. Lu le 23 décembre 2026.',
  'payRecords.hoursLink': 'Heures avec supplément',
  'payRecords.toolsLink': 'Outils personnels',
  'payRecords.hoursTitle': 'Heures avec un supplément sectoriel',
  'payRecords.hoursIntro':
    'Notez combien de temps un ouvrier a fait un travail pour lequel la CCT de la construction (commission paritaire 124) prévoit un supplément. Le mois se télécharge pour le bureau de paie.',
  'payRecords.off': 'Votre entreprise ne note pas ceci. Un administrateur peut l’activer.',
  'payRecords.kind': 'Type de travail',
  'payRecords.kindChoose': 'Choisissez le type de travail',
  'payRecords.kindHint': 'Votre entreprise décide si le travail correspond à la description.',
  'payRecords.kindWhole': '{work} : {percent} ({article}).',
  'payRecords.case': 'Quel cas',
  'payRecords.caseHint': 'Dans l’ordre de la description ci-dessus.',
  'payRecords.time': 'Temps consacré à ce travail',
  'payRecords.timeHint':
    'En heures, comme 1:30 ou 1,5. Uniquement le temps réellement consacré à ce travail.',
  'payRecords.badTime': 'Indiquez le temps en heures, comme 1:30 ou 1,5, 24 au maximum.',
  'payRecords.future':
    'Choisissez aujourd’hui ou un jour passé : seul le temps réellement presté compte.',
  'payRecords.kindTaken':
    'Cet ouvrier a déjà un temps pour ce travail ce jour-là. Supprimez-le d’abord pour le corriger.',
  'payRecords.value': '{time} heures, {percent} : {work}',
  'payRecords.hoursEmpty': 'Rien de noté pour ce mois.',
  'payRecords.note.same-article':
    'Deux types de travail du même article. Pour le même temps, un seul supplément compte (art. 4).',
  'payRecords.note.over-half':
    'Plus de 50 % ensemble. Pour le même temps, les suppléments pour travaux spéciaux s’arrêtent à 50 % du salaire normal (art. 4).',
  'payRecords.hoursSource':
    'CCT du 12 juin 2014 (n° 123049/CO/124), lue le 23 décembre 2026. Flie ne calcule pas de salaire et ne compare pas ces heures avec le temps approuvé. Non validé par un spécialiste : demandez à votre secrétariat social.',
  'payRecords.toolsTitle': 'Outils personnels',
  'payRecords.toolsIntro':
    'Notez quels ouvriers possèdent tous les outils de la liste sectorielle de leur métier. Le bureau de paie en a besoin pour l’indemnité d’usure, due les 15 avril et 15 octobre.',
  'payRecords.toolsAdd': 'Noter les outils d’un ouvrier',
  'payRecords.trade': 'Métier de la liste',
  'payRecords.trade.marble-stone': 'Marbrier ou tailleur de pierre',
  'payRecords.trade.joinery': 'Menuisier, charpentier ou escaliéteur dans une menuiserie',
  'payRecords.trade.plumbing': 'Plombier-zingueur',
  'payRecords.trade.plastering': 'Plafonneur',
  'payRecords.trade.structural-carpentry':
    'Charpentier ou coffreur d’une entreprise de gros œuvre, sur chantier',
  'payRecords.trade.bricklaying': 'Maçon, sur chantier',
  'payRecords.trade.white-stone': 'Scieur ou tailleur de pierre blanche, ou sculpteur',
  'payRecords.trade.floor-tiling': 'Carreleur',
  'payRecords.trade.none': 'Ne possède plus tous les outils',
  'payRecords.trade.hint':
    'La CCT prévoit {amount} par heure réellement prestée (art. 3, A, {item}). Uniquement pour qui possède tous les outils de la liste ; un outil manquant de temps en temps n’y change rien.',
  'payRecords.trade.noneHint': 'À partir de cette date, l’indemnité d’usure s’arrête.',
  'payRecords.toolsNoneToday': 'Rien de noté pour aujourd’hui',
  'payRecords.toolsEmpty': 'Aucun outil personnel noté pour l’instant.',
  'payRecords.toolsDateTaken':
    'Cet ouvrier a déjà une ligne à partir de cette date. Supprimez-la d’abord pour corriger.',
  'payRecords.toolsSource':
    'CCT du 12 juin 2014 (n° 123026/CO/124), art. 3, rendue obligatoire par l’arrêté royal du 10 avril 2015. Les listes d’outils du secteur datent de 1963 ; Flie ne les contient pas. Non validé par un spécialiste.',
  'choices.payRecords.title': 'Bureau de paie : données supplémentaires par ouvrier',
  'choices.payRecords.question': 'Que voulez-vous noter par ouvrier ?',
  'choices.payRecords.special': 'Heures de travaux spéciaux, insalubres ou pénibles',
  'choices.payRecords.shifts': 'Heures en équipes, de nuit ou selon la marée',
  'choices.payRecords.tools': 'Si l’ouvrier utilise ses propres outils',
  'choices.payRecords.what':
    'Par ouvrier : le jour, le type de travail et le temps, ou le métier dont il possède les outils et depuis quand. Ni salaire ni montant. Seuls les administrateurs le notent et le voient, sous Export de paie. Cela figure dans l’export de données de l’ouvrier ; les heures sont effacées avec le temps approuvé de cette semaine. Si vous désactivez un point plus tard, ce qui existe est masqué, pas effacé.',
  'choices.payRecords.law':
    'Les CCT de la construction prévoient des suppléments pour ces travaux et une indemnité pour les outils personnels (n° 123049 et 123026/CO/124). Le bureau de paie a besoin de ces faits, que vous les notiez dans Flie ou non. Non validé par un spécialiste.',
  'privacyPapers.title': 'Documents de confidentialité',
  'privacyPapers.linkHint':
    'Projets de registre des traitements et de déclarations de confidentialité, selon vos paramètres',
  'privacyPapers.intro':
    'Flie prépare un projet de registre des traitements et des déclarations de confidentialité pour les travailleurs, les clients et d’autres personnes à partir de ce que cette installation conserve. Vous complétez, vérifiez, approuvez et distribuez vous-même.',
  'privacyPapers.changed': 'Paramètres modifiés depuis votre projet',
  'privacyPapers.change': '{name} : de {before} à {after}',
  'privacyPapers.changeOther': 'Un autre paramètre',
  'privacyPapers.yes': 'oui',
  'privacyPapers.no': 'non',
  'privacyPapers.unset': 'non fixé',
  'privacyPapers.drafted': 'Dernier projet conservé le {date} par {name}.',
  'privacyPapers.answers': 'Ce que seule votre entreprise sait',
  'privacyPapers.answersHint':
    'Ce que vous laissez vide reste un blanc marqué dans les documents. Votre texte y figure tel que vous le tapez, dans chaque langue.',
  'privacyPapers.contact': 'Adresse et personne de contact pour les questions de confidentialité',
  'privacyPapers.officer': 'Délégué à la protection des données, ou que vous n’en avez pas',
  'privacyPapers.transfers': 'Transferts hors de l’Espace économique européen, avec les garanties',
  'privacyPapers.duty':
    'Si les travailleurs doivent donner leurs données, et ce qui se passe sinon',
  'privacyPapers.customerDuty':
    'Si les clients doivent donner leurs données, et ce qui se passe sinon',
  'privacyPapers.measures': 'Vos propres mesures de sécurité',
  'privacyPapers.bases': 'Base juridique par type de données',
  'privacyPapers.basesHint': 'Demandez à votre conseiller. Flie n’en propose aucune.',
  'privacyPapers.save': 'Enregistrer les réponses',
  'privacyPapers.saved': 'Vos réponses sont enregistrées.',
  'privacyPapers.draft': 'Projet',
  'privacyPapers.paper': 'Document',
  'privacyPapers.paper.record': 'Registre des traitements',
  'privacyPapers.paper.workers': 'Déclaration pour vos propres travailleurs',
  'privacyPapers.paper.others': 'Déclaration pour les personnes dont les données viennent d’autres',
  'privacyPapers.paper.customers': 'Déclaration pour vos clients',
  'privacyPapers.language': 'Langue du document',
  'privacyPapers.language.nl': 'Néerlandais',
  'privacyPapers.language.fr': 'Français',
  'privacyPapers.language.en': 'Anglais',
  'privacyPapers.print': 'Imprimer',
  'privacyPapers.download': 'Télécharger pour modifier',
  'privacyPapers.keep': 'Conserver comme notre projet',
  'privacyPapers.keepHint':
    'Flie vous signale ensuite tout changement de paramètre. Il conserve vos réponses et les paramètres, pas le document.',
  'privacyPapers.kept':
    'Conservé comme votre projet. Flie signale ici tout changement de paramètre.',
  'privacyPapers.stale':
    'Quelqu’un d’autre a enregistré entre-temps. Copiez votre texte, rechargez la page et réessayez.',
  'privacyPapers.settingsChanged':
    'Un paramètre a changé pendant que cette page était ouverte. Enregistrez vos réponses, rechargez la page et vérifiez le projet.',
  'privacyPapers.periods': 'Durées de conservation',
  'privacyPapers.source':
    'Suit les art. 13, 14 et 30 du RGPD. Les documents ne couvrent que ce que Flie conserve, pas vos autres fichiers ou outils. Flie ne dit pas si votre entreprise est en règle. Non validé par un spécialiste.',
  'privacyLog.title': 'Demandes et incidents liés aux données',
  'privacyLog.intro':
    'Notez qui a posé une question sur ses données et ce qui s’est mal passé avec des données. Flie montre le dernier jour pour répondre et le moment des 72 heures. Il n’informe personne.',
  'privacyLog.off': 'Votre entreprise ne tient pas ce registre. Un administrateur peut l’activer.',
  'privacyLog.add': 'Ajouter une ligne',
  'privacyLog.edit': 'Modifier la ligne',
  'privacyLog.kind': 'Que s’est-il passé ?',
  'privacyLog.kindRequest': 'Quelqu’un a posé une question sur ses données',
  'privacyLog.kindIncident':
    'Des données ont été perdues, divulguées ou vues par la mauvaise personne',
  'privacyLog.received': 'Demande reçue le',
  'privacyLog.type': 'Ce que la personne demande',
  'privacyLog.type.access': 'Accéder aux données',
  'privacyLog.type.rectification': 'Rectifier les données',
  'privacyLog.type.erasure': 'Effacer les données',
  'privacyLog.type.restriction': 'Limiter l’utilisation',
  'privacyLog.type.portability': 'Transférer les données',
  'privacyLog.type.objection': 'S’opposer à l’utilisation',
  'privacyLog.type.other': 'Autre chose',
  'privacyLog.worker': 'Travailleur dans Flie',
  'privacyLog.workerNone': 'Personne de la liste',
  'privacyLog.who': 'Qui a demandé',
  'privacyLog.whoUnknown': 'aucun nom noté',
  'privacyLog.extended':
    'Nous avons informé la personne, avec le motif, qu’il nous faut deux mois de plus',
  'privacyLog.noticed': 'Quand votre entreprise l’a constaté',
  'privacyLog.authority': 'Autorité de protection des données',
  'privacyLog.authority.open': 'Pas encore décidé',
  'privacyLog.authority.notified': 'Nous avons informé l’autorité',
  'privacyLog.authority.not-needed': 'Pas informée : nous ne voyons pas de risque probable',
  'privacyLog.authorityAt': 'Autorité informée le',
  'privacyLog.peopleTold': 'Personnes concernées informées le, si vous l’avez fait',
  'privacyLog.noteRequest': 'Ce que vous avez décidé',
  'privacyLog.noteIncident': 'Les faits, les conséquences et vos mesures',
  'privacyLog.noteHint': 'Ne recopiez pas les données elles-mêmes ici.',
  'privacyLog.closed': 'Clôturé le',
  'privacyLog.save': 'Enregistrer',
  'privacyLog.cancel': 'Annuler',
  'privacyLog.list': 'Registre',
  'privacyLog.editShort': 'Modifier',
  'privacyLog.editOne': 'Modifier : {line}',
  'privacyLog.remove': 'Supprimer',
  'privacyLog.removeOne': 'Supprimer : {line}',
  'privacyLog.empty': 'Rien de noté.',
  'privacyLog.requestLine': '{type} : {who}, {date}',
  'privacyLog.incidentLine': 'Incident de données, constaté le {at}',
  'privacyLog.answerBy': 'Répondre au plus tard le {date}',
  'privacyLog.answerLate': 'La réponse était attendue le {date}',
  'privacyLog.notifyBy': 'Si l’autorité doit être informée : avant le {at}',
  'privacyLog.notifyLate':
    'Les 72 heures ont pris fin le {at}. Une notification tardive indique le motif du retard.',
  'privacyLog.notifiedAt': 'Autorité informée le {at}',
  'privacyLog.closedOn': 'Clôturé le {date}',
  'privacyLog.kept':
    'Les lignes clôturées sont supprimées {years} ans après leur clôture ; les lignes ouvertes restent.',
  'privacyLog.saved': 'Enregistré.',
  'privacyLog.removed': 'Supprimé.',
  'privacyLog.stale':
    'Quelqu’un d’autre a modifié cette ligne entre-temps. Vérifiez-la et réessayez.',
  'privacyLog.beforeStart': 'Ce moment précède la demande ou l’incident.',
  'privacyLog.required':
    'Écrivez pourquoi l’autorité n’a pas été informée, et décidez-en avant de clôturer la ligne.',
  'privacyLog.future': 'Indiquez une date et une heure passées.',
  'privacyLog.source':
    'Suit l’art. 12, § 3 du RGPD : répondre dans le mois, deux mois de plus si nécessaire et annoncés dans le premier mois ; et l’art. 33 : informer l’autorité dans les 72 heures, sauf si un risque est peu probable. Non validé par un spécialiste.',
  'choices.privacyLog.title': 'Registre des demandes et incidents liés aux données',
  'choices.privacyLog.question': 'Voulez-vous tenir ce registre dans Flie ?',
  'choices.privacyLog.on': 'Oui, tenir le registre',
  'choices.privacyLog.years': 'Années de conservation d’une ligne clôturée',
  'choices.privacyLog.yearsHint':
    'De 1 à 30. Cinq est notre suggestion ; la loi ne fixe aucun nombre.',
  'choices.privacyLog.what':
    'Qui a posé une question sur ses données, quand, et votre décision ; les faits d’un incident et qui a été informé. Seuls les administrateurs le voient. Désactiver masque le registre et ne supprime rien.',
  'choices.privacyLog.law':
    'Le RGPD demande une réponse dans le mois (art. 12) et la documentation de chaque incident (art. 33). Vous pouvez aussi le faire ailleurs.',
  'inventory.title': 'Les obligations et ce que Flie couvre',
  'inventory.hint':
    'Les obligations qu’une entreprise de construction belge peut rencontrer, avec ce que Flie fait pour chacune. Ce qui n’est pas couvert reste à votre charge.',
  'inventory.never':
    'Ceci n’est ni une déclaration de conformité ni un avis juridique. La liste n’est pas complète, aucun spécialiste ne l’a validée, et elle ne dit pas quelles obligations s’appliquent à votre entreprise. « Inconnu » signifie que le projet ne l’a pas consigné, pas qu’il n’existe aucune règle.',
  'inventory.version': 'Version {number}, {date}',
  'inventory.filter': 'Filtrer la liste',
  'inventory.search': 'Rechercher',
  'inventory.coverage': 'Ce que fait Flie',
  'inventory.region': 'Où elle s’applique',
  'inventory.all': 'Toutes',
  'inventory.allRegions': 'Partout',
  'inventory.count': '{count} obligations sur {total}',
  'inventory.none': 'Aucune obligation ne correspond à ces filtres.',
  'inventory.unknown': 'Inconnu',
  'inventory.coverage.not-covered': 'Non couvert',
  'inventory.coverage.by-hand': 'Enregistré à la main',
  'inventory.coverage.advice': 'Conseil',
  'inventory.coverage.simulation': 'Connexion en simulation',
  'inventory.coverage.qualified': 'Connexion qualifiée',
  'inventory.region.federal': 'Toute la Belgique',
  'inventory.region.flanders': 'Flandre',
  'inventory.region.brussels': 'Bruxelles',
  'inventory.region.wallonia': 'Wallonie',
  'inventory.region.municipal': 'Par commune',
  'inventory.actor.principal': 'Donneur d’ordre',
  'inventory.actor.contractor': 'Entrepreneur',
  'inventory.actor.subcontractor': 'Sous-traitant',
  'inventory.actor.employer': 'Employeur',
  'inventory.actor.worker': 'Travailleur',
  'inventory.instrument': 'Loi et article',
  'inventory.from': 'En vigueur à partir du',
  'inventory.until': 'Jusqu’au',
  'inventory.noEnd': 'Aucune fin consignée',
  'inventory.actors': 'Qui doit agir',
  'inventory.trigger': 'Quand elle s’applique',
  'inventory.deadline': 'Délai',
  'inventory.evidence': 'Ce qui prouve que c’est fait',
  'inventory.service': 'Service ou information officiels',
  'inventory.note': 'Remarque',
  'inventory.owner': 'Ticket et décision du projet',
  'inventory.back': 'Retour aux obligations',
  // Payments to counterparties recorded by hand (BC3, ADR 0053 amendment).
  'withholding.payments': 'Paiements enregistrés, avec le contrôle derrière chacun',
  // Invoices received from suppliers (BC38, ADR 0080).
  'withholding.supplierInvoices': 'Factures reçues de vos fournisseurs',
  'supplierInvoices.title': 'Factures des fournisseurs',
  'supplierInvoices.hint':
    'Enregistrez une facture ou une note de crédit reçue, liez-la à un projet et préparez son paiement à partir d’ici.',
  'supplierInvoices.never':
    'Flie ne conserve que les données principales. Conservez la facture elle-même dans votre comptabilité. Flie ne la comptabilise pas, ne la paie pas et ne dit pas qu’elle est valable.',
  'supplierInvoices.addTitle': 'Enregistrer une facture',
  'supplierInvoices.file': 'Fichier de la facture (facultatif)',
  'supplierInvoices.fileHint':
    'Le fichier XML d’une facture structurée, tel que vous le recevez par Peppol. Il est lu sur cet appareil et n’est pas envoyé. Sans fichier, remplissez les champs.',
  'supplierInvoices.addressedTo':
    'Adressée à : {name}, {number}. Vérifiez que c’est votre entreprise.',
  'supplierInvoices.missing':
    'Introuvable dans le fichier : {list}. Une facture doit le mentionner (arrêté royal n° 1, art. 5, § 1er). Demandez au besoin une facture corrigée au fournisseur.',
  'supplierInvoices.missing.number': 'numéro',
  'supplierInvoices.missing.date': 'date',
  'supplierInvoices.missing.supplier': 'nom et adresse du fournisseur',
  'supplierInvoices.missing.supplier-vat-number': 'numéro de TVA du fournisseur',
  'supplierInvoices.missing.customer': 'vos nom et adresse',
  'supplierInvoices.missing.customer-vat-number': 'votre numéro de TVA',
  'supplierInvoices.missing.description': 'description de ce qui a été fourni',
  'supplierInvoices.missing.amounts': 'montants hors TVA et de la TVA',
  'supplierInvoices.missing.earlier-invoice': 'la facture que cette note de crédit corrige',
  'supplierInvoices.totalsDiffer':
    'Les montants du fichier ne correspondent pas à son total. Comparez-les avec la facture.',
  'supplierInvoices.payable':
    'Le fichier demande {amount}, ce qui n’est pas son total. Un acompte a peut-être été déduit.',
  'supplierInvoices.kind': 'Document',
  'supplierInvoices.kind.invoice': 'Facture',
  'supplierInvoices.kind.credit-note': 'Note de crédit',
  'supplierInvoices.supplier': 'Fournisseur',
  'supplierInvoices.companyNumber': 'Numéro d’entreprise belge',
  'supplierInvoices.number': 'Numéro',
  'supplierInvoices.issuedOn': 'Date',
  'supplierInvoices.dueOn': 'Échéance (facultatif)',
  'supplierInvoices.net': 'Montant hors TVA (€)',
  'supplierInvoices.vat': 'TVA (€)',
  'supplierInvoices.project': 'Projet',
  'supplierInvoices.projectOf': 'Projet de {number}',
  'supplierInvoices.noProject': 'Pas encore de projet',
  'supplierInvoices.save': 'Enregistrer',
  'supplierInvoices.saved': '{number} enregistrée.',
  'supplierInvoices.alreadyRecorded':
    'Ce document est déjà enregistré : mêmes fournisseur, numéro et date.',
  'supplierInvoices.listTitle': 'Enregistrées',
  'supplierInvoices.none': 'Rien d’enregistré pour l’instant.',
  'supplierInvoices.truncated': 'Seules les 1 000 plus récentes sont affichées.',
  'supplierInvoices.due': 'échéance le {day}',
  'supplierInvoices.amounts': '{net} hors TVA, {vat} de TVA',
  'supplierInvoices.keptUntil': 'conservée jusque fin {year}',
  'supplierInvoices.notKnown': 'Dans la chaîne d’aucun projet et jamais contrôlé.',
  'supplierInvoices.pay': 'Avant de payer',
  'supplierInvoices.payNamed': 'Avant de payer {number}',
  'supplierInvoices.remove': 'Supprimer',
  'supplierInvoices.removeNamed': 'Supprimer {number}',
  'supplierInvoices.confirm': 'Supprimer {number} ? Cette action est irréversible.',
  'supplierInvoices.removed': '{number} supprimée.',
  'supplierInvoices.linked': 'Projet de {number} enregistré.',
  'supplierInvoices.problem.not-xml':
    'Ce n’est pas un fichier XML lisible par Flie. Un PDF ne peut pas être lu : remplissez les champs.',
  'supplierInvoices.problem.not-an-invoice':
    'Ce fichier XML n’est pas une facture ou note de crédit au format utilisé sur Peppol (UBL).',
  'supplierInvoices.problem.not-euro': 'Seuls les documents en euros peuvent être enregistrés.',
  'supplierInvoices.problem.too-large': 'Ce fichier est trop volumineux (25 Mo au maximum).',
  'payments.title': 'Paiements à des entreprises',
  'payments.hint':
    'Enregistrez à la main ce que votre entreprise a payé à une autre. Chaque paiement garde le contrôle de retenue qui comptait ce jour-là : le dernier fait ce jour ou avant.',
  'payments.never':
    'Flie n’effectue ni ne bloque aucun paiement et ne dit jamais qu’un paiement est autorisé. Les montants retenus sont ceux que vous indiquez ou confirmez. Un paiement à un indépendant est une donnée personnelle : n’enregistrez que ce dont votre entreprise a besoin.',
  'payments.record': 'Enregistrer un paiement',
  'payments.recordFor': 'Paiements à {name}',
  'payments.correctTitle': 'Corriger un paiement',
  'payments.company': 'Entreprise que vous avez payée',
  'payments.amount': 'Montant payé (€)',
  'payments.amountHint':
    'Ce que cette entreprise a reçu, sans les montants retenus. Par exemple 1250,50.',
  'payments.zeroHint': 'Indiquez 0 si ce paiement n’a pas eu lieu.',
  'payments.invoice': 'Référence de la facture (facultatif)',
  'payments.withheldTitle': 'Montants retenus (€, facultatif)',
  'payments.withheldHint':
    'Ce que vous avez retenu sur ce paiement et versé à l’administration. Laissez les trois champs vides si vous ne voulez pas l’enregistrer ; indiquez 0 si vous n’avez rien retenu.',
  'payments.withheldPart': '{name} : {amount}',
  'payments.withheldShown': 'Retenu : {parts}',
  'payments.withheldNone': 'Rien n’a été retenu',
  'payments.save': 'Enregistrer le paiement',
  'payments.cancel': 'Annuler la correction',
  'payments.saved': 'Paiement enregistré.',
  'payments.badAmount': 'Indiquez un montant supérieur à 0.',
  'payments.future': 'Le jour du paiement ne peut pas être dans le futur.',
  'payments.changed':
    'Ce paiement a été modifié entre-temps. La liste montre ce qui est enregistré maintenant.',
  'payments.listTitle': 'Paiements à {name}',
  'payments.none': 'Aucun paiement enregistré pour cette entreprise.',
  'payments.notMade': 'N’a pas eu lieu (corrigé)',
  'payments.invoiceShown': 'Facture : {reference}',
  'payments.attention': 'À vérifier',
  'payments.check.none': 'Aucun contrôle de retenue n’était enregistré ce jour-là ou avant.',
  'payments.check.stale':
    'Ce jour-là, le dernier contrôle était plus ancien que la période choisie par votre entreprise.',
  'payments.check.other-day': 'Le dernier contrôle datait d’un jour antérieur.',
  'payments.check.obligation': 'Le dernier contrôle indiquait une obligation de retenue.',
  'payments.check.unavailable': 'Lors du dernier contrôle, le service n’a pas répondu.',
  'payments.check.same-day':
    'Un contrôle ce jour-là n’indiquait pas d’obligation de retenue. C’est ce qui a été enregistré, pas une autorisation.',
  'payments.recordedBy': 'Enregistré par {name}, {when}.',
  'payments.keptUntil': 'Conservé jusqu’au {day}.',
  'payments.earlier': 'Saisie précédente : {day}, {amount}, facture {reference}, par {name}.',
  'payments.correct': 'Corriger',
  'payments.correctNamed': 'Corriger le paiement du {day}, {amount}',
  'payments.truncated':
    'Seules les 2 000 dernières saisies sont affichées, et le fichier ne contient que celles-ci.',
  'payments.download': 'Télécharger ces paiements (CSV)',
  'payments.deleteTitle': 'Supprimer ces paiements plus tôt',
  'payments.deleteHint':
    'Flie supprime les paiements de lui-même après {years} ans. Si un indépendant demande l’effacement de ses données, vous pouvez supprimer maintenant tous ses paiements. Demandez d’abord à votre comptable ou conseiller si votre entreprise doit les conserver : Flie ne le sait pas. Les contrôles de retenue et les fichiers déjà téléchargés restent.',
  'payments.delete': 'Supprimer tous les paiements à cette entreprise',
  'payments.confirmDelete':
    'Supprimer les {count} paiements à {name} ? C’est irréversible, et le lien entre chaque paiement et son contrôle est perdu.',
  'payments.deleted': '{count} paiements supprimés.',
  'choices.payments.title': 'Paiements à des entreprises : durée de conservation',
  'choices.payments.question':
    'Combien d’années votre entreprise conserve-t-elle les paiements qu’elle enregistre à la main sous Contrôles de retenue ?',
  'choices.payments.law':
    'Flie n’a pas établi de délai légal pour cette donnée. Les pièces comptables se conservent 7 ans, mais un paiement enregistré ici ne les remplace pas. Un paiement à un indépendant est une donnée personnelle : ne le conservez pas plus longtemps que nécessaire.',
  'choices.payments.years': 'Conserver chaque paiement (années)',
  'choices.payments.rule':
    'Chaque paiement est conservé jusqu’au 31 décembre, {years} ans après l’année où il a eu lieu, puis supprimé par le nettoyage de nuit. Le contrôle de retenue derrière un paiement est conservé au moins aussi longtemps.',
  'choices.payments.deletesNone':
    'Avec {years} ans, le prochain nettoyage de nuit ne supprime aucun paiement.',
  'choices.payments.deletes':
    'Avec {years} ans, le nettoyage de nuit supprime les paiements faits avant le 1er janvier {year} : {count} actuellement, au plus 50 par nuit. L’enregistrement seul ne supprime rien.',
  'choices.payments.link': 'Ouvrir les paiements',
  'signIn.microsoftHint':
    "Un compte Microsoft professionnel ou scolaire peut nécessiter l'accord de votre organisation. Si la connexion est refusée, utilisez Google ou un code par e-mail.",
  'invoiceExport.title': 'Factures d’une période',
  'invoiceExport.intro':
    'Pour une demande d’un contrôleur (Code TVA art. 60 : « à toute réquisition et sans retard indu »). Le zip contient chaque ticket de frais approuvé payé dans la période, chaque fichier exactement tel que conservé, et index.csv : date de paiement, qui a payé, catégorie, montant, projet et chantier, identifiant du ticket, nom du fichier, l’empreinte SHA-256 enregistrée à l’envoi, celle calculée maintenant et si elles correspondent. Il est construit sur cet appareil.',
  'invoiceExport.back': 'Retour aux choix de l’entreprise',
  'invoiceExport.archiveTitle': 'L’archive des factures',
  'invoiceExport.archiveOn':
    'Flie est l’archive des factures de votre entreprise : les tickets approuvés sont conservés jusqu’au 31 décembre de la septième année qui suit la plus tardive de l’année de leur paiement et de l’année de leur envoi, car le Code TVA compte à partir de la date de la facture, que Flie n’enregistre pas.',
  'invoiceExport.archiveOff':
    'Flie n’est pas l’archive des factures de votre entreprise : les tickets approuvés sont conservés aussi longtemps que le prévoit la Conservation des données, et l’entreprise conserve son archive ailleurs.',
  'invoiceExport.archiveNote':
    'L’export contient dans les deux cas ce que Flie détient. Les tickets de frais sont les seuls fichiers de factures que Flie conserve ; gardez aussi les originaux papier.',
  'invoiceExport.periodTitle': 'Période',
  'invoiceExport.from': 'Payé à partir du',
  'invoiceExport.to': 'Payé jusqu’au',
  'invoiceExport.periodHint':
    'Au plus 366 jours par export. Chaque export est enregistré dans le journal d’audit avec sa période et son nombre.',
  'invoiceExport.build': 'Construire l’export',
  'invoiceExport.working': 'Vérification du fichier {done} sur {total}…',
  'invoiceExport.empty': 'Aucun ticket approuvé n’a été payé dans cette période.',
  'invoiceExport.tooLarge':
    'Les fichiers de cette période font {size} Mo, plus que ce que cet appareil construit en une fois ({max} Mo). Choisissez une période plus courte.',
  'invoiceExport.done':
    '{name} téléchargé. Factures listées : {count} ; fichiers dans le zip : {files}.',
  'invoiceExport.allMatch':
    'Chaque fichier correspond à l’empreinte SHA-256 enregistrée à l’envoi.',
  'invoiceExport.problemsTitle': 'Factures qui n’ont pas pu être confirmées : {count}',
  'invoiceExport.problemsIntro':
    'Elles figurent dans index.csv avec match « no » et la raison. Gardez cette liste avec l’export et signalez-la au contrôleur.',
  'invoiceExport.problem.hash-mismatch':
    'le fichier diffère de celui envoyé : son empreinte SHA-256 ne correspond pas',
  'invoiceExport.problem.file-missing': 'le fichier manque dans le stockage',
  'invoiceExport.problem.no-file-kept': 'aucun fichier n’est conservé pour ce ticket',
  'invoiceExport.listTitle': 'Les factures de cet export, comme dans index.csv',
  'invoiceExport.paidOn': 'Payé le',
  'invoiceExport.paidBy': 'Payé par',
  'invoiceExport.amount': 'Montant',
  'invoiceExport.supplier': 'Fournisseur',
  'invoiceExport.invoiceNumber': 'Numéro de facture',
  'invoiceExport.problem.no-hash-recorded':
    'aucune empreinte SHA-256 n’a été enregistrée à l’envoi',
  'invoiceExport.offline': 'L’export s’est arrêté : pas de connexion. Réessayez une fois en ligne.',
  'invoiceExport.failed': 'L’export s’est arrêté avant d’être complet. Réessayez.',
  // The site diary (BC7, ADR 0051).
  // An inspection dossier per site and period (BC37, ADR 0110).
  'inspection.title': 'Dossier d’inspection',
  'inspection.intro':
    'Ce que Flie contient sur ce chantier pour un contrôle, avec ce qui n’est pas renseigné. Vous l’imprimez et le remettez vous-même ; Flie n’envoie rien.',
  'inspection.for': 'Établi pour',
  'inspection.kind.social': 'Inspection sociale',
  'inspection.kind.well-being': 'Inspection du bien-être au travail',
  'inspection.scope.social':
    'Contient les personnes, les employeurs, les heures, les documents de détachement, les assurances, la formation de base à la sécurité et les analyses des risques. Laisse de côté l’avis préalable, le coordinateur, les réunions toolbox et les autres qualifications.',
  'inspection.scope.well-being':
    'Contient les personnes, les employeurs, les qualifications de sécurité, les analyses des risques, les réunions toolbox, l’avis préalable, l’entreprise du coordinateur, ainsi que les plans et le service externe de prévention de l’entreprise. Laisse de côté les heures, les documents de détachement et les assurances.',
  'inspection.from': 'Premier jour',
  'inspection.to': 'Dernier jour',
  'inspection.make': 'Établir le dossier',
  'inspection.audited':
    '{days} jours au maximum. Flie consigne dans le journal d’audit qui a établi un dossier, pour quelle inspection et pour quels jours.',
  'inspection.print': 'Imprimer ou enregistrer en PDF',
  'inspection.madeAt': 'Établi par {company} avec Flie le {when}.',
  'inspection.notComplete':
    'Ceci reprend ce qui était renseigné dans Flie à ce moment. Ce n’est pas un document officiel et il ne dit pas que le dossier est complet. Un inspecteur peut demander davantage.',
  'inspection.open': 'Non renseigné ou à vérifier',
  'inspection.noneOpen': 'Rien de cette liste.',
  'inspection.recorded': 'Renseigné',
  'inspection.noneRecorded': 'Rien n’est renseigné pour cette période.',
  'inspection.state.recorded': 'Renseigné',
  'inspection.state.partly': 'Renseigné pour une partie des jours seulement',
  'inspection.state.not-recorded': 'Non renseigné',
  'inspection.state.not-read':
    'Non lu : n’est plus actif dans Flie. Vérifiez vos propres dossiers.',
  'inspection.time.not-recorded': 'Affecté au chantier, aucun temps enregistré',
  'inspection.time.partly': 'Un temps de travail qui n’a pas été arrêté',
  'inspection.exempt': 'dispense renseignée',
  'inspection.item.declaration': 'Déclaration de travaux',
  'inspection.copyOnSite':
    'Vérifiez qu’une copie se trouve sur le chantier, lisible par tous (CCT de la CP 124 du 4 décembre 2014, art. 4). Flie ne l’enregistre pas.',
  'inspection.item.engagement': 'Employeur',
  'inspection.item.posting': 'Détachement en Belgique ou non',
  'inspection.item.time': 'Temps de travail',
  'inspection.item.risk-assessment': 'Analyse des risques',
  'inspection.item.equipment': 'Contrôle d’équipement',
  'inspection.item.toolbox-talk': 'Réunion toolbox',
  'inspection.item.notice': 'Avis préalable',
  'inspection.item.coordinator': 'Coordinateur de sécurité désigné',
  'inspection.time': 'Temps de travail sur ce chantier',
  'inspection.timeHint':
    'Temps de travail interne, et non Checkinatwork ou CIaO. Ces données ne remplacent pas l’enregistrement officiel des présences.',
  'inspection.notStopped': 'non arrêté',
  'inspection.col.day': 'Jour',
  'inspection.col.person': 'Personne',
  'inspection.col.start': 'Début',
  'inspection.col.stop': 'Fin',
  'inspection.col.worked': 'Travaillé',
  'inspection.outside': 'Pas dans ce dossier',
  'inspection.outsideHint':
    'Un inspecteur peut aussi demander ceci. Adressez-vous à votre secrétariat social ou conseiller, ou consultez vos propres dossiers.',
  'inspection.outside.attendance': 'Enregistrements dans Checkinatwork ou CIaO',
  'inspection.outside.dimona': 'Déclarations Dimona',
  'inspection.outside.contracts': 'Contrats de travail, d’intérim et d’étudiant',
  'inspection.outside.pay': 'Comptes individuels, fiches de paie et preuves de paiement',
  'inspection.outside.work-rules': 'Règlement de travail avec tous les horaires',
  'inspection.outside.permits':
    'Titres de séjour et cartes professionnelles, et permis de travail non repris ici',
  'inspection.outside.control-cards': 'Cartes de contrôle de chômage',
  'inspection.outside.company':
    'Inscription à la BCE et à l’ONSS, registre des actions et factures',
  'inspection.outside.equipment':
    'Rapports de contrôle des grues, nacelles, chariots élévateurs et accessoires de levage',
  'inspection.outside.health':
    'Formulaires d’évaluation de santé, qui n’ont pas leur place dans Flie',
  'inspection.outside.plan':
    'Plan de sécurité et de santé, journal de coordination et dossier d’intervention ultérieure',
  'inspection.outside.accidents': 'Fiches d’accident du travail et registre des premiers secours',
  'inspection.error.order': 'Le dernier jour ne peut pas précéder le premier.',
  'inspection.error.tooLong': 'Choisissez 31 jours au maximum.',
  'inspection.error.future': 'Le dernier jour ne peut pas être après aujourd’hui.',
  'sites.diary': 'Journal de chantier',
  'sites.weatherStop': 'Arrêt pour intempéries',
  'sites.jumpTo': 'Sur cette page',
  'diary.back': 'Retour au chantier',
  'diary.title': 'Journal de chantier',
  'diary.dayNav': 'Choisir le jour',
  'diary.previous': 'Jour précédent',
  'diary.next': 'Jour suivant',
  'diary.day': 'Jour',
  'diary.entryTitle': 'Météo et note',
  'diary.weather': 'Météo',
  'diary.notRecorded': 'Non enregistré',
  'diary.weather.dry': 'Sec',
  'diary.weather.rain': 'Pluie',
  'diary.weather.wind': 'Vent fort',
  'diary.weather.frost': 'Gel',
  'diary.weather.snow': 'Neige',
  'diary.weather.heat': 'Chaleur',
  'diary.note': 'Note du jour',
  'diary.noteHint':
    'Ce qui s’est passé sur le chantier : travaux faits, visites, problèmes. N’écrivez rien sur la santé de quelqu’un.',
  'diary.save': 'Enregistrer',
  'diary.saved': 'Enregistré.',
  'diary.mark': 'Journée froide ou chaude',
  'diary.mark.none': 'Non indiqué',
  'diary.mark.cold': 'Journée froide',
  'diary.mark.hot': 'Journée chaude',
  'diary.measures': 'Mesures prises',
  'diary.measuresHint':
    'Vous décidez si la journée compte comme froide ou chaude. Une case vide ne dit pas qu’une mesure était requise ou manquait. Articles du Code du bien-être au travail ; aucun spécialiste n’a vérifié cette liste.',
  'diary.noMeasures': 'aucune mesure cochée',
  'diary.measure.cold.heating':
    'Chauffage aux lieux de travail en plein air, du 1er novembre au 31 mars (art. V.1-6)',
  'diary.measure.cold.heating-on': 'Chauffage allumé (art. V.1-6)',
  'diary.measure.cold.clothing': 'Vêtements protégeant du froid (art. V.1-4)',
  'diary.measure.cold.warm-drinks':
    'Boissons chaudes, gratuites (art. V.1-4 ; CCT du 10 mars 2016 de la commission paritaire 124, art. 32)',
  'diary.measure.cold.less-exposure':
    'Exposition plus courte ou autres méthodes de travail (art. V.1-4)',
  'diary.measure.hot.cool-drinks':
    'Boissons rafraîchissantes, gratuites (art. V.1-11 ; CCT du 10 mars 2016 de la commission paritaire 124, art. 32)',
  'diary.measure.hot.rest': 'Travail alterné avec des temps de repos (art. V.1-11)',
  'diary.measure.hot.sun-shelter': 'Abri contre le soleil ou travail adapté (art. V.1-12)',
  'diary.measure.hot.sun-gear': 'Équipements de protection contre le soleil direct (art. V.1-12)',
  'diary.measure.hot.clothing': 'Vêtements protégeant de la chaleur (art. V.1-4)',
  'diary.measure.hot.lighter-work': 'Travail plus léger ou horaire adapté (art. V.1-4)',
  'diary.noNote': 'Aucune note écrite.',
  'diary.readOnly':
    'Une note peut être écrite pour aujourd’hui et les six jours précédents, sur un chantier actif.',
  'diary.lastChanged': 'Modifié en dernier par {name}, {when}.',
  'diary.crewTitle': 'Équipe et heures',
  'diary.noTime': 'Aucun temps enregistré sur ce chantier ce jour-là.',
  'diary.total': 'Personnes : {people} · heures travaillées : {hours}',
  'diary.noEmployer': 'Aucun employeur enregistré',
  'diary.employerLine': 'personnes : {people}, heures : {hours}',
  'diary.notCheckedOut': 'travail non terminé',
  'diary.assignedWithoutTime': 'Affectés au chantier, aucun temps enregistré ici : {names}.',
  'diary.workTitle': 'Travaux',
  'diary.workOrdersUnread': 'Les bons de travail n’ont pas pu être lus.',
  'diary.noWorkOrders': 'Aucun bon de travail prévu ce jour-là.',
  'diary.photosUnread': 'Les photos n’ont pas pu être lues.',
  'diary.noPhotos': 'Aucune photo prise sur les bons de travail du jour.',
  'diary.photos': 'Photos prises sur les bons de travail du jour : {count}.',
  'diary.snagsUnread': 'Les réserves n’ont pas pu être lues.',
  'diary.noSnags': 'Aucune réserve enregistrée ce jour-là.',
  'diary.snags': 'Réserves enregistrées ce jour-là : {count}.',
  'diary.delivery': 'Livraison de {supplier} : {items}',
  'diary.noDeliveries': 'Aucune livraison notée.',
  'diary.deliveriesUnread': 'Les livraisons n’ont pas pu être lues.',
  'diary.advice':
    'Assemblé à partir de ce que Flie a enregistré. C’est une aide au travail, pas un journal de chantier officiel ; ce qui manque est indiqué comme non enregistré.',
  'diary.error.stale':
    'Quelqu’un a modifié la note de ce jour entre-temps. Rouvrez le jour pour la voir.',
  'diary.error.window':
    'Une note ne peut être écrite que pour aujourd’hui et les six jours précédents.',
  // Weather stops (BC6, ADR 0091).
  'weatherStop.title': 'Arrêt pour intempéries',
  'weatherStop.offline':
    'Pas de connexion. Ce que vous enregistrez ici reste sur ce téléphone et sera envoyé plus tard.',
  'weatherStop.saved': 'Enregistré.',
  'weatherStop.rejected': 'Une modification n’a pas été acceptée : {reason}',
  'weatherStop.since': 'arrêté depuis {from}',
  'weatherStop.between': 'arrêté de {from} à {to}',
  'weatherStop.recordedBy': 'Enregistré par {name}',
  'weatherStop.waiting': 'en attente d’envoi',
  'weatherStop.withdrawn': 'Enregistré par erreur. Ne compte nulle part.',
  'weatherStop.crewLater':
    'L’équipe sera reprise du planning et du temps enregistré quand ceci arrivera dans Flie.',
  'weatherStop.kept':
    'L’équipe a dû rester disponible, avec une tâche à l’abri ou des vêtements de protection',
  'weatherStop.resumeTime': 'Travail repris à',
  'weatherStop.resume': 'Reprendre le travail',
  'weatherStop.changeResume': 'Modifier l’heure',
  'weatherStop.withdraw': 'Enregistré par erreur',
  'weatherStop.otherWork': 'Autre travail ouvert sur ce chantier',
  'weatherStop.otherWorkHint':
    'Une suggestion : quelque chose ici est peut-être possible à l’abri.',
  'weatherStop.new': 'Enregistrer un arrêt pour intempéries',
  'weatherStop.time': 'Travail arrêté à',
  'weatherStop.crew': 'Qui a été arrêté',
  'weatherStop.record': 'Enregistrer l’arrêt',
  'weatherStop.planned': 'prévu {times}',
  'weatherStop.notPlanned': 'pas prévu ici',
  'weatherStop.started': 'commencé à {time}',
  'weatherStop.notStarted': 'aucun début enregistré',
  'weatherStop.lost': '{hours} heures prévues perdues',
  'weatherStop.workedDuring': '{hours} enregistrées pendant l’arrêt',
  'weatherStop.noStart': 'aucun début enregistré avant l’arrêt, à vérifier',
  'weatherStop.noPlan': 'rien de prévu pendant l’arrêt',
  'weatherStop.left':
    'Parti avant la reprise alors qu’il fallait rester disponible. Art. 4 : la moitié du salaire n’est peut-être pas due ; à vérifier avec le service de paie.',
  'weatherStop.hoursHint':
    'Les heures perdues sont les heures prévues pendant l’arrêt, moins le temps enregistré durant celui-ci. Les pauses prévues ne sont pas déduites. Flie n’affiche aucun montant et ne décide rien sur le salaire.',
  'weatherStop.law.unknown':
    'Si l’activité normale de votre entreprise figure sur la liste de l’arrêté royal du 16 décembre 1981, un ouvrier qui avait commencé garde le salaire de la journée. Votre secrétariat social peut le confirmer ; la réponse s’indique dans Paramètres, Choix de l’entreprise.',
  'weatherStop.law.yes':
    'Arrêté royal du 16 décembre 1981 : un ouvrier qui avait commencé garde le salaire de la journée. L’employeur peut payer la moitié pour les heures perdues si le fonds de sécurité d’existence paie le reste.',
  'weatherStop.law.no':
    'Votre entreprise a répondu que son activité normale ne figure pas sur la liste de l’arrêté royal du 16 décembre 1981. Demandez au service de paie comment payer les heures perdues.',
  'weatherStop.error.stale':
    'Quelqu’un a modifié cet arrêt entre-temps. Regardez-le à nouveau et refaites votre modification.',
  'weatherStop.error.window':
    'Un arrêt peut être enregistré ou modifié pour aujourd’hui et les six jours précédents.',
  'weatherStop.error.notAtSite':
    'Une personne choisie n’était ni prévue, ni affectée, ni enregistrée sur ce chantier ce jour-là.',
  'weatherStop.error.beforeStop': 'Le travail reprend après l’arrêt. Vérifiez l’heure.',
  'weatherStop.error.noCrew': 'Personne n’était prévu ou enregistré sur ce chantier ce jour-là.',
  'weatherStop.kind': 'Que s’est-il passé',
  'weatherStop.kind.stopped': 'Le travail avait commencé et a été arrêté',
  'weatherStop.kind.told-not-to-come': 'L’équipe a été prévenue de ne pas venir',
  'weatherStop.kind.could-not-start': 'L’équipe est arrivée et n’a pas pu commencer',
  'weatherStop.day.told-not-to-come': 'prévenu de ne pas venir',
  'weatherStop.day.could-not-start': 'arrivé, n’a pas pu commencer',
  'weatherStop.crewAbsent': 'Qui n’a pas travaillé',
  'weatherStop.recordAbsent': 'Enregistrer la journée',
  'weatherStop.absentWorked': 'du temps a été enregistré ce jour-là, à vérifier',
  'weatherStop.absentHint':
    'Un jour où quelqu’un a été prévenu de ne pas venir ou n’a pas pu commencer est enregistré comme journée entière, sans heures perdues. Flie ne décide pas si ce jour est payé ou relève du chômage temporaire, et n’envoie aucune communication à l’ONEM.',
  'weatherStop.error.choiceOff':
    'Votre entreprise n’enregistre plus ces jours (Paramètres, Choix de l’entreprise).',
  'weatherMonth.title': 'Heures perdues pour intempéries',
  'weatherMonth.intro': 'Par ouvrier et par mois, d’après les arrêts enregistrés sur chantier.',
  'weatherMonth.total': '{hours} heures perdues',
  'weatherMonth.none': 'Aucun arrêt pour intempéries enregistré ce mois-ci.',
  'weatherMonth.note':
    'Les heures perdues concernent les jours où le travail avait commencé puis a été arrêté. Les jours où quelqu’un a été prévenu de ne pas venir ou n’a pas pu commencer sont indiqués sans heures, si votre entreprise les enregistre (Paramètres, Choix de l’entreprise). Flie n’envoie rien à l’ONEM ni au fonds de sécurité d’existence.',
  // The facts for the RVA's monthly bad-weather notice (BC6, ADR 0091).
  'weatherYear.title': 'Jours d’intempéries de cet exercice',
  'weatherYear.intro':
    'Jours entiers non travaillés à cause du temps, enregistrés dans Flie du {from} au {to}.',
  'weatherYear.count': 'Compter les jours par travailleur',
  'weatherYear.days': 'Jours enregistrés : {days}',
  'weatherYear.none':
    'Aucun jour entier non travaillé n’est enregistré pour un ouvrier du secteur de la construction.',
  'weatherYear.above':
    'Plus de 24 jours en semaine de six jours (plus de 20 jours enregistrés) : Constructiv peut réclamer à l’employeur les indemnités pour les jours d’intempéries au-delà de 24, jusqu’au 60e jour, et aussi l’indemnité légale de 2 € par jour des 24 premiers jours. Pour qui n’a pas de carte de légitimation valable, il s’agit de ces 2 € pour tous les jours d’intempéries et économiques. Les périodes de gel acceptées ne comptent pas.',
  'weatherYear.notCovered':
    'La convention lue par Flie va du 1er octobre 2025 au 30 septembre 2027. Ces jours ne sont donc pas comparés à ses 24 jours.',
  'weatherYear.unsure':
    'Les catégories des travailleurs n’ont pas pu être lues : des travailleurs hors CP 124 peuvent être inclus.',
  'weatherYear.failed': 'Les jours n’ont pas pu être lus. Réessayez.',
  'weatherYear.limits':
    'Uniquement les jours enregistrés dans Flie : Flie ne sait pas quels jours étaient du chômage temporaire ni lesquels ont été acceptés. Les 24 jours se comptent en semaine de six jours ; Flie convertit de cinq à six jours. La convention ne dit pas comment arrondir. Convention 199120/CO/124 du 5 février 2026, art. 12, 14 et 15. Non validé par un spécialiste.',
  'weatherNotice.title': 'Pour la communication mensuelle à l’ONEM',
  'weatherNotice.intro':
    'Si votre entreprise met ces ouvriers en chômage temporaire pour intempéries, l’ONEM reçoit une communication électronique par ouvrier et par mois civil, sur le premier jour. Flie n’envoie rien et ne sait pas si vous le faites. Un jour où quelqu’un avait commencé n’est jamais un tel jour.',
  'weatherNotice.first':
    'Premier jour complet non travaillé : {first}. Communication ce jour-là ou au plus tard le {due}.',
  'weatherNotice.employer': 'Employeur : {employer}',
  'weatherNotice.noEmployer': 'non enregistré',
  'weatherNotice.place': 'Aurait travaillé à : {place}',
  'weatherNotice.weather': 'Temps : {weather}',
  'weatherNotice.owed':
    'Repos compensatoire à accorder d’abord, pour le travail du : {days}. Le contrat ne peut être suspendu qu’après l’octroi des jours complets de repos dus (loi du 3 juillet 1978, art. 51bis).',
  'weatherNotice.number': 'Numéro de l’accusé de réception de l’ONEM tapé par le bureau : {number}',
  'weatherNotice.noNumber': 'Numéro de l’accusé de réception de l’ONEM : non tapé',
  'weatherNotice.numberField': 'Numéro de l’accusé de réception de l’ONEM, {name}',
  'weatherNotice.numberHint':
    'Le numéro unique sur l’accusé de réception de la communication électronique (arrêté royal du 14 novembre 2011, art. 2). Flie ne le vérifie pas. Videz le champ et enregistrez pour le supprimer.',
  'weatherNotice.saveOne': 'Enregistrer le numéro de l’accusé de réception de l’ONEM de {name}',
  'weatherNotice.numbersFailed':
    'Les numéros des accusés de réception de l’ONEM ne peuvent pas être affichés ou conservés pour le moment. Ils sont conservés chiffrés, et cette installation n’a peut-être pas de clé pour cela.',
  'weatherNotice.missing':
    'À ajouter vous-même : l’adresse et le numéro d’entreprise de l’employeur, le numéro de registre national de l’ouvrier, la nature du travail en cours et la raison pour laquelle ce temps le rendait impossible.',
  'weatherNotice.partial':
    'Le repos compensatoire est calculé d’après le temps enregistré des six dernières semaines, et tout n’a pas pu être vérifié pour ces jours. Vérifiez vous-même le travail plus ancien des dimanches et jours fériés.',
  'weatherNotice.source':
    'Arrêté royal du 14 novembre 2011, art. 1bis. Si vous êtes certain que le travail s’arrêtera, le jour ouvrable précédent est aussi permis. Le jour ouvrable suivant saute les dimanches, les jours fériés et les jours de repos de votre calendrier, comme la feuille info E21 de l’ONEM compte pour les causes économiques ; le premier jour même, vous êtes à temps dans tous les cas. Aucune communication n’est nécessaire pour un ouvrier déjà signalé ce mois-là pour accident technique ou causes économiques (loi du 3 juillet 1978, art. 50). C’est l’employeur de l’ouvrier qui fait la communication. Le personnel autre qu’ouvrier et les jours avec du temps enregistré ne sont pas repris. Non validé par un spécialiste.',
  // Invoices to customers (B3, ADR 0068).
  'invoices.title': 'Factures',
  'invoices.hint':
    'Préparez des factures et des notes de crédit pour vos clients à partir des heures approuvées, du matériel enregistré, des bons de travail et lignes de devis acceptés, et de l’avancement sur la valeur du contrat. Flie les imprime et exporte un CSV pour votre comptabilité ; il n’envoie rien.',
  'invoices.list': 'Factures et notes de crédit',
  'priceRevision.title': 'Calculer une révision de prix',
  'priceRevision.hint':
    'Calculez un prix révisé avec la formule de votre contrat. Vous encodez les poids et les valeurs des indices ; Flie n’en contient aucune et n’enregistre rien sur cette page.',
  'priceRevision.contract': 'Dans votre contrat',
  'priceRevision.formula':
    'Prix révisé = prix × (poids des salaires × S actuel / S à la signature + poids des matériaux × I actuel / I à la signature + la partie non révisée)',
  'priceRevision.amount': 'Prix à réviser, hors TVA (€)',
  'priceRevision.wageWeight':
    'Poids des salaires (par exemple 0,4 ; 0 si les salaires ne sont pas révisés)',
  'priceRevision.wageStart': 'Indice des salaires S à la signature',
  'priceRevision.wageNow': 'Indice des salaires S à la révision',
  'priceRevision.materialWeight':
    'Poids des matériaux (par exemple 0,4 ; 0 si les matériaux ne sont pas révisés)',
  'priceRevision.materialStart': 'Indice des matériaux I à la signature',
  'priceRevision.materialNow': 'Indice des matériaux I à la révision',
  'priceRevision.invalid':
    'Indiquez un nombre positif, avec cinq décimales au maximum, ou deux pour le prix.',
  'priceRevision.result': 'Prix révisé',
  'priceRevision.revised': 'Prix révisé : {amount}, hors TVA',
  'priceRevision.more': '{amount} de plus que le prix indiqué.',
  'priceRevision.less': '{amount} de moins que le prix indiqué.',
  'priceRevision.same': 'Le prix ne change pas.',
  'priceRevision.weights': 'Les deux poids dépassent 1 ensemble. Vérifiez-les dans votre contrat.',
  'priceRevision.incomplete':
    'Indiquez le prix, les deux poids et les valeurs des indices qui comptent.',
  'priceRevision.note.contract':
    'Seul votre contrat dit si le prix est révisé, avec quelle formule et à quelles dates. Une autre formule donne un autre résultat. Le prix révisé est arrondi une seule fois, au cent ; votre contrat peut arrondir autrement.',
  'priceRevision.note.public':
    'Marchés publics de travaux : les documents du marché contiennent une clause de révision fondée sur les salaires horaires avec charges sociales et sur des éléments comme le prix des matériaux. Elle n’est pas obligatoire pour un marché estimé à moins de 120 000 € qui dure aussi moins de 120 jours ouvrables ou 180 jours de calendrier (arrêté royal du 14 janvier 2013, art. 38/7).',
  'priceRevision.note.private':
    'Contrats privés : l’article 57 de la loi du 30 mars 1976 fixe ses propres règles pour la révision des prix. Flie n’a pas lu ce texte et ne les vérifie pas.',
  'priceRevision.note.index':
    'Le SPF Économie publie les indices S et I-2021 sur son site. Ce type de formule vient de sa note sur l’indice I-2021 : une explication, pas une loi. Le calcul ne couvre pas le passage de l’ancien indice I pendant un contrat.',
  'priceRevision.note.status': 'Non validé par un spécialiste.',
  'invoices.none': 'Pas encore de factures.',
  'invoices.new': 'Nouvelle facture',
  'invoices.setupFirst':
    'Ajoutez ci-dessous vos coordonnées de vendeur et au moins un code TVA avant d’émettre une facture.',
  'invoices.project': 'Projet',
  'invoices.customer': 'Client',
  'invoices.address': 'Adresse',
  'invoices.customerVat': 'Numéro de TVA du client (le cas échéant)',
  'invoices.term': 'Délai de paiement en jours',
  'invoices.create': 'Commencer le brouillon',
  'invoices.seller': 'Vos coordonnées sur les factures',
  'invoices.sellerHint':
    'Copiées sur chaque facture lors de son émission ; une modification ultérieure ne change pas les factures émises.',
  'invoices.sellerName': 'Nom de l’entreprise',
  'invoices.sellerVat': 'Votre numéro de TVA',
  'invoices.sellerBank': 'Compte bancaire pour le paiement',
  'invoices.saveSeller': 'Enregistrer vos coordonnées',
  'invoices.taxOn': '{label} ({rate}) sur {net}',
  'invoices.taxShifted': '{statement} : {net}',
  'invoices.notSent':
    'Flie n’envoie pas de factures et ne dit pas si une facture respecte les règles applicables à votre client. Demandez à votre comptable comment elle doit lui parvenir.',
  'invoices.invoice': 'Facture',
  'invoices.creditNote': 'Note de crédit',
  'invoices.state.draft': 'brouillon',
  'invoices.draftHeading': '{kind} (brouillon, pas encore de numéro)',
  'invoices.back': 'Toutes les factures',
  'invoices.issue': 'Émettre avec le numéro suivant',
  'invoices.discard': 'Supprimer le brouillon',
  'invoices.correct': 'Corriger par une note de crédit',
  'invoices.print': 'Imprimer',
  'invoices.csv': 'Télécharger le CSV pour la comptabilité',
  // premium sheet (BC17)
  'premium.link': 'Fiche pour prime de rénovation',
  'premium.back': 'Retour à la facture',
  'premium.title': 'Fiche pour prime de rénovation',
  'premium.intro':
    'Pour un client particulier qui demande une prime régionale. Indiquez les lignes concernées et complétez ce que la région demande à l’entrepreneur. Simple conseil : Flie n’introduit aucune demande, ne signe rien et ne calcule aucune prime.',
  'premium.advice': 'Ce qu’il faut vérifier',
  'premium.facts': 'Données pour la prime',
  'premium.site': 'Chantier où les travaux ont été réalisés',
  'premium.openSite': 'Ouvrir le chantier',
  'premium.unrecorded': 'Non renseigné',
  'premium.yes': 'Oui',
  'premium.no': 'Non',
  'premium.applied': 'Quand le client introduit-il la demande ?',
  'premium.applied.from': 'À partir du 1er mars 2026',
  'premium.applied.before': 'Du 1er juillet 2025 au 28 février 2026',
  'premium.named': 'La facture est-elle au nom de la personne qui demande la prime ?',
  'premium.namedHint': 'En Flandre, un adulte qui habite avec cette personne convient aussi.',
  'premium.done': 'Travaux réalisés le',
  'premium.useOrder': 'Reprendre le {date} du bon de travail « {title} »',
  'premium.takeOver': 'Reprendre du devis',
  'premium.takenOver':
    'Les données des produits viennent du devis. Comparez-les à ce qui a été placé, puis enregistrez la fiche.',
  'premium.kind': 'Catégorie de prime',
  'premium.kind.none': 'Pas pour une prime',
  'premium.kind.roof-insulation': 'Isolation du toit ou du plancher des combles',
  'premium.kind.asbestos-roof': 'Amiante enlevé du toit',
  'premium.kind.roof-works': 'Autres travaux de toiture',
  'premium.kind.cavity-wall': 'Isolation du mur creux',
  'premium.kind.wall-outside': 'Mur extérieur isolé par l’extérieur',
  'premium.kind.wall-inside': 'Mur extérieur isolé par l’intérieur',
  'premium.kind.wall-works': 'Autres travaux au mur extérieur',
  'premium.kind.windows': 'Nouvelles fenêtres ou portes vitrées',
  'premium.kind.glazing': 'Nouveau vitrage dans des châssis existants',
  'premium.kind.solid-door': 'Porte extérieure pleine',
  'premium.kind.joinery-works': 'Garde-corps aux fenêtres basses',
  'premium.kind.floor-insulation': 'Isolation du sol ou du plafond de cave',
  'premium.kind.floor-works': 'Autres travaux au sol ou aux fondations',
  'premium.kind.insulation-preparation': 'Traitement contre l’humidité, la mérule ou les insectes',
  'premium.kind.electrical': 'Installation électrique',
  'premium.kind.pipes': 'Conduites de chauffage, d’eau ou d’évacuation',
  'premium.kind.heat-pump': 'Pompe à chaleur dans un logement',
  'premium.kind.heat-pump-boiler': 'Chauffe-eau thermodynamique',
  'premium.kind.adaptation': 'Logement adapté pour une personne de 65 ans ou plus',
  'premium.kind.brussels': 'Travaux avec un code de l’annexe I bruxelloise',
  'premium.category.roof': 'toit',
  'premium.category.wall': 'mur extérieur',
  'premium.category.joinery': 'fenêtres et portes',
  'premium.category.floor': 'sol et fondations',
  'premium.category.preparation': 'préparation à l’isolation',
  'premium.category.services': 'électricité et sanitaire',
  'premium.or': 'ou',
  'premium.field.placement': 'Emplacement de l’isolation',
  'premium.field.material': 'Sorte d’isolant',
  'premium.field.brand': 'Marque',
  'premium.field.type': 'Type',
  'premium.field.materialCost': 'Coût du matériel, hors TVA (€)',
  'premium.field.placementCost': 'Coût de la pose, hors TVA (€)',
  'premium.field.area': 'Surface posée (m²)',
  'premium.field.thickness': 'Épaisseur totale (cm)',
  'premium.field.rd': 'Valeur Rd ou R (m²K/W)',
  'premium.field.lambda': 'Valeur lambda (W/mK)',
  'premium.field.ug': 'Valeur Ug du verre (W/m²K)',
  'premium.field.u': 'Valeur U de la porte (W/m²K)',
  'premium.field.stsNumber': 'Numéro STS 71-1',
  'premium.field.certificateNumber': 'Numéro du certificat d’aptitude',
  'premium.field.architectNumber': 'Numéro de matricule de l’architecte accompagnateur',
  'premium.field.replaced': 'Vitrage remplacé',
  'premium.field.ventilation': 'Preuve de ventilation',
  'premium.field.photo': 'Photo datée du verre montrant le bâtiment',
  'premium.field.underlayArea': 'Sous-toiture en amiante-ciment enlevée (m²)',
  'premium.field.slatesArea': 'Ardoises en amiante enlevées (m²)',
  'premium.field.corrugatedArea': 'Plaques ondulées en amiante enlevées (m²)',
  'premium.field.declarationNumber': 'Numéro de la déclaration de travaux 30bis',
  'premium.field.declaredOn': 'Date de la déclaration 30bis ou de la notification au SPF Emploi',
  'premium.field.inspectedOn': 'Date de l’attestation de contrôle électrique',
  'premium.field.pumpType': 'Sorte de pompe à chaleur',
  'premium.field.thermalPower': 'Puissance thermique (kW)',
  'premium.field.compressorPower': 'Puissance électrique du compresseur (kW)',
  'premium.field.gasPower': 'Puissance gaz installée (kW)',
  'premium.field.energyLabel': 'Étiquette-produit européenne',
  'premium.field.efficiency': 'Efficacité énergétique saisonnière (%)',
  'premium.field.refrigerant': 'Réfrigérant',
  'premium.field.litres': 'Réservoir (litres)',
  'premium.field.annexCode': 'Code de l’annexe I bruxelloise',
  'premium.placement.pitched': 'Toit en pente',
  'premium.placement.flat': 'Toit plat',
  'premium.placement.attic': 'Plancher des combles',
  'premium.placement.ground': 'Sol sur terre-plein',
  'premium.placement.cellar': 'Plafond d’une cave ou d’un vide ventilé',
  'premium.material.bio': 'Bio-écologique',
  'premium.material.mineral': 'Laine minérale',
  'premium.material.pir': 'PIR ou PUR',
  'premium.material.eps': 'Billes d’EPS',
  'premium.material.other': 'Autre isolant',
  'premium.replaced.single': 'Simple vitrage',
  'premium.replaced.double': 'Double vitrage',
  'premium.replaced.both': 'Simple et double vitrage',
  'premium.ventilation.invoice': 'La facture mentionne la ventilation',
  'premium.ventilation.certificate': 'Un certificat PEB établi après les travaux la prouve',
  'premium.ventilation.not-asked':
    'Non demandé : travaux avec permis, ou ni séjour, ni chambre, ni bureau',
  'premium.ventilation.none': 'Pas encore de preuve',
  'premium.pumpType.geothermal': 'Géothermique',
  'premium.pumpType.air-water': 'Air-eau',
  'premium.pumpType.air-air': 'Air-air',
  'premium.pumpType.hybrid': 'Hybride air-eau',
  'premium.photo.caption': '{order}, ajoutée le {date}',
  'premium.photo.gone': 'Photo plus conservée',
  'premium.tone.missing': 'Manquant',
  'premium.tone.check': 'À vérifier',
  'premium.tone.info': 'Bon à savoir',
  'premium.particular.customer': 'le nom du client',
  'premium.particular.site-address': 'l’adresse du chantier',
  'premium.particular.seller-address': 'votre adresse',
  'premium.particular.seller-number': 'votre numéro de TVA et d’entreprise',
  'premium.particular.bank-account': 'votre numéro de compte',
  'premium.particular.delivery-date': 'la date de réalisation des travaux',
  'premium.note.no-site':
    'Choisissez le chantier où les travaux ont été réalisés. Sa région détermine les règles applicables.',
  'premium.note.region-unknown':
    'La région de ce chantier n’est pas renseignée ; Flie n’affiche donc aucune règle de prime. Complétez-la sur la page du chantier.',
  'premium.note.wallonia':
    'Flie ne fait pas de fiche de prime pour la Wallonie. Depuis le 1er octobre 2026, la région accorde des prêts pour les nouveaux dossiers, plus des primes. Le client a-t-il commandé les travaux avant le 14 février 2025, avec un devis daté et signé ou une autre preuve de la commande ? Une ancienne prime reste alors peut-être possible : demande au plus tard le 30 septembre 2027. Dans le régime sans audit, les pompes à chaleur, le chauffage à la biomasse et les chauffe-eau solaires doivent être réalisés et facturés au plus tard le 31 décembre 2026. Demandez-le à la région.',
  'premium.note.no-lines': 'Aucune ligne de facture n’est encore indiquée pour une prime.',
  'premium.note.applied-unknown':
    'Les règles techniques ont changé le 1er mars 2026. Tant que vous n’indiquez pas quand le client introduit sa demande, la fiche applique les règles en vigueur depuis cette date.',
  'premium.note.not-named':
    'La facture n’est pas au nom du demandeur ; la région pourrait ne pas en tenir compte.',
  'premium.note.name-unknown':
    'Demandez au client qui introduira la demande : la facture doit être au nom de cette personne.',
  'premium.note.no-works-date': 'La date de réalisation des travaux manque.',
  'premium.note.no-site-address': 'Le chantier n’a pas d’adresse.',
  'premium.note.brussels-suspended':
    'Selon la page de l’administration bruxelloise, les primes RENOLUTION étaient suspendues le 23 décembre 2026. Vérifiez leur statut avant toute promesse au client.',
  'premium.note.brussels-attestation':
    'Bruxelles demande une attestation distincte de l’entrepreneur sur le modèle de l’administration. Flie ne dispose pas de ce modèle ; cette fiche ne le remplace pas.',
  'premium.note.brussels-annex':
    'Les codes sont ceux de l’annexe I, version du 1er janvier 2023. Vérifiez qu’ils sont toujours valables.',
  'premium.note.brussels-legal-form':
    'La facture doit aussi mentionner la forme juridique de votre entreprise. Flie ne peut pas voir si votre nom la comprend.',
  'premium.note.subcontractor':
    'L’entrepreneur qui a réalisé les travaux complète et signe le formulaire de la région. En cas de sous-traitance, c’est le sous-traitant.',
  'premium.note.apply-by.flanders':
    'La facture peut avoir au maximum deux ans lors de la demande : jusqu’au {date}.',
  'premium.note.pump-apply-by':
    'Pour les pompes à chaleur et les chauffe-eau thermodynamiques, les investisseurs et les propriétaires occupants des catégories de revenus 1 et 2 demandent la prime au plus tard le 31 décembre 2027, même si la facture a moins de deux ans. Demandez au client à quel groupe il appartient.',
  'premium.note.apply-by.brussels':
    'S’il s’agit de la facture finale, le client introduit sa demande dans les 12 mois : au plus tard le {date}.',
  'premium.note.brussels-particulars': 'La facture doit aussi mentionner : {items}.',
  'premium.note.below-minimum':
    'Les lignes indiquées pour « {category} » totalisent {amount} hors TVA. Une catégorie compte à partir de 1 000 €, toutes factures du client confondues.',
  'premium.note.other-region':
    '{line} : cette catégorie relève d’une autre région ; la fiche ne la reprend pas.',
  'premium.note.credited': '{line} : cette ligne a été créditée ; la fiche ne la reprend pas.',
  'premium.note.fields': '{line} : manque encore pour la fiche de prime : {fields}.',
  'premium.note.limit.min':
    '{line} : {field} est inférieure à {limit}, la valeur minimale acceptée par la région.',
  'premium.note.limit.max':
    '{line} : {field} est supérieure à {limit}, la valeur maximale acceptée par la région.',
  'premium.note.ventilation-missing':
    '{line} : aucune preuve de ventilation. Mentionnez les grilles ou le système de ventilation sur la facture, ou le client joint un certificat PEB établi après les travaux.',
  'premium.note.inspection-early':
    '{line} : le contrôle électrique est antérieur à la réalisation des travaux. Il doit être postérieur aux travaux et antérieur à la demande.',
  'premium.note.split':
    '{line} : le coût du matériel et de la pose ensemble diffère du montant de la ligne.',
  'premium.note.photo-gone': '{line} : la photo choisie n’est plus conservée.',
  'premium.note.adaptation':
    '{line} : on ne sait pas si la prime flamande d’adaptation accepte encore des demandes. La fiche mentionne seulement les travaux.',
  'premium.note.pump-statement':
    '{line} : les règles demandent aussi une déclaration que l’émission se fait à 55 °C au maximum. Le formulaire pour logements ne la prévoit pas ; mentionnez-la sur la facture.',
  'premium.note.pump-only-heating':
    '{line} : pour une pompe à chaleur air-eau, les règles demandent aussi une déclaration qu’elle est le seul chauffage central du bâtiment.',
  'premium.note.asbestos-cost':
    '{line} : les règles demandent aussi le coût de l’enlèvement de l’amiante. Indiquez ce montant séparément sur la facture.',
  'premium.note.together':
    '{line} : ceci ne compte qu’avec {kinds}, et aucune ligne de ce type n’est indiquée sur cette facture.',
  'premium.save': 'Enregistrer la fiche',
  'premium.saved': 'Fiche enregistrée.',
  'premium.badNumber': 'Tapez un nombre pour « {field} », par exemple 4,5.',
  'premium.stale':
    'Quelqu’un d’autre a modifié cette fiche. La dernière version est affichée ; vérifiez-la et enregistrez à nouveau.',
  'premium.print': 'Imprimer cette fiche',
  'premium.issue': 'Conserver comme délivrée',
  'premium.issueHint':
    'Enregistrez d’abord. Ce que vous conservez comme délivré reste mot pour mot tel quel, même si les règles changent. Les lacunes ne vous bloquent pas ; la fiche les mentionne.',
  'premium.issued': 'Conservée comme délivrée.',
  'premium.draftHint':
    'Cette facture est un brouillon. Vous pourrez conserver une fiche comme délivrée dès que la facture aura son numéro.',
  'premium.statements': 'Fiches conservées comme délivrées',
  'premium.statementsHint':
    'Elles ne changent jamais. Pour corriger, modifiez les données et conservez-en une nouvelle.',
  'premium.statement': 'Délivrée le {date}, version des règles {version}',
  'premium.printStatement': 'Imprimer la fiche délivrée',
  'premium.refused.not-issued': 'Émettez d’abord la facture.',
  'premium.refused.too-many-statements':
    'Cette facture a déjà 20 fiches délivrées, le maximum conservé par Flie.',
  'premium.doc.title': 'Fiche de prime pour la facture {number}',
  'premium.doc.general': 'Entreprise, travaux et facture',
  'premium.doc.company': 'Entreprise',
  'premium.doc.companyAddress': 'Adresse de l’entreprise',
  'premium.doc.companyNumber': 'Numéro de TVA et d’entreprise',
  'premium.doc.customer': 'Facture au nom de',
  'premium.doc.site': 'Adresse des travaux',
  'premium.doc.worksDone': 'Travaux réalisés le',
  'premium.doc.invoiceNumber': 'Numéro de facture',
  'premium.doc.invoiceDate': 'Date de la facture',
  'premium.doc.net': 'Montant hors TVA',
  'premium.doc.gross': 'Montant TVA comprise',
  'premium.doc.kind': 'Catégorie',
  'premium.doc.quantity': 'Quantité sur la facture',
  'premium.doc.missing': 'manquant',
  'premium.doc.offForm': '{field} – sur la facture, pas sur le formulaire',
  'premium.doc.form': 'Formulaire de la région : {title} ({code})',
  'premium.doc.formIntro':
    'Le signataire lit ces déclarations sur le formulaire même, en néerlandais. Flie n’en coche et n’en signe aucune. Le formulaire a été lu le 6 décembre 2026 ; utilisez la version actuelle de la région.',
  'premium.doc.notes': 'Points d’attention',
  'premium.doc.about': 'À propos de cette fiche',
  'premium.doc.disclaimer':
    'Ceci n’est ni le formulaire de la région ni une demande. La fiche ne dit pas si le client obtient une prime ni son montant.',
  'premium.doc.rules':
    'Établie avec les règles de prime de Flie, version {version}, lues par une IA et non validées par un spécialiste.',
  'invoices.particulars.title': 'Ce que la facture doit mentionner',
  'invoices.particulars.summary': 'Manquant : {missing}. À vérifier vous-même : {check}.',
  'invoices.particulars.rest': 'Afficher le reste de la liste',
  'invoices.particulars.missing': 'Manquant',
  'invoices.particulars.check': 'À vérifier',
  'invoices.particulars.present': 'Rempli',
  'invoices.particulars.article': 'art. 5, § 1er, {number}',
  'invoices.particulars.hint':
    'D’après l’arrêté royal n° 1 sur la TVA, art. 5, tel que Flie le lit, sans vérification par un spécialiste. Les cas particuliers, comme un vendeur ou un client hors de Belgique, n’y figurent pas. Vous pouvez toujours émettre la facture, et une liste complète ne signifie pas qu’elle est valable. Demandez à votre comptable.',
  'invoices.particular.number-and-date': 'Numéro et date d’émission',
  'invoices.particular.number-on-issue': 'Numéro et date : Flie les remplit à l’émission',
  'invoices.particular.seller': 'Votre nom et votre adresse',
  'invoices.particular.seller-vat-number': 'Votre numéro de TVA',
  'invoices.particular.customer': 'Le nom et l’adresse du client',
  'invoices.particular.customer-vat-number': 'Le numéro de TVA du client, s’il en a un',
  'invoices.particular.other-date':
    'Le jour des travaux ou d’un acompte, s’il est connu et diffère de la date de la facture : indiquez-le dans la remarque',
  'invoices.particular.description': 'Ce qui a été fourni et en quelle quantité',
  'invoices.particular.amounts': 'Prix unitaires, montant par taux de TVA, taux et total de la TVA',
  'invoices.particular.zero-rate':
    'Une ligne à 0 % n’a pas de mention expliquant pourquoi aucune TVA n’est facturée. Ajoutez-la au code TVA',
  'invoices.particular.zero-rate-wording':
    'La mention pour les lignes à 0 % : « Autoliquidation » si le client doit la TVA, « Régime particulier de la franchise de taxe » pour le régime des petites entreprises, ou le motif de l’exemption',
  'invoices.particular.earlier-documents':
    'Le numéro de la ou des factures antérieures pour les mêmes travaux',
  'invoices.particular.earlier-documents-unknown':
    'Les factures antérieures pour les mêmes travaux, s’il y en a : Flie ne trouve que les états d’avancement antérieurs',
  'invoices.particular.other-statements':
    'Les mentions qu’exigent d’autres règles de TVA, par exemple pour l’autoliquidation de travaux immobiliers et le taux de 6 % pour la rénovation',
  'inbox.title': 'De votre fournisseur Peppol',
  'inbox.hint':
    'Flie interroge votre fournisseur quand vous appuyez sur le bouton et ne garde pas de copie. Ouvrez une facture pour la lire dans le formulaire ci-dessous ; rien n’est noté avant l’enregistrement.',
  'inbox.mock': 'Ceci est un fournisseur de test avec des factures inventées.',
  'inbox.look': 'Chercher de nouvelles factures',
  'inbox.none': 'Pas de nouvelles factures chez votre fournisseur.',
  'inbox.more':
    'Voici les {count} premières. Enregistrez-les ou mettez-les de côté pour voir la suite.',
  'inbox.from': 'De l’entreprise {number}',
  'inbox.unknownSender': 'Expéditeur inconnu',
  'inbox.open': 'Ouvrir',
  'inbox.openNamed': 'Ouvrir {reference}',
  'inbox.aside': 'Mettre de côté',
  'inbox.asideNamed': 'Mettre {reference} de côté',
  'inbox.confirm':
    'Mettre {reference} de côté ? Flie ne la montrera plus. Votre fournisseur la garde et l’expéditeur n’est pas averti.',
  'inbox.error.unauthorized':
    'Votre fournisseur n’a pas accepté l’accès de cette installation. Vérifiez les réglages avec la personne qui la gère.',
  'inbox.error.rate-limited': 'Votre fournisseur demande d’attendre un moment.',
  'inbox.error.unavailable':
    'Votre fournisseur n’a pas répondu. De nouvelles factures peuvent vous y attendre.',
  'inbox.error.switched-off': 'Cette installation n’a plus de fournisseur.',
  'eInvoice.title': 'Facture électronique structurée',
  'eInvoice.noVatNumber':
    'Cette facture n’indique pas de numéro de TVA du client, donc Flie ne propose pas de fichier structuré. Le numéro de TVA d’un client professionnel s’ajoute aux données du client avant l’émission de la facture.',
  'eInvoice.intro':
    'Pour un client professionnel en Belgique, la règle par défaut est une facture structurée envoyée par le réseau Peppol. Flie crée le fichier et ne l’envoie pas : chargez-le chez votre propre fournisseur Peppol ou dans votre outil de facturation.',
  'eInvoice.introSend':
    'Pour un client professionnel en Belgique, la règle par défaut est une facture structurée envoyée par le réseau Peppol. Flie crée le fichier et peut le remettre à votre fournisseur Peppol, ou vous le téléchargez et l’envoyez vous-même.',
  'eInvoice.send.title': 'Envoyer par Peppol',
  'eInvoice.send.mock': 'Ceci est un fournisseur de test : rien ne quitte cette installation.',
  'eInvoice.send.start': 'Envoyer au client',
  'eInvoice.send.confirm':
    'Envoyer {number} à {customer} ? Vous ne pourrez pas revenir en arrière ; une erreur se corrige par une note de crédit.',
  'eInvoice.send.yes': 'Oui, envoyer',
  'eInvoice.send.retry': 'Réessayer',
  'eInvoice.send.ask': 'Demander ce qu’il en est',
  'eInvoice.send.file': 'Télécharger le fichier envoyé',
  'eInvoice.send.state.unconfirmed':
    'Non confirmé : pas encore de réponse, la facture est peut-être partie ou non.',
  'eInvoice.send.state.sent': 'Votre fournisseur l’a prise en charge.',
  'eInvoice.send.state.delivered': 'Remise au fournisseur du client.',
  'eInvoice.send.state.refused': 'Refusée.',
  'eInvoice.send.failure.rejected':
    'Le fournisseur ou le côté du client ne l’a pas acceptée. Vérifiez le fichier avec votre fournisseur.',
  'eInvoice.send.failure.unknown-receiver':
    'Le client est introuvable sur le réseau Peppol. Envoyez la facture autrement ou demandez au client.',
  'eInvoice.send.failure.unauthorized':
    'Votre fournisseur n’a pas accepté l’accès de cette installation. Vérifiez les réglages avec la personne qui la gère.',
  'eInvoice.send.failure.rate-limited': 'Votre fournisseur demande d’attendre un moment.',
  'eInvoice.send.failure.unavailable': 'Votre fournisseur n’a pas répondu.',
  'eInvoice.send.error.already-sent': 'Cette facture a déjà été remise à votre fournisseur.',
  'eInvoice.send.error.switched-off': 'Cette installation n’a plus de fournisseur.',
  'eInvoice.send.error.other-provider':
    'Elle a été remise à un autre fournisseur que l’actuel. Vérifiez là-bas ce qu’il en est.',
  'eInvoice.send.error.amounts':
    'Les montants du fichier diffèrent de la facture émise. Rechargez la page et réessayez.',
  'eInvoice.send.error.parties':
    'Les numéros d’entreprise du fichier diffèrent de la facture émise. Rechargez la page et réessayez.',
  'eInvoice.send.error.unread':
    'Flie n’a pas pu lire si cette facture a été envoyée. Rechargez la page.',
  'eInvoice.send.error.general':
    'Cela n’a pas fonctionné. Regardez sous le titre ce qui est noté, puis réessayez.',
  'eInvoice.contract': 'Référence du marché public',
  'eInvoice.contractHint':
    'Reprise des données du marché du projet. Elle figure dans le fichier comme référence du marché ; laissez vide pour l’omettre. Vérifiez dans les documents du marché ce que l’autorité demande encore.',
  'eInvoice.contractUnread':
    'Flie n’a pas pu vérifier si ce projet est un marché public ; le fichier n’a donc pas de référence du marché. Rechargez la page pour réessayer.',
  'eInvoice.reference': 'Référence demandée par votre client',
  'eInvoice.referenceHint':
    'Le format en exige une, comme un numéro de commande ou le nom de la personne qui a commandé. Elle figure uniquement dans le fichier.',
  'eInvoice.unit': 'Que signifie l’unité « {unit} » ?',
  'eInvoice.choose': 'Choisir…',
  'eInvoice.zero': 'Pourquoi n’y a-t-il pas de TVA sur « {label} » ?',
  'eInvoice.zero.reverse-charge': 'Le client doit la TVA (autoliquidation)',
  'eInvoice.zero.exempt': 'Exonéré de TVA',
  'eInvoice.needs': 'Il manque encore au fichier :',
  'eInvoice.needs.seller': 'Le nom et l’adresse de votre entreprise, sous Factures',
  'eInvoice.needs.seller-number':
    'Votre numéro de TVA belge, avec des chiffres de contrôle corrects, sous Factures',
  'eInvoice.needs.customer': 'Le nom et l’adresse du client',
  'eInvoice.needs.customer-number':
    'Un numéro de TVA belge pour le client, avec des chiffres de contrôle corrects. Flie ne crée pas de fichier pour un client à l’étranger',
  'eInvoice.needs.due-date': 'Un délai de paiement, pour qu’il y ait une échéance',
  'eInvoice.needs.lines': 'Au moins une ligne, chacune avec une description',
  'eInvoice.needs.buyer-reference': 'La référence du client',
  'eInvoice.needs.unit': 'La signification de chaque unité que vous avez saisie vous-même',
  'eInvoice.needs.zero-reason': 'La raison de chaque taux de 0 %',
  'eInvoice.needs.exempt-statement': 'La mention qui explique l’exonération, sur le code TVA',
  'eInvoice.needs.totals':
    'Des montants qui concordent comme le format le demande. Créez celle-ci dans votre outil de facturation',
  'eInvoice.issuedAlready':
    'Une facture émise ne change plus. S’il manque quelque chose sur la facture elle-même, corrigez-la par une note de crédit et émettez-en une nouvelle, ou créez le fichier dans votre outil de facturation.',
  'eInvoice.afterIssue':
    'Il ne manque rien. Vous pourrez télécharger le fichier dès que la facture aura son numéro.',
  'eInvoice.noIban':
    'Votre compte bancaire ne figure pas dans le fichier, car il est vide ou n’est pas un IBAN valide.',
  'eInvoice.download': 'Télécharger le fichier de facture électronique',
  'eInvoice.about': 'À propos de ce fichier',
  'eInvoice.hint':
    'Le fichier suit Peppol BIS Billing 3.0 tel que lu par Flie. Votre fournisseur Peppol le contrôle selon toutes les règles avant l’envoi ; Flie ne le fait pas. Il indique la Belgique comme pays des deux adresses et utilise les deux numéros d’entreprise comme adresses Peppol. La règle par défaut vient de l’arrêté royal n° 1 sur la TVA, art. 13ter ; il existe des exceptions, demandez donc à votre comptable.',
  'invoices.advice.no-due-date':
    'Il n’y a pas de délai de paiement, donc aucune échéance n’est imprimée. Entre entreprises, sans accord, c’est 30 jours après la réception de la facture (loi du 2 août 2002, art. 4).',
  'invoices.advice.long-term':
    'Entre entreprises, vous pouvez convenir de 60 jours au plus, sauf si un arrêté royal en permet davantage dans votre secteur. Un délai plus long ne compte pas (loi du 2 août 2002, art. 4).',
  'invoices.advice.issue-by':
    'Émettez la facture au plus tard le 15 du mois qui suit celui où les travaux ont été terminés ou un acompte payé. Si vous facturez par états d’avancement, c’est le mois qui suit chaque période (arrêté royal n° 1, art. 4).',
  'invoices.advice.register':
    'Inscrivez cette note de crédit dans le registre des documents rectificatifs. Si vous ne pouvez pas produire ce registre, vous reversez la TVA récupérée (arrêté royal n° 4, art. 4). Flie ne le tient pas ; demandez à votre comptable.',
  'invoices.statement.reverse-charge':
    'Travaux immobiliers en autoliquidation : ajoutez aussi ce texte à la facture si le client ne vous a pas signalé qu’il ne dépose pas de déclaration périodique à la TVA (arrêté royal n° 1, art. 20, § 3). S’il ne le conteste pas par écrit dans le mois, vous n’êtes pas responsable s’il ne devait finalement pas déposer de déclaration périodique, sauf collusion.',
  'invoices.statement.renovation':
    'Rénovation d’un logement à 6 % : ce texte sur la facture est une condition du taux (arrêté royal n° 20, tableau A, rubrique XXXI, § 1er, 5°). Indiquez aussi pourquoi le taux s’applique. D’autres règles valent pour d’autres travaux à 6 %.',
  'invoices.statement.heat-pump':
    'Pompe à chaleur à 6 % dans un logement de moins de dix ans : ce texte sur la facture est une condition du taux (arrêté royal n° 20, art. 1quater/1, § 2, 5°). Indiquez aussi pourquoi le taux s’applique. Pour un logement encore jamais occupé, demandez à votre comptable quel texte utiliser.',
  'invoices.statement.adapted-home':
    'Logement adapté à une personne handicapée à 6 % : ce texte sur la facture est une condition du taux (arrêté royal n° 20, tableau A, rubrique XXXII, § 1er, 4°). Indiquez aussi pourquoi le taux s’applique.',
  'invoices.statement.disability-housing':
    'Bâtiment d’hébergement pour personnes handicapées à 6 % : ce texte sur la facture est une condition du taux (arrêté royal n° 20, tableau A, rubrique XXXIII, § 1er, 3°). Indiquez aussi pourquoi le taux s’applique.',
  'invoices.statement.copy':
    'Copiez le texte dans la remarque de la facture. En cas de doute, demandez à votre comptable.',
  'invoiceVat.title': 'Régime de TVA par ligne',
  'invoiceVat.before':
    'Ce que montre la facture {number} du {date} à ce client est déjà rempli. Vérifiez que c’est toujours exact.',
  'invoiceVat.intro':
    'Répondez aux questions sur le client, le bâtiment et les travaux. Flie propose un régime par ligne ; vous le confirmez ou en choisissez un autre.',
  'invoiceVat.choose': 'Choisir',
  'invoiceVat.customer': 'Qui est le client ?',
  'invoiceVat.customer.returns': 'Dépose des déclarations périodiques à la TVA en Belgique',
  'invoiceVat.customer.end-user':
    'Occupe, loue ou vend le logement et ne dépose pas de déclarations',
  'invoiceVat.customer.other': 'Autre, par exemple une entreprise sans déclarations à la TVA',
  'invoiceVat.customerHelp':
    'Un indépendant qui ne fait faire des travaux que pour son propre logement privé relève du deuxième choix, même avec un numéro de TVA. Une association de copropriétaires aussi. Une petite entreprise sous le régime de la franchise ne dépose pas de déclarations périodiques. Un membre d’une unité TVA qui dépose des déclarations relève du premier choix. Celui qui y propose un hébergement hôtelier ou de vacances relève du troisième.',
  'invoiceVat.job': 'Sur quoi portent les travaux ?',
  'invoiceVat.job.existing-home': 'Un logement existant, ou un bâtiment qui en devient un',
  'invoiceVat.job.rebuild': 'Un logement démoli et reconstruit, avec la déclaration du client',
  'invoiceVat.job.rebuild-undeclared': 'Un logement démoli et reconstruit, sans cette déclaration',
  'invoiceVat.job.new-home': 'Un logement neuf',
  'invoiceVat.job.special':
    'Une école, un internat, une maison de repos, un centre d’accueil, un logement social ou pour personnes handicapées',
  'invoiceVat.job.other': 'Un autre bâtiment, comme un bureau ou un atelier',
  'invoiceVat.special': 'De quel bâtiment s’agit-il ?',
  'invoiceVat.special.school': 'Une école, une université ou un centre PMS',
  'invoiceVat.special.social':
    'Un logement d’une société de logement social ou d’un fonds du logement',
  'invoiceVat.special.adapted': 'Un logement loué, adapté à une personne handicapée',
  'invoiceVat.special.disability':
    'Un bâtiment d’hébergement d’une institution pour personnes handicapées',
  'invoiceVat.special.public':
    'Un logement qu’une commune, une province ou un CPAS donne en location',
  'invoiceVat.special.care':
    'Une maison de repos, une résidence-services, un internat, un home pour jeunes, une maison d’accueil ou une maison de soins psychiatriques',
  'invoiceVat.special.letting':
    'Un logement d’un propriétaire privé, loué à une agence immobilière sociale ou à un pouvoir public',
  'invoiceVat.special.let-care':
    'Un bâtiment de soins d’un propriétaire privé, loué à celui qui le gère',
  'invoiceVat.specialHelp':
    'Chacun de ces bâtiments a ses propres conditions. Elles s’affichent ici après votre choix.',
  'invoiceVat.specialHelp.school':
    'Le bâtiment sert principalement à un enseignement exempté de TVA, quel que soit celui qui paie les travaux. Un internat qui dépend d’une école et est lui-même exempté au titre de l’enseignement en fait aussi partie. Demandez au client de confirmer par écrit la nature et l’usage du bâtiment : cela vous protège (circulaire 2018/C/6).',
  'invoiceVat.specialHelp.social':
    'Un logement privé destiné au logement dans le cadre de la politique sociale, que la société ou le fonds loue ou vend. Vous facturez à une société régionale de logement, à une société de logement social reconnue, au Vlaams Woningfonds ou au fonds du logement wallon ou bruxellois. Si elle loue seulement le logement à un propriétaire privé, choisissez le propriétaire privé. Demandez-lui de confirmer l’usage par écrit.',
  'invoiceVat.specialHelp.adapted':
    'Après les travaux, le logement est spécialement adapté. Une société de logement social, une province, une commune, un CPAS, une intercommunale, une ASBL reconnue, une fondation d’utilité publique ou une coopérative agréée comme entreprise sociale le loue à une personne handicapée aidée par un fonds ou une agence reconnus, et vous facturez à cet organisme. Pour le logement propre d’une personne, choisissez un logement existant ou neuf.',
  'invoiceVat.specialHelp.disability':
    'Vous facturez à l’institution. L’administration fiscale accepte aussi un propriétaire qui lui loue le bâtiment ; la mention fixe ne convient pas à un propriétaire, demandez donc à votre comptable. L’institution héberge durablement des personnes handicapées, de jour ou de nuit, et reçoit pour cela une aide d’un fonds ou d’une agence reconnus.',
  'invoiceVat.specialHelp.public':
    'Vous facturez à la province, à la commune, au CPAS, à l’intercommunale ou à une société holding mixte à majorité publique, qui loue le logement privé dans le cadre de la politique sociale, et non comme une location ordinaire : pour celle-ci, choisissez un logement existant ou neuf. Un CPAS peut aussi le vendre. Un logement d’au moins dix ans est à 6 %. Demandez au client de confirmer l’usage par écrit.',
  'invoiceVat.specialHelp.care':
    'Vous facturez à celui qui gère l’établissement. Une maison de repos, une résidence-services reconnue, un home pour jeunes, une maison d’accueil, une maison de soins psychiatriques ou une habitation protégée est reconnu par les autorités ; un internat dépend d’une école ou d’une université ; les chambres d’étudiants d’un propriétaire privé ne comptent pas. Si vous facturez à un propriétaire qui loue le bâtiment à ce gestionnaire, choisissez le bâtiment de soins d’un propriétaire privé. Un bâtiment d’au moins dix ans est à 6 %. Si un internat est lui-même exempté au titre de l’enseignement, choisissez l’école. Demandez au client de confirmer l’usage par écrit.',
  'invoiceVat.specialHelp.letting':
    'Vous facturez au propriétaire ou, pour de plus petits travaux, au locataire principal. Le propriétaire loue le logement, ou en confie la gestion, à une agence immobilière sociale, une société de logement social, une commune, un CPAS ou un autre organisme reconnu, qui le reloue. Le terme expire au plus tôt le 31 décembre de la quinzième année qui suit celle où le bail ou la gestion prend effet (circulaire 2022/C/73) et est fixé dès le début. Un logement d’au moins dix ans est à 6 %. Après démolition, le formulaire 111/2 peut donner 6 % : choisissez alors démoli et reconstruit.',
  'invoiceVat.specialHelp.let-care':
    'Vous facturez au propriétaire ou, pour de plus petits travaux, au locataire principal. Le propriétaire loue le bâtiment, ou en confie la gestion, à celui qui l’exploite : une maison de repos, une résidence-services, un home pour jeunes, une maison d’accueil, une maison de soins psychiatriques ou une habitation protégée, reconnus, ou un internat d’une école ou d’une université. Le terme expire au plus tôt le 31 décembre de la quinzième année qui suit celle où le bail ou la gestion prend effet (circulaire 2022/C/73) et est fixé dès le début. Un bâtiment d’au moins dix ans est à 6 %. Pour l’hébergement de personnes handicapées, choisissez leur institution.',
  'invoiceVat.notOccupied': 'Personne n’y a encore habité, ou les travaux en font un bâtiment neuf',
  'invoiceVat.existingHelp':
    'Une extension ne compte comme logement existant que si l’ancienne partie reste supérieure à la moitié de la surface totale et si la nouvelle ne peut pas fonctionner seule. Reconstruire derrière une façade conservée, c’est un logement neuf. Lors d’une lourde transformation, les murs porteurs conservés doivent être ensemble nettement plus longs que les nouveaux ; sinon, c’est un logement neuf.',
  'invoiceVat.rebuildHelp':
    'Vérifiez votre copie : formulaire 111/1 (logement propre), 111/2 (location sociale) ou 111/5 (location), pas 111/3. Le client l’a envoyé avant que la TVA soit exigible, et celle-ci l’est au plus tard le 31 décembre de l’année de la première occupation. Le nouveau logement se trouve sur la même parcelle. Si l’un des maîtres d’ouvrage ne remplit pas les conditions, le montant est réparti. Indiquez les données de la déclaration sur la facture. La superficie habitable est de 200 m² au maximum (pas pour le 111/2). Avec le 111/1, c’est le seul logement propre du client.',
  'invoiceVat.year': 'Année de la première occupation du logement',
  'invoiceVat.yearHelp':
    'Comparée à {year}, l’année de cette facture. La loi parle de la première facture des travaux ; les exemples de l’administration regardent chaque facture. Si cela fait une différence, demandez à votre comptable. Si un autre bâtiment devient un logement, prenez l’année de la première utilisation de ce bâtiment. Pour les parties communes d’un immeuble, c’est le premier appartement occupé qui compte.',
  'invoiceVat.yearHelpQuotation':
    'Comparée à {year}, l’année en cours. Le taux suit la facture : une autre année, il peut être différent. Si un autre bâtiment devient un logement, prenez l’année de la première utilisation de ce bâtiment. Pour les parties communes d’un immeuble, c’est le premier appartement occupé qui compte.',
  'invoiceVat.use': 'Comment le logement est-il utilisé après les travaux ?',
  'invoiceVat.use.private': 'Uniquement ou surtout pour y habiter',
  'invoiceVat.use.mixed':
    'Pour la moitié ou plus à titre professionnel, ou avec une unité séparée à cet usage, comme un magasin ou un bureau',
  'invoiceVat.workAll': 'Sur quel travail portent les lignes ?',
  'invoiceVat.work': 'Travail de cette ligne',
  'invoiceVat.asAbove': 'Comme choisi ci-dessus',
  'invoiceVat.work.works': 'Travaux au bâtiment',
  'invoiceVat.work.private-part': 'Travaux à la seule partie privée',
  'invoiceVat.work.business-rooms': 'Travaux aux seuls locaux professionnels',
  'invoiceVat.work.heat-pump': 'Pompe à chaleur, fournie et placée',
  'invoiceVat.work.fossil-heating':
    'Chauffage au gaz, au mazout ou au charbon, nouveau ou remplacé',
  'invoiceVat.work.outside': 'Jardin, clôture, parking, ou piscine ou sauna (même à l’intérieur)',
  'invoiceVat.work.cleaning': 'Nettoyage courant, comme laver les vitres',
  'invoiceVat.work.not-works':
    'Pas de travaux immobiliers : simple livraison, appareils de cuisine, lampes, contrôle ou autre service',
  'invoiceVat.workHelp': 'Quel travail va où ?',
  'invoiceVat.workHelp.fossil':
    'Chauffage au gaz, au mazout ou au charbon : la chaudière avec sa régulation, sa pompe intégrée et son ballon d’eau chaude, le brûleur, le conduit de fumée, la conduite de combustible, la citerne ou le poêle. Remplacer l’un de ces éléments ou enlever l’ancienne chaudière en fait aussi partie. Pour un poêle isolé dans un bâtiment à taux propre, choisissez « Pas de travaux immobiliers ». Réparations, entretien, radiateurs et conduites d’eau sont des travaux au bâtiment. Un prix unique pour le tout est à 21 %, donc séparez-le.',
  'invoiceVat.workHelp.pump':
    'Pompe à chaleur : vous la fournissez et la placez, elle ne partage pas son circuit d’eau avec un appareil qui utilise autre chose que l’électricité, elle ne sert pas seulement à chauffer une piscine ou à refroidir, et l’installateur confirme que son étiquette énergétique convient. Dans un logement de moins de dix ans, radiateurs, tuyaux et réparations sont des travaux au bâtiment.',
  'invoiceVat.workHelp.outside':
    'À l’extérieur : une terrasse contre le logement, l’allée de la rue à la porte et une véranda ou pergola fixée au logement peuvent compter comme travaux au bâtiment. Clôtures, portails, parkings et travaux de jardin, non. La façade, le toit, les fenêtres et la peinture extérieure sont des travaux au bâtiment ; un garage près du logement peut l’être aussi. Une pompe à chaleur ou des panneaux solaires destinés uniquement à une piscine vont avec la piscine.',
  'invoiceVat.workHelp.mixed':
    'Un logement avec une activité professionnelle : mettez la partie privée et les locaux professionnels sur des lignes séparées.',
  'invoiceVat.workHelp.other':
    'Mettre à disposition du personnel qui exécute des travaux compte comme travaux au bâtiment.',
  'invoiceVat.suggested': 'Proposition : {treatment}.',
  'invoiceVat.treatment': 'Régime de TVA',
  'invoiceVat.treatment.normal': '21 %, le taux normal',
  'invoiceVat.treatment.reverse-charge': 'Autoliquidation, le client doit la TVA',
  'invoiceVat.treatment.renovation': '6 %, logement d’au moins dix ans',
  'invoiceVat.treatment.rebuild': '6 %, démolition et reconstruction',
  'invoiceVat.treatment.heat-pump': '6 %, pompe à chaleur',
  'invoiceVat.treatment.education': '6 %, bâtiment d’enseignement',
  'invoiceVat.treatment.social-housing': '6 %, logement d’une société de logement social',
  'invoiceVat.treatment.adapted-home': '6 %, logement loué adapté à un handicap',
  'invoiceVat.treatment.disability-housing': '6 %, institution pour personnes handicapées',
  'invoiceVat.treatment.public-housing': '12 %, logement d’un pouvoir public ou d’un home',
  'invoiceVat.treatment.social-letting':
    '12 %, logement privé ou bâtiment de soins loué dans la politique sociale',
  'invoiceVat.reason.missing':
    'Répondez aux questions ci-dessus pour une proposition. Le taux normal est de 21 %.',
  'invoiceVat.reason.not-works':
    'L’autoliquidation et les taux réduits pour travaux ne s’y appliquent pas.',
  'invoiceVat.reason.reverse-charge':
    'Travaux immobiliers pour un client qui dépose des déclarations périodiques (arrêté royal n° 1, art. 20).',
  'invoiceVat.reason.fossil-heating':
    'Les taux réduits excluent le chauffage au gaz, au mazout ou au charbon, nouveau ou remplacé.',
  'invoiceVat.reason.outside':
    'Les taux réduits excluent jardins, clôtures, parkings, piscines et saunas.',
  'invoiceVat.reason.cleaning': 'Les taux réduits excluent le nettoyage courant.',
  'invoiceVat.reason.business-rooms': 'Les taux réduits ne valent que pour le logement.',
  'invoiceVat.reason.rebuild':
    'Démolition et reconstruction avec la déclaration du client (arrêté royal n° 20, tableau A, rubrique XXXVII).',
  'invoiceVat.reason.customer-other':
    'Les taux réduits pour un logement ne valent que pour le consommateur final.',
  'invoiceVat.reason.job-other':
    'Les taux réduits ne valent que pour un logement privé et pour les bâtiments à taux propre.',
  'invoiceVat.reason.new-home':
    'Un logement neuf n’a pas de taux réduit sans la déclaration de démolition et reconstruction, sauf s’il fait partie des bâtiments à taux propre.',
  'invoiceVat.reason.heat-pump-new-home':
    'Pour un logement neuf, cela repose sur une circulaire de l’administration (2026/C/19), pour un contrat d’entreprise et non une vente. Cela vaut jusqu’à fin 2030.',
  'invoiceVat.reason.split':
    'Seule la partie privée peut bénéficier d’un taux réduit. Séparez le prix : une ligne pour la partie privée, une pour les locaux professionnels.',
  'invoiceVat.reason.renovation':
    'Travaux à un logement privé occupé pour la première fois il y a au moins dix années civiles, pour le consommateur final (arrêté royal n° 20, tableau A, rubrique XXXI).',
  'invoiceVat.reason.heat-pump':
    'Une pompe à chaleur dans un logement de moins de dix ans, si la TVA est exigible de 2026 à 2030 (arrêté royal n° 20, art. 1quater/1).',
  'invoiceVat.reason.young-home':
    'Le logement a été occupé pour la première fois il y a moins de dix années civiles.',
  'invoiceVat.reason.education':
    'Travaux à un bâtiment destiné à l’enseignement ou à l’encadrement des élèves (arrêté royal n° 20, tableau A, rubrique XL).',
  'invoiceVat.reason.social-housing':
    'Travaux à un logement d’une société de logement social ou d’un fonds du logement, facturés à cet organisme (arrêté royal n° 20, tableau A, rubrique XXXVI).',
  'invoiceVat.reason.adapted-home':
    'Travaux à un logement loué adapté à une personne handicapée, facturés à l’organisme qui le loue (arrêté royal n° 20, tableau A, rubrique XXXII).',
  'invoiceVat.reason.disability-housing':
    'Travaux à un bâtiment d’hébergement pour personnes handicapées, facturés à l’institution (arrêté royal n° 20, tableau A, rubrique XXXIII).',
  'invoiceVat.reason.public-housing':
    'Logement dans le cadre de la politique sociale, facturé au pouvoir public ou au home (arrêté royal n° 20, tableau B, rubrique X).',
  'invoiceVat.reason.social-letting':
    'Un logement privé ou un bâtiment de soins loué dans le cadre de la politique sociale, avec les documents du client (arrêté royal n° 20, tableau B, rubrique XI).',
  'invoiceVat.reason.school-outside':
    'L’administration fiscale compte avec l’école son terrain et ce qui y est fixé, comme une cour de récréation, une clôture ou un parking (circulaire 2018/C/6). Une piscine ou une salle de sport exploitée par un tiers et où l’école n’a qu’un droit d’accès ne compte pas.',
  'invoiceVat.reason.split-care':
    'Seuls les locaux destinés au séjour des résidents peuvent bénéficier d’un taux réduit. Séparez le prix : une ligne pour ces locaux (choisissez « Travaux à la seule partie privée »), une pour l’accueil, les bureaux administratifs, les salles de réunion ou l’atelier (choisissez « Travaux aux seuls locaux professionnels »).',
  'invoiceVat.careUse': 'À quoi servent les locaux du bâtiment après les travaux ?',
  'invoiceVat.careUse.private':
    'Tous au séjour des résidents, avec les cuisines, les réfectoires , les locaux de soins et ceux du personnel soignant',
  'invoiceVat.careUse.mixed':
    'Aussi à un accueil, des bureaux administratifs, des salles de réunion ou un atelier',
  'invoiceVat.reason.split-heating':
    'Seule la partie habitée peut bénéficier d’un taux réduit. Séparez le prix : le reste est à 21 %. Pour le taux de la partie habitée, répondez plus haut que tout le bâtiment sert à y habiter et voyez ce que Flie propose. Pour un chauffage, ne choisissez pas « Travaux à la seule partie privée » : cela masque ses règles propres.',
  'invoiceVat.reason.special-fossil':
    'Pour un poêle isolé, choisissez « Pas de travaux immobiliers » : il est à 21 %. La loi n’exclut le chauffage au gaz, au mazout ou au charbon que pour la rénovation et pour la démolition et reconstruction, pas pour ce bâtiment. L’administration ne l’explique que pour ces deux cas (circulaire 2025/C/47).',
  'invoiceVat.reason.special-unclear':
    'Les textes lus par Flie ne tranchent pas ce cas pour ce bâtiment. Le taux normal est de 21 % ; demandez à votre comptable si un taux réduit s’applique.',
  'invoiceVat.noCode.normal': 'Vous n’avez pas de code TVA actif à 21 %.',
  'invoiceVat.noCode.reverse-charge': 'Vous n’avez pas de code TVA actif à 0 %.',
  'invoiceVat.noCode.reduced': 'Vous n’avez pas de code TVA actif à 6 %.',
  'invoiceVat.noCode.twelve': 'Vous n’avez pas de code TVA actif à 12 %.',
  'invoiceVat.addCode': 'Ajoutez-en un sur la page des factures',
  'invoiceVat.confirmed': '{treatment}, confirmé le {date}',
  'invoiceVat.confirm': 'Confirmer pour toutes les lignes',
  'invoiceVat.notReady': 'Choisissez d’abord un régime et un code TVA pour chaque ligne.',
  'invoiceVat.saved': 'Régime de TVA confirmé.',
  'invoiceVat.notStored': 'Flie conserve le régime que vous confirmez, pas vos réponses.',
  'invoiceVat.limits':
    'Règles version {version}, lues par une IA et non vérifiées par un juriste. Elles valent pour un vendeur belge qui facture la TVA, pas pour le régime de la franchise ni pour un vendeur à l’étranger. En cas de doute, demandez à votre comptable. Elles ne valent que pour des travaux en Belgique.',
  'invoiceVat.work.demolition': 'Démolition seule, sans transformation',
  'invoiceVat.workHelp.appliances':
    'Mettez les appareils de cuisine et les lampes sur une ligne séparée, même si vous les placez. Une lampe encastrée dans le plafond peut compter comme travail au bâtiment.',
  'invoiceVat.workHelp.cleaning':
    'Nettoyer une façade, ramoner une cheminée et déboucher des canalisations sont des travaux au bâtiment.',
  'invoiceVat.reason.demolition':
    'Le taux de 6 % pour la rénovation ne couvre pas la démolition seule.',
  'invoiceVat.earlierYear':
    'Confirmé une année précédente. Le taux peut dépendre de l’année de la facture : répondez aux questions et confirmez à nouveau.',
  'invoiceVat.lettingDuty':
    'Ce taux exige des documents du client. Pour un bâtiment neuf ou une lourde transformation : une copie de la déclaration 110/1, signée par le client et par celui qui loue ou gère le bâtiment, et déposée avant que la TVA soit exigible. Ne facturez pas à 12 % avant son dépôt. Pour d’autres travaux : une copie certifiée conforme du contrat de location. Indiquez sur la facture la date et le numéro de la déclaration, ou la date du contrat de location, ainsi que l’office TVA du client. Envoyez une copie de la facture à votre propre office TVA au plus tard le dernier jour ouvrable du mois qui suit celui de la facture.',
  'invoiceVat.issueEarlierYear':
    'Le régime de TVA a été confirmé une année précédente et a pu changer. Émettre quand même la facture ?',
  'quoteVat.title': 'Taux de TVA par ligne',
  'quoteVat.intro':
    'Vous hésitez sur le taux à proposer ? Répondez à quelques questions et Flie propose un code TVA par ligne.',
  'quoteVat.open': 'Afficher les questions',
  'quoteVat.keep': 'Laisser la ligne telle quelle',
  'quoteVat.apply': 'Mettre ces codes TVA sur les lignes',
  'quoteVat.applied': 'Les lignes ont ces codes TVA. Enregistrez l’offre pour les conserver.',
  'quoteVat.notStored':
    'Flie ne conserve pas vos réponses. Le taux suit la facture : vous y confirmez à nouveau le régime de TVA.',
  'invoices.creditNotes': 'Notes de crédit pour cette facture :',
  'invoices.lines': 'Lignes',
  'invoices.noLines': 'Pas encore de lignes.',
  'invoices.remove': 'Retirer',
  'invoices.removeLine': 'Retirer {line}',
  'invoices.creditWhich': 'Lignes de la facture à créditer',
  'invoices.creditedOn': 'créditée sur {number}',
  'invoices.creditLine': 'Créditer cette ligne',
  'invoices.creditLineFor': 'Créditer {line}',
  'invoices.addLine': 'Ajouter une ligne',
  'invoices.lineKind': 'Que facturer',
  'invoices.kind.labour': 'Heures approuvées',
  'invoices.kind.material': 'Matériel enregistré',
  'invoices.kind.fixed': 'Prix forfaitaire',
  'invoices.kind.progress': 'Avancement sur le contrat',
  'invoices.kind.other': 'Autre ligne',
  'invoices.week': 'Ouvrier et semaine',
  'invoices.unbilled': '{hours} non facturées',
  'invoices.noWeeks': 'Aucune semaine approuvée avec des heures restant à facturer sur ce projet.',
  'invoices.hours': 'Heures à facturer',
  'invoices.hoursHint':
    'Par exemple 7,5 ou 7:30. Vide facture toutes les heures non encore facturées.',
  'invoices.booking': 'Matériel',
  'invoices.noMaterials': 'Plus de matériel enregistré à facturer sur ce projet.',
  'invoices.share': 'Part de la valeur du contrat',
  'invoices.shareHint': 'Un pourcentage comme 30 % ou un montant en euros.',
  'invoices.contractLeft':
    'Valeur du contrat {total} ; réclamé jusqu’ici {claimed} ; reste {left}.',
  'invoices.noContractValue':
    'Ce projet n’a pas encore de valeur de contrat. Indiquez-la d’abord sur la page du projet.',
  'invoices.order': 'Bon de travail accepté (facultatif)',
  'invoices.noOrder': 'Aucun',
  'invoices.signed': 'signé par le client',
  'invoices.quantity': 'Quantité',
  'invoices.unit': 'Unité',
  'invoices.description': 'Description',
  'invoices.hourlyRate': 'Taux horaire en euros',
  'invoices.unitPrice': 'Prix unitaire en euros',
  'invoices.tax': 'TVA',
  'invoices.add': 'Ajouter la ligne',
  'invoices.customerDetails': 'Client et conditions',
  'invoices.reference': 'Référence du client (facultatif)',
  'invoices.note': 'Remarque sur la facture (facultatif)',
  'invoices.saveDetails': 'Enregistrer',
  'invoices.taxNeeded': 'Choisissez un code TVA. Ajoutez-en d’abord un sur la page des factures.',
  'invoices.priceWrong': 'Saisissez le prix en euros, par exemple 45 ou 45,50.',
  'invoices.weekNeeded': 'Choisissez un ouvrier et une semaine.',
  'invoices.hoursWrong': 'Saisissez les heures comme 7,5 ou 7:30.',
  'invoices.bookingNeeded': 'Choisissez le matériel à facturer.',
  'invoices.descriptionNeeded': 'Saisissez une description.',
  'invoices.shareWrong': 'Saisissez un pourcentage comme 30 % ou un montant en euros.',
  'invoices.quantityWrong':
    'Saisissez une quantité supérieure à zéro, avec trois décimales au plus.',
  'invoices.labourOf': 'Main-d’œuvre, semaine du {date}',
  'invoices.progressOf': 'État d’avancement : {share}',
  'invoices.confirmIssue':
    'Émettre cette facture ? Elle reçoit le numéro suivant et ne peut plus être modifiée ; seule une note de crédit la corrige.',
  'invoices.confirmDiscard': 'Supprimer ce brouillon ? Ses lignes redeviennent facturables.',
  'invoices.issued': 'Émise. Flie ne l’a envoyée à personne.',
  'invoices.correctsInvoice': 'Corrige la facture {number}.',
  'invoices.earlierDocuments': 'Factures antérieures pour ce contrat : {numbers}.',
  'invoices.archiveUntil': 'Conservée dans Flie comme archive de vos factures jusqu’au {date}.',
  'invoices.archiveOff':
    'Flie n’est pas votre archive de factures (Paramètres → Choix de l’entreprise). Conservez aussi cette facture dans votre propre archive.',
  'invoices.from': 'De',
  'invoices.to': 'À',
  'invoices.vatNumber': 'TVA {number}',
  'invoices.issuedOn': 'Émise le {date}',
  'invoices.notIssued': 'Non émise',
  'invoices.dueOn': 'À payer pour le {date}',
  'invoices.termDays': 'Délai de paiement : {days} jours',
  'invoices.projectIs': 'Projet : {project}',
  'invoices.yourReference': 'Votre référence : {reference}',
  'invoices.net': 'Net',
  'invoices.totals': 'Totaux',
  'invoices.totalNet': 'Total hors TVA',
  'invoices.totalTax': 'TVA',
  'invoices.totalGross': 'Total TVA comprise',
  'invoices.progressSummary': 'Avancement sur le contrat',
  'invoices.contractValue': 'Valeur du contrat',
  'invoices.claimedBefore': 'Réclamé sur des factures antérieures',
  'invoices.claimedNow': 'Réclamé sur cette facture',
  'invoices.claimedLeft': 'Reste à réclamer',
  'invoices.payTo': 'Veuillez payer sur le compte {account}.',
  'invoices.unit.hour': 'h',
  'invoices.unit.lump-sum': 'forfait',
  'invoices.kind.quotation': 'Ligne d’un devis accepté',
  'invoices.quotationLine': 'Ligne du devis',
  'invoices.noQuotationLines': 'Aucun devis accepté pour ce projet.',
  'invoices.quotedStatus':
    'Version {version} : {quoted} au devis à {price} l’unité ; {billed} facturé ; reste {left}.',
  'invoices.quotedOtherUnit':
    'Une version antérieure de cette ligne a été facturée dans une autre unité. Cette quantité n’est pas comptée ici.',
  'invoices.quotedQuantityHint': 'Vide, la quantité non encore facturée est reprise.',
  'invoices.overQuoted':
    'C’est {over} de plus que le devis. Vous pouvez quand même le facturer ; vérifiez ce que vous avez convenu avec le client.',
  'invoices.quotedAllBilled':
    'La quantité du devis est facturée. Saisissez une quantité pour facturer davantage.',
  'invoices.billedOfQuoted': '{billed} facturé sur {quoted} au devis',
  'invoices.billedOverQuoted': '{billed} facturé, plus que les {quoted} du devis',
  'invoices.quotationLineNeeded': 'Choisissez la ligne du devis à facturer.',
  'invoices.unit.day': 'jours',
  'invoices.refused.quotation-not-accepted':
    'Seule une ligne d’un devis accepté peut être facturée.',
  'invoices.refused.stale-quotation':
    'Une version plus récente de ce devis a été acceptée. La page affiche maintenant ses lignes.',
  'invoices.refused.already-billed':
    'Cela figure déjà sur une autre facture qu’aucune note de crédit n’a corrigée.',
  'invoices.refused.already-credited': 'Cette ligne figure déjà sur une note de crédit.',
  'invoices.refused.over-cap':
    'C’est plus que ce qui reste à facturer : des heures approuvées ou la valeur du contrat seraient facturées deux fois.',
  'invoices.refused.week-not-approved':
    'Cette semaine n’est plus approuvée. Approuvez-la d’abord à nouveau dans Heures.',
  'invoices.refused.reversed': 'Cet enregistrement a été annulé, il n’y a donc rien à facturer.',
  'invoices.refused.order-not-accepted': 'Seul un bon de travail accepté peut être facturé.',
  'invoices.refused.no-contract-value': 'Ce projet n’a pas encore de valeur de contrat.',
  'invoices.refused.tax-code-inactive': 'Ce code TVA est désactivé.',
  'invoices.refused.stale-version':
    'Quelqu’un a modifié ceci entre-temps. La page affiche maintenant la dernière version.',
  'invoices.refused.issued':
    'Cette facture est émise et ne peut plus être modifiée. Corrigez-la par une note de crédit.',
  'invoices.refused.no-lines': 'Ajoutez d’abord au moins une ligne.',
  'invoices.refused.seller-missing': 'Renseignez d’abord vos coordonnées sur la page des factures.',
  'invoices.refused.too-many-lines': 'Une facture contient au plus 200 lignes.',
  'invoices.refused.mutation-reused':
    'Ceci a déjà été envoyé avec d’autres données. Rechargez la page et réessayez.',
  'plan.economicUnemploymentLink':
    'Chômage économique : jours de préavis, limites et l’avis à imprimer',
  'economic.back': 'Planning',
  'economic.title': 'Chômage économique (CP 124)',
  'economic.intro':
    'Pour suspendre le travail pour raisons économiques : le dernier jour pour avertir, les limites, la communication mensuelle à l’ONEM et un avis à imprimer. Calculé sur cet appareil à partir de ce que vous saisissez ; Flie n’envoie rien à l’ONEM et n’en garde rien quand vous quittez la page. Simple conseil, pas un avis juridique : vérifiez-le avec votre secrétariat social.',
  'economic.planTitle': 'La suspension prévue',
  'economic.regime': 'Type de suspension',
  'economic.full': 'Suspension complète (aucun travail)',
  'economic.partial': 'Travail à temps réduit (certains jours sans travail)',
  'economic.start': 'Premier jour sans travail',
  'economic.end': 'Dernier jour de la période',
  'economic.endBeforeStart': 'Le dernier jour précède le premier jour.',
  'economic.patternTitle': 'Jours sans travail',
  'economic.patternWeekdays': 'Les mêmes jours chaque semaine',
  'economic.patternDates': 'Jours choisis un par un',
  'economic.weekdaysOut': 'Jours de la semaine sans travail',
  'economic.pickDay': 'Jour sans travail',
  'economic.addDay': 'Ajouter le jour',
  'economic.removeDay': 'Retirer {date}',
  'economic.remove': 'Retirer',
  'economic.form': 'Comment les ouvriers sont avertis',
  'economic.formPosting': 'Un avis affiché : tous les ouvriers de l’entreprise ou d’un chantier',
  'economic.formLetter': 'Un écrit à chaque ouvrier (par la poste à celui qui est absent)',
  'economic.place': 'Adresse de l’entreprise ou du chantier sur l’avis affiché (facultatif)',
  'economic.noticeTitle': 'Avertissement aux ouvriers',
  'economic.count.rva-e21': 'Dernier jour pour avertir, calcul de l’ONEM',
  'economic.count.weekdays': 'Dernier jour pour avertir, calcul du lundi au vendredi',
  'economic.count.rva-e21Source':
    'Quatre jours ouvrables, le jour de l’avertissement compris, le samedi ouvrable et le dimanche non : feuille info E21 de l’ONEM, une indication, pas la loi.',
  'economic.count.weekdaysSource':
    'Quatre jours ouvrables du lundi au vendredi, le jour de l’avertissement compris : la lecture la plus stricte.',
  'economic.passed':
    'Le jour pour avertir est passé pour ce premier jour. Un avertissement donné aujourd’hui permet de commencer la suspension au plus tôt le {date}. Rien n’est refusé.',
  'economic.countUnknown':
    'L’arrêté royal du 30 juillet 2010 demande un avertissement « ten laatste vier werkdagen op voorhand » et aucun texte de loi ne dit quels jours sont ouvrables. Flie ne sait donc pas quel calcul s’applique, et votre entreprise n’a pas enregistré le sien. Un avertissement au plus tard le {date} respecte les deux calculs.',
  'economic.skipped': 'Jours de congé non comptés comme jours ouvrables : {days}.',
  'economic.daysOffNote':
    'Les jours fériés et les jours de congé de l’entreprise ne comptent comme jours ouvrables dans aucun des deux calculs : la feuille info ne dit pas comment ils comptent, et les écarter ne donne jamais un jour plus tardif.',
  'economic.chooseCount':
    'Enregistrer le calcul de votre entreprise dans les choix de l’entreprise',
  'economic.partialNotice': 'Dernier jour pour avertir : {date}',
  'economic.practical': 'En pratique, le jour ouvrable précédent : {date}.',
  'economic.partialSource':
    'Au moins sept jours calendrier avant, le jour de l’avertissement et le premier jour de chômage non compris (arrêté royal du 30 juillet 2010, art. 2 ; feuille info E21).',
  'economic.rvaTitle': 'La communication préalable à l’ONEM',
  'economic.rvaPrior':
    'Envoyez-la le jour même de l’avertissement (loi sur les contrats de travail, art. 51, § 1 ; feuille info E21 : dans le même délai que l’avertissement), donc au plus tard le {date}. Mentionnez les dates de début et de fin, le régime prévu, les raisons économiques et soit le nom, les prénoms et le NISS des ouvriers, soit les départements concernés. Engagez-vous aussi à ne pas sous-traiter ce travail (art. 30quinquies). Flie n’envoie rien.',
  'economic.council':
    'Le même jour, communiquez les raisons économiques au conseil d’entreprise ou, à défaut, à la délégation syndicale (loi sur les contrats de travail, art. 51, § 2bis).',
  'economic.limitsTitle': 'Limites',
  'economic.fullDays': 'La période dure {days} jours calendrier.',
  'economic.fullOver':
    'Au-delà de la limite de quatre semaines à partir du {date} (le 29e jour). La rémunération normale est due pour les jours après la limite.',
  'economic.workingWeek':
    'Une semaine complète de travail est nécessaire avant une nouvelle période : sept jours calendrier consécutifs (feuille info E21). Une nouvelle période peut commencer au plus tôt le {date}.',
  'economic.fullSource':
    'Quatre semaines au plus (arrêté royal du 30 juillet 2010, art. 3), comptées comme 28 jours calendrier (feuille info E21).',
  'economic.class.light':
    'Au moins trois jours de travail par semaine ou une semaine de travail sur deux : l’arrêté ne fixe aucun maximum. L’ONEM demande une date de fin, au plus douze mois plus tard (feuille info E21).',
  'economic.class.heavy':
    'Moins de trois jours de travail par semaine ou moins d’une semaine de travail sur deux : trois mois au plus.',
  'economic.class.heavy-short':
    'Moins d’une semaine de travail sur deux, avec une semaine travaillée de moins de deux jours : quatre semaines au plus.',
  'economic.class.no-work':
    'Chaque jour habituel de travail est sans travail : c’est une suspension complète, avec ses quatre jours d’avertissement et sa limite de quatre semaines.',
  'economic.class.no-days': 'Aucun jour sans travail ne tombe dans la période.',
  'economic.lastAllowed': 'Le régime peut durer jusqu’au {date}.',
  'economic.partialOver':
    'Au-delà de la limite à partir du {date}. La rémunération normale est due pour les jours après la limite.',
  'economic.rvaTwelve':
    'Au-delà des douze mois de l’ONEM à partir du {date} (feuille info E21, pratique de l’ONEM).',
  'economic.partialLimitSource':
    'Arrêté royal du 30 juillet 2010, art. 4. Flie suppose que les jours habituels de travail vont du lundi au vendredi.',
  'economic.unknownReturn':
    'Quelles absences valent reprise du travail pour la semaine de travail (arrêté royal du 3 mai 1999, cité par la feuille info E21) : non calculé ici.',
  'economic.unknownHolidays':
    'Jours fériés et fermetures dans la période : la feuille info E21 dit que d’autres suspensions ne prolongent pas la période et qu’une fermeture collective peut être exclue expressément de la communication ; tout le reste est inconnu.',
  'economic.monthlyTitle': 'La communication mensuelle à l’ONEM',
  'economic.monthlyIntro':
    'Chaque mois civil, communiquez à l’ONEM le premier jour effectif sans travail ce jour-là ou le jour ouvrable suivant, ou au plus tôt le cinquième jour ouvrable avant (arrêté royal du 14 novembre 2011, art. 1ter, modifié en 2014). Ce n’est pas nécessaire si vous avez déjà communiqué ce mois-là des intempéries ou un accident technique pour le même travailleur (loi sur les contrats de travail, art. 51, § 3quater). L’envoyer le premier jour même est à temps, quels que soient les jours qui comptent.',
  'economic.monthlyLine': 'Premier jour {first} ; au plus tard {next} ; au plus tôt {earliest}.',
  'economic.noDays': 'Aucun jour sans travail dans la période.',
  'economic.monthlySource':
    'Jours ouvrables comme la feuille info E21 les compte pour cette communication : tous les jours sauf les dimanches, jours fériés, jours de remplacement et jours de pont, donc le samedi compte ; Flie utilise les jours fériés et les jours de repos de l’entreprise du calendrier. L’application de l’ONEM accepte la communication dès le septième jour calendrier avant (feuille info E21).',
  'economic.itemsTitle': 'Ce que contient la communication (art. 1ter)',
  'economic.item1': 'L’employeur : nom, adresse et numéro d’entreprise.',
  'economic.item2': 'L’ouvrier : nom, prénom et NISS.',
  'economic.item3': 'Le premier jour sans travail de ce mois.',
  'economic.item4':
    'L’adresse complète du lieu où l’ouvrier aurait normalement travaillé ce jour-là.',
  'economic.itemsNote':
    'Flie ne remplit aucune de ces données et n’en garde aucune ; vous envoyez la communication vous-même ou par votre secrétariat social.',
  'economic.moreTitle': 'À savoir aussi',
  'economic.controlCard':
    'Un ouvrier de la CP 124 tient la carte de contrôle électronique eC3.2, obligatoire depuis le 1er janvier 2025 (arrêté royal du 25 novembre 1991, art. 71 ; arrêtés du 9 juillet 2024). Le pointage dans Flie n’est pas la carte de contrôle.',
  'economic.normalWage':
    'Un avertissement ou une communication manquant ou tardif peut coûter la rémunération normale pendant sept jours, puis une rémunération plafonnée à la limite salariale des allocations de chômage (loi sur les contrats de travail, art. 51, § 7 ; arrêté royal du 3 mai 1999, art. 1). Flie n’affiche aucun montant.',
  'economic.peopleTitle': 'L’avis à imprimer',
  'economic.peopleIntro':
    'L’avis nomme chaque ouvrier et ses jours sans travail (arrêté royal du 30 juillet 2010, art. 5 ; feuille info E21). Les noms restent sur cette page : imprimer n’envoie rien et Flie ne garde rien. Aucun NISS n’y figure.',
  'economic.pickWorker': 'Ajouter un ouvrier',
  'economic.pickWorkerNone': 'Choisissez un ouvrier',
  'economic.typeName': 'Ou saisissez un nom et un prénom',
  'economic.addPerson': 'Ajouter le nom',
  'economic.otherDays': 'Jours pour {name}, s’ils diffèrent',
  'economic.removePerson': 'Retirer {name}',
  'economic.print': 'Imprimer l’avis',
  'economic.printNote':
    'Votre navigateur imprime la page ; enregistrez-la en PDF pour la garder. Le papier appartient à l’entreprise.',
  'economic.printTitle':
    'Avis de chômage économique, CP 124 (arrêté royal du 30 juillet 2010, art. 2)',
  'economic.printPeriod': 'Du {from} au {to}.',
  'economic.printPlace': 'Affiché à : {place}',
  'economic.printName': 'Nom et prénom',
  'economic.printDays': 'Jours sans travail',
  'economic.printDayCount': '{count} jours : {days}',
  'economic.printFooter': 'Préparé avec Flie ; vérifiez-le avec votre secrétariat social.',
  'economic.enterDates':
    'Saisissez le premier et le dernier jour pour voir les jours pour avertir et les limites.',
  'economic.companyCount':
    'Le calcul appliqué par votre entreprise : sa propre valeur, enregistrée le {when} par {name}, non validée par Flie.',
  'economic.companyCountAdvice':
    'Le calcul appliqué par votre entreprise : sa propre valeur, enregistrée le {when} par {name} sur l’avis de son {advice}, non validée par Flie.',
  'econDays.title': 'Chômage économique par ouvrier (CP 124)',
  'econDays.intro':
    'Planifiez des jours « pas de travail, raisons économiques » pour un ouvrier ou l’équipe d’un chantier et voyez, par ouvrier, les périodes face à leurs limites, les jours planifiés dans Flie par exercice de service et la liste de contrôle de la communication mensuelle à l’ONEM. Conseil seulement : rien n’est refusé. Les ouvriers ne voient que « pas de travail » sur leur planning. Flie n’envoie rien à l’ONEM.',
  'econDays.noticeHelper': 'Jours de notification et notification imprimable',
  'econDays.yearNav': 'Exercice de service',
  'econDays.previousYear': 'Exercice précédent',
  'econDays.nextYear': 'Exercice suivant',
  'econDays.serviceYear': 'Exercice de service {from} – {to}',
  'econDays.markTitle': 'Planifier des jours sans travail',
  'econDays.worker': 'Ouvrier',
  'econDays.chooseWorker': 'Choisissez un ouvrier',
  'econDays.from': 'Premier jour',
  'econDays.to': 'Dernier jour',
  'econDays.weekdays': 'Jours de la semaine sans travail',
  'econDays.daysOffSkipped':
    'Les jours fériés et les jours déjà planifiés sont ignorés. Un jour avec un horaire planifié est refusé tant que l’horaire n’est pas déplacé.',
  'econDays.toPlan': 'Jours à planifier : {count}',
  'econDays.mark': 'Planifier comme pas de travail, raisons économiques',
  'econDays.tooMany': 'Au maximum {count} jours à la fois.',
  'econDays.marked': '{count} jours planifiés.',
  'econDays.markedSome': '{count} jours planifiés, {failed} non : {reason}',
  'econDays.who': 'Pour qui',
  'econDays.who.worker': 'Un ouvrier',
  'econDays.who.crew': 'L’équipe d’un chantier',
  'econDays.crew.days': 'Jours choisis : {count}',
  'econDays.crew.legend': 'Équipe du chantier',
  'econDays.crew.none': 'Personne n’est affecté à ce chantier ces jours-là.',
  'econDays.crew.member': '{name} ({count} jours à planifier)',
  'econDays.crew.other': 'Pas enregistré comme ouvrier de la CP 124.',
  'econDays.crew.rule':
    'Chaque ouvrier est planifié les jours où il est affecté au chantier. Celui qui a un horaire ou une autre absence l’un de ces jours n’en reçoit aucun et est nommé, pour que vous puissiez d’abord régler cela ; les autres sont planifiés.',
  'econDays.crew.mark': 'Planifier {count} ouvriers comme pas de travail, raisons économiques',
  'econDays.crew.tooMany':
    'Au maximum {count} jours pour tous les ouvriers ensemble. Choisissez moins de jours ou d’ouvriers.',
  'econDays.crew.planned': '{days} jours planifiés pour {workers} ouvriers.',
  'econDays.crew.already': '{count} ouvriers avaient déjà ces jours.',
  'econDays.crew.leftOut': 'Pas planifiés :',
  'econDays.crew.reason.not-on-site': 'pas affecté à ce chantier ces jours-là',
  'econDays.crew.reason.worker-inactive': 'n’est plus actif',
  'econDays.crew.reason.overlapping-shift': 'a un horaire qui doit d’abord être déplacé',
  'econDays.crew.reason.worker-absent': 'est déjà absent',
  'econDays.removed': 'Jour supprimé.',
  'econDays.removeDay': 'Supprimer le {date} pour {name}',
  'econDays.countsTitle': 'Décomptes par ouvrier',
  'econDays.countLabel':
    'Jours planifiés dans Flie, pas les jours pour lesquels Constructiv a payé une indemnité. Constructiv compte par employeur, en semaine de six jours ; Flie convertit de cinq à six jours. La convention ne dit pas comment arrondir.',
  'econDays.statutoryOnly':
    'Seuls les jours fériés légaux comptent ici comme jours de repos ; le calendrier de l’entreprise est réservé aux administrateurs.',
  'econDays.leftOut':
    '{count} travailleurs que l’entreprise n’enregistre pas comme ouvriers de la CP 124 sont omis.',
  'econDays.ifManual':
    'Si ce travailleur est un ouvrier de la CP 124 : l’entreprise n’a pas enregistré s’il l’est, ou sa commission paritaire des ouvriers.',
  'econDays.yearCount':
    '{days} jours économiques planifiés dans Flie pendant l’exercice {from} – {to}.',
  'econDays.band.within': 'Dans les 24 jours (convention 199120/CO/124).',
  'econDays.band.above-24':
    'Au-delà de 24 jours en semaine de six jours (plus de 20 jours planifiés) : Constructiv récupère auprès de l’employeur les indemnités au-delà du jour 24, et aussi l’indemnité légale de 2 € par jour des 24 premiers jours. Pour qui n’a pas de carte de légitimation valable, il s’agit de ces 2 € pour tous les jours d’intempéries et économiques, jusqu’au jour 60 (convention 199120/CO/124, art. 12, 14 et 15).',
  'econDays.band.from-36':
    'À partir du jour 36 en semaine de six jours (30 jours planifiés) : plus 15 € par jour (convention 199120/CO/124).',
  'econDays.band.from-45':
    'À partir du jour 45 en semaine de six jours (38 jours planifiés) : plus 30 € par jour, jusqu’au jour 60 (convention 199120/CO/124).',
  'econDays.band.above-60':
    'Au-delà de 60 jours en semaine de six jours (plus de 50 jours planifiés) : ce qui s’applique après le jour 60 n’est pas calculé ici.',
  'econDays.periodLine':
    '{first} – {last} : {count} jours sur {weeks} semaines consécutives, {days} jours calendrier',
  'econDays.period.full':
    'Suspension complète : quatre semaines au plus, comptées comme 28 jours calendrier (arrêté royal du 30 juillet 2010, art. 3 ; feuille info E21).',
  'econDays.dayList': 'Jours planifiés ({count})',
  'econDays.none': 'Aucun jour économique planifié pendant cet exercice.',
  'econDays.rvaTitle': 'Communication mensuelle à l’ONEM : liste de contrôle',
  'econDays.rvaIntro':
    'Pour chaque ouvrier et chaque mois, ce que Flie détient pour les quatre éléments de l’art. 1ter (arrêté royal du 14 novembre 2011). Vous envoyez la communication vous-même ou par votre secrétariat social ; Flie n’envoie rien et ne sait pas si elle a été reçue.',
  'econDays.rvaMonth': '{name}, {month}',
  'econDays.notInFlie': 'pas dans Flie',
  'econDays.rvaWorker': 'L’ouvrier : {name}.',
  'econDays.inszAdminsOnly':
    'Numéro national (NISS) : seuls les administrateurs voient s’il est enregistré.',
  'econDays.inszMissing': 'Numéro national (NISS) : non enregistré dans Flie.',
  'econDays.inszRecorded':
    'Numéro national (NISS) : enregistré, se terminant par …{last4} ; Flie ne l’affiche jamais en entier.',
  'econDays.rvaFirstDay':
    'Premier jour sans travail ce mois-là : {first} ; envoyez-la ce jour-là ou au plus tard le {next} (décompte de la feuille info E21).',
  'econDays.noSite':
    'aucun chantier attribué ce jour-là dans Flie ; tapez l’adresse dans l’application.',
  'econDays.rvaNumber': 'Numéro unique de communication de l’ONEM tapé par le bureau : {number}.',
  'econDays.rvaNumberMissing': 'Numéro unique de communication de l’ONEM : non tapé.',
  'econDays.rvaFieldsUnknown':
    'Les champs propres de l’application de l’ONEM : inconnus. Flie ne les connaît pas et n’en remplit aucun.',
  'econDays.noticesTitle': 'Notifications telles que le bureau les déclare',
  'econDays.noticesIntro':
    'Ce que le bureau déclare : le type, la période, la forme, les ouvriers, le jour où il dit avoir notifié et le numéro de l’ONEM. Flie n’affirme jamais qu’une notification a été faite ou une communication reçue. Les administrateurs les enregistrent.',
  'econDays.noNotices': 'Aucune notification enregistrée pendant cet exercice.',
  'econDays.form.posting-site': 'Affichage sur un chantier',
  'econDays.form.posting-company': 'Affichage pour l’entreprise',
  'econDays.form.letter': 'Lettre par ouvrier',
  'econDays.noticeDateStated': 'Notification faite le {date}, selon le bureau.',
  'econDays.noticeDateMissing': 'Jour de notification non déclaré.',
  'econDays.rvaStated': 'Numéro ONEM {number} du {date}, tel que tapé.',
  'econDays.correct': 'Corriger',
  'econDays.removeNotice': 'Supprimer',
  'econDays.recordTitle': 'Enregistrer une notification',
  'econDays.correctTitle': 'Corriger la notification',
  'econDays.form': 'Forme',
  'econDays.site': 'Chantier',
  'econDays.chooseSite': 'Choisissez un chantier',
  'econDays.noticeWorkers': 'Ouvriers concernés',
  'econDays.noticeDate': 'Jour de la notification (selon le bureau)',
  'econDays.rvaNumberField': 'Numéro unique de communication de l’ONEM',
  'econDays.rvaDateField': 'Date du numéro ONEM',
  'econDays.statedOnly': 'Tapez ce que le bureau déclare. Flie ne le vérifie pas auprès de l’ONEM.',
  'econDays.saveNotice': 'Enregistrer la notification',
  'econDays.saveCorrection': 'Enregistrer la correction',
  'econDays.cancel': 'Annuler',
  'econDays.noticeSaved': 'Notification enregistrée.',
  'econDays.noticeRemoved': 'Notification supprimée.',
  'choices.groundPlans.title': 'Terrassements sans plans des impétrants',
  'choices.groundPlans.question':
    'La vérification avant le début doit-elle signaler des terrassements prévus en Flandre sans plans enregistrés comme reçus ?',
  'choices.groundPlans.on': 'Oui : l’afficher comme conseil',
  'choices.groundPlans.off': 'Non : ne pas l’inclure dans la vérification',
  'choices.groundPlans.law':
    'En Flandre, les terrassements ne peuvent commencer qu’après la réception des plans KLIP (décret KLIP, art. 11, § 2). Retirer ce signalement ne change rien à cette obligation. Non validé par un spécialiste.',
  'choices.limosaSeen.title': 'Récépissé Limosa vu',
  'choices.limosaSeen.question':
    'Voulez-vous enregistrer, pour chaque travailleur détaché en Belgique, le jour où vous avez vu le récépissé Limosa ?',
  'choices.limosaSeen.on': 'Oui : enregistrer le jour dans le dossier',
  'choices.limosaSeen.off': 'Non : ne rien enregistrer',
  'choices.limosaSeen.recorded': 'Ce qui est enregistré',
  'choices.limosaSeen.what':
    'Un jour par travailleur détaché, jamais le récépissé ni son numéro. Les administrateurs l’indiquent dans le dossier. Un jour enregistré retire la question Limosa du dossier, de la vérification avant le début et des documents du chantier, y compris pour le chef de ce chantier. Le jour figure dans l’export des données du travailleur. Si vous choisissez Non plus tard, les jours sont masqués, pas supprimés.',
  'choices.limosaSeen.law':
    'Un travailleur détaché en Belgique doit montrer le récépissé Limosa avant de commencer ; s’il ne le peut pas, l’entreprise pour laquelle il travaille déclare elle-même ses données d’identification (loi-programme (I) du 27 décembre 2006, art. 141). Enregistrer le jour ne change rien à cette obligation et Flie n’envoie rien à une autorité. Non validé par un spécialiste.',
  'choices.chainCheck.title': 'Sous-traitants en Flandre : déclaration et documents',
  'choices.chainCheck.question':
    'La vérification avant le début doit-elle nommer un sous-traitant direct en Flandre pour lequel aucun jour n’est renseigné pour la déclaration ou les documents ?',
  'choices.chainCheck.on': 'Oui : l’afficher comme question ouverte',
  'choices.chainCheck.off': 'Non : ne pas l’inclure dans la vérification',
  'choices.chainCheck.shown': 'Ce qui est affiché',
  'choices.chainCheck.what':
    'Un jour où du travail est planifié sur un chantier flamand, les administrateurs voient chaque entreprise engagée directement sur ce projet dont le contrat couvre ce jour. Les documents ne sont cités que si une déclaration de travaux semble requise. Les chefs de chantier et les travailleurs ne le voient pas, et rien de nouveau n’est enregistré.',
  'choices.chainCheck.law':
    'En Flandre, celui qui engage un entrepreneur ou un sous-traitant a besoin de sa déclaration écrite qu’il n’occupe personne en séjour illégal et, pour les travaux de construction soumis à la déclaration de travaux, demande aussi des documents sur ses travailleurs de pays hors UE (loi du 30 avril 1999, art. 12/4 flamand, § 1 ; arrêté du Gouvernement flamand du 7 décembre 2018, art. 79/1 à 79/3). Retirer ce signalement n’y change rien. Non validé par un spécialiste.',
  'choices.weatherAbsences.title':
    'Intempéries : prévenu de ne pas venir ou impossible de commencer',
  'choices.weatherAbsences.question':
    'Voulez-vous enregistrer qui n’a pas travaillé une journée entière à cause des intempéries ?',
  'choices.weatherAbsences.on': 'Oui : l’enregistrer sur la page intempéries du chantier',
  'choices.weatherAbsences.off': 'Non : enregistrer seulement le travail commencé puis arrêté',
  'choices.weatherAbsences.what':
    'Par travailleur et par jour : le chantier, le type d’intempérie, les heures prévues, et si le travailleur a été prévenu de ne pas venir ou est arrivé sans pouvoir commencer. Jamais de raison sur la personne. Le chef du chantier et les administrateurs l’enregistrent et le voient, et les administrateurs le voient dans la liste du mois ; cela ne va pas dans le fichier de paie. Les jours figurent dans l’export des données du travailleur et sont supprimés avec le planning. Si vous choisissez Non plus tard, les jours sont masqués, pas supprimés.',
  'choices.weatherAbsences.law':
    'La différence peut compter pour le salaire de la journée et pour le chômage temporaire (loi du 3 juillet 1978, art. 27 et 50 ; arrêté royal du 16 décembre 1981, art. 1bis). Flie ne décide ni l’un ni l’autre et n’envoie rien à l’ONEM. Non validé par un spécialiste.',
  'choices.asbestosCheck.title': 'Amiante : demander avant chaque travail',
  'choices.asbestosCheck.question':
    'Les bons de travail doivent-ils demander ce que l’on sait de l’amiante ?',
  'choices.asbestosCheck.on':
    'Oui : le demander, et laisser l’équipe enregistrer un matériau suspect',
  'choices.asbestosCheck.off': 'Non : ne pas demander',
  'choices.asbestosCheck.what':
    'Une page par bon de travail avec ce que votre bureau sait, une demande et un avis au client à copier ou à imprimer, et les matériaux suspects trouvés par l’équipe, avec photos. La vérification « Prêt à commencer » liste les bons sans réponse. Un devis pour un projet avec un chantier en Flandre montre deux interdictions sur les toits et façades en amiante. Désactiver ne supprime rien.',
  'choices.asbestosCheck.law':
    'Code du bien-être au travail, art. VI.3-10 ; décret matériaux flamand, art. 33/1 et 33/2. Flie ne juge aucun matériau, n’envoie rien et n’arrête aucun travail. Non validé par un spécialiste.',
  'choices.wasteRegister.title': 'Évacuations de déchets par chantier',
  'choices.wasteRegister.question':
    'Voulez-vous conserver vos évacuations de déchets et leurs reçus dans Flie ?',
  'choices.wasteRegister.on': 'Oui : les enregistrer sur la page de chaque chantier',
  'choices.wasteRegister.off': 'Non : les conserver ailleurs',
  'choices.wasteRegister.what':
    'Par conteneur ou camionnette : le jour, le déchet, le poids, qui l’a emporté, où il est allé, quel document existe et une photo de celui-ci. Aucun travailleur n’est nommé. Le chef du chantier et les administrateurs enregistrent et voient les lignes ; les travailleurs non. Les lignes suivent la durée choisie pour les données clôturées et sont conservées au moins cinq ans. Si vous choisissez Non plus tard, les lignes sont masquées, pas supprimées.',
  'choices.wasteRegister.law':
    'La Flandre demande au producteur de déchets un registre des déchets et les reçus de ce qui a été remis (VLAREMA, art. 7.2.1.1 ; décret sur les matériaux, art. 25) ; Bruxelles et la Wallonie ont leurs propres règles. Flie signale ce qui est vide, n’établit aucun formulaire officiel et n’envoie rien. Non validé par un spécialiste.',
  'safety.kind.diisocyanate-training': 'Formation aux diisocyanates (mousse PU, colle, revêtement)',
  'safety.level': 'Niveau indiqué sur l’attestation',
  'safety.level.none': 'Non enregistré',
  'safety.level.general': 'Formation générale',
  'safety.level.intermediate': 'Formation intermédiaire',
  'safety.level.advanced': 'Formation avancée',
  'safety.fiveYears':
    'Cette formation se renouvelle au moins tous les cinq ans : Flie remplit le dernier jour des cinq ans. Modifiez-le si l’attestation indique autre chose. Le niveau nécessaire pour une tâche relève de votre conseiller en prévention. Lecture de la règle par Flie, non vérifiée par un spécialiste.',
  'safety.firstAidYear':
    'Les secouristes suivent un recyclage chaque année, ou tous les deux ans si votre analyse des risques et votre service de prévention le permettent (Code du bien-être au travail, art. I.5-9). Indiquez le jour où le prochain est dû.',
  'safety.basicSafetyWhere':
    'Sur les chantiers où un coordinateur de sécurité est obligatoire, la sécurité de base signifie un diplôme VCA ou une formation équivalente dans un centre agréé par Constructiv. Ailleurs, au moins huit heures de formation dans l’entreprise peuvent suffire (CCT du 12 mai 2022 de la commission paritaire 124, art. 4 et 5 ; dispenses à l’art. 6).',
  'safety.mayCount':
    'Avant de prévoir la formation de huit heures : ce travailleur a-t-il un certificat VCA valable, cinq ans d’expérience dans la construction au cours des dix dernières années, ou une formation comparable suivie dans un autre pays de l’UE ? Cela peut en tenir lieu (CCT CP 124, art. 6 et 7). Cochez alors la dispense et gardez la preuve.',
  'ready.code.diisocyanate-training':
    '{products} sur {site} contient des diisocyanates et aucune formation aux diisocyanates valable n’est enregistrée. La personne qui l’utilise ou qui surveille ce travail a besoin de la formation : vérifiez avant le travail ou confiez la tâche à une personne formée. Lecture de la règle par Flie, non vérifiée par un spécialiste.',
  'ready.code.diisocyanates-unknown':
    'personne n’a enregistré si {products} contient des diisocyanates. Vérifiez l’étiquette ou la fiche de données de sécurité et enregistrez la réponse.',
  'inspection.item.product-sheet': 'Fiche de données de sécurité',
  'products.title': 'Produits dangereux',
  'products.hint':
    'Les produits que votre entreprise utilise et qui ont une fiche de données de sécurité. Sur la page d’un chantier, vous indiquez lesquels y sont utilisés ; le chef du chantier peut alors ouvrir les fiches.',
  'products.add': 'Ajouter un produit',
  'products.editing': 'Modifier {name}',
  'products.name': 'Nom du produit',
  'products.supplier': 'Fournisseur (facultatif)',
  'products.diisocyanates': 'Contient des diisocyanates',
  'products.diisocyanates.yes': 'Oui, l’étiquette ou la fiche l’indique',
  'products.diisocyanates.no': 'Non',
  'products.diisocyanates.unknown': 'Pas encore connu',
  'products.diisocyanatesHint':
    'Fréquent dans les mousses PU, les colles à deux composants et les revêtements. Lisez-le sur l’étiquette ou à la section 3 de la fiche ; Flie ne déduit rien du nom. La règle de formation s’applique à partir de 0,1 % en poids (REACH, annexe XVII, entrée 74).',
  'products.url': 'Lien vers la fiche du fournisseur (facultatif)',
  'products.dated': 'Date de la fiche (facultatif)',
  'products.language': 'Langue de la fiche',
  'products.language.nl': 'Néerlandais',
  'products.language.fr': 'Français',
  'products.language.de': 'Allemand',
  'products.language.en': 'Anglais',
  'products.language.other': 'Autre langue',
  'products.notRecorded': 'Non enregistré',
  'products.save': 'Ajouter le produit',
  'products.saved': 'Produit enregistré.',
  'products.list': 'Vos produits',
  'products.none': 'Aucun produit enregistré.',
  'products.badge': 'Diisocyanates',
  'products.file': 'Télécharger la fiche (PDF)',
  'products.fileOf': 'Télécharger la fiche de données de sécurité de {name} (PDF)',
  'products.link': 'Fiche chez le fournisseur',
  'products.linkOf':
    'Fiche de données de sécurité de {name} chez le fournisseur, dans un nouvel onglet',
  'products.sheetDated': 'Datée du {date}',
  'products.addFile': 'Ajouter la fiche en PDF (5 Mo maximum)',
  'products.replaceFile': 'Remplacer le PDF',
  'products.fileFor': 'PDF de la fiche de données de sécurité de {name}',
  'products.fileSaved': 'Fiche de données de sécurité enregistrée.',
  'products.change': 'Modifier',
  'products.changeOne': 'Modifier {name}',
  'products.remove': 'Supprimer',
  'products.removeOne': 'Supprimer {name}',
  'products.confirmRemove': 'Supprimer {name} avec sa fiche, aussi des chantiers qui l’utilisent ?',
  'products.removed': 'Produit supprimé.',
  'products.note.noSheet': 'Aucune fiche de données de sécurité enregistrée.',
  'products.note.unknown':
    'Vérifiez sur l’étiquette la présence de diisocyanates et enregistrez la réponse.',
  'products.note.training':
    'Qui l’utilise ou surveille ce travail a besoin d’une formation aux diisocyanates, enregistrée dans le Dossier.',
  'products.unchecked':
    'Flie ne vérifie aucune fiche et ne donne aucun conseil de sécurité. Ce qu’il dit de la formation est sa propre lecture de la règle, non vérifiée par un spécialiste.',
  'products.refused.https':
    'Utilisez un lien qui commence par https://, sans nom d’utilisateur ni mot de passe.',
  'products.refused.future': 'La date de la fiche ne peut pas être postérieure à aujourd’hui.',
  'products.refused.size': 'Le fichier est vide ou dépasse 5 Mo.',
  'products.refused.type': 'Ce fichier n’est pas un PDF.',
  'products.refused.budget':
    'La limite de stockage des photos et fichiers est atteinte. Un administrateur peut la modifier dans les Paramètres.',
  'products.refused.noStorage':
    'Cette installation n’a pas de stockage de fichiers. Enregistrez plutôt un lien vers la fiche.',
  'products.refused.demo': 'Aucun fichier ne peut être ajouté dans la démo.',
  'products.refused.tooMany':
    'La liste est pleine. Supprimez les produits que vous n’utilisez plus.',
  'products.refused.stale': 'Quelqu’un a modifié ce produit entre-temps. Rouvrez-le et réessayez.',
  'siteProducts.title': 'Produits dangereux ici',
  'siteProducts.hint':
    'Les produits utilisés sur ce chantier, avec leurs fiches de données de sécurité.',
  'siteProducts.none':
    'Aucun produit dangereux enregistré pour ce chantier. Cela ne veut pas dire qu’il n’y en a pas.',
  'siteProducts.toList': 'Votre liste de produits dangereux',
  'siteProducts.add': 'Ajouter un produit à ce chantier',
  'siteProducts.nothingToAdd':
    'Tous les produits de votre liste sont déjà ici. Ajoutez d’abord un nouveau produit à la liste.',
  'siteProducts.product': 'Produit',
  'siteProducts.order': 'Utilisé pour',
  'siteProducts.wholeSite': 'Tout le chantier',
  'siteProducts.delivery': 'Arrivé avec la livraison (facultatif)',
  'siteProducts.save': 'Ajouter à ce chantier',
  'siteProducts.saved': 'Produit ajouté à ce chantier.',
  'siteProducts.remove': 'Retirer',
  'siteProducts.removeOne': 'Retirer {name} de ce chantier',
  'siteProducts.confirmRemove':
    'Retirer {name} de ce chantier ? Le produit et sa fiche restent dans votre liste.',
  'siteProducts.removed': 'Produit retiré de ce chantier.',
  'siteProducts.forOrder': 'Pour {title}',
  'siteProducts.orderDone': 'Pour {title}, qui est accepté',
  'siteProducts.delivered': 'Livré le {date}',
  'siteProducts.archived': 'Ce chantier est archivé : rien n’est ajouté.',
  'siteProducts.tooMany': 'Ce chantier a déjà le nombre maximal de produits.',
  'mySheets.title': 'Fiches de données de sécurité de votre chantier',
  'mySheets.none': 'Aucune fiche enregistrée : demandez à votre chef avant de l’utiliser.',
  'waste.title': 'Évacuations de déchets',
  'waste.hint':
    'Une ligne par conteneur ou camionnette. Laissez vide ce que vous ne savez pas ; le reçu peut suivre plus tard.',
  'waste.missingReceipts': 'Lignes sans reçu enregistré : {count}.',
  'waste.openInvoices': 'Factures de déchets liées à ce chantier qu’aucune ligne ne mentionne :',
  'waste.noReceipt': 'Reçu non enregistré',
  'waste.empty': 'Vide dans le registre : {fields}.',
  'waste.name': '{stream}, {date}',
  'waste.none': 'Aucune évacuation enregistrée pour ce chantier.',
  'waste.add': 'Enregistrer une évacuation',
  'waste.editing': 'Modifier cette évacuation',
  'waste.save': 'Enregistrer l’évacuation',
  'waste.saved': 'Évacuation enregistrée.',
  'waste.change': 'Modifier',
  'waste.changeOne': 'Modifier {name}',
  'waste.remove': 'Supprimer',
  'waste.removeOne': 'Supprimer {name}',
  'waste.confirmRemove': 'Supprimer {name} avec sa photo ?',
  'waste.removed': 'Évacuation supprimée.',
  'waste.photo': 'Photo du reçu',
  'waste.photoOf': 'Photo du reçu de {name}, dans un nouvel onglet',
  'waste.addPhoto': 'Ajouter une photo du reçu',
  'waste.replacePhoto': 'Remplacer la photo',
  'waste.photoFor': 'Photo du reçu pour {name}',
  'waste.photoSaved': 'Photo enregistrée.',
  'waste.keptAt': 'Conservé : {place}',
  'waste.kilograms': 'Poids en kilogrammes',
  'waste.carrier': 'Qui l’a emporté',
  'waste.carrier.collector': 'Un collecteur de déchets',
  'waste.carrier.own': 'Notre propre transport',
  'waste.notRecorded': 'Non enregistré',
  'waste.noNames': 'N’écrivez pas le nom d’un chauffeur ou d’un travailleur.',
  'waste.group.what': 'Ce qui est parti',
  'waste.group.collector': 'Collecteur',
  'waste.group.destination': 'Où il est allé',
  'waste.group.paper': 'Reçu',
  'waste.field.removedOn': 'Jour du départ',
  'waste.field.stream': 'Type de déchet',
  'waste.field.description': 'Description',
  'waste.field.wasteCode': 'Code déchet à 6 chiffres, comme sur le document',
  'waste.field.transportMode': 'Mode de transport',
  'waste.field.processing': 'Traitement',
  'waste.field.documentKind': 'Document reçu',
  'waste.field.documentNumber': 'Numéro du document',
  'waste.field.paperPlace': 'Où le document est conservé',
  'waste.field.collectorRole': 'Le collecteur agit comme',
  'waste.field.collectorName': 'Nom du collecteur',
  'waste.field.collectorAddress': 'Adresse du collecteur',
  'waste.field.collectorNumber': 'Numéro d’entreprise du collecteur',
  'waste.field.destinationName': 'Nom du recyparc ou du transformateur',
  'waste.field.destinationAddress': 'Adresse de la destination',
  'waste.field.destinationNumber': 'Numéro d’entreprise de la destination',
  'waste.stream.rubble': 'Débris pierreux',
  'waste.stream.wood': 'Bois',
  'waste.stream.metal': 'Métal',
  'waste.stream.plasterboard': 'Plaques de plâtre',
  'waste.stream.cellular-concrete': 'Béton cellulaire',
  'waste.stream.roofing': 'Toiture bitumineuse',
  'waste.stream.insulation': 'Isolation',
  'waste.stream.plastic': 'Plastique',
  'waste.stream.paper': 'Papier et carton',
  'waste.stream.glass': 'Verre',
  'waste.stream.green': 'Déchets verts',
  'waste.stream.hazardous': 'Déchets dangereux',
  'waste.stream.asbestos': 'Amiante',
  'waste.stream.mixed': 'Déchets mélangés',
  'waste.stream.other': 'Autres déchets',
  'waste.transportMode.road': 'Route',
  'waste.transportMode.rail': 'Rail',
  'waste.transportMode.water': 'Eau',
  'waste.processing.landfill': 'Mise en décharge',
  'waste.processing.energy-recovery': 'Incinération avec valorisation énergétique',
  'waste.processing.incineration': 'Incinération sans valorisation énergétique',
  'waste.processing.reuse': 'Réutilisation',
  'waste.processing.composting': 'Compostage',
  'waste.processing.recycling': 'Recyclage',
  'waste.processing.sorting': 'Tri',
  'waste.processing.storage': 'Stockage',
  'waste.processing.drying': 'Séchage',
  'waste.processing.other': 'Autre',
  'waste.documentKind.receipt': 'Reçu',
  'waste.documentKind.identification-form': 'Formulaire d’identification',
  'waste.documentKind.traceability-document': 'Document de traçabilité',
  'waste.documentKind.other': 'Autre document',
  'waste.collectorRole.collector': 'Collecteur',
  'waste.collectorRole.dealer': 'Négociant',
  'waste.collectorRole.broker': 'Courtier',
  'waste.note.brussels-own':
    'Plus de 500 kg avec votre propre transport à Bruxelles : conservez le document de traçabilité. Lecture de Brudalex, art. 1.5, par Flie, non vérifiée par un spécialiste.',
  'waste.note.flemish-2027':
    'À partir du 1er janvier 2027, la Flandre demande aussi de trier la laine de verre, la laine de roche et les matériaux bitumineux de toiture ou d’étanchéité (VLAREMA, art. 4.3.2, 30° à 32°).',
  'waste.invoice': 'Facture de ces déchets',
  'waste.invoices': 'Factures de déchets de ce chantier',
  'waste.invoicesHint':
    'Indiquez qu’une facture reçue concerne les déchets de ce chantier. Flie l’affiche ici jusqu’à ce qu’une ligne la mentionne.',
  'waste.link': 'Facture reçue',
  'waste.linkButton': 'Marquer comme facture de déchets',
  'waste.linked': 'Facture liée à ce chantier.',
  'waste.unlink': 'Délier',
  'waste.unlinkOne': 'Délier {invoice}',
  'waste.unlinked': 'Facture déliée.',
  'waste.register': 'Télécharger le registre',
  'waste.registerHint':
    'Un tableur avec les colonnes du registre flamand des déchets. Ce qui est vide indique « Non enregistré ». Vérifiez avec votre conseiller si cela suffit pour votre région.',
  'waste.from': 'Du',
  'waste.to': 'Au',
  'waste.download': 'Télécharger ({count})',
  'waste.column.site': 'Chantier',
  'waste.column.document': 'Document',
  'waste.column.removedOn': 'date',
  'waste.column.transportMode': 'mode de transport',
  'waste.column.kilograms': 'poids (tonnes)',
  'waste.column.stream': 'type de déchet',
  'waste.column.wasteCode': 'code déchet',
  'waste.column.description': 'description',
  'waste.column.processing': 'traitement',
  'waste.column.collectorRole': 'rôle du collecteur',
  'waste.column.collectorName': 'nom du collecteur',
  'waste.column.collectorAddress': 'adresse du collecteur',
  'waste.column.collectorNumber': 'numéro d’entreprise du collecteur',
  'waste.column.destinationName': 'nom de la destination',
  'waste.column.destinationAddress': 'adresse de la destination',
  'waste.column.destinationNumber': 'numéro d’entreprise de la destination',
  'waste.refused.off':
    'Votre entreprise ne conserve pas les évacuations de déchets dans Flie. Un administrateur peut le modifier dans Choix de l’entreprise.',
  'waste.refused.archived': 'Ce chantier est archivé : aucune ligne n’est ajoutée.',
  'waste.refused.tooMany': 'Ce chantier a atteint le nombre maximal de lignes.',
  'waste.refused.future': 'Le jour du départ ne peut pas être postérieur à aujourd’hui.',
  'waste.refused.code': 'Un code déchet a six chiffres, par exemple 17 01 07.',
  'waste.refused.weight': 'Indiquez le poids en kilogrammes entiers.',
  'waste.refused.document': 'Choisissez le document qui porte ce numéro.',
  'waste.refused.stale': 'Quelqu’un a modifié cette ligne entre-temps. Rouvrez-la et réessayez.',
  'waste.refused.photo': 'Cette photo est inutilisable. Reprenez-la ou choisissez un JPEG ou PNG.',
  'waste.refused.noStorage':
    'Cette installation n’a pas de stockage de photos. Enregistrez où le document est conservé.',
  'waste.refused.demo': 'Aucune photo ne peut être ajoutée dans la démo.',
  'choices.economic.title': 'Chômage économique : quels jours comptent pour l’avertissement',
  'choices.economic.question':
    'Quel calcul des quatre jours ouvrables votre entreprise applique-t-elle à l’avertissement d’une suspension complète ?',
  'choices.economic.unknown': 'Non enregistré : afficher les deux calculs',
  'choices.economic.rva-e21': 'Du lundi au samedi, comme la feuille info E21 de l’ONEM',
  'choices.economic.weekdays': 'Du lundi au vendredi',
  'choices.economic.advice': 'Sur l’avis de (facultatif)',
  'choices.economic.advice.none': 'Non indiqué',
  'choices.economic.advice.social-secretariat': 'secrétariat social',
  'choices.economic.advice.accountant': 'comptable',
  'choices.economic.advice.lawyer': 'avocat',
  'choices.economic.advice.other': 'autre conseiller',
  'choices.economic.own':
    'Flie l’affiche comme la valeur propre de votre entreprise, non validée, à côté de l’autre calcul. Elle ne change que le conseil de la page chômage économique, ne refuse rien et n’est envoyée nulle part.',
  'choices.economic.law':
    'L’arrêté royal du 30 juillet 2010, art. 2, demande un avertissement « ten laatste vier werkdagen op voorhand » et ne dit pas quels jours sont ouvrables. La feuille info E21 de l’ONEM compte le samedi et pas le dimanche ; c’est une indication, pas la loi. Une suspension à partir du lundi 11 janvier 2027 donne le mercredi 6 janvier selon E21 et le mardi 5 janvier du lundi au vendredi.',
  'choices.economic.who': 'Votre secrétariat social, comptable ou avocat.',
  'choices.economic.link': 'Ouvrir la page chômage économique',
  'choices.weather.title': 'Intempéries : votre travail est-il sur la liste de 1981 ?',
  'choices.weather.question':
    'L’activité normale de votre entreprise figure-t-elle sur la liste de l’arrêté royal du 16 décembre 1981 ?',
  'choices.weather.unknown': 'Pas encore connu',
  'choices.weather.yes': 'Oui, elle est sur la liste',
  'choices.weather.no': 'Non, elle n’est pas sur la liste',
  'choices.weather.law':
    'L’arrêté concerne les ouvriers arrêtés par le mauvais temps après avoir commencé. La liste comprend par exemple les terrassements, fondations, routes, maçonnerie et béton, démolition, échafaudages et toitures. La peinture, le carrelage, le plafonnage et la menuiserie n’y figurent pas. Avec « Non », Flie laisse les heures perdues hors du fichier de paie.',
  'choices.weather.who': 'Votre secrétariat social.',
  'choices.workerScreens.energyPhoto':
    'Sur les chantiers avec preuves énergétiques, un bon de travail demande de photographier l’isolation avant qu’elle soit recouverte',
  'choices.maintenance.title': 'Chaudières et refroidissement en entretien',
  'choices.maintenance.question':
    'L’entreprise suit-elle dans Flie l’entretien des chaudières, pompes à chaleur et installations de refroidissement des clients ?',
  'choices.maintenance.off': 'Non : le bureau le suit ailleurs',
  'choices.maintenance.on':
    'Oui : les administrateurs notent les appareils et les visites dans Flie',
  'choices.maintenance.what':
    'Ce que dit la plaque, où se trouve l’appareil et, par visite, le jour, le travail, le technicien avec son numéro de certificat et où l’attestation est conservée. Pas de copie d’attestation. Le désactiver masque le registre et ne supprime rien.',
  'choices.maintenance.law':
    'Pour la Flandre, Flie montre les délais pour les chaudières centrales (arrêté du 8 décembre 2006) et les trente jours pour déclarer une visite. Pour le refroidissement, il montre les contrôles d’étanchéité du règlement (UE) 2024/573. Les règles de Bruxelles et de Wallonie sur les chaudières ne sont pas dans Flie. Aucun spécialiste n’a relu ceci.',
  'choices.maintenance.link': 'Ouvrir le registre',
  'choices.energy.title': 'Preuves pour la déclaration PEB',
  'choices.energy.question':
    'L’entreprise rassemble-t-elle dans Flie ce que ses équipes ont utilisé et qui compte pour la déclaration PEB ?',
  'choices.energy.off': 'Non : le bureau le rassemble ailleurs',
  'choices.energy.on': 'Oui : les administrateurs tiennent une liste par projet',
  'choices.energy.what':
    'Par projet : les éléments, un produit et une épaisseur, et des liens vers les livraisons, le matériel noté, les photos et les lignes de devis que Flie contient déjà. Le désactiver masque les listes et ne supprime rien.',
  'choices.energy.law':
    'En Flandre, les entrepreneurs donnent au rapporteur, à la première demande, les données de ce qui a réellement été utilisé (décret Énergie, art. 11.1.11). En Wallonie, l’entrepreneur donne au responsable PEB les documents et données nécessaires (décret du 28 novembre 2013, art. 20). Le texte bruxellois enregistré ne cite pas l’entrepreneur. Aucun spécialiste n’a relu ceci.',
  'choices.energy.link': 'Ouvrir Projets et chantiers',
  'maintenance.title': 'Chaudières et refroidissement en entretien',
  'maintenance.hint':
    'Les appareils que l’entreprise entretient pour des clients, avec les visites faites et les jours qui découlent des règles dans Flie. C’est un conseil : il ne dit pas qu’un appareil est sûr ou en ordre, et Flie ne déclare rien à la région.',
  'maintenance.off':
    'L’entreprise ne suit pas l’entretien dans Flie. Un administrateur peut l’activer.',
  'maintenance.back': 'Tous les appareils',
  'maintenance.todo': 'À faire',
  'maintenance.todo.none': 'Rien à faire pour les appareils notés.',
  'maintenance.task.service': 'Entretien complet',
  'maintenance.task.report': 'Déclarer la visite à la région',
  'maintenance.task.leak-check': 'Contrôle d’étanchéité',
  'maintenance.task.recheck': 'Recontrôler après réparation d’une fuite',
  'maintenance.task.unknown': 'Prochain jour inconnu',
  'maintenance.by': 'au plus tard le {date}',
  'maintenance.passed': 'Jour dépassé',
  'maintenance.list': 'Appareils',
  'maintenance.none': 'Aucun appareil noté.',
  'maintenance.ended': 'Plus suivi depuis le {date}',
  'maintenance.add': 'Ajouter un appareil',
  'maintenance.edit': 'Modifier ces données',
  'maintenance.save': 'Enregistrer',
  'maintenance.saved': 'Enregistré.',
  'maintenance.emptyHint':
    'Laissez vide ce que vous ne savez pas. Flie dit alors qu’un jour n’est pas connu.',
  'maintenance.kind': 'Type',
  'maintenance.kind.boiler': 'Chaudière de chauffage central',
  'maintenance.kind.heat-pump': 'Pompe à chaleur',
  'maintenance.kind.air-conditioner': 'Climatisation',
  'maintenance.kind.refrigeration': 'Installation frigorifique',
  'maintenance.label': 'Nom',
  'maintenance.labelHint': 'Par exemple la marque et le local. Pas de nom de personne.',
  'maintenance.site': 'Chantier',
  'maintenance.chooseSite': 'Choisissez un chantier',
  'maintenance.siteHint':
    'L’adresse du client est un chantier sous Projets et chantiers ; sa région détermine les règles pour les chaudières.',
  'maintenance.identifier': 'Numéro de série',
  'maintenance.buildYear': 'Année de fabrication',
  'maintenance.fuel': 'Combustible',
  'maintenance.fuel.gas': 'Gaz',
  'maintenance.fuel.liquid': 'Mazout ou autre liquide',
  'maintenance.fuel.solid': 'Bois, pellets ou autre combustible solide',
  'maintenance.power': 'Puissance nominale (kW)',
  'maintenance.refrigerant': 'Fluide frigorigène',
  'maintenance.gasGroup': 'Type de fluide frigorigène',
  'maintenance.gasGroup.hfc': 'HFC (annexe I), comme R-32, R-410A ou R-134a',
  'maintenance.gasGroup.hfo': 'HFO (annexe II, partie 1), comme R-1234yf ou R-1234ze',
  'maintenance.gasGroup.blend': 'Mélange des deux, comme R-448A, R-449A ou R-454B',
  'maintenance.gasGroup.none': 'Aucun des deux, comme le propane (R-290) ou le CO₂ (R-744)',
  'maintenance.charge': 'Charge (kg)',
  'maintenance.co2e': 'Équivalent CO₂ sur la plaque (tonnes)',
  'maintenance.sealed': 'Étiqueté comme hermétiquement scellé',
  'maintenance.residential': 'Dans un bâtiment résidentiel',
  'maintenance.leakDetection': 'Avec un système de détection des fuites',
  'maintenance.endedOn': 'Plus suivi depuis le (facultatif)',
  'maintenance.unknown': 'Inconnu',
  'maintenance.yes': 'Oui',
  'maintenance.no': 'Non',
  'maintenance.number': 'Tapez un nombre, comme 24,5.',
  'maintenance.facts': 'L’appareil',
  'maintenance.next': 'Ce qui découle des règles',
  'maintenance.service.no-rule':
    'Flie n’a pas de règle pour les chaudières sur ce chantier : il ne compte des jours que si la région du chantier est notée comme Flandre ou Bruxelles. Si la région manque, notez-la avec le chantier.',
  'maintenance.service.brussels':
    'Bruxelles demande un contrôle périodique au moins tous les deux ans pour les chaudières et chauffe-eau au gaz, et chaque année pour le mazout ou un combustible solide, quelle que soit la puissance (arrêté du 21 juin 2018, art. 2.2.1). Aussi un contrôle quand un chauffe-eau au gaz est placé ou remplacé et après chaque intervention sur la partie combustion. Une chaudière au gaz ou au mazout placée ou remplacée demande aussi une réception PEB dans le mois de la mise en service (art. 2.1.1). L’attestation va à Bruxelles Environnement dans les 30 jours. Le propriétaire fait faire le contrôle, ou le locataire si le bail écrit ne dit pas autre chose. Flie compte un entretien complet comme contrôle périodique et un contrôle avant la première mise en service comme réception PEB : ne les notez ainsi que s’il y a une attestation. Lu dans la version de novembre 2024 ; les modifications ultérieures n’ont pas été vérifiées.',
  'maintenance.service.unknown':
    'Le délai dépend du combustible, et en Flandre aussi de la puissance. Ce qui décide ici n’est pas noté.',
  'maintenance.service.no-interval':
    'L’arrêté flamand ne prévoit pas de délai pour le gaz ou le combustible liquide sous 20 kW. La notice du fabricant peut en prévoir un.',
  'maintenance.service.no-visit':
    'Un entretien complet tous les {months} mois. Aucun entretien ni premier contrôle n’est noté ; le prochain jour n’est donc pas connu.',
  'maintenance.service.due':
    'Un entretien complet tous les {months} mois : le prochain le {due}, au plus tard le {latest}. Un jour plus tardif dans ces trois mois ne déplace pas le suivant.',
  'maintenance.service.dueBrussels':
    'Un contrôle périodique tous les {months} mois : le prochain au plus tard le {due}. Bruxelles n’accorde pas de mois supplémentaires.',
  'maintenance.service.fromInspection':
    'Compté à partir du premier contrôle, car aucun entretien complet n’est noté.',
  'maintenance.service.source':
    'Arrêté flamand du 8 décembre 2006, art. 8 et 15. C’est au client de le faire faire ; le délai dépend de ce qui est noté ici.',
  'maintenance.leak.unknown':
    'Impossible de dire si et à quelle fréquence des contrôles d’étanchéité sont dus : le type de fluide, son équivalent CO₂ ou sa charge, le scellement ou le bâtiment n’est pas noté, ou les parts d’un mélange décident.',
  'maintenance.leak.none':
    'Avec ce qui est noté, le règlement (UE) 2024/573 ne demande pas de contrôle périodique.',
  'maintenance.leak.due':
    'Un contrôle d’étanchéité tous les {months} mois : le prochain au plus tard le {due}.',
  'maintenance.leak.no-visit':
    'Un contrôle d’étanchéité tous les {months} mois. Aucun contrôle ni installation n’est noté ; le prochain jour n’est donc pas connu.',
  'maintenance.leak.recheck':
    'Une fuite a été réparée : du personnel certifié recontrôle au plus tard le {date}, et pas avant 24 heures de fonctionnement.',
  'maintenance.leak.flanders':
    'La Flandre demande davantage (VLAREM II, art. 5.16.3.3 et 6.8.1.2) à partir de 5 tonnes d’équivalent CO₂ de gaz fluoré, ou 10 si l’appareil est étiqueté hermétiquement scellé. Mesures pour trouver et colmater une fuite dans les 14 jours ; pas d’appoint avant la réparation et un contrôle d’étanchéité ; un nouveau contrôle dans le mois, mais pas le jour de la réparation. Perte de 5 % au plus par année civile. Plus de 10 % deux années de suite : mise hors service dans les 12 mois, et avis écrit au service flamand de contrôle de l’environnement dans les 14 jours. L’entreprise de froid avertit le propriétaire par écrit si la perte est trop élevée (VLAREL, art. 53/7). Climatisation de plus de 70 kW : un contrôle tous les cinq ans. Ces textes flamands citent encore l’ancien règlement européen 517/2014.',
  'maintenance.leak.brussels':
    'Bruxelles demande davantage (arrêté du 29 novembre 2018) à partir de 5 tonnes d’équivalent CO₂ de gaz fluoré, à partir de 3 kg d’un fluide du groupe de sécurité A2L, A2, B2L, B2, A3 ou B3, comme le R-32, le propane ou l’ammoniac, ou avec plus de 10 kW de puissance de compresseur sur un même circuit. Un contrôle visuel chaque mois, un contrôle d’étanchéité et un entretien chaque année (art. 5). Réparez une fuite dès que possible, avec des HFC dans les 14 jours ; contrôlez juste après la réparation et, avec des HFC, encore une fois dans le mois, mais pas le jour de la réparation (art. 6). Perte de HFC de 5 % au plus par année civile. Plus de 10 % deux années de suite : mise hors service et démantèlement dans les 12 mois, sauf dérogation de Bruxelles Environnement (art. 4). Le permis peut exiger plus. Une nouvelle pompe à chaleur dans un système de chauffage demande aussi une réception PEB dans le mois de la mise en service (arrêté du 21 juin 2018, art. 2.1.1). Une climatisation de plus de 12 kW demande un diagnostic PEB au moins tous les 15 ans, au-delà de 100 kW tous les 5 ans (art. 3.1.1). Ces seuils sont ceux de 2018 ; les modifications ultérieures n’ont pas été vérifiées.',
  'maintenance.leak.wallonia':
    'La Wallonie peut demander plus que ce règlement européen. Flie ne contient pas les règles wallonnes sur le froid : demandez à l’administration wallonne.',
  'maintenance.leak.source':
    'Règlement (UE) 2024/573, art. 4 et 5. Les registres sont conservés cinq ans au moins (art. 7).',
  'maintenance.loss.year':
    'Perte relative en {year} : {percent} ({added} d’appoint pour une charge de {charge}).',
  'maintenance.loss.atLeast':
    'Perte relative en {year} : au moins {percent} ({added} d’appoint pour une charge de {charge}). Il manque la quantité d’un appoint.',
  'maintenance.loss.noCharge':
    'Il y a eu un appoint en {year}, mais la perte ne peut pas être calculée : la charge de l’appareil n’est pas notée.',
  'maintenance.loss.perhaps':
    'Plus de 5 % en {years}. Si cette limite s’applique ici dépend du type de fluide, de son équivalent CO₂ ou du scellement, et ce n’est pas noté ou pas certain.',
  'maintenance.loss.over5':
    'Plus de 5 % en {years}, la perte maximale par année civile. L’entreprise frigorifique en avertit le propriétaire ou l’exploitant par écrit et propose des mesures.',
  'maintenance.loss.over5Brussels': 'Plus de 5 % en {years}, la perte maximale par année civile.',
  'maintenance.loss.twice':
    'Plus de 10 % en {years}, deux années civiles de suite : le propriétaire met l’installation hors service dans les 12 mois du constat, et l’annonce par écrit dans les 14 jours à la division flamande du maintien environnemental (afdeling milieuhandhaving). Cette division peut accorder une dérogation sur demande motivée.',
  'maintenance.loss.twiceBrussels':
    'Plus de 10 % en {years}, deux années civiles de suite : l’installation est mise hors service et démantelée dans les 12 mois, sauf dérogation de Bruxelles Environnement. Les 12 mois courent à partir de l’appoint qui a dépassé 10 % la deuxième année.',
  'maintenance.loss.over100':
    'Plus de 100 % de perte en {years} avec une charge de plus de 30 kg : le propriétaire l’annonce aussi par écrit dans les 14 jours à la division flamande du maintien environnemental.',
  'maintenance.loss.source':
    'Tous les appoints de l’année civile divisés par la charge nominale (VLAREM II, art. 1.1.2 ; guide de Bruxelles Environnement du 6 mars 2025). Ne compte que ce qui est noté dans Flie. Le fluide retiré pour une réparation puis remis n’est pas une fuite : ne le comptez pas. Si l’appareil a plusieurs circuits, calculez par circuit.',
  'maintenance.plan': 'Planifier un bon de travail',
  'maintenance.plan.title': '{task} : {name}',
  'maintenance.planned': 'Bon de travail créé pour le {date}.',
  'maintenance.openSite': 'Ouvrir le chantier',
  'maintenance.visits': 'Visites',
  'maintenance.visits.none': 'Aucune visite notée.',
  'maintenance.visit.add': 'Noter une visite',
  'maintenance.visit.save': 'Noter la visite',
  'maintenance.visit.saved': 'Visite notée.',
  'maintenance.visit.kind': 'Ce qui a été fait',
  'maintenance.visit.kind.first-inspection': 'Contrôle avant la première mise en service',
  'maintenance.visit.kind.full-service': 'Entretien complet',
  'maintenance.visit.kind.partial-service': 'Entretien partiel ou réparation',
  'maintenance.visit.kind.installed': 'Installation ou première charge',
  'maintenance.visit.kind.leak-check': 'Contrôle d’étanchéité',
  'maintenance.visit.kind.leak-repair': 'Fuite réparée',
  'maintenance.visit.kind.refrigerant-added': 'Fluide frigorigène ajouté',
  'maintenance.visit.kind.refrigerant-recovered': 'Fluide frigorigène récupéré',
  'maintenance.visit.kind.taken-out': 'Mise hors service',
  'maintenance.visit.doneOn': 'Fait le',
  'maintenance.visit.worker': 'Technicien',
  'maintenance.visit.workerNumber': 'Numéro d’agrément ou de certificat du technicien',
  'maintenance.visit.companyNumber': 'Numéro d’agrément ou de certificat de l’entreprise',
  'maintenance.visit.reference': 'Où l’attestation ou le rapport est conservé',
  'maintenance.visit.quantity': 'Quantité (kg)',
  'maintenance.visit.reason': 'Motif',
  'maintenance.visit.gasOrigin': 'Origine du fluide',
  'maintenance.visit.gasOrigin.new': 'Neuf',
  'maintenance.visit.gasOrigin.recycled': 'Recyclé',
  'maintenance.visit.gasOrigin.reclaimed': 'Régénéré',
  'maintenance.visit.gasSource':
    'Nom, adresse et numéro de certificat de qui l’a recyclé ou régénéré',
  'maintenance.visit.findings': 'Ce qui a été contrôlé, constaté ou fait',
  'maintenance.visit.reportBy':
    'Qui a fait cette visite la déclare au plus tard le {date} à l’agence flamande de l’énergie, dans son application web. Flie ne l’envoie pas.',
  'maintenance.visit.reportByBrussels':
    'Envoyez l’attestation de cette visite à Bruxelles Environnement au plus tard le {date} : via EPB-Desk, ou par e-mail pour un combustible solide. Flie ne l’envoie pas.',
  'maintenance.visit.markReported': 'Déclarée aujourd’hui',
  'maintenance.visit.reported': 'Notée comme déclarée le {date}',
  'maintenance.visit.undoReported': 'Finalement pas déclarée',
  'maintenance.visit.copy': 'Imprimer la copie du propriétaire',
  'maintenance.visit.copyMissing': 'Non noté pour la copie du propriétaire : {fields}.',
  'maintenance.remove': 'Supprimer',
  'maintenance.removeVisit': 'Supprimer {name}, {date}',
  'maintenance.confirmRemoveVisit':
    'Supprimer cette visite ? Uniquement pour une ligne notée par erreur.',
  'maintenance.removeAppliance': 'Supprimer cet appareil',
  'maintenance.confirmRemove':
    'Supprimer {name} et ses visites ? Uniquement pour un appareil noté par erreur ; sinon, indiquez depuis quand vous ne le suivez plus. Les données sur les fluides sont conservées cinq ans au moins.',
  'maintenance.gone': 'Cet appareil n’est pas dans le registre.',
  'maintenance.copy.title': 'Copie pour le propriétaire ou l’exploitant de l’installation',
  'maintenance.copy.company': 'Entreprise',
  'maintenance.copy.missing': 'Non noté : à remplir à la main',
  'maintenance.copy.loss': 'Perte relative cette année civile, jusqu’à cette visite',
  'maintenance.copy.note':
    'Établi avec ce que l’entreprise a noté. La perte relative ne compte que les appoints notés dans Flie et se calcule sur la charge notée.',
  'maintenance.error.future': 'Choisissez aujourd’hui ou un jour antérieur.',
  'maintenance.error.kind':
    'Un appareil avec des visites reste une chaudière, ou reste du froid. Supprimez d’abord les visites.',
  'maintenance.error.full': 'Cette liste est pleine. Supprimez les lignes devenues inutiles.',
  'energy.title': 'Preuves pour la déclaration PEB',
  'energy.open': 'Preuves pour la déclaration PEB',
  'energy.back': 'Projets et chantiers',
  'energy.intro':
    'Ce que vos équipes ont réellement utilisé sur ce projet, rassemblé pendant les travaux, pour le maître d’ouvrage ou son rapporteur. Flie ne calcule pas de performance énergétique, et cette liste ne prouve pas qu’une exigence est respectée.',
  'energy.off':
    'L’entreprise ne rassemble pas de preuves PEB dans Flie. Un administrateur peut l’activer.',
  'energy.start': 'Un responsable ou rapporteur PEB intervient',
  'energy.startHint':
    'Commencez la liste quand le maître d’ouvrage dit qu’une déclaration suivra. Flie ne décide pas si elle est nécessaire.',
  'energy.parts': 'Ce que vos équipes font sur ce projet',
  'energy.part.insulation': 'Isolation',
  'energy.part.glazing': 'Fenêtres et vitrages',
  'energy.part.heating': 'Chauffage',
  'energy.part.hot-water': 'Eau chaude sanitaire',
  'energy.part.ventilation': 'Ventilation',
  'energy.part.sun-shading': 'Protection solaire',
  'energy.part.solar-water-heater': 'Chauffe-eau solaire',
  'energy.part.solar-panels': 'Panneaux solaires',
  'energy.part.lighting': 'Éclairage',
  'energy.product': 'Produit : marque et type',
  'energy.thickness': 'Épaisseur (mm)',
  'energy.evidence': 'Ce qui le montre',
  'energy.evidenceNone': 'Rien de lié pour l’instant',
  'energy.linkFor': 'Lier un élément à {part}',
  'energy.choose': 'Choisissez…',
  'energy.noRecords':
    'Flie ne contient pas encore de livraison, de matériel noté, de photo ou de ligne de devis acceptée pour ce projet.',
  'energy.unlink': 'Délier',
  'energy.unlinkOne': 'Délier {name}',
  'energy.gone': 'Un élément lié que Flie ne contient plus',
  'energy.kind.delivery': 'Livraisons',
  'energy.kind.material': 'Matériel noté',
  'energy.kind.photo': 'Photos de travail',
  'energy.kind.quotation': 'Lignes de devis acceptées',
  'energy.one.delivery': 'Livré',
  'energy.one.material': 'Noté',
  'energy.one.photo': 'Photo',
  'energy.one.quotation': 'Proposé au devis, pas une preuve d’utilisation',
  'energy.askedOn': 'Demandé le (facultatif)',
  'energy.givenOn': 'Remis le (facultatif)',
  'energy.save': 'Enregistrer',
  'energy.saved': 'Enregistré.',
  'energy.unsaved': 'Enregistrez vos modifications avant d’imprimer.',
  'energy.stale':
    'Quelqu’un a modifié cette liste entre-temps. Elle a été relue ; refaites votre modification.',
  'energy.remove': 'Supprimer la liste',
  'energy.confirmRemove':
    'Supprimer cette liste ? Les livraisons, le matériel, les photos et les devis liés restent où ils sont.',
  'energy.removed': 'Liste supprimée.',
  'energy.print': 'Imprimer ou enregistrer en PDF',
  'energy.preview': 'Pour le rapporteur',
  'energy.sheetTitle': 'Ce qui a été utilisé sur {project}',
  'energy.sheetMade': 'Établi par {company} le {date}',
  'energy.notRecorded': 'non noté',
  'energy.noProduct': 'Produit non noté',
  'energy.sheetNote':
    'Cette feuille reprend ce que l’entreprise a noté. Elle ne calcule pas de performance énergétique et ne prouve pas qu’une exigence est respectée. Les fiches techniques nommées ici sont des fichiers dans Flie ; envoyez-les séparément.',
  'energy.photoAlt': 'Photo de {name}, {date}',
  'energy.photoTip':
    'Conseil : photographiez l’isolation et son étiquette avant qu’elle soit recouverte. Aucune règle dans Flie ne le demande, mais après, plus personne ne la voit.',
  'energy.workerPhoto':
    'Ce travail recouvre-t-il de l’isolation ? Photographiez-la d’abord, avec son étiquette.',
  'sickPay.title': 'Remboursement du salaire garanti : dernier jour pour envoyer le certificat',
  'sickPay.intro':
    'Une petite entreprise de construction (CP 124, moins de 20 travailleurs selon l’ONSS) peut récupérer 94,81 % du salaire mensuel garanti d’un ouvrier malade, si le certificat parvient à temps à son office patronal de compensation.',
  'sickPay.notKept':
    'Rien de ce que vous tapez ici n’est envoyé ni conservé. Tout disparaît quand vous quittez la page.',
  'sickPay.tooLarge':
    'Votre entreprise a enregistré 20 travailleurs ou plus comme code d’importance ONSS. La convention ne s’applique pas : il n’y a pas de certificat à envoyer pour ce remboursement.',
  'sickPay.sizeUnknown':
    'Le remboursement n’existe que pour les entreprises de moins de 20 travailleurs selon leur code d’importance ONSS. Le vôtre n’est pas enregistré : vérifiez-le auprès de votre secrétariat social.',
  'sickPay.settings':
    'Enregistrer votre classe de taille et votre office dans les choix de l’entreprise',
  'sickPay.absence': 'L’absence',
  'sickPay.first': 'Premier jour de la maladie',
  'sickPay.case': 'De quoi disposez-vous ?',
  'sickPay.case.certificate': 'Un certificat médical',
  'sickPay.case.specialist': 'Un certificat d’un médecin hospitalier ou d’un spécialiste',
  'sickPay.case.one-day': 'Un jour, sans certificat',
  'sickPay.when': 'Quand l’envoyer',
  'sickPay.safe': 'Envoyez-le au plus tard le {date}. Ce jour est sûr.',
  'sickPay.latest':
    'Selon la lecture la plus large de la convention, le dernier jour est le {date}. N’y comptez pas.',
  'sickPay.passed': 'Week-ends et jours fériés entre les deux : {days}.',
  'sickPay.whyDays':
    'La convention ne dit pas si le premier jour ou un samedi compte comme jour ouvrable. Le jour sûr compte les deux ; le dernier jour n’en compte aucun. Les dimanches et jours fériés ne comptent jamais ici. Les jours de fermeture propres à votre entreprise comptent.',
  'sickPay.whyMonth':
    'Avec un tel certificat, le délai est d’un mois à partir du premier jour. Le jour sûr est la veille de la fin du mois.',
  'sickPay.oneDayNote':
    'Depuis le 1er janvier 2026, un travailleur n’a pas besoin de certificat pour le premier jour de maladie deux fois par année civile (loi du 3 juillet 1978, art. 31). Une entreprise de moins de 50 travailleurs au 1er janvier peut y déroger par CCT ou par le règlement de travail. Qui tombe malade pendant ses vacances annuelles a toujours besoin d’un certificat (art. 31/2). En cas de rechute dans les huit semaines après la maladie précédente, le salaire garanti n’est pas dû à nouveau, sauf pour le reste des 14 jours ou si un certificat prouve une autre maladie ou un autre accident (art. 52, § 2). La convention parle encore de trois notifications par an, et le remboursement des absences d’un jour devait être réévalué en avril 2024. Vérifiez les deux auprès de votre office.',
  'sickPay.sizeBefore':
    'Votre classe de taille est enregistrée à partir du {date}, après ce premier jour. C’est la classe au premier jour de la maladie qui compte.',
  'sickPay.safeOver':
    'Le jour sûr est passé. Envoyez-le aujourd’hui et demandez à votre office si c’est encore à temps.',
  'sickPay.latestOver':
    'Les deux jours sont passés. Appelez votre office : lui seul peut dire s’il accepte encore le certificat.',
  'sickPay.calendar': 'Mettre le jour sûr dans mon agenda (.ics)',
  'sickPay.calendarNote': 'Le fichier d’agenda ne nomme personne et ne mentionne pas de maladie.',
  'sickPay.calendarSummary': 'Envoyer le document à l’office de compensation',
  'sickPay.calendarText':
    'Rappel créé avec Flie. Envoyez-le aujourd’hui et conservez la confirmation.',
  'sickPay.noticeTitle': 'La notification pour un jour sans certificat',
  'sickPay.noticeIntro':
    'La notification se fait par écrit. Copiez le texte et ajoutez vous-même le numéro national du travailleur : Flie ne le demande pas. Votre office peut avoir son propre formulaire.',
  'sickPay.name': 'Nom du travailleur',
  'sickPay.time': 'Combientième fois cette année civile',
  'sickPay.time.first': 'Première fois',
  'sickPay.time.second': 'Deuxième fois',
  'sickPay.text': 'Texte à copier',
  'sickPay.noticeText':
    'Notification d’une période de maladie d’un jour, sans certificat médical\n(CCT du 20 avril 2023, 179607/CO/124, art. 6, § 4)\n\nEmployeur : {company}\nTravailleur : {name}\nNuméro national : …\nJour de maladie : {date}\nCette année civile : {time}',
  'sickPay.copy': 'Copier le texte',
  'sickPay.copied': 'Copié. Flie n’en garde pas de copie.',
  'sickPay.copyFailed':
    'La copie n’a pas fonctionné. Sélectionnez le texte et copiez-le vous-même.',
  'sickPay.where': 'Où l’envoyer et ce qu’il faut vérifier',
  'sickPay.office': 'Votre office de compensation : {office}',
  'sickPay.officeUnknown':
    'Votre office de compensation n’est pas enregistré. Les employeurs qui n’en ont pas choisi peuvent s’affilier au service propre de Constructiv.',
  'sickPay.officeLink': 'Ouvrir la page de l’office',
  'sickPay.sender.unknown':
    'Qui envoie le certificat n’est pas enregistré. En général, l’entreprise le fait elle-même, pas le secrétariat social.',
  'sickPay.sender.company': 'Votre entreprise envoie elle-même le certificat.',
  'sickPay.sender.secretariat':
    'Votre secrétariat social l’envoie : transmettez-lui le certificat sans attendre.',
  'sickPay.checks': 'À vérifier vous-même',
  'sickPay.check.joined': 'L’entreprise était affiliée à l’office avant cette maladie.',
  'sickPay.check.contributions':
    'Les cotisations ONSS et Constructiv sont payées, sans dettes sociales, au moment du remboursement.',
  'sickPay.check.unaltered':
    'Rien n’est modifié ni barré sur le certificat. Sinon, demandez un duplicata.',
  'sickPay.check.extensions':
    'Chaque prolongation ou rechute a son propre certificat, envoyé lui aussi.',
  'sickPay.check.confirmed': 'Vous avez reçu une confirmation de l’office et vous la conservez.',
  'sickPay.june':
    'Pour changer d’office, donnez votre préavis au plus tard le 30 juin. Le changement prend effet le 1er janvier.',
  'sickPay.source':
    'CCT du 20 avril 2023 (179607/CO/124), rendue obligatoire par arrêté royal du 21 juillet 2023. Simple conseil : Flie n’envoie rien et ne dit pas qu’un remboursement est dû. Non validé par un spécialiste.',
  'choices.sickPay.title': 'Remboursement du salaire garanti (CP 124)',
  'choices.sickPay.question': 'Quel est le code d’importance ONSS de votre entreprise ?',
  'choices.sickPay.size.unknown': 'Inconnu',
  'choices.sickPay.size.below-20': 'Moins de 20 travailleurs',
  'choices.sickPay.size.20-or-more': '20 travailleurs ou plus',
  'choices.sickPay.sizeOn': 'Classe connue à partir du',
  'choices.sickPay.office': 'Office patronal de compensation',
  'choices.sickPay.url': 'Page web de l’office',
  'choices.sickPay.urlHint': 'Commence par https://. Elle devient un lien sur la page.',
  'choices.sickPay.sender': 'Qui envoie les certificats ?',
  'choices.sickPay.sender.unknown': 'Non enregistré',
  'choices.sickPay.sender.company': 'Nous les envoyons nous-mêmes',
  'choices.sickPay.sender.social-secretariat': 'Notre secrétariat social',
  'choices.sickPay.law':
    'Le remboursement existe pour les entreprises de la CP 124 de moins de 20 travailleurs selon le code d’importance ONSS au premier jour de la maladie, affiliées au préalable à un office de compensation (CCT 179607/CO/124, art. 1 et 4). Ces données ne concernent que votre entreprise. Flie ne conserve rien sur un travailleur malade.',
  'choices.sickPay.who':
    'Votre secrétariat social pour la classe de taille, et votre office de compensation.',
  'choices.sickPay.link': 'Ouvrir la page avec le dernier jour pour envoyer',
  'choices.partTime.title': 'Travailleurs à temps partiel : avis et dérogations',
  'choices.partTime.question': 'Voulez-vous suivre les horaires à temps partiel dans Flie ?',
  'choices.partTime.on':
    'Oui : enregistrer qui travaille à temps partiel et afficher les jours d’avis et les dérogations',
  'choices.partTime.off': 'Non',
  'choices.partTime.days': 'Jours ouvrables d’avis pour un horaire variable',
  'choices.partTime.daysHint':
    'Reprenez le nombre de votre règlement de travail. La loi dit sept ; une CCT rendue obligatoire peut descendre à trois.',
  'choices.partTime.agreement': 'CCT qui raccourcit les sept jours (numéro)',
  'choices.partTime.short':
    'Moins de sept jours suppose une CCT rendue obligatoire. Indiquez son numéro ou demandez à votre secrétariat social.',
  'choices.partTime.app':
    'Votre règlement de travail désigne-t-il Flie comme moyen de communiquer l’horaire ?',
  'choices.partTime.app.unknown': 'Inconnu',
  'choices.partTime.app.yes': 'Oui',
  'choices.partTime.app.no': 'Non : nous remettons un avis daté sur papier',
  'choices.partTime.what':
    'Par occupation : temps partiel à horaire fixe ou variable, heures hebdomadaires et période de référence. Seuls les administrateurs l’enregistrent et le voient. Cela figure dans l’export des données du travailleur et est supprimé avec l’occupation. Si vous choisissez Non plus tard, c’est masqué, pas supprimé.',
  'choices.partTime.law':
    'Un horaire variable est communiqué par écrit au moins sept jours ouvrables à l’avance (loi du 8 avril 1965, art. 6, § 1er, 1°), et les dérogations à un horaire à temps partiel sont consignées (loi-programme du 22 décembre 1989, art. 160 à 164). Flie conseille seulement et ne refuse aucun planning. Non validé par un spécialiste.',
  'choices.partTime.link': 'Ouvrir la page Temps partiel',
  'choices.teamWork.title': 'Travail en équipe sur chantier (dispense de précompte)',
  'choices.teamWork.question':
    'Voulez-vous confirmer dans Flie qui a travaillé en équipe sur chantier ?',
  'choices.teamWork.on': 'Oui : confirmer les équipes et établir la liste du mois',
  'choices.teamWork.off': 'Non',
  'choices.teamWork.what':
    'Par chantier et par jour : qui a travaillé ensemble, à quelle tâche, combien d’heures, si quelqu’un est étudiant ou apprenti, qui l’a confirmé et quand. Ni salaire ni impôt. Seuls les administrateurs l’enregistrent et le voient. Cela figure dans l’export des données du travailleur et est supprimé avec les heures approuvées de la semaine. Si vous choisissez Non plus tard, c’est masqué, pas supprimé.',
  'choices.teamWork.law':
    'Un employeur dont des équipes d’au moins deux personnes travaillent sur chantier peut conserver une partie du précompte professionnel et tient une liste par mois et par travailleur (CIR 1992, art. 275/5, § 5 ; arrêté royal, annexe IIIter, V/3). Être présents en même temps sur le chantier ne prouve pas le travail en équipe (cour d’appel d’Anvers, 6 mai 2025). Flie établit un projet, ne décide rien et ne calcule aucun montant. Non validé par un spécialiste.',
  'choices.teamWork.who': 'Votre secrétariat social et votre comptable.',
  'choices.teamWork.link': 'Ouvrir la page Travail en équipe sur chantier',
  'partTime.back': 'Heures',
  'partTime.title': 'Travailleurs à temps partiel',
  'partTime.intro':
    'Ce que dit le contrat, si un horaire variable a été publié à temps, et où les heures enregistrées diffèrent du planning.',
  'partTime.off': 'Votre entreprise ne suit pas les horaires à temps partiel dans Flie.',
  'partTime.settings': 'Modifiez ceci dans Choix de l’entreprise',
  'partTime.terms': 'Qui travaille à temps partiel',
  'partTime.termsHint':
    'Recopiez ceci du contrat de travail. Sans cela, rien ne s’affiche pour le travailleur.',
  'partTime.nobody': 'Personne n’est noté à temps partiel pour cette période.',
  'partTime.clear': 'Supprimer',
  'partTime.clearOne': 'Supprimer le contrat à temps partiel de {name}',
  'partTime.worker': 'Travailleur',
  'partTime.choose': 'Choisissez un travailleur',
  'partTime.schedule': 'Horaire dans le contrat',
  'partTime.schedule.fixed': 'Horaire fixe',
  'partTime.schedule.variable': 'Horaire variable',
  'partTime.hours': 'Heures par semaine',
  'partTime.hoursHint': 'Par exemple 24 ou 19:20. Au maximum 40.',
  'partTime.months': 'Mois sur lesquels la moyenne des heures est calculée (facultatif)',
  'partTime.monthsHint': 'Selon votre règlement de travail ou une convention. Au maximum 12.',
  'partTime.save': 'Enregistrer',
  'partTime.saved': 'Enregistré pour {name}.',
  'partTime.cleared': 'Supprimé pour {name}.',
  'partTime.badHours': 'Tapez les heures par semaine comme 24, 24,5 ou 24:30, au maximum 40.',
  'partTime.badPeriod': 'Choisissez une période de 31 jours au maximum, dont la fin suit le début.',
  'partTime.described': '{schedule}, {hours} heures par semaine.',
  'partTime.average': 'En moyenne sur {months} mois.',
  'partTime.period': 'Période',
  'partTime.from': 'Du',
  'partTime.to': 'Au',
  'partTime.show': 'Afficher l’horaire et les heures de',
  'partTime.given': 'L’horaire a-t-il été communiqué à temps ?',
  'partTime.rule':
    'Délai : {days} jours ouvrables complets avant le service, du lundi au vendredi. Les jours fériés et vos jours de congé ne comptent pas. C’est un calcul prudent.',
  'partTime.ruleAgreement':
    'Délai : {days} jours ouvrables complets avant le service, du lundi au vendredi, selon la convention que vous avez notée ({agreement}). Les jours fériés et vos jours de congé ne comptent pas. C’est un calcul prudent.',
  'partTime.app.yes':
    'Vous avez noté que votre règlement de travail désigne Flie pour communiquer l’horaire.',
  'partTime.app.no':
    'Vous avez noté que votre règlement de travail ne désigne pas Flie. Publier le planning ne suffit pas : remettez l’avis daté ci-dessous.',
  'partTime.app.unknown':
    'Vérifiez si votre règlement de travail désigne Flie pour communiquer l’horaire. Sinon, remettez l’avis daté ci-dessous.',
  'partTime.history':
    'D’anciens plannings publiés ont été supprimés. Les premières dates affichées peuvent être postérieures aux dates réelles.',
  'partTime.lastDay': 'Dernier jour pour l’avis : {date}',
  'partTime.step.planned': 'Publié le {date} : {hours}.',
  'partTime.step.changed': 'Modifié le {date} en {hours}.',
  'partTime.step.cancelled': 'Retiré du planning le {date}.',
  'partTime.late': 'Après le dernier jour pour l’avis.',
  'partTime.lateNote':
    'Un travailleur peut refuser des heures qui n’ont pas été annoncées à temps. Si vous annulez des heures trop tard, elles restent dues selon le SPF Emploi. Demandez à votre secrétariat social.',
  'partTime.noPlan': 'Aucun planning publié pour cette période.',
  'partTime.printNotice': 'Imprimer l’avis daté',
  'partTime.deviations': 'Où les heures diffèrent du planning',
  'partTime.compare': 'Prévu : {planned}. Enregistré : {recorded}.',
  'partTime.nothing': 'rien',
  'partTime.noDeviations': 'Aucune différence pour cette période.',
  'partTime.kind.same': 'Mêmes heures que prévu.',
  'partTime.kind.differs': 'Un autre nombre de périodes de travail que prévu.',
  'partTime.kind.not-planned': 'Travail sans heures publiées.',
  'partTime.kind.not-recorded': 'Aucune heure enregistrée. Le travailleur était-il absent ?',
  'partTime.kind.running': 'Encore au travail, ou fin non enregistrée.',
  'partTime.startLater': 'Commencé {minutes} minutes plus tard.',
  'partTime.startEarlier': 'Commencé {minutes} minutes plus tôt.',
  'partTime.endLater': 'Terminé {minutes} minutes plus tard.',
  'partTime.endEarlier': 'Terminé {minutes} minutes plus tôt.',
  'partTime.origin.later': 'Un enregistrement est arrivé dans Flie après le moment même.',
  'partTime.origin.correction':
    'Un enregistrement a été ajouté lors d’un contrôle, pas au moment même.',
  'partTime.voided': 'Enregistrements retirés lors d’un contrôle : {count}.',
  'partTime.printPeriod': 'Imprimer le relevé de cette période',
  'partTime.form': 'Document papier ou enregistrement du temps ?',
  'partTime.formIntro':
    'Chaque écart par rapport à l’horaire doit figurer sur un document de contrôle. Un enregistrement du temps peut le remplacer si tout ceci est vrai. Depuis le 1er janvier 2024, un enregistrement des présences selon l’art. 24 de la loi-programme du 26 décembre 2022 peut aussi le remplacer, mais seulement si les données sont dans la base de données de l’ONSS. Vérifiez-le avec votre conseiller.',
  'partTime.condition.times':
    'Il identifie le travailleur et indique par jour le début, la fin et les pauses.',
  'partTime.condition.moment': 'Chaque enregistrement se fait au moment même.',
  'partTime.condition.consult': 'Le travailleur et l’inspecteur peuvent le consulter.',
  'partTime.condition.kept':
    'Il est conservé aussi longtemps que la loi l’exige : environ cinq ans.',
  'partTime.condition.union': 'La délégation syndicale peut le contrôler, si vous en avez une.',
  'partTime.keepNone':
    'Aucune durée de conservation n’est fixée pour les heures dans Flie. Fixez au moins six ans pour dépasser la durée légale.',
  'partTime.keepShort':
    'Flie supprime les heures après {years} ans. Fixez au moins six ans pour dépasser la durée légale.',
  'partTime.keepPlans':
    'Flie supprime les anciens plannings après {years} ans et ne peut alors plus montrer les écarts. Fixez aussi au moins six ans pour les plannings, ou imprimez le dossier à temps.',
  'partTime.keepLink': 'Ouvrir Paramètres',
  'partTime.printBlank': 'Imprimer un document de contrôle vierge',
  'partTime.source':
    'Loi du 8 avril 1965 instituant les règlements de travail, art. 6 ; loi-programme du 22 décembre 1989, art. 157 à 169. Non vérifié par un spécialiste. Flie ne refuse aucun planning et ne juge pas l’avis.',
  'partTime.print.noticeTitle': 'Avis relatif à l’horaire de travail',
  'partTime.print.head': '{company}. Pour {name}. Date de cet avis : {date}.',
  'partTime.print.date': 'Date',
  'partTime.print.hours': 'Heures de travail',
  'partTime.print.sign': 'Signature de l’employeur : ____________________',
  'partTime.print.periodTitle': 'Horaire à temps partiel et heures enregistrées',
  'partTime.print.periodHead':
    '{company}. Travailleur : {name}. Période : du {from} au {to}. Imprimé le {date}.',
  'partTime.print.planned': 'Prévu',
  'partTime.print.recorded': 'Enregistré',
  'partTime.print.breaks': 'Pauses',
  'partTime.print.difference': 'Écart',
  'partTime.print.periodFoot':
    'Prévu : le dernier planning publié avant le début de la journée. Établi avec Flie à partir des données de l’entreprise.',
  'partTime.print.blankTitle': 'Dérogations à l’horaire à temps partiel',
  'partTime.print.blankHead': 'Employeur : {company}. Travailleur : ____________________',
  'partTime.print.start': 'Début',
  'partTime.print.end': 'Fin',
  'partTime.print.signature': 'Signature du travailleur',
  'partTime.print.blankFoot':
    'Notez chaque dérogation au moment même. Le travailleur signe chaque ligne.',
  'planPartTime.title': 'Travailleurs à temps partiel à horaire variable',
  'planPartTime.before': '{name}, {date} : publiez au plus tard le {last} pour avertir à temps.',
  'planPartTime.late':
    '{name}, {date} : le dernier jour pour l’avis était le {last}. Le travailleur peut refuser ce changement.',
  'planPartTime.note': 'Vous pouvez toujours publier. Délais et dérogations :',
  'teamWork.title': 'Travail en équipe sur chantier',
  'teamWork.intro':
    'Indiquez qui a travaillé ensemble sur un chantier et à quelle tâche. Flie établit alors la liste du mois pour votre service de paie.',
  'teamWork.draft':
    'Projet, pas une preuve. Être sur un chantier en même temps ne démontre pas un travail en équipe. Votre service de paie décide de la dispense, ajoute les salaires et fait la déclaration.',
  'teamWork.off': 'Votre entreprise ne confirme pas le travail en équipe dans Flie.',
  'teamWork.open': 'Ont-ils travaillé en équipe ?',
  'teamWork.openHint':
    'Seules les semaines approuvées figurent ici. Modifiez les noms et les minutes si la journée s’est passée autrement.',
  'teamWork.noneOpen': 'Plus rien à répondre pour ce mois.',
  'teamWork.alone': 'Seul sur un chantier selon Flie : {count}',
  'teamWork.aloneHint':
    'Répondez seulement si une personne sans heures dans Flie faisait partie de l’équipe.',
  'teamWork.answerTitle': '{date}, {site}',
  'teamWork.minutes': 'Minutes dans l’équipe (au maximum {max})',
  'teamWork.isLearner': 'Étudiant ou apprenti en formation en alternance',
  'teamWork.partner': 'Une personne sans heures dans Flie faisait-elle partie de l’équipe ?',
  'teamWork.partner.nobody': 'Non',
  'teamWork.partner.manager': 'Oui : le gérant a travaillé avec l’équipe',
  'teamWork.partner.subcontractor': 'Oui : un travailleur d’un sous-traitant',
  'teamWork.whichTask': 'Quelle tâche ont-ils réalisée ensemble ?',
  'teamWork.outcome.team': 'Ils ont travaillé en équipe',
  'teamWork.outcome.separate': 'Tâches séparées',
  'teamWork.outcome.unsure': 'Pas certain',
  'teamWork.needs':
    'Pour une équipe : au moins deux personnes, des minutes dans le temps approuvé, et la tâche.',
  'teamWork.answers': 'Vos réponses',
  'teamWork.noAnswers': 'Pas encore de réponses pour ce mois.',
  'teamWork.task': 'Équipe : {task}',
  'teamWork.member': '{name}, {hours} heures',
  'teamWork.learner': 'étudiant ou apprenti',
  'teamWork.employer.agency': 'intérimaire',
  'teamWork.employer.other': 'autre entreprise',
  'teamWork.confirmed': 'Répondu par {name} le {date}',
  'teamWork.removeOne': 'Supprimer la réponse pour {date}, {site}',
  'teamWork.removed': 'Réponse pour {date}, {site} supprimée.',
  'teamWork.saved.team': 'Équipe notée pour {date}, {site}.',
  'teamWork.saved.separate': 'Noté comme tâches séparées pour {date}, {site}.',
  'teamWork.saved.unsure': 'Noté comme incertain pour {date}, {site}. Ces heures ne comptent pas.',
  'teamWork.verdict.unclear':
    'Non compté : la seule deuxième personne travaille pour une autre entreprise ou une agence d’intérim. Demandez à votre service de paie.',
  'teamWork.verdict.too-small':
    'Non compté : un étudiant ou un apprenti ne compte pas parmi les deux.',
  'teamWork.verdict.changed':
    'Non compté : les heures approuvées ont changé ou la semaine a été rouverte. Supprimez cette réponse et donnez-la à nouveau après approbation.',
  'teamWork.notApproved': 'La semaine d’un travailleur n’est plus approuvée. Approuvez-la d’abord.',
  'teamWork.moreThanWorked': 'Les minutes dépassent le temps approuvé sur ce chantier.',
  'teamWork.noTime': 'Un travailleur n’a pas de temps approuvé sur ce chantier ce jour-là.',
  'teamWork.list': 'La liste du mois',
  'teamWork.listHint':
    'Seules les heures d’équipe confirmées comptent. Le critère : au moins un tiers du temps de travail du mois en équipe sur chantier. La loi compte aussi les heures non travaillées dont vous payez le salaire ; Flie ne les connaît pas, et elles peuvent changer le résultat.',
  'teamWork.hours': 'Équipe sur chantier : {team} heures sur {total} heures enregistrées',
  'teamWork.third': 'Au moins un tiers des heures enregistrées.',
  'teamWork.belowThird': 'Moins d’un tiers des heures enregistrées.',
  'teamWork.unconfirmed': 'Ensemble sur un chantier, non confirmé : {hours} heures. Non compté.',
  'teamWork.unclearHours':
    'Équipe avec une deuxième personne incertaine : {hours} heures. Non compté.',
  'teamWork.waiting': 'En attente d’approbation : {hours} heures. Non repris.',
  'teamWork.noTimeMonth': 'Aucune heure enregistrée ce mois-ci.',
  'teamWork.download': 'Télécharger le projet de liste (CSV)',
  'teamWork.downloadNote':
    'Les colonnes des heures payées non travaillées, de la rémunération, du précompte et du salaire horaire sont vides pour votre secrétariat social. Les heures payées non travaillées ont deux colonnes : celles où le travailleur aurait travaillé sur un chantier, et le total. La liste demande aussi l’identité complète de chaque travailleur.',
  'teamWork.sites': 'Preuve par chantier',
  'teamWork.proof.declared': 'Déclaration de travaux : {reference}',
  'teamWork.proof.notRequired': 'Noté comme non requis : {reason}',
  'teamWork.proof.none': 'Aucune preuve notée. Ajoutez la déclaration sur la page du chantier.',
  'teamWork.agency':
    'Pour les intérimaires, c’est l’agence qui demande la dispense. Ils ne figurent pas dans cette liste.',
  'teamWork.source':
    'CIR 92, art. 275/5, § 5 ; AR/CIR 92, annexe IIIter, V/3 ; cour d’appel d’Anvers, 6 mai 2025, 2023/AR/1570. Non vérifié par un spécialiste. Le salaire horaire minimum de 17,64 € vaut pour 2026 et ne peut pas servir pour 2027 : ce montant est adapté le 1er janvier à l’indice santé de septembre et n’est pas encore publié.',
  'choices.customerPayments.title': 'Paiements des clients',
  'choices.customerPayments.question':
    'L’entreprise suit-elle dans Flie ce que les clients ont payé et les rappels envoyés ?',
  'choices.customerPayments.off': 'Non : la comptabilité le suit ailleurs',
  'choices.customerPayments.on':
    'Oui : les administrateurs notent les paiements et les rappels par facture',
  'choices.customerPayments.what':
    'Par facture envoyée, le jour et le montant de chaque paiement, les rappels, le type de client et une éventuelle contestation. Les paiements d’un particulier sont des données personnelles. Ils sont conservés aussi longtemps que les paiements aux sous-traitants. Le désactiver masque tout et ne supprime rien.',
  'choices.customerPayments.law':
    'Un consommateur dispose, après un premier rappel gratuit, d’au moins quatorze jours calendrier avant que des frais puissent être réclamés (art. XIX.2 CDE). Flie montre ce délai et ne calcule intérêts et frais que si vous le demandez. Aucun spécialiste n’a relu ceci.',
  'choices.customerPayments.link': 'Ouvrir les factures payées et en retard',
  'choices.bankruptcy.title': 'Dossiers en cas de faillite',
  'choices.bankruptcy.question':
    'L’entreprise tient-elle dans Flie un dossier quand un client ou un sous-traitant fait faillite ?',
  'choices.bankruptcy.off': 'Non : le bureau ou l’avocat le suit ailleurs',
  'choices.bankruptcy.on': 'Oui : les administrateurs notent les dates et les montants dus',
  'choices.bankruptcy.what':
    'Le nom de la partie en faillite, les dates du jugement, le curateur, ce qui reste dû et le jour où le bureau a déclaré la créance. Pour une entreprise en personne physique, ce sont des données personnelles. Un dossier clôturé est conservé aussi longtemps que les paiements. Le désactiver masque tout et ne supprime rien.',
  'choices.bankruptcy.law':
    'Un créancier déclare sa créance au plus tard le jour fixé par le jugement (art. XX.155 CDE). Flie ne déclare rien et ne dit rien des privilèges, de la compensation ou de l’arrêt des travaux. Aucun spécialiste n’a relu ceci.',
  'choices.bankruptcy.link': 'Ouvrir les dossiers',
  'officePaper.print': 'Imprimer',
  'officePaper.copy': 'Copier le texte',
  'officePaper.copied': 'Copié',
  'officePaper.copyFailed': 'La copie a échoué. Sélectionnez le texte vous-même.',
  'officeReminder.late': '{count} factures clients sont en retard',
  'officeReminder.late.one': '1 facture client est en retard',
  'officeReminder.supplier':
    '{count} factures fournisseurs sont à payer cette semaine ou en retard',
  'officeReminder.supplier.one': '1 facture fournisseur est à payer cette semaine ou en retard',
  'officeReminder.ask': '{count} devis sans réponse à relancer aujourd’hui',
  'officeReminder.ask.one': '1 devis sans réponse à relancer aujourd’hui',
  'officeReminder.claim': 'Faillite : déclarez votre créance au plus tard le {day}',
  'officeReminder.claimPassed': 'Faillite : le dernier jour pour votre déclaration était le {day}',
  'customerPayments.title': 'Factures payées et en retard',
  'customerPayments.hint':
    'Ce que les clients ont payé sur les factures envoyées, ce qui est en retard et les rappels que vous avez envoyés.',
  'customerPayments.off':
    'Cette entreprise ne suit pas les paiements des clients dans Flie. Un administrateur peut l’activer dans',
  'customerPayments.never':
    'Vous notez vous-même ce qui est arrivé, ou vous le confirmez à partir d’un fichier bancaire. Flie ne lit aucun compte bancaire et n’envoie aucun rappel. Il ne calcule intérêts et frais que si vous le demandez.',
  'customerPayments.truncated': 'Seules les 1 000 factures les plus récentes figurent ici.',
  'customerPayments.group.late-more': 'Plus de 60 jours de retard',
  'customerPayments.group.late-60': '31 à 60 jours de retard',
  'customerPayments.group.late-30': '1 à 30 jours de retard',
  'customerPayments.group.not-due': 'Pas encore échues',
  'customerPayments.group.no-day': 'Sans échéance',
  'customerPayments.group.disputed': 'Contestées par le client',
  'customerPayments.group.held': 'Uniquement de l’argent retenu',
  'customerPayments.group.overpaid': 'Trop payées',
  'customerPayments.group.settled': 'Payées',
  'customerPayments.noDayHint':
    'Sans accord entre vous, une entreprise paie dans les 30 jours de la réception de la facture, ou de la livraison ou des travaux s’ils sont venus après. Un accord peut aller jusqu’à 60 jours (loi du 2 août 2002, art. 4).',
  'customerPayments.total': 'Total {amount}',
  'customerPayments.stillOpen': '{amount} à payer',
  'customerPayments.held': '{amount} de ce montant est retenu jusqu’à la libération.',
  'customerPayments.over': '{amount} en trop',
  'customerPayments.settled': 'Payée',
  'customerPayments.issued': 'envoyée le {day}',
  'customerPayments.due': 'échéance le {day}',
  'customerPayments.noDay': 'sans échéance',
  'customerPayments.gross': '{amount} TVA comprise',
  'customerPayments.credited': '{amount} en note de crédit',
  'customerPayments.reminded': 'Rappels envoyés : {count}, le dernier le {day}.',
  'customerPayments.termRuns': 'Le délai du premier rappel court jusqu’au {day} inclus.',
  'customerPayments.termOver': 'Le délai du premier rappel a couru jusqu’au {day} inclus.',
  'customerPayments.open': 'Paiement ou rappel',
  'customerPayments.openNamed': 'Paiement ou rappel pour {number}',
  'customerPayments.record': 'Noter',
  'customerPayments.kind': 'Quoi',
  'customerPayments.kind.payment': 'Paiement du client',
  'customerPayments.kind.withheld': 'Partie payée par le client à l’ONSS ou au fisc',
  'customerPayments.kind.refund': 'Remboursement au client',
  'customerPayments.kind.reminder': 'Rappel envoyé',
  'customerPayments.withheldHint':
    'Cette partie compte comme payée : le client l’a versée au service pour vous.',
  'customerPayments.day': 'Jour',
  'customerPayments.amount': 'Montant en euros',
  'customerPayments.channel': 'Envoyé',
  'customerPayments.channel.post': 'par la poste',
  'customerPayments.channel.electronic': 'par voie électronique',
  'customerPayments.save': 'Enregistrer',
  'customerPayments.saved': 'Enregistré.',
  'customerPayments.entries': 'Déjà noté',
  'customerPayments.remove': 'Supprimer',
  'customerPayments.removeNamed': 'Supprimer : {entry}',
  'customerPayments.confirmRemove': 'Supprimer ceci ? {entry}',
  'customerPayments.removed': 'Supprimé.',
  'customerPayments.customer': 'Le client',
  'customerPayments.customerKind': 'Type de client',
  'customerPayments.customer.unknown': 'Pas encore choisi',
  'customerPayments.customer.consumer': 'Particulier',
  'customerPayments.customer.business': 'Entreprise',
  'customerPayments.customer.authority': 'Autorité publique',
  'customerPayments.disputedSince': 'Contestée depuis',
  'customerPayments.letter': 'Texte du rappel',
  'customerPayments.letterHint':
    'Relisez le texte et envoyez-le vous-même. Le délai suppose une lettre postée aujourd’hui. Notez ensuite ci-dessus que le rappel est envoyé. Celui que vous envoyez par e-mail depuis Flie est noté pour vous.',
  'customerPayments.clause': 'Clause pénale de vos conditions : montant et intérêts (facultatif)',
  'customerPayments.clauseHint':
    'Si vos conditions contiennent une clause pénale, le premier rappel à un particulier n’est complet qu’avec le montant que vous exigerez s’il ne paie pas à temps. Il décrit aussi les travaux et indique l’échéance : complétez ce qui manque (art. XIX.2, § 3). L’art. XIX.4 limite le montant ; en cas de doute, demandez à votre conseiller. Flie ne conserve pas ce que vous saisissez ici.',
  'customerPayments.letterUnknown':
    'Choisissez d’abord le type de client. D’ici là, le texte suit les règles pour un particulier.',
  'customerPayments.letterDisputed':
    'Le client conteste cette facture. Réglez d’abord cela ; Flie ne propose pas de rappel.',
  'customerPayments.none': 'Il n’y a pas encore de factures envoyées.',
  'customerPayments.kept':
    'Les paiements et rappels disparaissent {years} ans après la facture et la dernière note. La facture elle-même reste.',
  'customerPayments.source':
    'Code de droit économique, art. I.1, 9° et XIX.2 à XIX.4 ; loi du 2 août 2002, art. 4. Non relu par un spécialiste.',
  'customerPayments.failed': 'Cela n’a pas fonctionné. Réessayez.',
  'customerPayments.error.switched-off':
    'Les paiements des clients sont désactivés dans les choix de l’entreprise.',
  'customerPayments.error.stale-version':
    'Quelqu’un d’autre l’a modifié entre-temps. Vérifiez et réessayez.',
  'customerPayments.error.too-many-records': 'Cette facture a atteint le nombre maximal de notes.',
  'customerPayments.error.not-after-today': 'Le jour ne peut pas être après aujourd’hui.',
  'customerPayments.error.before-invoice': 'Le jour précède la facture.',
  'customerPayments.doc.number': 'Numéro d’entreprise {number}',
  'customerPayments.doc.subject': 'Rappel de la facture {number}',
  'customerPayments.doc.open':
    'Il reste {amount} à payer sur notre facture {number}. Elle vous a peut-être échappé.',
  'customerPayments.doc.work': 'Travaux : {project}',
  'customerPayments.doc.issued': 'Date de la facture : {day}',
  'customerPayments.doc.due': 'Échéance : {day}',
  'customerPayments.doc.gross': 'Montant de la facture : {amount}',
  'customerPayments.doc.paid': 'Déjà payé ou crédité : {amount}',
  'customerPayments.doc.held': 'Retenu jusqu’à la libération, non demandé maintenant : {amount}',
  'customerPayments.doc.left': 'Reste à payer : {amount}',
  'customerPayments.doc.reference': 'Votre référence : {reference}',
  'customerPayments.doc.earlier': 'Rappel précédent : {days}.',
  'customerPayments.doc.term': 'Vous avez jusqu’au {day} inclus pour payer.',
  'customerPayments.doc.clause':
    'Si vous ne payez pas dans ce délai, nous demanderons aussi, selon nos conditions : {clause}. Avant la fin de ce délai, nous ne réclamons ni frais, ni intérêts, ni indemnité.',
  'customerPayments.doc.now': 'Nous vous demandons de payer ce montant maintenant.',
  'customerPayments.doc.account': 'Compte : {account}, avec la mention {number}.',
  'customerPayments.doc.noCosts': 'Ce rappel est gratuit. Nous n’y réclamons ni intérêts ni frais.',
  'customerPayments.doc.crossed':
    'Avez-vous déjà payé entre-temps, ou n’êtes-vous pas d’accord avec la facture ? Faites-le-nous savoir.',
  'customerPayments.doc.sign': 'Cordialement,\n{company}',
  'followUps.title': 'Devis sans réponse',
  'followUps.hint':
    'Les devis à relancer aujourd’hui, jusqu’à quand un prix vaut et pourquoi un devis a été perdu.',
  'followUps.group.ask': 'À relancer aujourd’hui',
  'followUps.group.expired': 'Le prix ne vaut plus',
  'followUps.group.waiting': 'En attente de réponse',
  'followUps.group.lost': 'Refusés',
  'followUps.version': 'version {number}',
  'followUps.sent': 'envoyé le {day}',
  'followUps.refused': 'refusé le {day}',
  'followUps.holds': 'prix valable jusqu’au {day} inclus',
  'followUps.ask': 'à relancer le {day}',
  'followUps.open': 'Suivre',
  'followUps.openNamed': 'Suivre : {title}',
  'followUps.validUntil': 'Le prix vaut jusqu’au',
  'followUps.askAgainOn': 'Relancer le',
  'followUps.askIn': 'Dans {days} jours',
  'followUps.reason': 'Pourquoi a-t-il été perdu ?',
  'followUps.reason.none': 'Aucune raison indiquée',
  'followUps.reason.price': 'Prix',
  'followUps.reason.timing': 'Délai',
  'followUps.reason.other-contractor': 'Autre entrepreneur choisi',
  'followUps.reason.postponed': 'Travaux reportés',
  'followUps.reason.cancelled': 'Travaux annulés',
  'followUps.reason.no-answer': 'Jamais reçu de réponse',
  'followUps.reason.other': 'Autre chose',
  'followUps.save': 'Enregistrer',
  'followUps.saved': 'Enregistré.',
  'followUps.message': 'Question au client',
  'followUps.messageHint':
    'Copiez le texte dans un e-mail ou un message. Flie n’envoie rien de lui-même.',
  'followUps.none': 'Aucun devis en attente de réponse.',
  'followUps.stale': 'Quelqu’un d’autre l’a modifié entre-temps. Ouvrez-le à nouveau.',
  'followUps.failed': 'Cela n’a pas fonctionné. Réessayez.',
  'followUps.doc.greeting': 'Bonjour,',
  'followUps.doc.question':
    'Le {day}, nous vous avons envoyé notre devis « {title} ». Avez-vous pu le regarder ?',
  'followUps.doc.holds': 'Le prix est valable jusqu’au {day} inclus.',
  'followUps.doc.noLonger':
    'Le prix était valable jusqu’au {day} inclus. Si vous êtes toujours intéressé, nous le vérifierons volontiers.',
  'followUps.doc.answer':
    'Avez-vous des questions ou souhaitez-vous une adaptation ? Faites-le-nous savoir. Un « non » nous aide aussi à planifier.',
  'toPay.title': 'Factures fournisseurs à payer',
  'toPay.hint': 'Ce qui reste à payer, par échéance, avec le dernier contrôle à côté.',
  'toPay.never':
    'Flie ne paie rien et ne dit jamais qu’un paiement est permis. Il peut créer un fichier de virements que vous signez auprès de votre banque. Notez ici quelle facture vous avez payée.',
  'toPay.group.overdue': 'Échues',
  'toPay.group.week': 'Cette semaine',
  'toPay.group.later': 'Plus tard',
  'toPay.group.no-day': 'Sans échéance',
  'toPay.group.credit': 'Notes de crédit à imputer',
  'toPay.group.settled': 'Payées',
  'toPay.noDayHint':
    'Pas d’accord sur le paiement ? Entre entreprises, vous payez alors dans les 30 jours de la réception de la facture, ou de la livraison ou des travaux s’ils sont venus après. Si vous payez plus tard, le fournisseur peut demander des intérêts et 40 €, même sans mise en demeure (loi du 2 août 2002, art. 4 à 6).',
  'toPay.total': 'Total {amount}',
  'toPay.stillOpen': '{amount} à payer',
  'toPay.gross': '{amount} TVA comprise',
  'toPay.obligation':
    'Le dernier contrôle signalait une obligation de retenue. Ouvrez « Avant de payer » pour les montants.',
  'toPay.notApproved': 'Pas encore approuvée par rapport à la commande.',
  'toPay.paid': 'Payée',
  'toPay.paidNamed': '{number} est payée',
  'toPay.source': 'Payée avec',
  'toPay.source.payment': 'Paiement du {day}, {amount} pas encore lié',
  'toPay.source.credit': 'Note de crédit {number}, {amount} restants',
  'toPay.source.day': 'Un paiement qui n’est pas dans Flie',
  'toPay.paidOn': 'Payée le',
  'toPay.amount': 'Montant pour cette facture, en euros',
  'toPay.amountHint': 'TVA comprise, avec ce que vous avez retenu pour l’ONSS ou le fisc.',
  'toPay.save': 'Lier',
  'toPay.saved': 'Lié.',
  'toPay.by.payment': '{amount} par le paiement du {day}',
  'toPay.by.day': '{amount} payés le {day}',
  'toPay.by.credit': '{amount} par la note de crédit {number}',
  'toPay.by.cancelled': 'Le paiement du {day} a été annulé et ne compte pas',
  'toPay.undo': 'Délier',
  'toPay.undoNamed': 'Délier : {link}',
  'toPay.confirmUndo': 'Délier ceci ? {link}',
  'toPay.undone': 'Délié.',
  'toPay.none': 'Aucune facture fournisseur n’est encore notée.',
  'toPay.failed': 'Cela n’a pas fonctionné. Réessayez.',
  'toPay.error.over-payment': 'C’est plus que ce qui reste de ce paiement.',
  'toPay.error.over-credit-note': 'C’est plus que ce qui reste sur la note de crédit.',
  'toPay.error.over-invoice': 'C’est plus que ce qui reste dû sur la facture.',
  'toPay.error.already-settled': 'Quelqu’un d’autre l’a lié entre-temps. Rechargez la page.',
  'toPay.error.other-company': 'Cela concerne une autre entreprise.',
  'toPay.error.future': 'Le jour ne peut pas être après aujourd’hui.',
  'interest.missing.commercial':
    'Flie ne connaît pas encore le taux pour les paiements en retard entre entreprises à partir du {day}. Saisissez le taux officiel ; toute l’entreprise l’utilisera.',
  'interest.missing.legal':
    'Flie ne connaît pas encore le taux d’intérêt légal à partir du {day}. Saisissez le taux officiel ; toute l’entreprise l’utilisera.',
  'interest.official': 'Le chercher auprès du SPF Finances',
  'interest.rate': 'Taux à partir du {day}, en % par an',
  'interest.save': 'Enregistrer le taux',
  'interest.failed': 'Cela n’a pas fonctionné. Réessayez.',
  'lateClaim.title': 'Intérêts et frais',
  'lateClaim.open': 'Calculer les intérêts et les frais',
  'lateClaim.lastDay': 'Dernier jour pour payer',
  'lateClaim.lastDayHint':
    'Cette facture n’a pas d’échéance. Sans accord, une entreprise ou une autorité publique paie dans les 30 jours de la réception de la facture, ou des travaux s’ils sont venus après. Flie ne conserve pas ce jour.',
  'lateClaim.rate': 'Intérêts prévus par vos conditions, en % par an (facultatif)',
  'lateClaim.rateHint.business': 'Laissez vide pour utiliser le taux officiel.',
  'lateClaim.rateHint.consumer':
    'Un particulier ne doit que ce que prévoient vos conditions, au plus le taux officiel entre entreprises.',
  'lateClaim.compensation':
    'Indemnité forfaitaire prévue par vos conditions, en euros (facultatif)',
  'lateClaim.compensationHint':
    'Au plus 20 € pour un solde jusqu’à 150 € ; 30 € plus 10 % de la partie entre 150 € et 500 € ; 65 € plus 5 % de la partie au-delà de 500 €, et jamais plus de 2 000 €. Flie réduit ce qui dépasse.',
  'lateClaim.fromReminder':
    'Notre entreprise est une PME et fait courir les intérêts dès le lendemain du rappel',
  'lateClaim.wrong': 'Saisissez un montant ou un pourcentage, par exemple 100 ou 8,5.',
  'lateClaim.failed': 'Les taux n’ont pas pu être chargés. Rechargez la page.',
  'lateClaim.line': 'Intérêts de {rate} % sur {amount}, du {from} au {until} inclus ({days} jours)',
  'lateClaim.line.one': 'Intérêts de {rate} % sur {amount}, le {from} (1 jour)',
  'lateClaim.costs.business': 'Montant forfaitaire pour frais de recouvrement',
  'lateClaim.costs.consumer': 'Indemnité forfaitaire selon nos conditions',
  'lateClaim.total': '{extra} en plus, {total} au total aujourd’hui',
  'lateClaim.rateLowered':
    'Les intérêts prévus par vos conditions dépassent le maximum pour un particulier. Flie a utilisé le taux officiel.',
  'lateClaim.costsLowered':
    'L’indemnité prévue par vos conditions dépasse le maximum pour ce montant. Flie a utilisé le maximum.',
  'lateClaim.check.business':
    'Vérifiez d’abord que vous avez fait ce que demande le contrat et que le client n’a pas de raison valable pour ce retard. Une indemnité prévue par vos conditions et des frais plus élevés, comme ceux d’un avocat, ne sont pas comptés ici.',
  'lateClaim.check.consumer':
    'Vous ne pouvez le demander que si vos conditions le prévoient, si elles donnent au client un droit équivalent envers vous et si le premier rappel était complet. En cas de doute, demandez à votre conseiller.',
  'lateClaim.check.authority':
    'Pour les marchés publics, le délai de vérification de votre déclaration précède le délai de paiement. Le dernier jour pour payer peut donc être plus tardif que sur la facture.',
  'lateClaim.counted':
    'Intérêts simples, 365 jours par an, à partir du lendemain du dernier jour pour payer. Le jour d’un paiement compte encore. Un paiement réduit d’abord la facture ; l’argent retenu et les notes de crédit ne portent pas d’intérêts. La facture elle-même ne change pas et Flie n’en conserve rien.',
  'lateClaim.source':
    'Loi du 2 août 2002, art. 5 et 6 ; Code de droit économique, art. XIX.2 et XIX.4 ; taux publiés par le SPF Finances. Une lecture des textes officiels par une IA ; aucun juriste ne l’a vérifiée.',
  'lateClaim.state.unknown-customer':
    'Choisissez ci-dessus le type de client. Les règles diffèrent, Flie ne calcule donc encore rien.',
  'lateClaim.state.disputed': 'Le client conteste cette facture. Réglez d’abord cela.',
  'lateClaim.state.no-day': 'Saisissez le dernier jour pour payer.',
  'lateClaim.state.not-late': 'Rien n’a été payé en retard ; il n’y a donc ni intérêts ni frais.',
  'lateClaim.state.no-reminder':
    'Envoyez après l’échéance un premier rappel gratuit et notez-le ci-dessus. Ce n’est qu’après son délai que vous pouvez demander des intérêts ou des frais à un particulier.',
  'lateClaim.state.term-runs':
    'Le délai du premier rappel court jusqu’au {day} inclus. D’ici là, vous ne pouvez demander ni intérêts ni frais.',
  'lateClaim.state.no-terms':
    'Saisissez ce que vos conditions prévoient en cas de retard. Si elles n’en disent rien, demandez à votre conseiller ce que vous pouvez réclamer.',
  'lateClaim.letter': 'Texte de la lettre',
  'lateClaim.doc.subject': 'Paiement tardif de la facture {number}',
  'lateClaim.doc.open':
    'La facture {number} devait être payée au plus tard le {day}. Il reste {amount} à payer.',
  'lateClaim.doc.late':
    'La facture {number} devait être payée au plus tard le {day}. Elle a été payée après ce jour.',
  'lateClaim.doc.reminded':
    'Nous vous avons envoyé un premier rappel le {day}, et son délai est écoulé.',
  'lateClaim.doc.basis.business':
    'Nous demandons donc des intérêts et un montant forfaitaire pour frais de recouvrement (loi du 2 août 2002, art. 5 et 6).',
  'lateClaim.doc.basis.consumer':
    'Nous demandons donc ce que nos conditions prévoient en cas de retard, dans les limites de l’art. XIX.4 du Code de droit économique.',
  'lateClaim.doc.total': 'À payer le {day} : {amount}',
  'lateClaim.doc.runs': 'Les intérêts continuent jusqu’au jour de votre paiement.',
  'held.interest': '{amount} d’intérêts à {rate} %, du {from} au {until} inclus',
  'held.doc.interest':
    'Les quinze jours sont écoulés. Jusqu’au {day} inclus, {amount} d’intérêts au taux légal sont aussi dus, et ils continuent jusqu’à la libération.',
  'bankFile.title': 'Paiements d’un fichier bancaire',
  'bankFile.hint':
    'Ouvrez le fichier d’extraits de votre banque et voyez à quelle facture correspond chaque paiement.',
  'bankFile.choose': 'Fichier d’extraits de votre banque',
  'bankFile.chooseHint':
    'Un fichier CODA ou un fichier camt.053 (XML). Votre banque en ligne peut en créer un, ou demandez-le à votre banque. Un fichier CSV convient aussi, si vous vérifiez les colonnes.',
  'bankFile.private':
    'Le fichier reste sur cet appareil et disparaît quand vous quittez la page. Flie ne montre et ne conserve aucun numéro de compte. Seul un paiement que vous notez est conservé, avec son jour et son montant.',
  'bankFile.payments': 'Argent reçu',
  'bankFile.found': 'Paiements dans le fichier : {count}. Entièrement notés : {done}.',
  'bankFile.skipped':
    'Laissés de côté, car la banque ne les avait pas encore comptabilisés ou annulait un paiement : {count}.',
  'bankFile.none': 'Selon ce fichier, aucun argent n’a été reçu.',
  'bankFile.noName': 'sans nom',
  'bankFile.noText': 'Sans communication',
  'bankFile.invoice': 'Pour la facture',
  'bankFile.pick': 'Pas pour une facture, ou choisissez-en une',
  'bankFile.option': '{number} · {name} · {amount} à payer',
  'bankFile.match.number': 'La communication mentionne cette facture.',
  'bankFile.match.amount-and-name': 'Même montant et même nom. Vérifiez.',
  'bankFile.match.amount': 'Seul le montant est le même. Vérifiez.',
  'bankFile.match.name': 'Seul le nom est le même. Vérifiez.',
  'bankFile.amount': 'Montant pour cette facture, en euros',
  'bankFile.rest': '{amount} de ce paiement ne sont pas encore notés.',
  'bankFile.record': 'Noter',
  'bankFile.recordNamed': 'Noter le paiement {payment}',
  'bankFile.recorded': '{amount} notés sur {number}',
  'bankFile.typed': 'Quelqu’un a peut-être déjà saisi ce paiement : voir {number}.',
  'bankFile.reused': 'Quelqu’un a noté ce paiement entre-temps. La liste est de nouveau à jour.',
  'bankFile.problem.not-a-statement':
    'Ce n’est pas un fichier CODA, camt.053 ou CSV avec des noms de colonnes. Demandez l’un d’eux à votre banque.',
  'bankFile.problem.damaged':
    'Le fichier est incomplet ou ses totaux sont faux. Téléchargez-le à nouveau auprès de votre banque.',
  'bankFile.problem.not-euro': 'Le compte de ce fichier n’est pas en euros.',
  'bankFile.problem.too-large': 'Le fichier dépasse 10 Mo. Téléchargez une période plus courte.',
  'bankCsv.title': 'Quelle colonne contient quoi ?',
  'bankCsv.hint':
    'Chaque banque fait son fichier CSV à sa manière. Flie a choisi les colonnes d’après leur nom. Vérifiez-les avec les paiements ci-dessous.',
  'bankCsv.column.day': 'Jour',
  'bankCsv.column.amount': 'Montant reçu',
  'bankCsv.column.payer': 'Nom du payeur',
  'bankCsv.column.text': 'Communication',
  'bankCsv.column.moreText': 'Deuxième communication',
  'bankCsv.column.currency': 'Devise',
  'bankCsv.column.status': 'Statut',
  'bankCsv.noColumn': 'Pas dans le fichier',
  'bankCsv.nameless': 'Colonne {number}',
  'bankCsv.preview': 'Paiements reçus avec ces colonnes : {count}. Les premiers :',
  'bankCsv.unsigned':
    'Cette colonne n’a aucun montant négatif. Si elle contient aussi de l’argent sorti, ne continuez pas : choisissez la colonne avec uniquement l’argent reçu, ou utilisez un fichier CODA ou camt.053.',
  'bankCsv.noCurrency': 'Sans colonne pour la devise, Flie lit chaque montant en euros.',
  'bankCsv.confirm': 'Les colonnes sont correctes',
  'bankCsv.problem.columns': 'Choisissez les colonnes avec le jour et le montant.',
  'bankCsv.problem.csv-day':
    'Flie ne peut pas lire « {value} » comme un jour. Choisissez une autre colonne.',
  'bankCsv.problem.csv-amount':
    'Flie ne sait pas quel montant est « {value} ». Choisissez une autre colonne, ou utilisez un fichier CODA ou camt.053.',
  'paymentFile.title': 'Fichier de paiement pour la banque',
  'paymentFile.hint':
    'Cochez les factures à payer et créez un seul fichier avec tous les virements.',
  'paymentFile.never':
    'Flie ne paie rien et n’envoie rien. Vous chargez le fichier auprès de votre banque, vous le vérifiez et vous le signez. Flie ne dit pas qu’un paiement est permis.',
  'paymentFile.from': 'Payé depuis',
  'paymentFile.payerName': 'Nom de votre compte',
  'paymentFile.payerIban': 'Votre numéro de compte (IBAN)',
  'paymentFile.payOn': 'Payer le',
  'paymentFile.invoices': 'Factures',
  'paymentFile.read': 'Lire les numéros de compte dans les fichiers de facture des fournisseurs',
  'paymentFile.readHint':
    'Les fichiers XML reçus, par exemple via Peppol. Ils restent sur cet appareil. Vous pouvez aussi saisir les numéros.',
  'paymentFile.readDone': 'Numéros de compte lus dans {found} fichiers sur {count}.',
  'paymentFile.fraud':
    'Flie ne conserve aucun numéro de compte. Un numéro est nouveau ou a changé ? Appelez le fournisseur à un numéro que vous connaissez déjà. Des escrocs envoient des factures avec leur propre compte.',
  'paymentFile.iban': 'Numéro de compte du fournisseur (IBAN)',
  'paymentFile.amount': 'Montant en euros',
  'paymentFile.withhold':
    'Le dernier contrôle signalait une obligation de retenue. Saisissez seulement ce qui va au fournisseur ; vous versez le reste vous-même à l’ONSS ou au fisc.',
  'paymentFile.message': 'Communication',
  'paymentFile.messageHint':
    'Une communication structurée comme +++090/9337/55493+++, ou le numéro de la facture.',
  'paymentFile.problem.name': 'Le fournisseur n’a pas de nom lisible par la banque.',
  'paymentFile.problem.iban': 'Ce numéro de compte est incomplet ou incorrect.',
  'paymentFile.problem.amount': 'Saisissez un montant supérieur à zéro et au plus le solde ouvert.',
  'paymentFile.problem.message':
    'Saisissez une communication. Une communication structurée doit être exactement celle de la facture.',
  'paymentFile.none': 'Aucune facture fournisseur à payer.',
  'paymentFile.total': 'Factures : {count}, total {amount}',
  'paymentFile.make': 'Créer le fichier',
  'paymentFile.after':
    'Le fichier va dans vos téléchargements et contient des numéros de compte : supprimez-le dès que la banque l’a reçu. Quand la banque a payé, notez le paiement comme d’habitude. D’ici là, les factures restent ouvertes.',
  'paymentFile.made':
    'Fichier créé avec {count} virements. Chargez-le auprès de votre banque et signez-le là-bas.',
  'paymentFile.failed': 'Le fichier n’a pas été créé. Vérifiez votre connexion et réessayez.',
  'paymentFile.filed': 'Déjà dans un fichier de paiement pour le {day} : {amount}',
  'paymentFile.forget': 'Ce fichier n’a pas été utilisé',
  'paymentFile.confirmForget':
    'Personne n’a remis ce fichier à la banque ? Flie l’oublie alors pour toutes les factures qu’il contient.',
  'paymentFile.forgotten': 'Oublié. Les factures peuvent aller dans un nouveau fichier.',
  'paymentFile.confirmTwice':
    'Déjà dans un fichier précédent : {numbers}. Si la banque a ce fichier, vous payez deux fois. Créer quand même un nouveau fichier ?',
  'bankruptcy.title': 'Faillite d’un client ou d’un sous-traitant',
  'bankruptcy.hint': 'Ce qui reste dû et le dernier jour pour déclarer votre créance.',
  'bankruptcy.off':
    'Cette entreprise ne tient pas de dossiers de faillite dans Flie. Un administrateur peut l’activer dans',
  'bankruptcy.never':
    'Flie ne déclare pas votre créance. Vous le faites vous-même dans le registre du tribunal. Interrogez votre avocat sur les privilèges, la compensation et l’arrêt des travaux.',
  'bankruptcy.list': 'Dossiers',
  'bankruptcy.none': 'Aucun dossier.',
  'bankruptcy.kept': 'Un dossier disparaît {years} ans après sa clôture. Un dossier ouvert reste.',
  'bankruptcy.add': 'Commencer un dossier',
  'bankruptcy.change': 'Modifier le dossier',
  'bankruptcy.partyKind': 'Qui est en faillite ?',
  'bankruptcy.party.customer': 'Client',
  'bankruptcy.party.subcontractor': 'Sous-traitant',
  'bankruptcy.partyName': 'Nom',
  'bankruptcy.companyNumber': 'Numéro d’entreprise',
  'bankruptcy.judgmentOn': 'Jour du jugement',
  'bankruptcy.claimBy': 'Déclaration au plus tard le',
  'bankruptcy.claimByHint': 'Reprenez le dernier jour du jugement. Flie ne le calcule pas.',
  'bankruptcy.enteredOn': 'Déclaration faite le',
  'bankruptcy.closedOn': 'Dossier clôturé le',
  'bankruptcy.court': 'Tribunal',
  'bankruptcy.trustee': 'Curateur et adresse',
  'bankruptcy.reference': 'Numéro de la déclaration',
  'bankruptcy.lines': 'Que reste-t-il dû ?',
  'bankruptcy.line': 'Ligne {number}',
  'bankruptcy.lineKind': 'Type',
  'bankruptcy.kind.invoice': 'Facture',
  'bankruptcy.kind.work': 'Travaux non facturés',
  'bankruptcy.kind.material': 'Matériel à nous sur le chantier',
  'bankruptcy.kind.other': 'Autre chose',
  'bankruptcy.ownGoods':
    'Ce matériel est-il encore à vous ? Une déclaration de créance ne le fait pas revenir. L’action en revendication doit être intentée avant que le curateur dépose le premier procès-verbal de vérification des créances, sinon ce droit est perdu (art. XX.194). Ce jour figure dans le jugement et peut suivre de près la déclaration. Appelez votre avocat maintenant.',
  'bankruptcy.description': 'Description',
  'bankruptcy.amount': 'Montant en euros',
  'bankruptcy.removeLine': 'Supprimer la ligne',
  'bankruptcy.removeLineNamed': 'Supprimer la ligne {number}',
  'bankruptcy.addLine': 'Ajouter une ligne',
  'bankruptcy.addInvoices': 'Ajouter les factures de ce client ({count})',
  'bankruptcy.invoicesOpen': 'Avec ce qui reste dû selon Factures payées et en retard.',
  'bankruptcy.invoicesFull':
    'Avec le montant total : Flie ne suit pas ici les paiements des clients. Déduisez ce qui est déjà payé.',
  'bankruptcy.invoiceLine': 'Facture {number}',
  'bankruptcy.addRemarks':
    'Ajouter les plaintes ouvertes sur le travail de ce sous-traitant ({count})',
  'bankruptcy.addRemarksHint':
    'Elles sont ajoutées sans montant : indiquez ce que la réparation vous coûte, ou laissez vide.',
  'bankruptcy.remarkLine': 'plainte du {day} : {text}',
  'bankruptcy.remarks.subcontractor':
    'Plaintes ouvertes sur le travail de ce sous-traitant : {count}. Modifiez le dossier pour les ajouter.',
  'bankruptcy.remarks.customer':
    'Plaintes ouvertes sur les projets de ce client : {count}. Elles ne sont pas dans la déclaration. Signalez-les à votre avocat.',
  'bankruptcy.save': 'Enregistrer',
  'bankruptcy.saved': 'Enregistré.',
  'bankruptcy.edit': 'Modifier',
  'bankruptcy.remove': 'Supprimer',
  'bankruptcy.confirmRemove': 'Supprimer le dossier de {name} ?',
  'bankruptcy.removed': 'Supprimé.',
  'bankruptcy.paper': 'Aperçu pour la déclaration',
  'bankruptcy.state.closed': 'Clôturé le {day}',
  'bankruptcy.state.entered': 'Déclaration faite le {day}',
  'bankruptcy.state.no-day': 'Dernier jour à compléter',
  'bankruptcy.state.open': 'À déclarer au plus tard le {day}',
  'bankruptcy.state.passed': 'Le dernier jour était le {day}',
  'bankruptcy.judged': 'jugement du {day}',
  'bankruptcy.total': 'Total {amount}',
  'bankruptcy.totalWithout': 'Total {amount}, lignes sans montant : {count}',
  'bankruptcy.noAmount': 'pas encore de montant',
  'bankruptcy.late':
    'Une déclaration tardive ne donne droit qu’à ce qui n’est pas encore réparti, à vos frais. Ce droit prend fin dès que les créanciers sont convoqués à l’assemblée de clôture, et en règle générale au plus tard un an après le jugement, vers le {day}. Appelez votre avocat maintenant.',
  'bankruptcy.lateOver':
    'En règle générale, le droit à une déclaration tardive prend fin un an après le jugement. C’était vers le {day}. Il existe quelques exceptions, par exemple si un autre tribunal a statué sur votre créance. Appelez votre avocat.',
  'bankruptcy.source':
    'Code de droit économique, art. XX.155, § 1er, XX.156, XX.165, alinéas 2 à 4, et XX.194. Non relu par un spécialiste.',
  'bankruptcy.vat':
    'Vous pouvez parfois récupérer la TVA d’une facture que votre client ne paiera plus. En cas de faillite, ce droit naît le jour du jugement (arrêté royal n° 4, art. 3). Demandez à votre comptable ce qu’il faut faire.',
  'bankruptcy.doc.title': 'Créance dans la faillite de {name}',
  'bankruptcy.doc.creditor': 'Créancier',
  'bankruptcy.doc.ownNumber': 'Numéro d’entreprise du créancier',
  'bankruptcy.doc.partyNumber': 'Numéro d’entreprise du failli',
  'bankruptcy.doc.toComplete': '[à compléter]',
  'bankruptcy.doc.attach':
    'À joindre à la déclaration : les factures, la commande ou le devis, et la preuve des travaux et livraisons.',
  'bankruptcy.doc.state':
    'Indiquez aussi dans la déclaration votre siège ou domicile, et tout privilège, hypothèque ou sûreté. Sans ces données, le curateur peut rejeter la créance ou la traiter comme ordinaire (art. XX.156). Si un particulier s’est porté garant, indiquez son nom et son adresse dans la déclaration ou dans les trois mois du jugement, sinon il est libéré.',
  'bankruptcy.failed': 'Cela n’a pas fonctionné. Vérifiez les champs et réessayez.',
  'bankruptcy.error.switched-off':
    'Les dossiers de faillite sont désactivés dans les choix de l’entreprise.',
  'bankruptcy.error.stale-version':
    'Quelqu’un d’autre a modifié ce dossier entre-temps. Il est rechargé.',
  'bankruptcy.error.too-many-records': 'Il y a 500 dossiers, le nombre maximal.',
  'bankruptcy.error.not-after-today': 'Ce jour ne peut pas être après aujourd’hui.',
  'bankruptcy.error.before-judgment': 'Un jour précède le jugement.',
  'bankruptcy.error.company-number': 'Ce numéro d’entreprise n’est pas correct.',
  // After handover (BC64, BC65, BC68, BC76).
  'paper.print': 'Imprimer',
  'records.error.off':
    'L’entreprise ne tient pas ceci dans Flie. Un administrateur peut l’activer sous Paramètres, Choix de l’entreprise.',
  'records.error.full': 'La liste est pleine. Supprimez d’abord un ancien élément.',
  'records.error.future': 'Ce jour ne peut pas être dans le futur.',
  'records.error.order': 'Les jours ne sont pas dans le bon ordre.',
  'records.error.required': 'Il manque quelque chose. Vérifiez le formulaire.',
  'records.unknown': 'Inconnu',
  'records.remove': 'Supprimer',
  'records.saved': 'Enregistré.',
  'records.removed': 'Supprimé.',
  'certificates.endsOn': 'Dernier jour de la garantie',
  'acceptance.title': 'Réception et délais de garantie',
  'acceptance.hint':
    'Notez quand les travaux ont été réceptionnés. Flie calcule ce qui en découle, à titre de conseil, et ne décide rien.',
  'acceptance.dates': 'Dates',
  'acceptance.public':
    'C’est un marché public : ses réceptions sont notées avec le marché public et affichées ici.',
  'acceptance.takeOver': 'Reprendre les dates de la liste de la loi Breyne',
  'acceptance.contractOn': 'Jour de la signature du contrat',
  'acceptance.contractHint':
    'Les contrats conclus dès le 1er septembre 2027 suivent le nouveau Code civil.',
  'acceptance.count': 'Réceptions prévues au contrat',
  'acceptance.count.one': 'Une seule réception',
  'acceptance.count.two': 'Provisoire et définitive',
  'acceptance.provisional': 'Réception provisoire',
  'acceptance.final': 'Réception définitive',
  'acceptance.single': 'Réception',
  'acceptance.reserved': 'Y avait-il des réserves ?',
  'acceptance.reserved.no': 'Non, acceptée sans réserve',
  'acceptance.reserved.yes': 'Oui, acceptée avec réserves',
  'acceptance.reservations': 'Réserves',
  'acceptance.reservationsHint': 'Décrivez les travaux, pas les personnes.',
  'acceptance.guarantee': 'Fin de la garantie du contrat',
  'acceptance.guaranteeHint': 'Reprenez-la du contrat. Flie ne la devine pas.',
  'acceptance.follows': 'Ce qui en découle',
  'acceptance.law':
    'Sources : ancien Code civil, art. 1792 et 2270 ; Code civil, art. 7.4.56 et 7.4.57, pour les contrats conclus dès le 1er septembre 2027 ; pour les marchés publics, l’arrêté royal du 14 janvier 2013, art. 84 ; loi Breyne, art. 9. Conseil non vérifié par un spécialiste.',
  'acceptance.paper': 'Procès-verbal de réception',
  'acceptance.paperHint':
    'Imprimez-le, complétez-le sur chantier et signez-le avec le client. Il reprend les réserves ouvertes du projet.',
  'acceptance.paperKind': 'Type de réception',
  'acceptance.until': 'jusqu’au {date}',
  'acceptance.state.ended': 'Terminée',
  'acceptance.state.soon': 'Se termine bientôt',
  'acceptance.tenYears': 'Responsabilité décennale pour la stabilité',
  'acceptance.breyne': 'Réception définitive selon la loi Breyne',
  'acceptance.breyneFrom': 'Pas avant le {date} : un an après la provisoire',
  'acceptance.warranty': 'Garantie : {name}',
  'acceptance.ten.noDay': 'Notez une réception pour voir jusqu’à quand.',
  'acceptance.ten.contract': 'Notez le jour du contrat : il détermine la loi applicable.',
  'acceptance.ten.notYet': 'Court dès la réception définitive, qui n’est pas notée.',
  'acceptance.ten.old':
    'Jusqu’au {until}, compté depuis {from} le {start}. L’ancien Code civil ne dit pas depuis quelle réception : demandez à votre conseiller.',
  'acceptance.ten.new':
    'Défauts qui apparaissent jusqu’au {until}, compté depuis {from} le {start}. Une action est possible jusqu’au {claim}.',
  'acceptance.ten.public':
    'Jusqu’au {until}, à compter de la réception provisoire du {start}, si l’arrêté royal du 14 janvier 2013 s’applique (art. 84, § 2) et si vos documents du marché ne prévoient rien d’autre.',
  'acceptance.ten.publicNew':
    'Le nouveau Code civil compte à partir de la réception définitive, l’arrêté royal à partir de la réception provisoire. Demandez à votre conseiller quel jour compte.',
  'acceptance.ten.from.provisional': 'la réception provisoire',
  'acceptance.ten.from.final': 'la réception définitive',
  'acceptance.ten.from.single': 'la réception',
  'acceptance.confirmRemove': 'Supprimer les dates notées de ce projet ?',
  'acceptance.doc.provisional': 'Procès-verbal de réception provisoire',
  'acceptance.doc.final': 'Procès-verbal de réception définitive',
  'acceptance.doc.single': 'Procès-verbal de réception',
  'acceptance.doc.contractor': 'Entrepreneur : {name}',
  'acceptance.doc.client': 'Maître de l’ouvrage : {name}',
  'acceptance.doc.works': 'Travaux : {name}',
  'acceptance.doc.contract': 'Contrat du : {date}',
  'acceptance.doc.visit': 'Les parties ont visité ensemble les travaux le {date}.',
  'acceptance.doc.without': 'Le maître de l’ouvrage accepte les travaux sans réserve.',
  'acceptance.doc.with': 'Le maître de l’ouvrage accepte les travaux avec les réserves suivantes :',
  'acceptance.doc.refused': 'Le maître de l’ouvrage refuse la réception, parce que : {reason}',
  'acceptance.doc.repairBy': 'L’entrepreneur lève les réserves pour le : {date}',
  'acceptance.doc.signClient': 'Signature du maître de l’ouvrage',
  'acceptance.doc.signContractor': 'Signature de l’entrepreneur',
  'acceptanceRecords.title': 'Procès-verbaux de réception',
  'acceptanceRecords.hint':
    'Pour l’ensemble des travaux, ou par phase ou bâtiment. Un procès-verbal ne change plus ensuite ; supprimez celui qui est erroné et faites-en un autre. Flie ne lui donne aucun effet juridique.',
  'acceptanceRecords.none': 'Aucun procès-verbal pour l’instant.',
  'acceptanceRecords.whole': 'L’ensemble des travaux',
  'acceptanceRecords.record': 'Procès-verbal de réception conservé',
  'acceptanceRecords.open': 'Afficher le procès-verbal',
  'acceptanceRecords.use': 'Reprendre ce jour ci-dessus',
  'acceptanceRecords.outcome': 'Résultat',
  'acceptanceRecords.outcome.without': 'Acceptée',
  'acceptanceRecords.outcome.with': 'Acceptée avec réserves',
  'acceptanceRecords.outcome.refused': 'Refusée',
  'acceptanceRecords.says.without': 'Le client accepte les travaux sans réserve.',
  'acceptanceRecords.says.with': 'Le client accepte les travaux avec ces réserves :',
  'acceptanceRecords.says.refused': 'Le client refuse la réception, parce que :',
  'acceptanceRecords.paper': 'signé sur papier, tel que noté par le bureau',
  'acceptanceRecords.screen': 'signé à l’écran',
  'acceptanceRecords.signedAt': 'Signé le {time}.',
  'acceptanceRecords.digest': 'Code de contrôle : {digest}',
  'acceptanceRecords.day': 'Jour de la visite commune : {date}',
  'acceptanceRecords.visit': 'Jour de la visite commune',
  'acceptanceRecords.new': 'Faire un procès-verbal',
  'acceptanceRecords.part': 'Phase ou bâtiment',
  'acceptanceRecords.partHint': 'Laissez vide pour l’ensemble des travaux.',
  'acceptanceRecords.reason': 'Motif du refus',
  'acceptanceRecords.snags': 'Réserves ouvertes à mentionner',
  'acceptanceRecords.toSign': 'Signer sur cet écran',
  'acceptanceRecords.fromPaper': 'Enregistrer : signé sur papier',
  'acceptanceRecords.noKey':
    'Signer à l’écran exige la clé qui chiffre les données personnelles. L’administrateur de l’installation la configure.',
  'acceptanceRecords.check': 'Lisez ceci ensemble, puis signez',
  'acceptanceRecords.name': 'Nom',
  'acceptanceRecords.privacy':
    'L’entreprise conserve les deux noms et signatures, chiffrés, avec ce projet, comme preuve de la réception. Un administrateur peut les supprimer.',
  'acceptanceRecords.missing': 'Les deux noms et les deux signatures sont nécessaires.',
  'acceptanceRecords.back': 'Retour au formulaire',
  'acceptanceRecords.confirmRemove':
    'Supprimer ce procès-verbal avec ses signatures ? C’est irréversible.',
  'afterSales.title': 'Plaintes et réparations',
  'afterSales.hint': 'Ce que les clients signalent après la réception, la suite et pour quand.',
  'afterSales.off': 'L’entreprise ne tient pas les plaintes et réparations dans Flie.',
  'afterSales.list': 'Signalements',
  'afterSales.show': 'Afficher',
  'afterSales.show.open': 'Ouverts',
  'afterSales.show.closed': 'Clôturés',
  'afterSales.show.all': 'Tous',
  'afterSales.late': 'En retard',
  'afterSales.none': 'Rien à afficher.',
  'afterSales.kept':
    'Un signalement clôturé est supprimé après {years} ans, avec ses photos. Un signalement ouvert reste.',
  'afterSales.add': 'Noter un signalement',
  'afterSales.reported': 'signalé le {date}',
  'afterSales.repeat': 'Signalé à nouveau',
  'afterSales.site': 'Chantier',
  'afterSales.site.none': 'Pas dans Flie : saisissez l’adresse',
  'afterSales.site.archived': '{name} (archivé)',
  'afterSales.place': 'Adresse des travaux',
  'afterSales.reportedOn': 'Signalé le',
  'afterSales.reportedBy': 'Signalé par',
  'afterSales.description': 'Le problème',
  'afterSales.descriptionHint': 'Décrivez les travaux, pas les personnes.',
  'afterSales.basis': 'Qui paie',
  'afterSales.basisHint': 'Votre décision : Flie ne dit pas si une garantie s’applique.',
  'afterSales.basis.undecided': 'Pas encore décidé',
  'afterSales.basis.guarantee': 'Sous garantie',
  'afterSales.basis.paid': 'Le client paie',
  'afterSales.state': 'Statut',
  'afterSales.state.new': 'Nouveau',
  'afterSales.state.planned': 'Planifié',
  'afterSales.state.waiting': 'En attente de quelqu’un',
  'afterSales.state.done': 'Résolu',
  'afterSales.state.refused': 'Refusé',
  'afterSales.closedOn': 'Clôturé le',
  'afterSales.nextStep': 'Prochaine étape',
  'afterSales.nextBy': 'Prochaine étape pour le',
  'afterSales.refusal': 'Motif du refus',
  'afterSales.repeatOf': 'Le même défaut que',
  'afterSales.repeat.none': 'Un premier signalement',
  'afterSales.employer': 'Sous-traitant concerné',
  'afterSales.employer.none': 'Aucun',
  'afterSales.supplier': 'Fournisseur concerné',
  'afterSales.supplierReference': 'Numéro de dossier chez le fournisseur',
  'afterSales.gone': 'Ce signalement n’existe plus.',
  'afterSales.guarantee': 'Garantie',
  'afterSales.guaranteeHint':
    'Ce sont les jours notés pour le projet. L’application d’une garantie dépend du défaut et du contrat : en cas de doute, demandez à votre conseiller.',
  'afterSales.fact.contract-within': 'Signalé avant la fin de la garantie du contrat ({date}).',
  'afterSales.fact.contract-after': 'Signalé après la fin de la garantie du contrat ({date}).',
  'afterSales.fact.ten-within':
    'Signalé dans les dix ans de la dernière réception notée ({date}). Cela compte pour les défauts qui menacent la stabilité.',
  'afterSales.fact.ten-after':
    'Signalé plus de dix ans après la dernière réception notée ({date}).',
  'afterSales.fact.nothing': 'Aucune réception ni date de garantie n’est notée pour ces travaux.',
  'afterSales.repeats': 'Signalements du même défaut',
  'afterSales.facts': 'Données',
  'afterSales.photos': 'Photos',
  'afterSales.photosHint': '{count} au maximum. Montrez le défaut, pas les personnes.',
  'afterSales.photoAlt': 'Photo {number}',
  'afterSales.confirmPhoto': 'Supprimer cette photo ?',
  'afterSales.repair': 'Réparation',
  'afterSales.repairNoSite':
    'Choisissez un chantier ci-dessus pour planifier la réparation dans Flie.',
  'afterSales.archived': 'Ce chantier est archivé. Restaurez-le pour y planifier du travail.',
  'afterSales.restore': 'Restaurer le chantier',
  'afterSales.confirmRestore':
    'Restaurer ce chantier ? Des travailleurs pourront à nouveau y être planifiés.',
  'afterSales.error.archived': 'Le chantier ou le projet est archivé. Restaurez-le d’abord.',
  'afterSales.make': 'Créer à partir de ce signalement',
  'afterSales.make.visit': 'Une visite chez le client',
  'afterSales.make.order': 'Un bon de travail',
  'afterSales.make.snag': 'Une réserve',
  'afterSales.makeOn': 'Jour',
  'afterSales.makeIt': 'Créer',
  'afterSales.made.visit': 'Une visite est planifiée. Voir la page du chantier.',
  'afterSales.made.order': 'Un bon de travail existe. Voir la page du chantier.',
  'afterSales.made.snag': 'Une réserve est notée. Voir la page du chantier.',
  'afterSales.workTitle': 'Réparation : {text}',
  'afterSales.snagPlace': 'Signalé après réception',
  'afterSales.papers': 'Documents',
  'afterSales.paper': 'Document',
  'afterSales.paper.receipt': 'Accusé de réception pour le client',
  'afterSales.paper.report': 'Rapport de visite à signer',
  'afterSales.paper.letter': 'Lettre au sous-traitant ou au fournisseur',
  'afterSales.removeTitle': 'Supprimer ce signalement',
  'afterSales.removeHint':
    'Ses photos sont aussi supprimées. Une visite, un bon de travail ou une réserve créés à partir de lui restent.',
  'afterSales.confirmRemove': 'Supprimer ce signalement et ses photos ?',
  'afterSales.doc.to': 'À : {name}',
  'afterSales.doc.customer': 'Client : {name}',
  'afterSales.doc.place': 'Lieu : {place}',
  'afterSales.doc.reported': 'Signalé le : {date}',
  'afterSales.doc.reference': 'Votre référence : {reference}',
  'afterSales.doc.received':
    'Nous avons bien reçu votre signalement. Cet accusé ne dit pas qui est responsable ni qui paie.',
  'afterSales.doc.next': 'Prochaine étape : {step}, pour le {date}.',
  'afterSales.doc.found': 'Constaté sur place : {text}',
  'afterSales.doc.done': 'Travaux effectués : {text}',
  'afterSales.doc.left': 'Reste à faire : {text}',
  'afterSales.doc.signCustomer': 'Signature du client',
  'afterSales.doc.signCompany': 'Signature de l’entreprise',
  'afterSales.doc.passOn':
    'Le client nous a signalé ce défaut. Il concerne votre travail ou votre produit. Merci de l’examiner et de nous dire pour le {date} ce que vous ferez. Nous réservons tous nos droits.',
  'held.title': 'Retenues et garanties',
  'held.hint':
    'Ce que d’autres retiennent de votre entreprise, ce que vous retenez de sous-traitants, et quand le redemander.',
  'held.list': 'Montants',
  'held.project': 'Projet',
  'held.project.all': 'Tous les projets',
  'held.project.choose': 'Choisissez un projet',
  'held.side': 'À qui est l’argent',
  'held.side.ours': 'Retenu à notre entreprise',
  'held.side.theirs': 'Retenu à un sous-traitant',
  'held.sum': 'Encore retenu : {amount}',
  'held.none': 'Rien de noté.',
  'held.publicHint':
    'Le cautionnement d’un marché public reste avec le marché public, sur la carte du projet.',
  'held.add': 'Noter un montant',
  'held.party': 'Autre partie',
  'held.partyHint': 'Qui retient l’argent, ou à qui vous le retenez.',
  'held.form': 'Forme',
  'held.form.money': 'Retenue sur paiement',
  'held.form.bank-guarantee': 'Garantie bancaire',
  'held.form.insurance': 'Assurance-caution',
  'held.form.deposit': 'Somme déposée',
  'held.amount': 'Montant en euros',
  'held.amountWrong': 'Saisissez un montant comme 1250,50.',
  'held.invoice': 'Retenu sur la facture',
  'held.invoiceHint':
    'La facture émise qui n’est pas payée en entier. Flie laisse alors ce montant hors du rappel.',
  'held.invoice.none': 'Aucune facture',
  'held.fromInvoice': 'Retenu sur la facture {number}',
  'held.rule': 'Quand il est libéré',
  'held.rule.contract': 'Comme le contrat le prévoit',
  'held.rule.breyne': 'Loi Breyne : la moitié à chaque réception',
  'held.ruleHint':
    'Pour un entrepreneur qui répond aux exigences de l’agréation pour ces travaux et qui construit ou vend un logement à un particulier (loi Breyne, art. 12). Sinon, une garantie d’achèvement s’applique.',
  'held.condition': 'Condition du contrat',
  'held.conditionHint': 'Par exemple : la moitié à la réception provisoire.',
  'held.conditionIs': 'Condition : {text}',
  'held.reference': 'Référence',
  'held.heldOn': 'Retenu depuis',
  'held.endsOn': 'Fin de la garantie',
  'held.endsOnHint': 'Seulement si le document indique un dernier jour.',
  'held.ends': 'Se termine le {date}',
  'held.left': 'Encore retenu : {left} sur {total}',
  'held.canAsk': 'Vous pouvez demander {amount} ({part}, notée le {date}).',
  'held.breyneHint':
    'AR du 21 octobre 1971, art. 3 : l’acquéreur libère chaque moitié dans les quinze jours de la demande. Ensuite, des intérêts sont dus ; le taux légal compte, et Flie les montre sous chaque demande en retard. Non vérifié par un spécialiste.',
  'held.releases': 'Demandes de libération',
  'held.releases.none': 'Aucune demande notée.',
  'held.part': 'Pour',
  'held.part.provisional': 'réception provisoire',
  'held.part.final': 'réception définitive',
  'held.part.other': 'une autre raison',
  'held.askedOn': 'Demandé le',
  'held.asked': 'demandé le {date}',
  'held.released': 'libéré le {date}',
  'held.releaseBy': 'attendu pour le {date}',
  'held.late': 'Les quinze jours ont pris fin le {date} sans libération.',
  'held.addRelease': 'Noter la demande',
  'held.releasedToday': 'Libéré aujourd’hui',
  'held.confirmRelease': 'Supprimer cette demande ?',
  'held.letter': 'Demande de libération de la garantie',
  'held.letterHint':
    'Imprimez-la, vérifiez-la et envoyez-la vous-même. Notez ci-dessus le jour de l’envoi.',
  'held.change': 'Modifier les données',
  'held.remove': 'Supprimer ce montant',
  'held.confirmRemove': 'Supprimer ce montant et ses demandes ?',
  'held.error.above': 'Les demandes dépassent ensemble le montant retenu.',
  'held.error.below': 'Le montant ne peut pas être inférieur à ce qui a déjà été demandé.',
  'held.doc.to': 'À : {name}',
  'held.doc.works': 'Travaux : {name}',
  'held.doc.reference': 'Référence : {reference}',
  'held.doc.invoice': 'Facture : {number}',
  'held.doc.ask': 'Nous vous demandons de libérer {amount} de la garantie.',
  'held.doc.ask.provisional':
    'La réception provisoire a eu lieu le {date}. Nous vous demandons de libérer {amount} de la garantie.',
  'held.doc.ask.final':
    'La réception définitive a eu lieu le {date}. Nous vous demandons de libérer {amount} de la garantie.',
  'held.doc.breyne':
    'Selon l’article 3 de l’arrêté royal du 21 octobre 1971, vous donnez cette mainlevée à la Caisse des Dépôts et Consignations dans les quinze jours de cette demande.',
  'held.doc.contract': 'Le contrat prévoit : {text}',
  'contracts.title': 'Contrats d’entretien',
  'contracts.hint':
    'Quel contrat se renouvelle de lui-même, et pour quand prévenir le client. Flie n’envoie et ne renouvelle rien.',
  'contracts.list': 'Contrats',
  'contracts.none': 'Aucun contrat noté.',
  'contracts.add': 'Noter un contrat',
  'contracts.site': 'Chantier',
  'contracts.site.choose': 'Choisissez un chantier',
  'contracts.label': 'Objet',
  'contracts.labelHint': 'Par exemple : entretien annuel de la chaudière.',
  'contracts.reference': 'Numéro du contrat',
  'contracts.customer': 'Client',
  'contracts.kind': 'Type de client',
  'contracts.kindHint':
    'Les règles de rappel et de préavis de l’art. VI.91 (Code de droit économique) protègent les consommateurs. Entre entreprises, une clause de reconduction tacite sans préavis raisonnable est présumée abusive (art. VI.91/5, 2°). Pour une association de copropriétaires, demandez à votre conseiller quelles règles s’appliquent.',
  'contracts.kind.consumer': 'Consommateur',
  'contracts.kind.business': 'Entreprise',
  'contracts.startsOn': 'Commence le',
  'contracts.endsOn': 'Se termine le',
  'contracts.endsOnHint': 'Vide pour un contrat sans date de fin.',
  'contracts.renewal': 'Se renouvelle de lui-même pour ce nombre de mois',
  'contracts.renewalHint': 'Vide s’il ne se renouvelle pas de lui-même.',
  'contracts.objectBy': 'Dernier jour où le client peut s’opposer au renouvellement',
  'contracts.objectByHint': 'Reprenez-le du contrat. Flie ne le devine pas.',
  'contracts.remindedOn': 'Client prévenu le',
  'contracts.notice': 'Préavis après un renouvellement, en mois',
  'contracts.endedOn': 'Arrêté le',
  'contracts.endedOnHint': 'Seulement si le contrat est définitivement arrêté.',
  'contracts.billingMonths': 'Facturé tous les … mois',
  'contracts.billingHint':
    'Compté depuis le début du contrat. Laissez vide si vous ne faites pas de factures ici.',
  'contracts.price': 'Prix par période, hors TVA',
  'contracts.invoices': 'Factures par période',
  'contracts.invoices.noPrice':
    'Indiquez ci-dessous la fréquence de facturation et le prix d’une période. Vous pourrez alors faire les factures ici.',
  'contracts.invoices.hint':
    'Les douze dernières périodes et la suivante. Flie fait un brouillon ; vous le vérifiez et l’émettez.',
  'contracts.invoices.noProject':
    'Une facture appartient à un projet. Placez d’abord ce chantier sous un projet.',
  'contracts.invoices.noCustomer': 'Indiquez d’abord le client.',
  'contracts.invoices.short':
    'Le contrat s’arrête avant la fin de cette période : vérifiez le prix.',
  'contracts.invoices.period': '{from} au {to} inclus',
  'contracts.invoices.draft': 'Brouillon',
  'contracts.invoices.open': 'Pas de facture',
  'contracts.invoices.make': 'Faire un brouillon',
  'contracts.invoices.makeFor': 'Faire un brouillon pour {period}',
  'contracts.invoices.prepare': 'Faire une facture',
  'contracts.invoices.taxHint': 'Une période coûte {price} hors TVA.',
  'draftInvoice.tax': 'Taux de TVA',
  'draftInvoice.chooseTax': 'Choisissez un taux de TVA',
  'draftInvoice.customer': 'Client sur la facture',
  'contracts.next.none': 'Aucune date de fin notée',
  'contracts.next.remind': 'Prévenir le client pour le {date}',
  'contracts.next.object': 'Le client peut s’opposer jusqu’au {date}',
  'contracts.next.ends': 'Se termine le {date}',
  'contracts.next.renewed': 'Terminé le {date} : notez le renouvellement ou l’arrêt',
  'contracts.next.stopped': 'Arrêté le {date}',
  'contracts.advice.unknown':
    'Notez le type de client et le dernier jour d’opposition pour voir si un rappel est nécessaire.',
  'contracts.advice.duty':
    'Prévenez ce consommateur au plus tard le {date}, sur papier ou par e-mail : quinze jours avant le dernier jour d’opposition (Code de droit économique, art. VI.91, § 1/1).',
  'contracts.advice.unclear':
    'Le devoir de prévenir un consommateur commence le 1er mai 2027. La loi ne dit pas s’il couvre déjà ce renouvellement. Prévenir pour le {date} est le choix prudent ; demandez à votre conseiller.',
  'contracts.advice.not-yet':
    'Un rappel n’est pas encore obligatoire : ce devoir commence le 1er mai 2027. Prévenir pour le {date} reste une bonne habitude.',
  'contracts.advice.dayOff': 'Ce jour tombe un week-end ou un jour férié : envoyez-le plus tôt.',
  'contracts.advice.sent': 'Prévenu le {date}.',
  'contracts.advice.sentLate': 'Prévenu le {date}, après ce jour.',
  'contracts.advice.notice':
    'Après un renouvellement, le préavis d’un consommateur est de deux mois au maximum (art. VI.91, § 2). Ce contrat demande plus.',
  'contracts.advice.clause':
    'Dans un contrat avec un consommateur, la clause de renouvellement figure en gras, dans un cadre distinct du texte, au recto de la première page (art. VI.91, § 1). Non vérifié par un spécialiste.',
  'contracts.remindedToday': 'Client prévenu aujourd’hui',
  'contracts.renewed': 'Renouvelé : nouvelle fin le {date}',
  'contracts.appliances': 'Appareils sur ce chantier',
  'contracts.appliances.none': 'Aucun appareil noté ici.',
  'contracts.papers': 'Documents sur le renouvellement',
  'contracts.papersHint':
    'Projets établis d’après les données notées. Vérifiez-les, complétez-les et envoyez-les vous-même.',
  'contracts.paper': 'Document',
  'contracts.paper.letter': 'Rappel au client',
  'contracts.paper.clause': 'Clause pour la première page',
  'contracts.doc.title': 'Votre contrat sera renouvelé',
  'contracts.doc.about': 'Contrat : {label}, numéro {reference}',
  'contracts.doc.renews':
    'Ce contrat se termine le {end}. Il est ensuite reconduit tacitement pour {months} mois, sauf si vous vous y opposez à temps.',
  'contracts.doc.object':
    'Vous pouvez vous y opposer jusqu’au {object} au plus tard, de cette manière : {how}',
  'contracts.doc.after':
    'Après le renouvellement, vous pouvez résilier le contrat à tout moment, sans indemnité, avec le préavis du contrat : {notice} mois, et jamais plus de deux.',
  'contracts.change': 'Modifier les données',
  'contracts.remove': 'Supprimer ce contrat',
  'contracts.confirmRemove': 'Supprimer ce contrat de Flie ?',
  'handoverReminder.title': 'Après la réception',
  'handoverReminder.afterSales': 'Plaintes et réparations ouvertes : {count}',
  'handoverReminder.afterSalesLate':
    'Plaintes et réparations ouvertes : {count}, dont en retard : {late}',
  'handoverReminder.guarantee': '{project} : la garantie du contrat se termine le {date}',
  'handoverReminder.warranty': '{project} : la garantie {name} se termine le {date}',
  'handoverReminder.held': 'Retenues à suivre : {count}',
  'choices.afterSales.title': 'Plaintes et réparations après réception',
  'choices.afterSales.question':
    'L’entreprise tient-elle les plaintes et réparations des clients dans Flie ?',
  'choices.afterSales.off': 'Non : le bureau les suit ailleurs',
  'choices.afterSales.on': 'Oui : les administrateurs les notent dans Flie',
  'choices.afterSales.what':
    'Le problème et son lieu, qui l’a signalé, des photos, la prochaine étape, et le sous-traitant ou fournisseur concerné. Seuls les administrateurs le voient.',
  'choices.afterSales.law':
    'Aucun texte lu n’oblige une entreprise à tenir un tel dossier. Il contient des données personnelles : l’entreprise décide.',
  'choices.afterSales.link': 'Ouvrir plaintes et réparations',
  'choices.afterSales.years': 'Années de conservation d’un signalement clôturé',
  'choices.afterSales.yearsHint':
    'De 1 à 11. Les signalements clôturés plus anciens sont supprimés la nuit avec leurs photos, même si ce choix est désactivé.',
  'office.empty': 'Non rempli',
  'office.number': 'Flie ne peut pas lire ce nombre.',
  'office.change': 'Modifier',
  'office.changeOne': 'Modifier {name}',
  'office.remove': 'Supprimer',
  'office.removeOne': 'Supprimer {name}',
  'office.confirmRemove': 'Supprimer {name} ? C’est irréversible.',
  'office.saved': 'Enregistré.',
  'office.removed': 'Supprimé.',
  'office.print': 'Imprimer',
  'office.dayOff': 'Un jour de week-end ou férié : vérifiez comment votre contrat le compte.',
  'office.error.switched-off':
    'Votre entreprise ne note pas cela dans Flie. Activez-le dans les choix de l’entreprise.',
  'office.error.stale-version':
    'Quelqu’un d’autre a modifié ceci entre-temps. Le formulaire montre la version actuelle.',
  'office.error.too-many-records': 'La liste est pleine. Supprimez les lignes inutiles.',
  'office.error.too-many-photos': 'Un dossier contient au plus 20 photos.',
  'office.error.already-recorded': 'C’est déjà noté.',
  'office.error.unknown': 'Un élément choisi n’existe plus. Rechargez la page.',
  'office.error.order': 'Les jours ne sont pas dans le bon ordre.',
  'office.error.not-after-today': 'Un jour déjà passé ne peut pas être après aujourd’hui.',
  'office.error.not-allowed':
    'Les données de location ne concernent que ce qui est loué ou en leasing.',
  'office.error.one-of': 'Choisissez un seul endroit : un chantier ou un véhicule.',
  'office.error.date': 'Ce jour n’existe pas.',
  'office.error.storage-budget': 'L’espace de stockage des photos est plein.',
  'office.error.demo-disabled': 'La démo ne conserve pas de photos.',
  'office.reminder': 'Le bureau a des échéances à vérifier :',
  'office.due.papers': 'Documents de l’entreprise qui se terminent ou à résilier : {count}',
  'office.due.tasks': 'Tâches annuelles non cochées : {count}',
  'office.due.tools': 'Outils avec une fin de location ou un jour de contrôle : {count}',
  'office.due.damage': 'Dossiers de dommage que l’assureur attend : {count}',
  'companyPapers.title': 'Documents de l’entreprise',
  'companyPapers.hint':
    'Assurances, baux, agréation et contrats, avec leur jour de fin et le dernier jour pour résilier. Recopiez les jours du document : Flie ne calcule aucun délai.',
  'companyPapers.add': 'Ajouter un document',
  'companyPapers.changing': 'Modifier le document',
  'companyPapers.renewing': 'Ajouter le nouveau document',
  'companyPapers.renews':
    'Remplace : {name}. L’ancien document reste dans la liste des documents passés.',
  'companyPapers.kind': 'Type de document',
  'companyPapers.kind.insurance': 'Assurance',
  'companyPapers.kind.lease': 'Bail ou leasing',
  'companyPapers.kind.recognition': 'Agréation ou enregistrement',
  'companyPapers.kind.contract': 'Contrat',
  'companyPapers.kind.permit': 'Permis',
  'companyPapers.kind.other': 'Autre',
  'companyPapers.name': 'Nom',
  'companyPapers.otherParty': 'Assureur, bailleur ou autorité',
  'companyPapers.otherPartyHint': 'L’entreprise ou le service, pas le nom d’une personne.',
  'companyPapers.reference': 'Numéro de police ou de contrat',
  'companyPapers.startsOn': 'Commence le',
  'companyPapers.endsOn': 'Se termine le',
  'companyPapers.endsOnHint': 'Laissez vide s’il n’y a pas de fin.',
  'companyPapers.noticeBy': 'Dernier jour pour résilier',
  'companyPapers.noticeByHint': 'Comme l’indique le document.',
  'companyPapers.keptAt': 'Où se trouve le document',
  'companyPapers.sentTo': 'Copie envoyée à',
  'companyPapers.sentOn': 'Copie envoyée le',
  'companyPapers.closedOn': 'Clôturé le',
  'companyPapers.closedOnHint':
    'Quand il est arrêté ou n’est plus nécessaire. Flie ne le rappelle plus.',
  'companyPapers.list': 'Documents',
  'companyPapers.none': 'Aucun document.',
  'companyPapers.past': 'Documents clôturés ou renouvelés : {count}',
  'companyPapers.renew': 'Renouveler',
  'companyPapers.mark.closed': 'Clôturé',
  'companyPapers.mark.renewed': 'Renouvelé',
  'companyPapers.mark.ended': 'Terminé',
  'companyPapers.mark.noticePassed': 'Jour de résiliation passé',
  'companyPapers.mark.noticeSoon': 'Jour de résiliation proche',
  'companyPapers.mark.endsSoon': 'Se termine bientôt',
  'companyPapers.noEnd': 'sans fin',
  'companyPapers.endsShown': 'se termine le {date}',
  'companyPapers.noticeShown': 'résilier au plus tard le {date}',
  'companyPapers.keptShown': 'se trouve : {place}',
  'companyPapers.sentShown': 'Copie envoyée à {to} le {date}',
  'companyPapers.copies': 'Qui demande une copie de votre assurance',
  'companyPapers.copies.tenYear':
    'Logements avec responsabilité décennale : l’attestation va au client et à l’architecte avant le début des travaux.',
  'companyPapers.copies.public':
    'Marchés publics : preuve d’assurance dans les 30 jours après la conclusion du marché, et dans les 15 jours si l’adjudicateur la demande.',
  'companyPapers.copies.source':
    'Loi du 31 mai 2017, art. 12 ; arrêté royal du 14 janvier 2013, art. 24. Non vérifié par un spécialiste.',
  'officeYear.title': 'L’année du bureau',
  'officeYear.hint':
    'Ce qui revient chaque année. Cochez une ligne quand c’est fait, avec le jour et l’endroit de la preuve.',
  'officeYear.list': 'Lignes pour {year}',
  'officeYear.before': 'Retour à {year}',
  'officeYear.after': 'Vers {year}',
  'officeYear.line.replacement-days': 'Jours de remplacement des jours fériés',
  'officeYear.note.replacement-days':
    'Pour les jours fériés de l’an prochain qui tombent un dimanche ou un jour d’inactivité. Votre convention ou secrétariat social dit comment.',
  'officeYear.line.training-plan': 'Plan de formation',
  'officeYear.note.training-plan':
    'Toutes les entreprises n’en ont pas besoin. Demandez à votre secrétariat social si c’est votre cas et pour quand.',
  'officeYear.line.action-plan': 'Plan d’action annuel de prévention pour l’an prochain',
  'officeYear.note.action-plan':
    'Ce que l’entreprise fera pour la sécurité l’an prochain. Certains petits employeurs en sont dispensés : demandez à votre conseiller en prévention.',
  'officeYear.line.prevention-report': 'Rapport annuel de prévention',
  'officeYear.note.prevention-report':
    'Sur l’année précédente, à tenir prêt pour un inspecteur. Certains petits employeurs en sont dispensés : demandez à votre conseiller en prévention.',
  'officeYear.source':
    'Code du bien-être au travail, art. I.2-9 et I.2-22. Flie ne sait pas quelles lignes sont obligatoires pour vous. Non vérifié par un spécialiste.',
  'officeYear.where': 'Ouvrir le calendrier',
  'officeYear.done': 'Fait',
  'officeYear.not-needed': 'Pas nécessaire',
  'officeYear.open': 'À faire',
  'officeYear.tick': 'Cocher',
  'officeYear.tickOne': 'Cocher {name}',
  'officeYear.untick': 'Annuler',
  'officeYear.untickOne': 'Annuler la coche de {name}',
  'officeYear.outcome': 'Résultat',
  'officeYear.doneOn': 'Le',
  'officeYear.proof': 'Où se trouve la preuve',
  'officeYear.proofHint': 'Un dossier ou un endroit, pas la preuve même.',
  'officeYear.add': 'Ajouter votre propre ligne annuelle',
  'officeYear.changing': 'Modifier votre ligne',
  'officeYear.name': 'Quoi faire',
  'officeYear.dueDay': 'Jour du mois',
  'officeYear.dueMonth': 'Mois',
  'officeYear.dueHint': 'Remplissez le jour et le mois, ou aucun des deux.',
  'officeYear.firstYear': 'Première année',
  'officeYear.lastYear': 'Dernière année',
  'officeYear.noDay': 'Aucun jour indiqué',
  'officeYear.dueShown': 'Pour le {date}',
  'tools.title': 'Outils et machines louées',
  'tools.hint':
    'Ce que l’entreprise possède ou loue, où cela se trouve, et quand cela repart ou est contrôlé.',
  'tools.add': 'Ajouter un outil ou une machine',
  'tools.changing': 'Modifier ou déplacer',
  'tools.ownHint':
    'Pour ce qui appartient à l’entreprise, les champs de location ne sont pas enregistrés. N’écrivez pas le nom d’une personne.',
  'tools.kind': 'Type',
  'tools.kind.machine': 'Machine',
  'tools.kind.tool': 'Outil',
  'tools.kind.scaffold': 'Échafaudage',
  'tools.kind.container': 'Conteneur ou baraque',
  'tools.kind.other': 'Autre',
  'tools.name': 'Nom',
  'tools.identifier': 'Numéro de série ou de parc',
  'tools.site': 'Sur le chantier',
  'tools.placeHint': 'Un chantier ou un véhicule, pas les deux.',
  'tools.vehicle': 'Dans le véhicule',
  'tools.placedOn': 'Là depuis',
  'tools.place': 'Où',
  'tools.noPlace': 'ni chantier ni véhicule',
  'tools.ownership': 'Propriété ou location',
  'tools.ownership.own': 'À nous',
  'tools.ownership.hired': 'Loué',
  'tools.ownership.leased': 'En leasing',
  'tools.owner': 'Loué chez',
  'tools.hiredOn': 'Début de la location',
  'tools.hireEndsOn': 'Fin de la location',
  'tools.dayCost': 'Coût par jour, hors TVA',
  'tools.goneOn': 'Parti le',
  'tools.goneHint': 'Le jour où il a été rendu, vendu ou mis au rebut.',
  'tools.nextInspectionOn': 'Prochain contrôle au plus tard le',
  'tools.inspectionHint': 'Le jour indiqué dans le dernier rapport. Flie n’en calcule aucun.',
  'tools.conformity': 'Déclaration de conformité',
  'tools.conformity.yes': 'Déclaration au bureau',
  'tools.conformity.no': 'Pas de déclaration',
  'tools.conformity.unknown': 'Déclaration non vérifiée',
  'tools.conformityPlace': 'Où se trouve la déclaration',
  'tools.onHire': 'Encore en location',
  'tools.nothingHired': 'Rien n’est en location.',
  'tools.sheet': '{company} : encore en location le {date}',
  'tools.soFar': 'Jusqu’ici',
  'tools.days': '{count} jours',
  'tools.costHint':
    'Jours calendrier du premier jour de location à aujourd’hui, fois le coût par jour. Le loueur peut compter autrement les week-ends, l’inactivité et le transport.',
  'tools.list': 'Outils et machines',
  'tools.none': 'Rien pour l’instant.',
  'tools.gone': 'Rendus, vendus ou mis au rebut : {count}',
  'tools.goneShown': 'Parti le {date}',
  'tools.hirePassed': 'Fin de location passée',
  'tools.hireSoon': 'La location se termine bientôt',
  'tools.inspectionPassed': 'Jour de contrôle passé',
  'tools.inspectionSoon': 'Contrôle proche',
  'tools.hireShown': 'la location se termine le {date}',
  'tools.inspectionShown': 'contrôle au plus tard le {date}',
  'workerItems.title': 'Matériel remis aux travailleurs',
  'workerItems.hint':
    'Équipements de protection, clés, téléphones et outils reçus par un travailleur, et ce qui est revenu.',
  'workerItems.off': 'Votre entreprise ne note pas cela dans Flie.',
  'workerItems.add': 'Remettre quelque chose',
  'workerItems.changing': 'Modifier la ligne',
  'workerItems.worker': 'Travailleur',
  'workerItems.kind': 'Type',
  'workerItems.kind.protective': 'Équipement de protection',
  'workerItems.kind.clothing': 'Vêtements de travail',
  'workerItems.kind.key': 'Clé',
  'workerItems.kind.phone': 'Téléphone ou tablette',
  'workerItems.kind.tool': 'Outil',
  'workerItems.kind.badge': 'Badge ou carte',
  'workerItems.kind.other': 'Autre',
  'workerItems.name': 'Quoi',
  'workerItems.nameHint': 'Pas de tailles et rien sur la santé.',
  'workerItems.identifier': 'Numéro de série ou de clé',
  'workerItems.quantity': 'Combien',
  'workerItems.givenOn': 'Remis le',
  'workerItems.returnedOn': 'Rendu le',
  'workerItems.list': 'Qui a quoi',
  'workerItems.none': 'Personne n’a de matériel de l’entreprise.',
  'workerItems.left': 'Parti le {date}, tout n’est pas revenu',
  'workerItems.back': 'Rendu aujourd’hui',
  'workerItems.backOne': 'Rendu aujourd’hui : {name}',
  'workerItems.returned': 'Lignes déjà rendues : {count}',
  'workerItems.givenShown': 'remis le {date}',
  'workerItems.returnedShown': 'rendu le {date}',
  'workerItems.receipt': 'Reçu à signer',
  'workerItems.received': '{name} a reçu de l’entreprise :',
  'workerItems.sign': 'Date et signature : ……………………………',
  'workerItems.source':
    'L’employeur fournit gratuitement les équipements de protection, les entretient et les remplace (Code du bien-être au travail, art. IX.2-3 et IX.2-20). Flie ne calcule aucune retenue sur le salaire. Non vérifié par un spécialiste.',
  'damage.title': 'Dommages et vols',
  'damage.hint':
    'Un dossier par événement, avec ce que l’assureur demande : les faits, les montants et des photos.',
  'damage.never':
    'Ne nommez aucun suspect et n’écrivez rien sur une blessure ou la santé de quelqu’un. Un accident du travail n’a pas sa place ici.',
  'damage.add': 'Ouvrir un dossier',
  'damage.changing': 'Modifier le dossier',
  'damage.kind': 'Ce qui s’est passé',
  'damage.kind.damage': 'Dommage',
  'damage.kind.theft': 'Vol',
  'damage.kind.vandalism': 'Vandalisme',
  'damage.kind.weather': 'Tempête, eau ou autre intempérie',
  'damage.kind.other': 'Autre',
  'damage.happenedOn': 'Jour des faits ou de la découverte',
  'damage.happenedAt': 'Heure',
  'damage.place': 'Lieu',
  'damage.description': 'Ce qui a été endommagé ou volé, et comment',
  'damage.descriptionHint': 'Des faits seulement, pas de noms.',
  'damage.site': 'Chantier',
  'damage.vehicle': 'Véhicule',
  'damage.tool': 'Outil ou machine',
  'damage.policy': 'Police d’assurance',
  'damage.policyHint': 'Parmi les documents de l’entreprise. Laissez vide s’il n’y en a pas.',
  'damage.police': 'Numéro du procès-verbal',
  'damage.claim': 'Numéro de dossier de l’assureur',
  'damage.reportBy': 'Prévenir l’assureur au plus tard le',
  'damage.reportByHint': 'Selon le délai de votre police.',
  'damage.reportedOn': 'Assureur prévenu le',
  'damage.answerBy': 'Répondre à l’assureur au plus tard le',
  'damage.answerByHint': 'Videz ce champ une fois la réponse donnée.',
  'damage.estimated': 'Dommage estimé',
  'damage.ownShare': 'Votre part (franchise)',
  'damage.paid': 'Payé par l’assureur',
  'damage.closedOn': 'Clôturé le',
  'damage.term': 'Compter le délai de votre police',
  'damage.termDays': 'Jours dans la police',
  'damage.termFrom': 'Le jour où il commence',
  'damage.termEnds': 'Dernier jour : {date}',
  'damage.termUse': 'Mettre dans le formulaire',
  'damage.termHint':
    'Jours calendrier, le premier non compté. Votre police fixe la manière de compter, et certains délais sont en heures.',
  'damage.list': 'Dossiers',
  'damage.none': 'Aucun dossier.',
  'damage.noPolicy': 'pas de police',
  'damage.closed': 'Clôturé',
  'damage.reportedShown': 'assureur prévenu le {date}',
  'damage.next.report': 'Prévenir l’assureur au plus tard le {date}',
  'damage.next.answer': 'Répondre à l’assureur au plus tard le {date}',
  'damage.open': 'Photos et résumé',
  'damage.photos': 'Photos',
  'damage.photoAdd': 'Ajouter une photo',
  'damage.photoAlt': 'Photo {number} du dommage',
  'damage.photoRemove': 'Supprimer la photo {number}',
  'damage.photoConfirm': 'Supprimer cette photo ? C’est irréversible.',
  'damage.photoSaved': 'Photo enregistrée.',
  'damage.photoHint':
    'Au plus 20, sans personnes reconnaissables. Elles restent aussi longtemps que le dossier.',
  'damage.summary': 'Résumé pour l’assureur',
  'damage.summaryHint':
    'Établi d’après ce que le bureau a saisi. Vérifiez-le avant de l’envoyer : Flie n’envoie rien.',
  'loads.title': 'Produits dangereux dans la camionnette',
  'loads.hint': 'Ce qui se trouve dans chaque véhicule, avec une liste à imprimer et à y garder.',
  'loads.never':
    'Ceci n’est pas un document de transport. Flie ne compare pas les quantités aux limites des règles de transport (ADR) et ne dit jamais qu’un chargement est exempté. Demandez à votre conseiller à la sécurité ou fournisseur.',
  'loads.noVehicle': 'Ajoutez d’abord un véhicule.',
  'loads.noProduct': 'Ajoutez d’abord le produit dans les produits dangereux.',
  'loads.vehicle': 'Véhicule',
  'loads.add': 'Mettre un produit à bord',
  'loads.changing': 'Modifier la ligne',
  'loads.product': 'Produit',
  'loads.packages': 'Emballages',
  'loads.each': 'Dans chaque emballage',
  'loads.eachHint': 'Comme indiqué sur l’emballage, par exemple 0,75.',
  'loads.unit': 'Unité',
  'loads.unit.l': 'Litres',
  'loads.unit.kg': 'Kilogrammes',
  'loads.countedOn': 'Compté le',
  'loads.countedShown': 'compté le {date}',
  'loads.list': 'À bord',
  'loads.none': 'Rien n’est noté pour ce véhicule.',
  'loads.amount': 'Quantité',
  'loads.noTransport': 'Ligne de transport non recopiée de la fiche',
  'loads.noSheet': 'Pas de fiche de données de sécurité dans Flie',
  'loads.sheet': 'Produits dangereux à bord',
  'loads.total': 'Au total : {amounts}',
  'loads.sheetNote':
    'Recopié par le bureau des fiches de données de sécurité. Pas un document de transport, comparé à aucune limite.',
  'products.transport': 'Ligne de transport (rubrique 14)',
  'products.transportHint':
    'Recopiez ce que dit la rubrique 14 de la fiche, comme le numéro ONU et la classe, ou que le produit n’est pas classé. Flie ne vérifie rien.',
  'leaving.items': 'Pas encore rendu : {items}.',
  'choices.workerItems.title': 'Matériel remis aux travailleurs',
  'choices.workerItems.question':
    'Le bureau note-t-il dans Flie ce que chaque travailleur a reçu et rendu ?',
  'choices.workerItems.off': 'Non : le bureau le tient ailleurs',
  'choices.workerItems.on': 'Oui : le bureau le note par travailleur',
  'choices.workerItems.what':
    'Par objet : le travailleur, le type, un nom et un numéro, combien, et les jours de remise et de retour. Seuls les administrateurs le voient. Cela fait partie de l’export et de l’effacement des données d’un travailleur. Si vous choisissez Non plus tard, les lignes sont masquées, pas supprimées.',
  'choices.workerItems.law':
    'L’employeur fournit gratuitement les équipements de protection, les entretient et les remplace (Code du bien-être au travail, art. IX.2-3 et IX.2-20). Nous n’avons trouvé aucun texte qui demande cette liste. Non vérifié par un spécialiste.',
  'choices.workerItems.link': 'Ouvrir la liste',
  'choices.officeMail.title': 'E-mail hebdomadaire du bureau',
  'choices.officeMail.question':
    'Flie envoie-t-il un e-mail par semaine à l’entreprise quand des échéances du bureau sont à vérifier ?',
  'choices.officeMail.off': 'Non : l’aperçu les montre',
  'choices.officeMail.on': 'Oui : au plus un e-mail par semaine',
  'choices.officeMail.what':
    'Combien de documents, tâches annuelles, outils et dossiers de dommage sont à vérifier, et combien de documents du dossier, de contrôles d’équipements et d’agréations se terminent bientôt ou sont dépassés. Aussi les évacuations de déchets sans reçu, les demandes et incidents liés aux données à traiter, si des paramètres ont changé depuis le projet de documents de confidentialité, les délais dépassés donnés à un sous-traitant ou fournisseur, les produits dangereux et formations aux diisocyanates à vérifier, les échéances d’offres pour des marchés publics, les dates des contrats avec des clients particuliers, les lettres sur des amendes de véhicules et les visites d’inspection. Des nombres seulement, aucun nom. Il va à la boîte de l’entreprise, et seulement si cette installation peut envoyer des e-mails.',
  'choices.officeMail.law':
    'Aucune loi ne demande cet e-mail. Les jours sont ceux que le bureau a saisis.',
  'choices.officeMail.link': 'Ouvrir les documents de l’entreprise',
  'officeRecords.save': 'Enregistrer',
  'officeRecords.cancel': 'Annuler',
  'officeRecords.change': 'Modifier',
  'officeRecords.changeOne': 'Modifier {what}',
  'officeRecords.remove': 'Supprimer',
  'officeRecords.removeOne': 'Supprimer {what}',
  'officeRecords.sure': 'Oui, supprimer',
  'officeRecords.removeSure': 'Oui, supprimer définitivement {what}',
  'officeRecords.saved': 'Enregistré.',
  'officeRecords.removed': 'Supprimé.',
  'officeRecords.off':
    'Votre entreprise ne tient pas ces données dans Flie pour le moment. Un administrateur peut l’activer.',
  'officeRecords.error.choice-off': 'Un administrateur a désactivé cette liste entre-temps.',
  'officeRecords.error.already-there':
    'Une ligne existe déjà pour ce travailleur à cette date ou pour cette année. Modifiez cette ligne.',
  'officeRecords.error.stale-version':
    'Quelqu’un a modifié ces données entre-temps. La nouvelle version figure ci-dessous ; ouvrez-la à nouveau.',
  'officeRecords.error.not-after-today': 'Une date ne peut pas être postérieure à aujourd’hui.',
  'officeRecords.error.before-first-day': 'Une date précède le premier jour de maladie.',
  'officeRecords.error.before-sent': 'Une date précède le jour de l’envoi.',
  'officeRecords.error.before-asked': 'La réponse précède le jour de la demande.',
  'officeRecords.error.before-start': 'Le dernier jour précède le premier.',
  'officeRecords.error.outside-training': 'Un jour de présence tombe en dehors de la formation.',
  'officeRecords.error.required':
    'Il manque une date ou un nom. Complétez d’abord l’étape précédente.',
  'officeRecords.error.past-period':
    'Ce jour est antérieur à la période de conservation choisie par votre entreprise.',
  'officeRecords.error.self': 'Une personne ne peut pas être son propre tuteur.',
  'officeRecords.error.too-late':
    'Ce dix-huitième anniversaire est trop éloigné. Vérifiez l’année.',
  'sickList.title': 'Certificats de maladie et remboursement par travailleur',
  'sickList.intro':
    'Quels certificats doivent encore partir à l’office patronal de compensation, et ce qui est déjà remboursé. Seuls les administrateurs voient cette liste, et chaque consultation est enregistrée.',
  'sickList.open': 'Ouvrir la liste',
  'sickList.only':
    'Ce sont des données de santé. Flie ne demande ni maladie, ni durée, ni médecin, ni montant. Ne les notez nulle part ailleurs dans Flie.',
  'sickList.add': 'Ajouter un certificat',
  'sickList.change': 'Modifier une ligne',
  'sickList.firstHint':
    'Une prolongation est une nouvelle ligne, avec le premier jour du nouveau certificat. En cas de rechute dans les huit semaines après la maladie précédente, le salaire garanti n’est pas dû à nouveau, sauf pour le reste des 14 jours ou si un certificat prouve une autre maladie ou un autre accident.',
  'sickList.kind': 'Type de certificat',
  'sickList.sentOn': 'Envoyé le',
  'sickList.confirmedOn': 'Réception confirmée le',
  'sickList.outcome': 'Quelle est l’issue ?',
  'sickList.outcomeOn': 'Le',
  'sickList.outcome.open': 'En cours',
  'sickList.outcome.refunded': 'Remboursé',
  'sickList.outcome.refused': 'Refusé',
  'sickList.outcome.not-asked': 'Remboursement non demandé',
  'sickList.list': 'La liste',
  'sickList.empty': 'La liste est encore vide.',
  'sickList.what': 'À partir du {date}. {kind}',
  'sickList.done': '{outcome} le {date}.',
  'sickList.next.send': 'À envoyer : sans risque jusqu’au {safe}, au plus tard le {latest}.',
  'sickList.next.safeOver':
    'Le jour sûr ({safe}) est passé. Envoyez-le tout de suite, au plus tard le {latest}.',
  'sickList.next.latestOver':
    'Le dernier jour ({latest}) est passé. Demandez à votre office patronal de compensation si c’est encore possible.',
  'sickList.next.confirm': 'Envoyé le {date}. En attente de la confirmation de réception.',
  'sickList.next.refund': 'Réception confirmée le {date}. En attente du remboursement.',
  'sickList.oneDay':
    'Un jour sans certificat : {count} sur {most} en {year}. Flie ne compte que ce qui est noté ici comme tel.',
  'sickList.oneDayMore':
    'Un jour sans certificat : déjà {count} en {year}. La loi en permet {most} par an. Une entreprise de moins de 50 travailleurs au 1er janvier peut y déroger par CCT ou par le règlement de travail. Demandez à votre office patronal de compensation ce que cela implique.',
  'sickList.reminder':
    'Certificats encore à envoyer : {count}. Le premier est sans risque jusqu’au {date}.',
  'sickList.source':
    'CCT CP 124 du 20 avril 2023 (179607/CO/124), art. 6 ; loi du 3 juillet 1978, art. 31. La CCT ne définit pas le jour ouvrable, d’où les deux dates. Non vérifié par un spécialiste.',
  'leaveDays.title': 'Congés : pris et restants',
  'leaveDays.intro':
    'Vous indiquez les jours de congé de l’année par travailleur. Flie en déduit les congés approuvés et les congés du bâtiment.',
  'leaveDays.yearEnd':
    'Les congés de {year} se prennent au plus tard le 31 décembre. Si c’est impossible à cause d’une maladie ou d’un autre cas prévu par la loi, une partie peut être reportée : demandez à votre secrétariat social.',
  'leaveDays.add': 'Jours de congé de {year}',
  'leaveDays.days': 'Nombre de jours pour cette année',
  'leaveDays.daysHint':
    'Reprenez le nombre de votre secrétariat social ou de la caisse de vacances. Une demi-journée vaut 0,5. Flie ne le calcule pas.',
  'leaveDays.correction': 'Correction en jours',
  'leaveDays.correctionHint':
    'Jours pris en dehors de Flie, par exemple 2. Si Flie compte trop, par exemple pour un temps partiel, utilisez un signe moins.',
  'leaveDays.list': 'Aperçu de {year}',
  'leaveDays.empty': 'Personne n’était engagé par votre entreprise cette année-là.',
  'leaveDays.left': 'Jours restants : {days}',
  'leaveDays.over': 'Jours pris en trop : {days}',
  'leaveDays.none': 'Aucun nombre indiqué',
  'leaveDays.taken': 'Congés approuvés {approved}, congés du bâtiment {closure}.',
  'leaveDays.sum':
    'Indiqués : {days}, moins congés approuvés {approved}, congés du bâtiment {closure} et correction {correction}.',
  'leaveDays.leaves': 'Quitte l’entreprise le {date}. Votre secrétariat social règle les congés.',
  'leaveDays.how':
    'Les congés approuvés comptent aussi s’ils sont à venir. Les week-ends, jours fériés et jours de repos ne comptent pas, une partie de journée compte pour une demi-journée, et un jour n’est compté qu’une fois. Les absences que vous avez ajoutées vous-même au planning ne comptent pas.',
  'leaveDays.source':
    'Arrêté royal du 30 mars 1967, art. 64 et 66. Flie ne connaît ni statut, ni horaire, ni jours acquis. Non vérifié par un spécialiste.',
  'trainings.title': 'Formations et remboursement',
  'trainings.intro':
    'Quelle formation, qui y a participé, et où en est la demande à Constructiv. Flie n’envoie rien.',
  'trainings.extension':
    'Les montants et conditions ont été lus le {date}. La CCT qui les fonde court jusqu’au 31 décembre 2026 et sa prolongation n’est pas confirmée. Vérifiez-les sur le site de Constructiv.',
  'trainings.add': 'Ajouter une formation',
  'trainings.change': 'Modifier une formation',
  'trainings.name': 'Formation',
  'trainings.provider': 'Qui donne la formation ?',
  'trainings.kind': 'Type selon Constructiv',
  'trainings.kindHint':
    'Détermine le remboursement que Flie affiche. Choisissez « Sans remboursement » pour toute autre formation.',
  'trainings.kind.in-company': 'En entreprise',
  'trainings.kind.weekday': 'Dans un centre, en semaine',
  'trainings.kind.winter': 'Formation d’hiver',
  'trainings.kind.saturday': 'Le samedi',
  'trainings.kind.evening': 'En soirée',
  'trainings.kind.other': 'Sans remboursement',
  'trainings.formal': 'Formelle ou informelle',
  'trainings.formalHint':
    'Formelle : par un formateur, en dehors du poste de travail. Informelle : apprise en travaillant.',
  'trainings.formal.yes': 'Formelle',
  'trainings.formal.no': 'Informelle',
  'trainings.startsOn': 'Premier jour',
  'trainings.endsOn': 'Dernier jour',
  'trainings.planned': 'Nombre de participants prévu',
  'trainings.plannedHint': 'Pour le plan annuel : un nombre, pas de noms.',
  'trainings.refund': 'Remboursement par Constructiv',
  'trainings.planSentOn': 'Plan de formation envoyé le',
  'trainings.planApprovedOn': 'Plan de formation approuvé le',
  'trainings.proof': 'Où se trouve la preuve de présence ?',
  'trainings.proofHint':
    'Seulement l’endroit ou la référence, par exemple « dossier formations 2026 ».',
  'trainings.askedOn': 'Remboursement demandé le',
  'trainings.outcome': 'Réponse de Constructiv',
  'trainings.outcome.open': 'Pas encore de réponse',
  'trainings.outcome.received': 'Remboursé',
  'trainings.outcome.refused': 'Refusé',
  'trainings.outcomeOn': 'Date de la réponse',
  'trainings.attendance': 'Qui était présent ?',
  'trainings.nobody': 'Personne n’est encore ajouté.',
  'trainings.day': 'Jour',
  'trainings.hours': 'Heures',
  'trainings.attend': 'Ajouter un participant',
  'trainings.attendNeeds':
    'Choisissez un travailleur et un jour, et indiquez entre un quart d’heure et 12 heures.',
  'trainings.list': 'Formations',
  'trainings.empty': 'Aucune formation pour le moment.',
  'trainings.when': 'Quand',
  'trainings.state.none': 'Sans remboursement.',
  'trainings.state.toAsk': 'Remboursement pas encore demandé.',
  'trainings.state.asked': 'Remboursement demandé le {date}.',
  'trainings.state.received': 'Remboursé le {date}.',
  'trainings.state.refused': 'Refusé le {date}.',
  'trainings.remark.plan-not-sent':
    'Aucun plan de formation n’est envoyé. Sans plan, Constructiv ne rembourse pas.',
  'trainings.remark.plan-not-approved': 'Le plan de formation n’est pas encore approuvé.',
  'trainings.remark.after-agreement':
    'Cette formation se poursuit après le 31 décembre 2026. Demandez à Constructiv si le remboursement existera encore.',
  'trainings.remark.winter-dates':
    'Une formation d’hiver a lieu entre le 1er décembre et le 31 mars.',
  'trainings.remark.no-proof': 'L’endroit où se trouve la preuve de présence n’est pas indiqué.',
  'trainings.remark.too-short':
    'Moins de 4 heures : {names}. Il n’y a alors en général pas de remboursement. Exceptions : une formation numérique dès 2 heures, et une formation d’au moins 8 heures en parties d’au moins 2 heures (CCT, art. 20, 28 et 34).',
  'trainings.remark.over-most':
    'Plus de 140 heures en semaine et dans l’entreprise, entre le 1er septembre et le 31 août : {names}.',
  'trainings.remark.over-winter':
    'Plus de 160 heures de formation d’hiver cet hiver ; Constructiv en paie au plus 160 : {names}.',
  'trainings.remark.over-evening':
    'Plus de 40 heures de formation du soir entre le 1er septembre et le 31 août ; Constructiv en paie au plus 40 : {names}.',
  'trainings.printClaim': 'Imprimer la liste pour la demande',
  'trainings.printClaimOne': 'Imprimer la liste pour la demande de {title}',
  'trainings.claimTitle': 'Formation : liste pour le remboursement',
  'trainings.claimPlan': 'Plan de formation approuvé le {date}.',
  'trainings.claimNoPlan': 'Plan de formation : pas encore approuvé.',
  'trainings.claimHours': 'Total : {hours} heures.',
  'trainings.claimAmount': 'Total : {hours} heures. À {rate} par heure, cela donne {amount}.',
  'trainings.claimProof': 'Preuve de présence : {proof}',
  'trainings.claimNote':
    'Établi avec Flie à partir des données de l’entreprise. Montant par heure lu le {date}, prolongation non confirmée. Constructiv décide.',
  'trainings.year': 'Par travailleur en {year}',
  'trainings.yearHours':
    'Jours de formation : {days}. Heures : {hours}, dont formelles {formal} et informelles {informal}.',
  'trainings.yearEmpty': 'Aucune heure de formation cette année.',
  'trainings.days':
    'Flie compte 8 heures pour un jour. Si votre entreprise compte au moins 20 travailleurs, un ouvrier à temps plein de la CP 124 a droit à 3 jours de formation en 2026, 3,5 en 2027, 4 en 2028, 4,5 en 2029 et 5 dès 2030 (CCT du 26 juin 2023, art. 17). À temps partiel ou pour une partie de l’année, c’est moins. De 10 à 19 travailleurs, c’est 1 jour. Demandez à votre secrétariat social ce qui s’applique à vous et à vos employés.',
  'trainings.plan': 'Projet de plan annuel',
  'trainings.planIntro':
    'À partir de 20 travailleurs, l’entreprise établit chaque année un plan de formation au plus tard le 31 mars, après avis du conseil d’entreprise ou de la délégation syndicale, ou à défaut des travailleurs. Le projet indique des nombres, pas de noms.',
  'trainings.printPlan': 'Imprimer le projet pour {year}',
  'trainings.planTitle': 'Plan de formation {year} (projet)',
  'trainings.planGroups':
    'Attention aux groupes à risque, comme les travailleurs de 50 ans et plus :',
  'trainings.planAdvice': 'Avis demandé à, et le :',
  'trainings.planNote': 'Projet établi avec Flie. Complétez les blancs et faites-le vérifier.',
  'trainings.source':
    'CCT CP 124 du 26 juin 2023, art. 17, 20, 21, 28, 34, 36, 38, 41 et 43 ; sites de Constructiv et du SPF Emploi, lus le 24 décembre 2026. Constructiv ne paie pas tant que votre entreprise a des dettes envers lui. Le tarif de 25 € ne vaut que si les heures restent sous le minimum du congé-éducation payé (art. 38). Pour une formation du soir ou du samedi, l’ouvrier doit aussi avoir droit à la prime : terminer toute la formation avec succès et, le soir, au moins 4 heures par séance (CCT 181720, art. 5 et 7). Soumettez d’abord le plan de formation à la délégation syndicale ; sans délégation, chaque ouvrier reçoit le projet et a 10 jours ouvrables pour ses remarques (CCT 181722). Le délai pour demander le remboursement n’a pas été trouvé. Non vérifié par un spécialiste.',
  'apprentices.title': 'Apprentis et jeunes travailleurs',
  'apprentices.intro':
    'Notez qui accompagne, quand il y a école et la durée du contrat. Le planning signale alors ce qui ne va pas.',
  'apprentices.add': 'Ajouter une personne',
  'apprentices.change': 'Modifier les données',
  'apprentices.kind': 'Type',
  'apprentices.kind.alternating': 'Apprenti (école et travail)',
  'apprentices.kind.student': 'Étudiant',
  'apprentices.kind.young-worker': 'Jeune travailleur',
  'apprentices.mentor': 'Tuteur au travail',
  'apprentices.mentorNone': 'Aucun tuteur indiqué',
  'apprentices.mentorIs': 'Tuteur : {name}',
  'apprentices.startsOn': 'Premier jour du contrat',
  'apprentices.endsOn': 'Dernier jour du contrat',
  'apprentices.schoolDays': 'Jours d’école',
  'apprentices.schoolOn': 'École le {days}',
  'apprentices.adultOn': 'Dix-huitième anniversaire, seulement s’il est à venir',
  'apprentices.adultHint':
    'Le planning affiche ainsi les règles pour les mineurs. Flie efface la date dès qu’elle est passée.',
  'apprentices.list': 'Personnes enregistrées',
  'apprentices.empty': 'Personne n’est encore enregistré.',
  'apprentices.from': '{kind}, à partir du {from}',
  'apprentices.period': '{kind}, du {from} au {to}',
  'apprentices.minorUntil': 'Mineur jusqu’au {date}',
  'apprentices.endsSoon': 'Le contrat se termine le {date}. Convenez de la suite.',
  'apprentices.know': 'Bon à savoir',
  'apprentices.know.minor':
    'Avant 18 ans : au plus 8 heures par jour et 40 heures par semaine, pas de travail le dimanche, un jour férié ni entre 20 h et 6 h, 12 heures de repos entre deux jours, et le samedi ou le lundi libre en plus du dimanche. Une pause suit 4 h 30 de travail. Des exceptions existent. En alternance, les heures à l’école ou au centre de formation comptent aussi ; Flie ne les ajoute pas.',
  'apprentices.know.danger':
    'Les travaux dangereux sont en principe interdits aux jeunes, sauf exceptions sous conditions. Demandez à votre conseiller en prévention quels travaux sont permis.',
  'apprentices.know.mentor':
    'En Flandre, l’agrément demande un tuteur d’au moins 25 ans (23 avec une preuve d’aptitude) avec cinq ans d’expérience, un extrait de casier judiciaire vierge et une formation de tuteur. Flie ne conserve pas ces données.',
  'apprentices.know.regions':
    'Formation en alternance francophone (Wallonie et Bruxelles) : selon un guide officiel de 2017, l’entreprise doit exercer réellement le métier, être inscrite à la Banque-Carrefour des Entreprises, être en ordre d’obligations sociales et fiscales, n’avoir eu ni retrait ni refus d’agrément dans l’année écoulée, et désigner un tuteur. Avec du matériel à risque ou hors de l’entreprise, un tuteur suit au plus deux apprenants à la fois. Cela a pu changer : demandez à l’IFAPME ou à l’efp.',
  'apprentices.planNote': 'Ceci est une aide. Vous pouvez publier le planning quand même.',
  'apprentices.note.outside': '{name} : planning en dehors du contrat le {dates}.',
  'apprentices.note.school-day': '{name} : planning un jour d’école : {dates}.',
  'apprentices.note.no-mentor': '{name} : aucun tuteur indiqué, planning le {dates}.',
  'apprentices.note.mentor-absent':
    '{name} : le tuteur n’est pas prévu sur le même chantier le {dates}.',
  'apprentices.note.day-hours': '{name}, mineur : plus de 8 heures de travail le {dates}.',
  'apprentices.note.week-hours':
    '{name}, mineur : plus de 40 heures cette semaine, à partir du {dates}.',
  'apprentices.note.sunday': '{name}, mineur : planning le dimanche {dates}.',
  'apprentices.note.holiday': '{name}, mineur : planning un jour férié : {dates}.',
  'apprentices.note.saturday':
    '{name}, mineur : planning le samedi {dates}. Le lundi suivant doit alors être libre.',
  'apprentices.note.night': '{name}, mineur : planning avant 6 h ou après 20 h le {dates}.',
  'apprentices.note.rest': '{name}, mineur : moins de 12 heures de repos avant le {dates}.',
  'apprentices.source':
    'Loi sur le travail du 16 mars 1971, art. 31 à 34ter ; code du bien-être au travail, livre X, titre 3 ; fiches de l’autorité flamande, 2025 et 2026. Non vérifié par un spécialiste.',
  'choices.people.off': 'Non',
  'choices.sickPayList.title': 'Certificats de maladie par travailleur',
  'choices.sickPayList.question':
    'Voulez-vous suivre par travailleur quel certificat est envoyé et ce qui est remboursé ?',
  'choices.sickPayList.on': 'Oui, avec des données de santé',
  'choices.sickPayList.years': 'Combien d’années conserver ?',
  'choices.sickPayList.yearsHint':
    'De 1 à 10 ans après l’année du premier jour de maladie. Ensuite, Flie supprime la ligne, même si la liste est désactivée.',
  'choices.sickPayList.what':
    'Le premier jour de maladie, le type de certificat, les dates d’envoi et de confirmation, et l’issue. Ni maladie, ni durée, ni médecin, ni montant. Seuls les administrateurs y ont accès et chaque lecture est enregistrée.',
  'choices.sickPayList.law':
    'Le fait qu’une personne a été malade est une donnée de santé (RGPD, art. 9). Fixez d’abord avec votre conseiller la base légale, l’accès et la durée de conservation. Nous n’avons trouvé aucune loi qui fixe une durée pour votre entreprise. Les demandes contre le fonds sectoriel se prescrivent par trois ans (loi du 7 janvier 1958, art. 21) : demandez si cela vaut aussi pour ce remboursement.',
  'choices.sickPayList.link': 'Ouvrir les certificats de maladie',
  'choices.leaveBalance.title': 'Jours de congé par travailleur',
  'choices.leaveBalance.question': 'Voulez-vous voir dans Flie qui a encore des jours de congé ?',
  'choices.leaveBalance.on': 'Oui, nous indiquons les jours par année',
  'choices.leaveBalance.what':
    'Le nombre de jours d’une année et une correction, par travailleur. Le solde lui-même n’est pas conservé.',
  'choices.leaveBalance.law':
    'Les congés se prennent dans l’année (arrêté royal du 30 mars 1967, art. 64). Votre secrétariat social ou la caisse de vacances connaît le nombre de jours.',
  'choices.leaveBalance.link': 'Ouvrir l’aperçu des congés',
  'choices.workerCatchUp.title': 'Repos compensatoire sur la page Aujourd’hui du travailleur',
  'choices.workerCatchUp.question':
    'Les travailleurs peuvent-ils voir leur propre repos compensatoire sur Aujourd’hui ?',
  'choices.workerCatchUp.on': 'Oui, seulement le leur',
  'choices.workerCatchUp.what':
    'Rien. Flie le calcule à partir du temps enregistré et des jours de repos planifiés.',
  'choices.workerCatchUp.law':
    'Un jour de repos dans les six jours après un travail du dimanche, et dans les six semaines après un travail un jour férié ; une demi-journée pour quatre heures ou moins (loi sur le travail, art. 16 ; loi sur les jours fériés, art. 11). Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'choices.workerCatchUp.link': 'Ouvrir la liste des repos compensatoires',
  'choices.weatherReturn.title': 'Carte de contrôle sur la page Aujourd’hui du travailleur',
  'choices.weatherReturn.question':
    'Après un jour non travaillé à cause du temps, les travailleurs peuvent-ils lire une fois sur Aujourd’hui qu’ils doivent remplir leur carte de contrôle ?',
  'choices.weatherReturn.on': 'Oui, une fois après chaque période de ce type',
  'choices.weatherReturn.what':
    'Rien. La note utilise les jours non travaillés que l’entreprise enregistre sur la page météo du chantier ; sans ce choix, rien ne s’affiche. Le fait qu’un travailleur l’a lue reste sur son appareil.',
  'choices.weatherReturn.law':
    'Les ouvriers de la construction tiennent une carte de contrôle chaque mois, même sans chômage temporaire, et uniquement par voie électronique depuis le 1er janvier 2025 (arrêté royal du 25 novembre 1991, art. 71 et 71ter). L’ONEM dit d’indiquer chaque jour de travail avant le début du travail. Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'choices.weatherReturn.link': 'Ouvrir la liste météo',
  'weatherReturn.title': 'Votre carte de contrôle',
  'weatherReturn.text':
    'Votre dernier jour non travaillé à cause du temps était le {date}. Quand vous retravaillez, indiquez « Travail » pour ce jour sur votre carte de contrôle électronique (eC3.2) avant de commencer. Le pointage dans Flie ne le fait pas.',
  'weatherReturn.link': 'La page de l’ONEM sur la carte de contrôle (en néerlandais)',
  'weatherReturn.read': 'Compris',
  'myCatchUp.planned': 'Jour de repos prévu le {date}.',
  'myCatchUp.hint': 'Calculé à partir de vos heures enregistrées. Une erreur ? Demandez au bureau.',
  'choices.trainingRecords.title': 'Formations',
  'choices.trainingRecords.question':
    'Voulez-vous suivre dans Flie les formations et le remboursement par Constructiv ?',
  'choices.trainingRecords.on': 'Oui, avec les heures par travailleur',
  'choices.trainingRecords.what':
    'La formation, qui était présent quel jour et combien d’heures, le plan, l’endroit de la preuve, et les dates de la demande et de la réponse.',
  'choices.trainingRecords.law':
    'Constructiv rembourse une partie des formations aux entreprises de la CP 124 qui ont un plan de formation approuvé (CCT du 26 juin 2023). Cette CCT court jusqu’au 31 décembre 2026.',
  'choices.trainingRecords.link': 'Ouvrir les formations',
  'choices.apprentices.title': 'Apprentis et jeunes travailleurs',
  'choices.apprentices.question':
    'Voulez-vous enregistrer les tuteurs et les jours d’école et voir des remarques à côté du planning ?',
  'choices.apprentices.on': 'Oui, aussi pour les mineurs',
  'choices.apprentices.what':
    'Le tuteur, les jours d’école, la durée du contrat et, si vous le souhaitez, le dix-huitième anniversaire tant qu’il est à venir. Ni école, ni résultats, ni parents, ni indemnité.',
  'choices.apprentices.law':
    'La loi sur le travail protège les travailleurs de moins de 18 ans par des journées plus courtes et plus de repos (art. 31 à 34ter). Flie avertit seulement et ne bloque rien.',
  'choices.apprentices.link': 'Ouvrir les apprentis et jeunes travailleurs',
  'officeRecords.error.other-employer':
    'Cette occupation concerne une autre entreprise. Seules celles de votre entreprise conviennent.',
  'officeRecords.error.unknown':
    'Ce travailleur ou cette occupation n’existe plus. Choisissez à nouveau.',
  'officeRecords.error.hours': 'Indiquez des heures entières par trimestre, de 1 à 650.',
  'officeRecords.error.before-request': 'La réponse est antérieure au jour de la demande.',
  'officeRecords.error.personal-data-key-missing':
    'Cette installation n’a pas encore de clé pour chiffrer ces données. Demandez à la personne qui a installé Flie de la configurer. Rien n’a été enregistré.',
  'officeRecords.error.personal-data-unreadable':
    'Flie ne peut pas déchiffrer cette liste : la clé de l’installation n’est pas celle utilisée à l’enregistrement. Demandez à la personne qui a installé Flie.',
  'workerContracts.engagement': 'Travailleur et période',
  'workerContracts.ownOnly':
    'Seulement les personnes occupées par votre entreprise. Enregistrez d’abord l’occupation auprès du travailleur.',
  'workerContracts.choose': 'Choisissez un travailleur et une période',
  'workerContracts.since': '{name}, à partir du {from}',
  'workerContracts.period': '{name}, du {from} au {to}',
  'workerContracts.quarter': 'Trimestre {number} de {year}',
  'flexiJobs.title': 'Travailleurs en flexi-job',
  'flexiJobs.intro':
    'Notez quels documents sont prêts. Le contrôle avant démarrage signale alors ce qui manque et qui n’a pas encore commencé.',
  'flexiJobs.add': 'Ajouter un flexi-job',
  'flexiJobs.change': 'Modifier les données',
  'flexiJobs.signedOn': 'Contrat-cadre signé le',
  'flexiJobs.quarters': 'Conditions vérifiées avec le secrétariat social pour',
  'flexiJobs.pensioner': 'Cette personne est-elle pensionnée ?',
  'flexiJobs.pensioner.yes': 'Oui',
  'flexiJobs.pensioner.no': 'Non',
  'flexiJobs.pensioner.unknown': 'Pas connu',
  'flexiJobs.pensionerIs': 'Pensionné : {answer}',
  'flexiJobs.list': 'Personnes enregistrées',
  'flexiJobs.empty': 'Personne n’est encore enregistré.',
  'flexiJobs.signed': 'Contrat-cadre du {date}',
  'flexiJobs.notSigned': 'Aucun contrat-cadre indiqué',
  'flexiJobs.checked': 'Conditions vérifiées : {quarters}',
  'flexiJobs.note.agreement-missing':
    'Aucun contrat-cadre indiqué. Il doit exister avant le premier travail.',
  'flexiJobs.note.agreement-late':
    'Le contrat-cadre est postérieur au premier service. Demandez à votre secrétariat social ce que cela implique.',
  'flexiJobs.note.quarter-unchecked':
    'Les conditions ne sont pas cochées comme vérifiées pour ce trimestre. Demandez à votre secrétariat social.',
  'flexiJobs.note.sector-site':
    'Prévu sur un chantier. La convention sectorielle réserve le travail sur chantier aux pensionnés ayant une formation de base à la sécurité. Demandez à votre conseiller.',
  'flexiJobs.note.sector-ended':
    'Prévu sur un chantier. La convention sectorielle sur les flexi-jobs que Flie connaît a pris fin le 30 juin 2027. Demandez à votre conseiller ce qui s’applique maintenant.',
  'flexiJobs.note.no-start': 'Travailleur en flexi-job prévu, aucun début enregistré.',
  'flexiJobs.dayFailed': 'Les remarques sur les travailleurs en flexi-job n’ont pas pu être lues.',
  'flexiJobs.open': 'Ouvrir les travailleurs en flexi-job',
  'flexiJobs.times': 'Heures de début et de fin pour le secrétariat social',
  'flexiJobs.timesIntro':
    'Seulement les semaines dont les heures sont approuvées. Imprimez la feuille et transmettez-la vous-même.',
  'flexiJobs.from': 'Du',
  'flexiJobs.to': 'Au',
  'flexiJobs.toHint': 'Au plus 92 jours.',
  'flexiJobs.tooLong': 'Choisissez une période de 1 à 92 jours.',
  'flexiJobs.show': 'Afficher les heures',
  'flexiJobs.notApproved': 'Omis parce que la semaine n’est pas approuvée : {count}.',
  'flexiJobs.sheet': 'Heures de début et de fin, flexi-job',
  'flexiJobs.period': 'Du {from} au {to}',
  'flexiJobs.day': 'Jour',
  'flexiJobs.start': 'Début',
  'flexiJobs.stop': 'Fin',
  'flexiJobs.break': 'Pause',
  'flexiJobs.minutes': '{count} min',
  'flexiJobs.noTimes': 'Aucune heure approuvée pendant cette période.',
  'flexiJobs.corrected': '* Ajouté ou corrigé ensuite par le bureau.',
  'flexiJobs.sheetNote':
    'Tiré des heures enregistrées dans Flie. Ceci ne prouve pas que le système de temps répond à la loi sur les flexi-jobs.',
  'flexiJobs.know': 'Bon à savoir',
  'flexiJobs.sector':
    'Le secteur de la construction a convenu que le travail de construction sur chantier ne se fait pas en flexi-job, sauf pour les pensionnés ayant une formation de base à la sécurité. Cela vaut jusqu’au 30 juin 2027. Cet accord lie les membres des organisations qui l’ont signé. Depuis le 1er décembre 2026 environ, il lie aussi, en principe, les autres entreprises de la CP 124, sauf si un contrat individuel écrit s’en écarte. Flie n’a trouvé aucun arrêté qui le rende obligatoire pour toutes les entreprises : demandez à votre conseiller si vous voulez vous en écarter.',
  'flexiJobs.ended':
    'La convention sectorielle sur les flexi-jobs que Flie connaît a pris fin le 30 juin 2027. Demandez à votre conseiller ce qui s’applique maintenant.',
  'flexiJobs.know.record':
    'La loi demande un système électronique qui enregistre le début et la fin exacts pour chaque travailleur en flexi-job ; une liste sur papier ne suffit pas. Si quelqu’un est trouvé au travail sans ce système, un travail à temps plein est présumé pour ce trimestre, sauf preuve contraire. Demandez à votre secrétariat social si l’enregistrement du temps de Flie suffit.',
  'flexiJobs.know.sector':
    'La CCT sectorielle demande aussi d’informer la délégation syndicale s’il y en a une, et ne donne aux travailleurs en flexi-job ni titres-repas ni timbres du secteur (art. 5 à 7).',
  'flexiJobs.know.person':
    'Vous établissez vous-même le contrat, la Dimona et le salaire, et vérifiez l’autre emploi.',
  'flexiJobs.source':
    'Loi du 16 novembre 2015, art. 6, 12, 24 et 25 ; loi du 28 juin 2026, art. 5 et 9 ; loi du 5 décembre 1968, art. 19 et 26 ; CCT CP 124 du 15 octobre 2026 (202768/CO/124). Non vérifié par un spécialiste.',
  'studentWork.title': 'Contrats d’étudiant',
  'studentWork.intro':
    'Voyez si le contrat était à temps, combien d’heures déclarées sont utilisées et ce que demande un samedi.',
  'studentWork.year': 'Année',
  'studentWork.add': 'Ajouter un étudiant',
  'studentWork.change': 'Modifier les données',
  'studentWork.signedOn': 'Contrat signé le',
  'studentWork.declared': 'Heures déclarées en Dimona pour {year}',
  'studentWork.quarterHours': 'Trimestre {number}',
  'studentWork.letterOn': 'Lettre envoyée au président de la commission paritaire le',
  'studentWork.riskOn': 'Analyse des risques signée par l’étudiant le',
  'studentWork.saturdayOnly': 'Nécessaire seulement si l’étudiant travaille le samedi.',
  'studentWork.list': 'Étudiants',
  'studentWork.empty': 'Aucun étudiant n’est encore enregistré.',
  'studentWork.signed': 'Contrat signé le {date}',
  'studentWork.notSigned': 'Aucun contrat indiqué',
  'studentWork.note.contract-missing':
    'Aucun contrat indiqué. Il doit être signé avant que l’étudiant commence.',
  'studentWork.note.contract-late':
    'Le contrat a été signé après le premier jour. Demandez à votre secrétariat social ce que cela implique.',
  'studentWork.noHours': 'Aucune heure déclarée pour {year}.',
  'studentWork.lineDeclared': 'Trimestre {number} : déclaré {declared}',
  'studentWork.line':
    'Trimestre {number} : déclaré {declared}, approuvé {approved}, prévu {planned}',
  'studentWork.lineOver':
    'Trimestre {number} : déclaré {declared}, approuvé {approved}, prévu {planned} : {over} de trop',
  'studentWork.counted':
    'En heures. L’approuvé est sans les pauses. Le prévu compte chaque service dont la semaine n’est pas encore approuvée, pauses comprises ; le chiffre réel est donc souvent un peu plus bas.',
  'studentWork.know': 'Bon à savoir',
  'studentWork.know.year':
    'Ceci compte seulement les heures dans votre entreprise. L’attestation de l’étudiant montre combien des 650 heures par an il reste.',
  'studentWork.know.saturday':
    'Le samedi, le secteur demande une lettre au président de la commission paritaire, avec une copie à la délégation syndicale s’il y en a une, et une analyse des risques signée avant le tout premier travail de l’étudiant. L’étudiant suit la formation de base à la sécurité dans les 5 jours ouvrables ; l’arrêté royal du 7 avril 2023 sur cette formation s’applique aussi. Pas de travail le samedi en cas de chômage économique cette semaine-là ou la suivante.',
  'studentWork.know.person':
    'Vous établissez vous-même le contrat et la Dimona, envoyez la lettre et vérifiez l’attestation. N’indiquez nulle part une date de naissance ou une école.',
  'studentWork.source':
    'Loi du 3 juillet 1978, art. 123 ; arrêté royal du 28 novembre 1969, art. 17bis ; CCT CP 124 du 11 septembre 2014, art. 4, 6 et 7, et du 26 juin 2023, art. 6 et 7. Non vérifié par un spécialiste.',
  'studentWork.planNote': 'Ceci est une aide. Vous pouvez publier le planning quand même.',
  'studentWork.plan.contract-missing':
    '{name} : aucun contrat d’étudiant indiqué, planning le {dates}.',
  'studentWork.plan.contract-late':
    '{name} : le contrat d’étudiant a été signé après le premier jour ; planning le {dates}.',
  'studentWork.plan.saturday-letter':
    '{name}, samedi {dates} : aucune lettre au président de la commission paritaire indiquée.',
  'studentWork.plan.saturday-risk-talk':
    '{name}, samedi {dates} : aucune analyse des risques signée avant le premier travail indiquée.',
  'studentWork.plan.saturday-safety':
    '{name}, samedi {dates} : aucune formation de base à la sécurité valable vue.',
  'studentWork.plan.saturday-unemployment':
    '{name}, samedi {dates} : du chômage économique est enregistré cette semaine-là ou la suivante. Le secteur n’admet alors pas d’étudiant ce samedi.',
  'workerRequests.title': 'Demandes écrites des travailleurs',
  'workerRequests.intro':
    'Une lettre sur le crédit-temps, un travail plus prévisible ou les motifs d’un licenciement demande une réponse avant un certain jour. Cette liste indique lequel.',
  'workerRequests.add': 'Ajouter une demande',
  'workerRequests.change': 'Modifier la demande',
  'workerRequests.kind': 'Objet de la demande',
  'workerRequests.kind.time-credit': 'Crédit-temps',
  'workerRequests.kind.predictable-work': 'Travail plus prévisible',
  'workerRequests.kind.dismissal-reasons': 'Motifs d’un licenciement',
  'workerRequests.receivedOn': 'Reçue le',
  'workerRequests.postedOn': 'Lettre recommandée postée le',
  'workerRequests.size': 'Combien de travailleurs compte votre entreprise ?',
  'workerRequests.sizeHint':
    'Le jour en dépend. Pour le crédit-temps, comptez les travailleurs au 30 juin de l’année précédant la lettre. Si vous ne le savez pas, les deux jours s’affichent.',
  'workerRequests.size.unknown': 'Pas connu',
  'workerRequests.size.up-to-10': '10 ou moins',
  'workerRequests.size.11-to-19': '11 à 19',
  'workerRequests.size.20-plus': '20 ou plus',
  'workerRequests.adviser':
    'Notre conseiller a confirmé que cette règle s’applique à ce travailleur',
  'workerRequests.given': 'Nous avons déjà donné les motifs par écrit',
  'workerRequests.answeredOn': 'Répondue le',
  'workerRequests.list': 'Demandes',
  'workerRequests.empty': 'Aucune demande n’est enregistrée.',
  'workerRequests.whatReceived': '{kind}, reçue le {date}',
  'workerRequests.whatPosted': '{kind}, postée le {date}',
  'workerRequests.answered': 'Répondue le {date}',
  'workerRequests.givenLine': 'Clôturée : motifs déjà donnés par écrit',
  'workerRequests.answerBy': 'Répondre au plus tard le {date}.',
  'workerRequests.postponeBy': 'Reporter par écrit au plus tard le {date}.',
  'workerRequests.past': 'Ce jour est passé. Demandez à votre conseiller que faire.',
  'workerRequests.rule.credit-answer':
    'Avec 10 travailleurs ou moins, vous devez accepter ou refuser : le dernier jour du mois qui suit la demande.',
  'workerRequests.rule.credit-answer-small':
    'Si vous avez 10 travailleurs ou moins : le dernier jour du mois qui suit la demande.',
  'workerRequests.rule.credit-postpone':
    'Seulement si vous voulez reporter le crédit-temps : dans le mois qui suit la demande.',
  'workerRequests.rule.predictable':
    'Avec les motifs, à partir du jour de réception : un mois, ou deux avec moins de 20 travailleurs.',
  'workerRequests.rule.predictable-large':
    'Si vous avez 20 travailleurs ou plus : un mois après la réception.',
  'workerRequests.rule.predictable-small':
    'Si vous avez moins de 20 travailleurs : deux mois après la réception.',
  'workerRequests.rule.dismissal':
    'Par lettre recommandée : deux mois à partir du troisième jour ouvrable après l’envoi. Flie compte du lundi au samedi sans les jours fériés. N’attendez pas le dernier jour : le calcul peut différer d’un jour.',
  'workerRequests.askAdviser':
    'Ce jour compte si la CCT n° 109 s’applique à ce travailleur. Demandez-le dès maintenant à votre conseiller et cochez-le ici une fois confirmé.',
  'workerRequests.know': 'Bon à savoir',
  'workerRequests.know.motive':
    'N’indiquez pas pourquoi une personne demande quelque chose ou pourquoi elle a été licenciée. Flie n’a pas de place pour cela, ni pour un scan.',
  'workerRequests.know.credit':
    'Flie n’affiche aucun nombre de mois de crédit-temps : la convention sectorielle prend fin le 31 décembre 2026 et aucune plus récente n’a été trouvée.',
  'workerRequests.know.share':
    'Plus de 5 % des travailleurs en crédit-temps en même temps, ou une autre limite fixée par le secteur ou l’entreprise ? Un ordre de priorité s’applique alors et, à la fin du mois, vous indiquez aux travailleurs à partir de quel jour ils peuvent commencer (CCT n° 103, art. 16 et 20). Pour certains travailleurs de 55 ans ou plus occupant une fonction clé, le début peut être reporté de 12 mois au maximum, avec des motifs (art. 15).',
  'workerRequests.know.dismissal':
    'Ne pas répondre à temps au sujet d’un licenciement peut coûter deux semaines de salaire. La CCT n° 109 ne couvre pas tout le monde : par exemple pas les six premiers mois de travail, ni l’intérim ni les contrats d’étudiant (art. 2).',
  'workerRequests.know.agency':
    'Un intérimaire peut aussi demander à votre entreprise un travail plus prévisible : après six mois, et une fois par période de douze mois (loi du 7 octobre 2022, art. 23).',
  'workerRequests.know.other':
    'Le congé parental, palliatif et les autres congés pour soins ont leurs propres règles, que Flie ne connaît pas. Demandez à votre secrétariat social.',
  'workerRequests.source':
    'CCT n° 103, art. 11, 14 à 16 et 20 (texte coordonné plus ancien) ; loi du 7 octobre 2022, art. 23 ; CCT n° 109, art. 2 et 5 à 7. Non vérifié par un spécialiste.',
  'workerRequests.reminder':
    'Demandes écrites de travailleurs encore sans réponse : {count}. Le premier jour est le {date}.',
  'workerRequests.open': 'Ouvrir les demandes',
  'choices.flexiJobs.title': 'Travailleurs en flexi-job',
  'choices.flexiJobs.question':
    'Voulez-vous suivre les documents des travailleurs en flexi-job dans Flie et voir qui n’a pas encore commencé ?',
  'choices.flexiJobs.on': 'Oui, par flexi-job',
  'choices.flexiJobs.what':
    'Le jour du contrat-cadre, les trimestres vérifiés et si la personne est pensionnée. Conservé chiffré. Seuls les administrateurs le voient.',
  'choices.flexiJobs.law':
    'Un contrat-cadre précède le premier travail, et chaque début et fin est enregistré (loi du 16 novembre 2015, art. 6 et 24). Flie avertit seulement et ne bloque rien.',
  'choices.flexiJobs.link': 'Ouvrir les travailleurs en flexi-job',
  'choices.studentContracts.title': 'Contrats d’étudiant',
  'choices.studentContracts.question':
    'Voulez-vous comparer les heures déclarées des étudiants avec les heures prestées et prévues ?',
  'choices.studentContracts.on': 'Oui, par étudiant',
  'choices.studentContracts.what':
    'Le jour du contrat, les heures déclarées par trimestre et les jours de la lettre et de l’analyse des risques. Conservé chiffré. Ni date de naissance, ni école, ni attestation.',
  'choices.studentContracts.law':
    'Le contrat est signé avant que l’étudiant commence (loi du 3 juillet 1978, art. 123). Le secteur a ses propres règles pour les samedis. Flie avertit seulement et ne bloque rien.',
  'choices.studentContracts.link': 'Ouvrir les contrats d’étudiant',
  'choices.workerRequests.title': 'Demandes écrites des travailleurs',
  'choices.workerRequests.question':
    'Voulez-vous que Flie indique avant quel jour répondre à la lettre d’un travailleur ?',
  'choices.workerRequests.on': 'Oui, une ligne par lettre',
  'choices.workerRequests.what':
    'Qui a demandé, lequel des trois types, le jour et quand vous avez répondu. Conservé chiffré. Ni motif, ni raison, ni scan. Seuls les administrateurs le voient et chaque consultation est notée.',
  'choices.workerRequests.law':
    'Le crédit-temps, un travail plus prévisible et les motifs d’un licenciement ont chacun leur propre délai de réponse (CCT n° 103 et 109 ; loi du 7 octobre 2022).',
  'choices.workerRequests.link': 'Ouvrir les demandes écrites',
  'contract.fact.urgentRepair':
    'Réparation ou entretien urgent pour lequel le client vous a appelé',
  'contract.hint.urgentRepair':
    'Pour de tels travaux, il n’y a pas de droit de rétractation (Code de droit économique, art. VI.73, 8°). Il subsiste pour les autres travaux de la même visite et pour les biens autres que les pièces nécessaires. Flie ne juge pas ce qui est urgent.',
  'contract.fact.withdrawalInfoOn': 'Information sur la rétractation remise le',
  'contract.fact.earlyStartAskedOn': 'Le client a demandé par écrit de commencer plus tôt le',
  'contract.fact.withdrawnOn': 'Le client vous a communiqué sa rétractation le',
  'contract.fact.donePercent': 'Part des travaux réalisée ce jour-là (%)',
  'contract.hint.donePercent':
    'Votre propre estimation, par rapport à l’ensemble du contrat. Gardez ce qui le montre, comme des photos et des heures. Les travaux ont-ils commencé avant la demande du client ? Demandez à votre conseiller si cette partie compte.',
  'contract.note.withdrawal-urgent':
    'Enregistré comme réparation ou entretien urgent demandé par le client : pas de droit de rétractation pour ces travaux. Il subsiste pour les autres travaux de la même visite et pour les biens autres que les pièces nécessaires.',
  'contract.note.withdrawal-urgent-ask':
    'Demandez à votre conseiller si c’est une réparation ou un entretien urgent. D’ici là, traitez-le comme des travaux dont le client peut se rétracter.',
  'contract.note.info-missing':
    'Aucun jour n’est enregistré pour l’information sur la rétractation. Si le client ne l’a pas reçue, il peut se rétracter jusqu’au {until}, ou 14 jours après que vous la remettez.',
  'contract.note.early-ask':
    'Pour commencer avant la fin du {date}, faites d’abord demander cela par écrit au client. Sans cette demande, un client qui se rétracte ne paie rien pour les travaux réalisés.',
  'contract.note.early-asked':
    'Le client a demandé le {asked} de commencer avant la fin du délai. Gardez la page signée avec le contrat.',
  'contract.note.early-asked-uninformed':
    'Le client a demandé le {asked} de commencer avant la fin du délai, mais aucun jour n’est enregistré pour l’information sur la rétractation. Sans cette information, un client qui se rétracte ne paie rien pour les travaux réalisés pendant le délai.',
  'contract.note.withdrawn':
    'Le client s’est rétracté le {date}. Remboursez ce que vous avez reçu pour le {due}. La feuille ci-dessous calcule la part des travaux réalisés.',
  'contract.note.withdrawn-done':
    'Le client s’est rétracté le {date}, alors que les travaux étaient entièrement réalisés après sa propre demande de commencer plus tôt. Le droit de rétractation peut alors avoir pris fin (art. VI.73, 1°). Demandez conseil avant de refuser ou de rembourser.',
  'contract.note.withdrawn-late':
    'Vous avez appris la rétractation le {date}, après le dernier jour. Un client qui l’a envoyée avant la fin du délai est dans les temps (art. VI.69, § 2). Demandez conseil avant de refuser ou de rembourser.',
  'early.title': 'Commencer pendant que le client peut se rétracter',
  'early.hint':
    'Imprimez cette page et faites-la signer par le client avec le contrat, avant le début des travaux. Notez ensuite le jour dans les contrôles ci-dessus.',
  'early.request': 'Demande de commencer plus tôt',
  'early.open': 'Ouvrir le devis',
  'early.planLine':
    '{site}, {days} : le client peut se rétracter jusqu’au {until} et aucune demande écrite de commencer n’est enregistrée.',
  'early.planLine.information':
    '{site}, {days} : le client peut se rétracter jusqu’au {until} ou plus tard, et aucun jour n’est enregistré pour l’information sur la rétractation. Sans elle, un client qui se rétracte ne paie rien pour ces travaux, même après avoir demandé de commencer plus tôt.',
  'early.planLine.never-informed':
    '{site}, {days} : aucun jour n’est enregistré pour l’information sur la rétractation, donc le client peut se rétracter jusqu’au {until}. S’il le fait, il ne paie rien pour ces travaux. Donnez l’information maintenant : il reste alors quatorze jours à partir de ce jour.',
  'early.planNote':
    'Vous pouvez planifier et travailler ces jours-là. Si le client se rétracte sans avoir demandé par écrit de commencer plus tôt, il ne paie rien pour ces travaux. La page à signer se trouve dans le devis.',
  'ready.code.early-start':
    'Le client peut se rétracter jusqu’au {until} et n’a pas demandé par écrit de commencer. Imprimez la demande (Code de droit économique, art. VI.65, § 2). Non vérifié par un spécialiste.',
  'ready.code.early-start-uninformed':
    'Le client peut se rétracter jusqu’au {until} ou plus tard, et aucun jour n’est enregistré pour l’information sur la rétractation. Sans elle, un client qui se rétracte ne paie rien pour ces travaux (Code de droit économique, art. VI.71, § 4). Non vérifié par un spécialiste.',
  'ready.code.early-start-never-informed':
    'Aucun jour n’est enregistré pour l’information sur la rétractation, donc le client peut se rétracter jusqu’au {until} et ne paie alors rien pour ces travaux. Donnez l’information maintenant : il reste quatorze jours à partir de ce jour (Code de droit économique, art. VI.68 et VI.71, § 4). Non vérifié par un spécialiste.',
  'early.source':
    'Code de droit économique, art. VI.65, § 2, et VI.68 à VI.73. Il n’existe pas de modèle officiel pour cette demande et aucun spécialiste n’a vérifié le texte.',
  'early.paper.title': 'Demande de commencer pendant le délai de rétractation',
  'early.paper.contract': 'Contrat : {subject}, signé le {date}.',
  'early.paper.ask':
    'Je demande expressément à l’entreprise de commencer les travaux avant la fin de mon délai de rétractation de 14 jours.',
  'early.paper.done':
    'Je reconnais que je n’ai plus de droit de rétractation une fois que l’entreprise a pleinement exécuté le contrat.',
  'early.paper.share':
    'Si je me rétracte avant, je paie une part du prix total pour les travaux réalisés jusqu’au jour où j’en informe l’entreprise.',
  'early.paper.right': 'Je peux encore me rétracter jusqu’au {until} inclus, sans donner de motif.',
  'early.paper.sign': 'Date, nom et signature du client :',
  'early.sheet.title': 'Après la rétractation',
  'early.sheet.withdrawn': 'Le client a communiqué sa rétractation à l’entreprise le {date}.',
  'early.sheet.refund':
    'Remboursez ce que le client a payé pour le {due} au plus tard, par le même moyen de paiement.',
  'early.sheet.doubt.late':
    'L’entreprise l’a appris après le dernier jour. Demandez d’abord à votre conseiller si la rétractation est encore valable. Si oui, remboursez ce que le client a payé pour le {due} au plus tard, par le même moyen de paiement.',
  'early.sheet.doubt.done':
    'Les travaux étaient entièrement réalisés après la demande du client de commencer plus tôt. Demandez d’abord à votre conseiller si le client peut encore se rétracter (art. VI.73, 1°). Si oui, remboursez ce que le client a payé pour le {due} au plus tard, par le même moyen de paiement.',
  'early.sheet.price': 'Prix total du devis, TVA comprise : {price}.',
  'early.sheet.amount':
    'Part des travaux réalisée : {percent} %. Le montant proportionnel est de {amount}.',
  'early.sheet.without.request':
    'Aucune demande écrite de commencer plus tôt n’est enregistrée avant la rétractation ; Flie n’affiche donc aucun montant pour les travaux réalisés. Demandez conseil.',
  'early.sheet.without.information':
    'Aucun jour n’est enregistré pour l’information sur la rétractation ; Flie n’affiche donc aucun montant pour les travaux réalisés : un client qui ne l’a pas reçue ne supporte aucun coût. Demandez conseil.',
  'early.sheet.without.share':
    'Notez la part des travaux réalisée pour voir le montant proportionnel.',
  'early.sheet.note':
    'Si le prix total est excessif, la part est calculée sur la valeur du marché. Flie ne rembourse rien et ne juge pas la rétractation.',
  'shortcoming.title': 'Travaux ou marchandises non livrés',
  'shortcoming.hint':
    'Un sous-traitant qui ne vient pas ou laisse des défauts, ou un fournisseur qui ne livre pas : ce qui était convenu, ce qui manque, et la mise en demeure.',
  'shortcoming.list': 'Dossiers',
  'shortcoming.none': 'Pas encore de dossier.',
  'shortcoming.add': 'Ouvrir un dossier',
  'shortcoming.site': 'Chantier',
  'shortcoming.choose': 'Choisissez',
  'shortcoming.party': 'Sous-traitant ou commande',
  'shortcoming.partyHint': 'Les sous-traitants viennent d’Employeurs, les commandes d’Achats.',
  'shortcoming.order': 'Commande : {name}',
  'shortcoming.agreed': 'Ce qui était convenu',
  'shortcoming.missing': 'Ce qui manque',
  'shortcoming.missingHint':
    'Décrivez les travaux ou les marchandises. Ne nommez pas de travailleurs.',
  'shortcoming.since': 'Manque depuis',
  'shortcoming.sinceMeta': 'depuis le {date}',
  'shortcoming.proof': 'Ce que Flie contient et qui le montre',
  'shortcoming.proofNone':
    'Rien à choisir : ni jours planifiés, ni remarques ouvertes, ni marchandises non livrées pour cette partie sur ce chantier.',
  'shortcoming.proofDay': '{date}, personnes prévues : {people}',
  'shortcoming.proofSnag': '{text} (photos : {photos})',
  'shortcoming.proofLine': '{item} : {quantity} {unit} non livrés',
  'shortcoming.termOn': 'Délai : dernier jour pour livrer',
  'shortcoming.termHint': 'Vous le choisissez. La loi ne donne pas de nombre de jours.',
  'shortcoming.sentOn': 'Mise en demeure envoyée le',
  'shortcoming.sentHow': 'Mode d’envoi',
  'shortcoming.sentHowHint':
    'Un e-mail non lu ne compte peut-être que si l’autre partie a accepté cette adresse au préalable.',
  'shortcoming.sent.registered': 'Lettre recommandée',
  'shortcoming.sent.email': 'E-mail',
  'shortcoming.sent.hand': 'Remise en main propre',
  'shortcoming.sent.other': 'Autrement',
  'shortcoming.answer': 'Leur réponse',
  'shortcoming.costs': 'Ce que la solution a coûté',
  'shortcoming.cost': 'Coût {number} : pour quoi',
  'shortcoming.costAmount': 'Montant en euros',
  'shortcoming.costHours': 'Heures propres, par exemple 12 ou 7:30',
  'shortcoming.costAdd': 'Ajouter un coût',
  'shortcoming.costRemove': 'Supprimer le coût {number}',
  'shortcoming.owed': 'Encore dû à cette partie, en euros',
  'shortcoming.owedHint': 'Selon votre calcul d’après le contrat et les factures.',
  'shortcoming.closedOn': 'Dossier clôturé le',
  'shortcoming.wrongNumber':
    'Vérifiez les montants et les heures : chaque coût demande l’un des deux.',
  'shortcoming.state.draft': 'Mise en demeure non envoyée',
  'shortcoming.state.sent': 'Envoyée, sans délai indiqué',
  'shortcoming.state.running': 'Délai jusqu’au {date}',
  'shortcoming.state.passed': 'Délai écoulé le {date}',
  'shortcoming.state.closed': 'Clôturé le {date}',
  'shortcoming.sentLocked':
    'La mise en demeure a été envoyée. Demandez au bureau de modifier ce dossier.',
  'shortcoming.confirmRemove': 'Supprimer le dossier sur {name} ?',
  'shortcoming.facts':
    'Coûts notés : {amount} et {hours} heures propres. Encore dû à cette partie : {owed}. Flie ne dit pas si vous pouvez compenser l’un par l’autre.',
  'shortcoming.letters': 'Projets de lettre',
  'shortcoming.letter.notice': 'Mise en demeure',
  'shortcoming.letter.suspend': 'Suspendre le paiement',
  'shortcoming.letter.replace': 'Remplacer cette partie',
  'shortcoming.condition.notice':
    'En règle, la loi demande une mise en demeure avant de réclamer des dommages, la résolution ou une réduction du prix (Code civil, art. 5.83). Elle doit dire clairement que vous exigez l’exécution (art. 5.231). Votre contrat peut prévoir autre chose.',
  'shortcoming.condition.suspend':
    'Vous ne pouvez suspendre votre propre prestation que de bonne foi, jusqu’à ce que l’autre partie exécute. Lorsqu’une notification est requise, elle est écrite et donne la raison et les circonstances (Code civil, art. 5.239). À vos risques : consultez d’abord votre conseiller.',
  'shortcoming.condition.replace':
    'Sans juge ni clause du contrat, le remplacement n’est possible qu’en cas d’urgence ou d’autres circonstances exceptionnelles, après avoir pris des mesures utiles pour constater le manquement, et par une notification écrite qui indique les manquements et ces circonstances (Code civil, art. 5.85). À vos risques : consultez d’abord votre conseiller.',
  'shortcoming.reason': 'Raison et circonstances pour cette lettre',
  'shortcoming.reasonHint': 'Sur le papier seulement. Flie ne le conserve pas.',
  'shortcoming.doc.to': 'À : {name}',
  'shortcoming.doc.notice': 'MISE EN DEMEURE. Chantier : {site}',
  'shortcoming.doc.suspend': 'NOTIFICATION DE SUSPENSION DU PAIEMENT. Chantier : {site}',
  'shortcoming.doc.replace': 'NOTIFICATION DE REMPLACEMENT. Chantier : {site}',
  'shortcoming.doc.agreed': 'Nous avions convenu : {text}',
  'shortcoming.doc.missing': 'Manque depuis le {date} : {text}',
  'shortcoming.doc.days': 'Vous étiez prévu sur le chantier le :',
  'shortcoming.doc.snags': 'Ces défauts sont ouverts :',
  'shortcoming.doc.goods': 'Ces marchandises ne sont pas arrivées :',
  'shortcoming.doc.demand':
    'Par la présente, nous vous mettons en demeure et exigeons que vous exécutiez ce qui était convenu, au plus tard le {term}.',
  'shortcoming.doc.rights':
    'À défaut, nous conservons tous nos droits découlant du contrat et de la loi.',
  'shortcoming.doc.noticed':
    'Nous vous avons mis en demeure le {sent}, avec un délai jusqu’au {term}.',
  'shortcoming.doc.suspendText':
    'Nous suspendons le paiement de ce que nous vous devons encore jusqu’à ce que vous exécutiez ou offriez d’exécuter. Raison et circonstances : {reason}',
  'shortcoming.doc.replaceText':
    'Nous vous remplaçons par une autre partie pour ce qui manque. Circonstances qui le justifient : {reason}',
  'shortcoming.doc.sign': 'Pour l’entreprise :',
  'shortcoming.source':
    'Règles lues dans le Code civil, livre 5 (en vigueur depuis le 1er janvier 2023) ; les contrats plus anciens peuvent suivre l’ancien Code. Non vérifié par un spécialiste. Flie n’envoie rien et ne dit pas qui est en faute.',
  'stop.title': 'Travaux arrêtés',
  'costs.title': 'Estimation et coûts',
  'costs.back': 'Retour aux chantiers',
  'costs.noEstimate':
    'Aucun devis de ce projet n’est accepté ; il n’y a donc pas d’estimation à comparer.',
  'costs.bought': 'Biens et travaux achetés',
  'costs.planned.material': 'Estimé : matériel',
  'costs.planned.machine': 'Estimé : machines',
  'costs.planned.other': 'Estimé : autres',
  'costs.plannedTotal': 'Estimé hors main-d’œuvre',
  'costs.invoices': 'Factures de fournisseurs, hors TVA ({count})',
  'costs.receipts': 'Reçus approuvés, TVA comprise ({count})',
  'costs.recordedTotal': 'Enregistré jusqu’ici',
  'costs.over': '{amount} de plus que l’estimation',
  'costs.left': 'Il reste {amount} de l’estimation',
  'costs.withoutCost': 'Lignes de devis sans coût, exclues de l’estimation : {count}',
  'costs.orders':
    'Commandes sur les chantiers du projet sans facture associée, absentes de ces chiffres : {count}',
  'costs.boughtHint':
    'L’estimation est le coût unitaire des devis acceptés. Seules les factures liées à ce projet comptent, y compris celles d’un sous-traitant, même si le devis reprend ce travail comme main-d’œuvre.',
  'costs.hours': 'Heures',
  'costs.plannedHours': 'Main-d’œuvre estimée en heures',
  'costs.approvedHours': 'Heures approuvées sur les chantiers du projet',
  'costs.hoursPart': 'Le chantier est long : seules les heures à partir du {date} comptent ici.',
  'costs.hoursHint':
    'La main-d’œuvre en jours ou au forfait n’est pas dans les heures estimées. Flie ne conserve aucun coût salarial ; les heures ne sont donc pas converties en euros.',
  'stop.hint':
    'Quand un client arrête les travaux : ce qui a été fait et acheté, ce qui est encore prévu, et une feuille pour le décompte.',
  'stop.stopped': 'Les travaux ont été arrêtés le {date}.',
  'stop.work': 'Ce que Flie contient',
  'stop.hours': 'Heures approuvées sur les chantiers : {hours}',
  'stop.hoursPart':
    'Heures approuvées sur les chantiers depuis le {date} : {hours}. Les heures plus anciennes ne sont pas comptées.',
  'stop.hoursUnknown': 'Heures approuvées : inconnues',
  'stop.goods': 'Matériaux et livraisons',
  'stop.goodsNone': 'Aucun matériau ni livraison enregistré.',
  'stop.booked': 'Utilisé : {item}, {quantity} {unit}',
  'stop.delivered': 'Livré : {item}, {quantity} {unit}',
  'stop.shifts': 'Prestations encore planifiées',
  'stop.shiftsNone': 'Aucune prestation ultérieure n’est planifiée sur ces chantiers.',
  'stop.shift': '{date}, {site} : {people} prévus',
  'stop.toPlan': 'Modifier le planning',
  'stop.orders': 'Commandes que vous pouvez peut-être encore annuler',
  'stop.ordersNone': 'Aucune commande ouverte.',
  'stop.toPurchases': 'Aller aux achats',
  'stop.facts': 'Comment les travaux se sont arrêtés',
  'stop.choose': 'Choisissez',
  'stop.reason': 'Pourquoi les travaux se sont arrêtés',
  'stop.reasonHint': 'Flie ne prépare une feuille pour le client que pour le premier cas.',
  'stop.reason.customer': 'Le client ne veut plus les travaux',
  'stop.reason.withdrawal': 'Le client s’est rétracté dans les 14 jours',
  'stop.reason.default': 'Un manquement grave, de l’entreprise ou du client',
  'stop.reason.other': 'Autre chose, ou d’un commun accord',
  'stop.stoppedOn': 'Arrêtés le',
  'stop.told': 'Comment le client l’a fait savoir',
  'stop.told.registered': 'Lettre recommandée',
  'stop.told.email': 'E-mail',
  'stop.told.spoken': 'Oralement',
  'stop.told.other': 'Autrement',
  'stop.contractOn': 'Date du contrat',
  'stop.contractHint':
    'Les contrats à partir du 1er septembre 2027 suivent un nouvel article du Code civil.',
  'stop.fixedPrice': 'Travaux à prix fixe',
  'stop.yes': 'Oui',
  'stop.no': 'Non',
  'stop.done': 'Part exécutée, en pour cent',
  'stop.doneHint':
    'Par ligne du devis accepté, hors TVA. Une ligne vide compte comme rien d’exécuté.',
  'stop.linesNone':
    'Ce projet n’a pas de devis accepté dans Flie : il n’y a donc pas de prix à répartir.',
  'stop.materials': 'Acheté pour les travaux et non utilisé',
  'stop.materialsHint':
    'N’indiquez pas ce qui est déjà compris dans les travaux exécutés, pour ne rien compter deux fois. Montants hors TVA.',
  'stop.material': 'Article {number}',
  'stop.materialAmount': 'Coût en euros, hors TVA',
  'stop.returnable': 'Peut-on le retourner ?',
  'stop.materialRemove': 'Supprimer l’article {number}',
  'stop.materialAdd': 'Ajouter un article',
  'stop.takeDeliveries': 'Partir des livraisons',
  'stop.received': 'Déjà reçu du client, en euros hors TVA',
  'stop.receivedHint':
    'Acomptes et factures payées ; ce montant est déduit. Facturé jusqu’ici : {amount}.',
  'stop.wrongNumber':
    'Vérifiez les nombres : des pourcentages entiers de 0 à 100, et un montant par article.',
  'stop.confirmRemove': 'Supprimer ce qui a été noté sur l’arrêt de ces travaux ?',
  'stop.sheet': 'Feuille pour le décompte',
  'stop.law.old':
    'Contrat avant le 1er septembre 2027 : ancien Code civil, art. 1794. Un client peut arrêter des travaux à prix fixe, en indemnisant l’entrepreneur de ses dépenses, de son travail et de ce qu’il aurait pu gagner.',
  'stop.law.new':
    'Contrat à partir du 1er septembre 2027 : Code civil, art. 7.4.32. Un client qui résilie le contrat rembourse les dépenses, les pertes, les prestations fournies et, sauf usages contraires, le bénéfice perdu.',
  'stop.law.unknown': 'Notez la date du contrat : elle détermine l’article applicable.',
  'stop.noClaim.reason':
    'Flie ne prépare pas de feuille ici. Après une rétractation, un manquement grave ou un accord, d’autres règles s’appliquent : voyez les vérifications du contrat dans le devis, ou consultez votre conseiller.',
  'stop.noClaim.public':
    'Flie ne prépare pas de feuille pour un marché public : d’autres règles s’y appliquent. Si l’autorité retire du travail ou l’arrête un temps, voyez les art. 80, § 5, et 38/12 de l’arrêté royal du 14 janvier 2013 : vous pouvez avoir droit à une indemnité.',
  'stop.noClaim.contract-day': 'Notez la date du contrat pour voir la feuille.',
  'stop.noClaim.price':
    'L’ancien article concerne les travaux à prix fixe. Notez que le prix est fixe pour voir la feuille, ou consultez votre conseiller.',
  'stop.version.own': 'Pour l’entreprise',
  'stop.version.customer': 'Pour le client',
  'stop.doc.title': 'Décompte après l’arrêt des travaux : {project}',
  'stop.doc.stopped': 'Le client a arrêté les travaux le {date}. Tous les montants sont hors TVA.',
  'stop.doc.line': 'Travaux',
  'stop.doc.price': 'Prix convenu',
  'stop.doc.done': 'Exécuté',
  'stop.doc.doneAmount': 'Montant exécuté',
  'stop.doc.margin': 'Marge prévue non réalisée',
  'stop.doc.marginUnknown': 'marge inconnue',
  'stop.doc.workDone': 'Travaux exécutés : {amount}',
  'stop.doc.kept': 'Acheté pour les travaux, ne peut être retourné : {amount}',
  'stop.doc.keptLine': '{item} : {amount}',
  'stop.doc.marginTotal': 'Bénéfice perdu sur les travaux non exécutés ({left}) : {amount}',
  'stop.doc.marginPart': 'Certaines lignes n’ont pas de marge connue et ne sont pas comptées.',
  'stop.doc.received': 'Déjà reçu, déduit : {amount}',
  'stop.doc.total': 'Total : {amount}',
  'stop.doc.invoiced':
    'Facturé jusqu’ici : {amount}. Ce qui est facturé et non payé n’est pas déduit.',
  'stop.doc.undecided': 'Articles sans réponse sur le retour, non comptés : {count}',
  'stop.source':
    'Non vérifié par un spécialiste. Une clause du contrat peut fixer un autre montant et, pour un consommateur, une telle clause peut être abusive. Ce que l’équipe gagne ailleurs pendant ce temps doit peut-être être déduit. Consultez votre conseiller avant d’envoyer ceci.',
  'stop.invoice': 'Facture à partir de cette feuille',
  'stop.invoice.hint':
    'Flie fait un brouillon avec le travail exécuté, les marchandises que vous gardez et le bénéfice perdu, et déduit ce que vous avez déjà facturé. L’argent reçu sans facture n’est pas déduit. Vérifiez le brouillon avant de l’émettre.',
  'stop.invoice.prepare': 'Préparer la facture',
  'stop.invoice.make': 'Faire le brouillon',
  'stop.invoice.draft': 'Un brouillon a été fait à partir de cette feuille',
  'stop.invoice.made': 'La facture {number} a été faite à partir de cette feuille',
  'stop.invoice.tax': 'Taux de TVA pour les marchandises et le bénéfice perdu',
  'stop.invoice.taxHint': 'Le travail exécuté garde le taux du devis.',
  'stop.invoice.vat':
    'La Cour de justice européenne considère ce qu’un client doit après avoir arrêté des travaux commencés, que l’entrepreneur était prêt à terminer, comme le prix d’un service, donc avec TVA (C-622/23, 28 novembre 2024). Flie n’a trouvé aucune page de l’administration fiscale belge à ce sujet. Demandez à votre comptable quel taux s’applique.',
  'stop.invoice.total': 'Total hors TVA : {amount}',
  'stop.invoice.nothing':
    'Il ne reste rien à facturer. Si vous avez trop facturé, faites une note de crédit sur cette facture.',
  'stop.invoice.tooMany': 'Une facture compte au plus {max} lignes. Faites celle-ci à la main.',
  'stop.invoice.done': '{line} ({percent} % exécuté)',
  'stop.invoice.margin': 'Bénéfice perdu sur la partie non exécutée',
  'stop.invoice.before': 'Déjà facturé',
  'choices.renovationLoans.title': 'Prêts à la rénovation des clients',
  'choices.renovationLoans.question':
    'Le bureau note-t-il sur un devis qu’un client particulier demande un prêt à la rénovation ?',
  'choices.renovationLoans.off': 'Non : le bureau le suit ailleurs',
  'choices.renovationLoans.on':
    'Oui : les administrateurs notent le prêteur et au plus quatre dates',
  'choices.renovationLoans.what':
    'Le prêteur, les dates de demande, d’accord et de signature, et le jour d’un acompte reçu sans facture : cela dit quelque chose des finances d’un client. Jamais un revenu ni un montant. C’est conservé chiffré et supprimé après trois années civiles complètes sans modification, quand le client est effacé, ou quand vous le supprimez. Le désactiver masque tout et ne supprime rien.',
  'choices.renovationLoans.law':
    'Certains prêteurs refusent des travaux signés, payés, facturés ou commencés trop tôt. Flie montre leur règle et les dates, ne bloque rien et ne dit jamais qu’un prêt est assuré. Aucun spécialiste n’a relu ceci.',
  'choices.renovationLoans.link': 'Ouvrir les devis',
  'loan.title': 'Le client demande un prêt à la rénovation',
  'loan.intro':
    'Uniquement pour un client particulier qui vous le dit. Ne notez ni revenu ni montant.',
  'loan.lender': 'Prêteur',
  'loan.lender.none': 'Aucun prêt à la rénovation noté',
  'loan.lender.swcs': 'Wallonie : SWCS (Rénopack, Rénoprêt)',
  'loan.lender.flw': 'Wallonie : Fonds du Logement',
  'loan.lender.flanders': 'Flandre : Mijn VerbouwLening',
  'loan.lender.other': 'Un autre prêteur',
  'loan.appliedOn': 'Prêt demandé le',
  'loan.approvedOn': 'Projet approuvé par le prêteur le',
  'loan.signedOn': 'Prêt signé le',
  'loan.depositOn': 'Acompte reçu sans facture le',
  'loan.depositHint':
    'Uniquement le jour, jamais le montant. Un acompte doit être facturé au plus tard le 15 du mois suivant (arrêté royal n° 1, art. 4).',
  'loan.rule.swcs':
    'La SWCS l’indique sur son site : avant la signature du prêt, les travaux ne peuvent pas débuter et aucun acompte ne peut être versé (30 septembre 2026 ; consigne du prêteur, pas une loi). Son règlement demande aussi qu’aucun engagement contractuel n’ait été pris, sans dire jusqu’à quel jour : demandez à la SWCS quand le contrat d’entreprise peut être signé. Tous les travaux sont réalisés dans les deux ans de la signature du prêt. Les documents fournis avec la demande datent de moins de six mois. Source : règlements des crédits SWCS, arrêté du 8 octobre 2026 : règlement général, art. III-5, III-9 et IV-5 ; règlement spécifique, art. III-7.',
  'loan.rule.flw':
    'Le client introduit sa demande avant le contrat, et les travaux ne commencent pas tant que le Fonds n’a pas validé le projet technique. Tous les travaux sont réalisés dans les deux ans de la signature du prêt ; le Fonds peut ajouter un an. Source : Fonds du Logement de Wallonie, règlement spécifique des crédits du 8 octobre 2026, art. 3 et 22.',
  'loan.rule.flanders':
    'Le prêt repose sur des devis de 6 mois au plus à la demande, ou de 12 mois pour une association de copropriétaires. Il est versé sur des factures datées à partir de la demande, et prélevé au plus tard 36 mois après la signature. Source : arrêté flamand relatif à l’énergie du 19 novembre 2010, art. 7.9.2/0/15 et 7.9.2/0/16. Une modification du 12 décembre 2025 n’a pas été lue.',
  'loan.rule.other':
    'Flie ne connaît pas les règles de ce prêteur. Demandez-lui ce qui peut être signé, payé ou commencé avant l’octroi du prêt.',
  'loan.event.accepted': 'devis accepté le {day}',
  'loan.event.signed': 'contrat signé le {day}',
  'loan.event.paid': 'acompte reçu sans facture le {day}',
  'loan.event.invoiced': 'première facture du projet datée du {day}',
  'loan.event.planned': 'première prestation sur les chantiers du projet le {day}',
  'loan.note.before-application':
    'Signé, payé, facturé ou planifié avant la demande de prêt : {events}. Demandez au prêteur ce que cela implique pour le prêt avant de continuer.',
  'loan.note.before-approval':
    'Planifié avant l’accord du prêteur sur le projet : {events}. Demandez au prêteur quand les travaux peuvent commencer.',
  'loan.note.before-signature':
    'Payé, facturé ou planifié avant la signature du prêt, ou aucune signature n’est notée : {events}. La SWCS ne veut ni acompte ni travaux avant ce jour. Demandez à la SWCS avant de continuer.',
  'loan.note.apply-first':
    'Aucune date de demande n’est encore notée. Demandez au client si la demande est introduite avant de faire signer, d’accepter un acompte, de facturer ou de planifier les travaux.',
  'loan.note.old-6':
    'Le devis envoyé le {day} avait plus de 6 mois à la demande. Cela n’est admis que pour une association de copropriétaires. Demandez au prêteur s’il faut un nouveau devis.',
  'loan.note.old-12':
    'Le devis envoyé le {day} avait plus de 12 mois à la demande. Demandez au prêteur s’il faut un nouveau devis.',
  'loan.note.done-by':
    'Tous les travaux sont réalisés pour le {day}, deux ans après la signature du prêt.',
  'loan.kept':
    'Conservé chiffré. Supprimé après trois années civiles complètes sans modification, ou quand le client est effacé.',
  'loan.off':
    'Un prêt à la rénovation est noté ici. L’entreprise a désactivé cette fonction, il est donc masqué. Vous pouvez le supprimer.',
  'loan.remove': 'Supprimer le prêt à la rénovation',
  'loan.confirmRemove': 'Supprimer ce qui est noté sur le prêt à la rénovation de ce client ?',
  'loan.saved': 'Enregistré.',
  'loan.removed': 'Supprimé.',
  'loan.personal-data-key-missing':
    'Cette installation n’a pas de clé pour chiffrer les données personnelles : rien ne peut être noté ni lu sur un prêt à la rénovation. La personne qui gère l’installation peut configurer la clé.',
  'loan.personal-data-unreadable':
    'Ce qui est noté ici ne peut pas être ouvert avec la clé de cette installation. Vous pouvez le supprimer et le noter à nouveau.',
  'publicAdvance.title': 'Avance',
  'publicAdvance.open': 'Avance : données, montant et demande',
  'publicAdvance.hint':
    'Depuis 2024, beaucoup de pouvoirs publics doivent payer une avance à une petite ou moyenne entreprise. Indiquez ce que disent les documents du marché. Flie montre ce que dit la loi et imprime la demande ; vous vérifiez, envoyez et comptabilisez.',
  'publicAdvance.answer': 'Une avance est-elle due ?',
  'publicAdvance.none': 'Rien n’est encore rempli.',
  'publicAdvance.answer.due': 'La loi impose une avance.',
  'publicAdvance.answer.documents': 'Seulement si les documents du marché le prévoient.',
  'publicAdvance.answer.missing': 'Pas encore connu : une donnée manque.',
  'publicAdvance.notDue.authority':
    'L’obligation vaut pour l’État, les régions, les communautés et les autorités locales, et pour les organismes qu’ils financent principalement et contrôlent (art. 12/1).',
  'publicAdvance.notDue.kind':
    'L’obligation ne vaut pas pour le financement, le leasing, la location, l’assurance ou les abonnements (art. 12/1).',
  'publicAdvance.notDue.procedure':
    'Sans publication préalable, l’obligation n’existe que pour les motifs cités à l’art. 12/1.',
  'publicAdvance.notDue.short': 'Le marché dure moins de deux mois (art. 12/1).',
  'publicAdvance.notDue.small-value':
    'La valeur estimée est inférieure à 30 000 €, ces articles ne s’appliquent donc pas (art. 92).',
  'publicAdvance.notDue.size':
    'Votre entreprise est grande ; l’obligation vaut pour les petites et moyennes entreprises (art. 12/1).',
  'publicAdvance.missing.authority': 'Manque : le type d’autorité.',
  'publicAdvance.missing.procedure': 'Manque : la procédure de passation.',
  'publicAdvance.missing.duration': 'Manque : la durée du marché en mois.',
  'publicAdvance.missing.size': 'Manque : la taille de votre entreprise.',
  'publicAdvance.missing.estimate':
    'Manque : la valeur estimée par l’autorité, dans le marché public.',
  'publicAdvance.missing.value': 'Manque : la valeur du marché, dans l’étendue du projet.',
  'publicAdvance.amount':
    '{percentage} de la valeur de référence de {reference} : {amount} (art. 12/2, 12/3 et 12/5).',
  'publicAdvance.amountWithoutVat': 'Hors TVA : {percentage} de {reference} font {amount}.',
  'publicAdvance.amountWithVat': 'Avec {rate} de TVA : {percentage} de {reference} font {amount}.',
  'publicAdvance.reverse':
    'La loi compte toutes les taxes. On ne sait pas comment cela s’applique quand l’autorité déclare elle-même la TVA ; demandez-le-lui.',
  'publicAdvance.capped': 'Plafonné à 225 000 € (art. 12/1).',
  'publicAdvance.noAmount':
    '{percentage} s’applique. Remplissez la valeur et la durée pour voir le montant.',
  'publicAdvance.documentsNone': 'Aucun pourcentage des documents n’est rempli.',
  'publicAdvance.checkEstimate':
    'L’estimation de l’autorité n’est pas remplie. Vérifiez qu’elle atteint 30 000 €.',
  'publicAdvance.chooseSize':
    'Choisissez la taille de votre entreprise dans les choix de l’entreprise',
  'publicAdvance.law':
    'Loi du 17 juin 2016 relative aux marchés publics, art. 12/1 à 12/8. Les tranches conditionnelles et les reconductions ne comptent pas, et les documents peuvent lier l’avance à un permis (art. 12/5 et 12/6). Aucun délai de paiement n’a été trouvé, Flie n’affiche donc pas d’échéance. Simple conseil ; aucun spécialiste ne l’a vérifié.',
  'publicAdvance.facts': 'D’après les documents du marché',
  'publicAdvance.value': 'Valeur hors TVA : {amount}. Modifiez-la dans l’étendue du projet.',
  'publicAdvance.valueNone': 'Pas encore de valeur. Remplissez-la dans l’étendue du projet.',
  'publicAdvance.authority': 'Type d’autorité',
  'publicAdvance.authority.public':
    'État, région, communauté, autorité locale, ou organisme qu’ils financent principalement et contrôlent',
  'publicAdvance.authority.other': 'Un autre adjudicateur',
  'publicAdvance.procedure': 'Procédure de passation',
  'publicAdvance.procedureHint':
    'Les motifs de l’art. 12/1 : une valeur sous le montant de l’arrêté, ou aucune offre appropriée lors d’une procédure antérieure (art. 42, § 1er, 1°, a) et c)), et des produits pour la recherche (4°, a)). La décision d’attribution cite le motif ; en cas de doute, demandez à l’autorité.',
  'publicAdvance.procedure.published': 'Avec publication',
  'publicAdvance.procedure.unpublished':
    'Négociée sans publication préalable, pour un motif cité à l’art. 12/1',
  'publicAdvance.procedure.unpublishedOther':
    'Négociée sans publication préalable, pour un autre motif',
  'publicAdvance.duration': 'Durée en mois',
  'publicAdvance.durationHint':
    'Une décimale est permise, comme 1,5. Sans les tranches conditionnelles ni les reconductions.',
  'publicAdvance.documents': 'Pourcentage dans les documents (facultatif)',
  'publicAdvance.documentsHint': 'Au maximum 20 %. Laissez vide si les documents n’en citent pas.',
  'publicAdvance.vat': 'TVA sur le marché',
  'publicAdvance.vat.21': '21 %',
  'publicAdvance.vat.12': '12 %',
  'publicAdvance.vat.6': '6 %',
  'publicAdvance.vat.0': 'Sans TVA',
  'publicAdvance.vat.reverse': 'Autoliquidation par l’autorité',
  'publicAdvance.excluded': 'Financement, leasing, location, assurance ou abonnement ?',
  'publicAdvance.ownSetOff': 'Les documents fixent-ils eux-mêmes la récupération de l’avance ?',
  'publicAdvance.no': 'Non',
  'publicAdvance.yes': 'Oui',
  'publicAdvance.askedOn': 'Demandée le',
  'publicAdvance.askedHint': 'La date de votre demande écrite.',
  'publicAdvance.receivedOn': 'Reçue le',
  'publicAdvance.received': 'Montant reçu (€)',
  'publicAdvance.badValue':
    'Vérifiez la durée (une décimale au plus), le pourcentage (20 au plus) et le montant.',
  'publicAdvance.confirmRemove': 'Supprimer les données sur cette avance ?',
  'publicAdvance.setOff': 'Quand elle est récupérée',
  'publicAdvance.setOff.hint':
    'Une créance payée moins pour cette raison n’est pas impayée. Flie prend vos créances comme travaux exécutés (art. 12/8).',
  'publicAdvance.setOff.ahead':
    'À partir de {at} de travaux exécutés ({percent} du marché), {half} est récupérée.',
  'publicAdvance.setOff.reached':
    'Vos créances dépassent {at} ({percent} du marché) : {half} est récupérée, un paiement peut donc être plus bas.',
  'publicAdvance.setOff.half': 'la moitié de l’avance',
  'publicAdvance.claimSetOff':
    'Pour la déclaration de créance {label}, attendez environ {left} au lieu de {amount}, TVA comprise : {taken} de l’avance est récupéré.',
  'publicAdvance.claimSetOff.noVat':
    'Pour la déclaration de créance {label}, attendez environ {left} au lieu de {amount}, hors TVA : {taken} de l’avance est récupéré.',
  'publicAdvance.setOff.own':
    'Les documents du marché fixent leur propre rythme. Consultez-les avant de réclamer un paiement plus bas.',
  'publicAdvance.setOff.noValue':
    'Remplissez la valeur dans l’étendue du projet pour voir les montants.',
  'publicAdvance.letter': 'La demande',
  'publicAdvance.letterHint':
    'L’autorité paie après une demande écrite et datée (AR du 14 janvier 2013, art. 67, § 2). Vérifiez, complétez et envoyez-la vous-même ; rien n’est conservé ici.',
  'publicAdvance.language': 'Langue de la lettre',
  'choices.outside.off': 'Non',
  'choices.outside.years': 'Années de conservation après clôture',
  'choices.outside.yearsHint':
    'De 1 à 10 ans après la clôture. Ensuite Flie supprime, même si ceci est désactivé. Chacun a aussi un bouton Supprimer.',
  'choices.companySize.title': 'Taille de votre entreprise',
  'choices.companySize.question':
    'Quelle est la taille de votre entreprise pour les marchés publics ?',
  'choices.companySize.none': 'Non choisi',
  'choices.companySize.micro':
    'Moins de 10 personnes et au plus 2 millions € de chiffre d’affaires ou de bilan',
  'choices.companySize.small':
    'Moins de 50 personnes et au plus 10 millions € de chiffre d’affaires ou de bilan',
  'choices.companySize.medium':
    'Moins de 250 personnes et au plus 50 millions € de chiffre d’affaires ou 43 millions € de bilan',
  'choices.companySize.large': 'Plus grande',
  'choices.companySize.law':
    'Elle détermine l’avance sur un marché public (loi du 17 juin 2016, art. 12/3). On ne sait pas ici si les entreprises liées comptent ; demandez à votre comptable.',
  'choices.paymentHolds.title': 'Lettres d’un créancier qui saisit ce que vous devez',
  'choices.paymentHolds.question': 'Voulez-vous suivre ces lettres et être averti avant de payer ?',
  'choices.paymentHolds.on': 'Oui, chiffrées',
  'choices.paymentHolds.what':
    'L’entreprise visée, qui saisit, la référence, le montant et les jours. Conservé chiffré ; seuls les administrateurs y ont accès et chaque lecture est enregistrée. Pas de saisie sur salaire.',
  'choices.paymentHolds.law':
    'Après une telle lettre, vous ne pouvez plus payer ce que vous devez et devez le déclarer dans les quinze jours (Code judiciaire, art. 1451 et 1452). La durée de conservation est votre choix ; demandez à votre conseiller.',
  'choices.paymentHolds.link': 'Ouvrir les lettres',
  'choices.inspectionVisits.title': 'Visites d’un inspecteur',
  'choices.inspectionVisits.question':
    'Voulez-vous suivre ce qu’un inspecteur a demandé, les lettres et un ordre d’arrêt ?',
  'choices.inspectionVisits.on': 'Oui, chiffré',
  'choices.inspectionVisits.what':
    'La visite, ce qu’il faut envoyer ou réparer, les lettres à l’entreprise et leurs jours, un ordre d’arrêt. Texte et photos sont conservés chiffrés. Ni noms de travailleurs ni infraction en toutes lettres. Un chef de chantier ne voit que ce qui est à réparer sur son chantier.',
  'choices.inspectionVisits.law':
    'Les données relatives aux infractions exigent une attention particulière (RGPD, art. 10 ; loi du 30 juillet 2018, art. 10). Fixez d’abord avec votre conseiller la base, l’accès et la durée.',
  'choices.inspectionVisits.link': 'Ouvrir les visites',
  'holds.title': 'Saisies sur ce que vous devez',
  'holds.hint':
    'Un huissier ou le fisc peut saisir l’argent que vous devez à un fournisseur ou un sous-traitant. Conservez chaque lettre ici.',
  'holds.never':
    'Flie ne bloque aucun paiement et n’envoie aucune déclaration. Vérifiez la lettre et demandez à un avocat qui payer, et dans quel ordre.',
  'holds.off': 'Votre entreprise ne conserve pas ces lettres.',
  'holds.offLeft': 'Ce qui reste ici peut seulement être lu ou supprimé.',
  'holds.list': 'Lettres',
  'holds.none': 'Pas encore de lettres.',
  'holds.kept': 'Flie supprime une lettre {years} ans après sa clôture. Une lettre ouverte reste.',
  'holds.add': 'Ajouter une lettre',
  'holds.change': 'Modifier la lettre',
  'holds.edit': 'Modifier',
  'holds.sheet': 'Données pour la déclaration',
  'holds.partyName': 'Entreprise à qui vous devez de l’argent',
  'holds.partyHint':
    'Entreprises seulement. N’inscrivez pas ici une saisie sur le salaire d’un travailleur.',
  'holds.companyNumber': 'Son numéro d’entreprise',
  'holds.claimantKind': 'Qui a envoyé la lettre',
  'holds.claimantKind.bailiff': 'Un huissier de justice',
  'holds.claimantKind.tax': 'Le fisc',
  'holds.claimantKind.other': 'Quelqu’un d’autre',
  'holds.claimant': 'Nom de l’expéditeur',
  'holds.reference': 'Référence sur la lettre',
  'holds.receivedOn': 'Jour de réception',
  'holds.kind': 'Ce que demande la lettre',
  'holds.kind.hold': 'Retenir l’argent',
  'holds.kind.pay-over': 'Payer l’argent à l’expéditeur',
  'holds.kind.other': 'Autre chose, comme un règlement collectif de dettes',
  'holds.amount': 'Montant réclamé en euros',
  'holds.declaredOn': 'Déclaration envoyée le',
  'holds.closedOn': 'Clôturée le',
  'holds.closedHint':
    'À remplir quand la saisie est levée ou réglée. L’avertissement avant un paiement s’arrête alors.',
  'holds.state.open': 'Déclarer au plus tard le {day} (estimation)',
  'holds.state.passed': 'Déclaration attendue pour le {day} (estimation)',
  'holds.state.no-day': 'Règles propres : demandez à un avocat',
  'holds.state.declared': 'Déclaré le {day}',
  'holds.state.closed': 'Clôturée le {day}',
  'holds.received': 'reçue le {day}',
  'holds.counted':
    'Le dernier jour est compté depuis la réception de la lettre : quinze jours, reportés au jour ouvrable suivant (Code judiciaire, art. 52, 53 et 1452). Pour un recommandé, un autre premier jour peut compter ; déclarez donc tôt.',
  'holds.law':
    'Une entreprise qui paie quand même, ou qui déclare tard ou mal, peut être tenue responsable (Code judiciaire, art. 1451, 1456, 1540 et 1542). Après une saisie-arrêt-exécution, vous ne remettez l’argent que si l’expéditeur montre que le débiteur a été averti, au plus tôt deux jours après les quinze jours qui suivent cet avertissement. Si le débiteur s’oppose, attendez et demandez à votre conseiller (art. 1543). Les retenues ONSS, INASTI et fiscales sur travaux restent dues. Non vérifié par un juriste.',
  'holds.badValue': 'Vérifiez le numéro d’entreprise et le montant.',
  'holds.confirmRemove': 'Supprimer cette lettre concernant {name} ? C’est irréversible.',
  'holds.doc.title': 'Données pour la déclaration concernant {name}',
  'holds.doc.to':
    'Envoyez la déclaration à l’expéditeur et à {name}, par recommandé ou contre récépissé.',
  'holds.doc.by': 'Notre entreprise',
  'holds.doc.asOf': 'Données dans Flie au {day}',
  'holds.doc.owed': 'Ce que nous devons, selon nos données',
  'holds.doc.invoice': 'Facture {number} du {issued} : {amount} ouverts, échéance {due}',
  'holds.doc.credit': 'Note de crédit {number} du {issued} : {amount} en notre faveur',
  'holds.doc.noDue': 'jour inconnu',
  'holds.doc.notApproved': 'pas encore approuvée ou contestée',
  'holds.doc.total': 'Total ouvert : {amount}',
  'holds.doc.nothing':
    'Aucune facture ouverte de cette entreprise dans Flie. La déclaration reste obligatoire, même si vous ne devez rien.',
  'holds.doc.paid': 'Paiements enregistrés depuis la lettre',
  'holds.doc.paidLine': '{day} : {amount}',
  'holds.doc.paidNone': 'Aucun.',
  'holds.doc.earlier': 'Saisies ouvertes antérieures sur cette entreprise',
  'holds.doc.earlierLine': '{claimant}, reçue le {day}, référence {reference}',
  'holds.doc.noReference': 'aucune',
  'holds.doc.check':
    'Ajoutez ce que Flie ignore : travaux non facturés, montants retenus, conditions et contestations. Indiquez la cause de chaque dette. Joignez pour l’expéditeur des copies des pièces justificatives (Code judiciaire, art. 1453).',
  'holds.doc.cut':
    'La liste n’est pas complète : il y a trop de factures ou de paiements à afficher.',
  'holds.sheetFailed': 'Les factures ou paiements n’ont pas pu être lus. Réessayez.',
  'holds.warning': 'Une saisie est en cours : ne payez pas avant d’avoir vérifié.',
  'holds.warningMany': '{count} saisies sont en cours : ne payez pas avant d’avoir vérifié.',
  'holds.warningFailed': 'Flie n’a pas pu vérifier si un créancier saisit cet argent.',
  'holds.open': 'Ouvrir les lettres',
  'records.error.noKey':
    'Votre administrateur doit d’abord configurer la clé qui chiffre les données personnelles.',
  'records.error.unreadable': 'Ceci ne peut pas être lu avec la clé de chiffrement actuelle.',
  'visitsBy.title': 'Inspections et arrêts de travaux',
  'visitsBy.hint':
    'Après une visite d’une inspection : ce qui est demandé, pour quand et ce qui est fait.',
  'visitsBy.never':
    'Flie n’envoie rien à une inspection et ne dit jamais que le travail peut reprendre. Les jours sont des estimations : vérifiez la lettre et demandez à votre conseiller.',
  'visitsBy.off': 'Votre entreprise ne conserve pas les inspections.',
  'visitsBy.offLeft': 'Ce qui reste ici peut seulement être lu ou supprimé.',
  'visitsBy.list': 'Visites',
  'visitsBy.none': 'Pas encore de visites.',
  'visitsBy.kept':
    'Flie supprime une visite et ses photos {years} ans après sa clôture, ou après l’archivage du chantier.',
  'visitsBy.add': 'Ajouter une visite',
  'visitsBy.change': 'Modifier la visite',
  'visitsBy.edit': 'Modifier',
  'visitsBy.site': 'Chantier',
  'visitsBy.chooseSite': 'Choisissez un chantier',
  'visitsBy.visitedOn': 'Jour de la visite',
  'visitsBy.authority': 'Qui est venu',
  'visitsBy.authority.labour': 'Inspection du travail ou sociale (fédérale)',
  'visitsBy.authority.flanders': 'Inspection flamande',
  'visitsBy.authority.wallonia': 'Inspection wallonne',
  'visitsBy.authority.brussels': 'Inspection bruxelloise',
  'visitsBy.authority.other': 'Quelqu’un d’autre, comme la commune',
  'visitsBy.authorityName': 'Nom du service',
  'visitsBy.authorityHint': 'Le service, pas l’inspecteur.',
  'visitsBy.reference': 'Référence',
  'visitsBy.lines': 'Ce qui est demandé',
  'visitsBy.linesHint': 'Ne nommez pas de travailleurs et ne décrivez pas d’infraction.',
  'visitsBy.line': 'Point {number}',
  'visitsBy.addLine': 'Ajouter un point',
  'visitsBy.dropLine': 'Supprimer le point {number}',
  'visitsBy.lineKind': 'Type',
  'visitsBy.lineKind.papers': 'Documents à envoyer',
  'visitsBy.lineKind.repair': 'Quelque chose à réparer ; le chef de chantier le voit',
  'visitsBy.lineKind.other': 'Autre chose',
  'visitsBy.text': 'Quoi',
  'visitsBy.ordered': 'Demandé ou ordonné',
  'visitsBy.ordered.no': 'Demandé',
  'visitsBy.ordered.yes': 'Ordonné',
  'visitsBy.when': 'Pour quand',
  'visitsBy.when.none': 'Pas de jour donné',
  'visitsBy.when.once': 'Immédiatement',
  'visitsBy.when.day': 'Un jour fixé',
  'visitsBy.dueOn': 'Dernier jour',
  'visitsBy.doneOn': 'Fait le',
  'visitsBy.place': 'Où se trouve la preuve dans Flie',
  'visitsBy.item.snags': 'Quelle réserve',
  'visitsBy.item.equipment': 'Quel contrôle',
  'visitsBy.item.none': 'Aucune en particulier',
  'visitsBy.place.none': 'Nulle part',
  'visitsBy.place.dossier': 'Le dossier d’inspection du chantier',
  'visitsBy.place.equipment': 'Contrôles du matériel',
  'visitsBy.place.snags': 'Les réserves du chantier',
  'visitsBy.letters': 'Lettres concernant une amende',
  'visitsBy.letter': 'Lettre {number}',
  'visitsBy.lettersHint': 'Seulement les lettres à l’entreprise, pas à une personne.',
  'visitsBy.addLetter': 'Ajouter une lettre',
  'visitsBy.dropLetter': 'Supprimer la lettre {number}',
  'visitsBy.letterKind': 'Type de lettre',
  'visitsBy.letterKind.proposal': 'Une amende est envisagée',
  'visitsBy.letterKind.decision': 'Une décision avec amende',
  'visitsBy.letterKind.other': 'Une autre lettre',
  'visitsBy.presentedOn': 'Jour de présentation',
  'visitsBy.presentedHint': 'La première fois que le facteur l’a présentée, même en votre absence.',
  'visitsBy.remindedOn': 'Deuxième lettre le',
  'visitsBy.letterDueOn': 'Dernier jour selon la lettre',
  'visitsBy.letterDueHint':
    'Pour les régions, Flie ne connaît pas de délai : indiquez le jour de la lettre.',
  'visitsBy.answeredOn': 'Défense ou recours envoyé le',
  'visitsBy.paidOn': 'Payé le',
  'visitsBy.stop': 'Ordre d’arrêter le travail',
  'visitsBy.stop.no': 'Non',
  'visitsBy.stop.oral': 'Oui, oral',
  'visitsBy.stop.written': 'Oui, par écrit',
  'visitsBy.stopOn': 'Jour de l’ordre',
  'visitsBy.part': 'Quelle partie du chantier',
  'visitsBy.writtenOn': 'Papier reçu le',
  'visitsBy.liftedOn': 'Levé le',
  'visitsBy.liftedHint': 'Seulement ce que l’inspection vous a dit. Flie ne le calcule jamais.',
  'visitsBy.closedOn': 'Clôturée le',
  'visitsBy.closedHint': 'Un arrêt des travaux doit d’abord être levé.',
  'visitsBy.status.closed': 'Clôturée le {day}',
  'visitsBy.status.stopped': 'Travail arrêté',
  'visitsBy.status.overdue': 'En retard',
  'visitsBy.status.open': 'Ouverte',
  'visitsBy.status.done': 'Tout est fait',
  'visitsBy.due.done': 'fait le {day}',
  'visitsBy.due.once': 'immédiatement',
  'visitsBy.due.day': 'pour le {day}',
  'visitsBy.due.overdue': 'en retard, attendu pour le {day}',
  'visitsBy.due.none': 'pas de jour donné',
  'visitsBy.day.presented': '{kind} : présentée le {day}',
  'visitsBy.day.defence': 'Défense au plus tard le {day} (estimation)',
  'visitsBy.day.second': 'Une deuxième lettre n’ouvre pas de nouveau délai.',
  'visitsBy.day.pay': 'Payer au plus tard le {day} (estimation)',
  'visitsBy.day.appeal': 'Recours au plus tard le {day} (estimation)',
  'visitsBy.day.typed': 'Dernier jour selon la lettre : {day}',
  'visitsBy.day.unknown': 'Flie ne connaît pas de dernier jour pour cette lettre : lisez-la.',
  'visitsBy.day.suspended':
    'Si vous avez introduit un recours au tribunal du travail, il suspend le paiement (loi du 2 juin 2010, art. 3). Si c’était une autre réponse, payez dans les trois mois.',
  'visitsBy.day.answered': 'Défense ou recours envoyé le {day}',
  'visitsBy.day.paid': 'Payé le {day}',
  'visitsBy.stopLine.oral': 'Travail arrêté par ordre oral le {day} : {part}',
  'visitsBy.stopLine.written': 'Travail arrêté par ordre le {day} : {part}',
  'visitsBy.stopLine.whole': 'partie non précisée',
  'visitsBy.stopLine.confirm': 'Une confirmation écrite est attendue pour le {day} (estimation).',
  'visitsBy.stopLine.missing':
    'Rien d’enregistré au {day} : demandez à votre conseiller. Ne reprenez pas le travail de vous-même.',
  'visitsBy.stopLine.ratify':
    'Un ordre d’un contrôleur doit en général aussi être ratifié dans les 14 jours (décret du 14 juillet 2023, art. 67, § 2), et les 45 jours pour un recours peuvent alors courir à partir de la lettre à ce sujet (art. 102/2). Demandez à votre conseiller si elle est arrivée. Ne reprenez pas le travail de vous-même.',
  'visitsBy.stopLine.noDate':
    'Flie ne connaît pas ici de jour pour une confirmation : demandez à l’inspection.',
  'visitsBy.stopLine.paper': 'Papier reçu le {day}.',
  'visitsBy.stopLine.lifted': 'Levé le {day}, selon votre note.',
  'visitsBy.shifts': 'Services encore prévus là-bas',
  'visitsBy.shiftsNone': 'Aucun service n’est prévu sur ce chantier à partir d’aujourd’hui.',
  'visitsBy.shiftsHint': 'Flie n’en supprime aucun. Adaptez vous-même le planning.',
  'visitsBy.shiftLine': '{day}, {from} à {to} : {name}',
  'visitsBy.photo': 'Photo {number}',
  'visitsBy.addPhoto': 'Ajouter une photo du papier',
  'visitsBy.photoPrivacy':
    'Évitez les visages et les noms sur une photo. Les photos sont privées et conservées chiffrées.',
  'visitsBy.confirmRemove': 'Supprimer la visite de {name} et ses photos ? C’est irréversible.',
  'visitsBy.confirmPhoto': 'Supprimer cette photo ?',
  'visitsBy.law':
    'Amendes des autorités du travail : trente jours pour une défense et trois mois pour payer ou introduire un recours (Code pénal social, art. 77 et 88 ; loi du 2 juin 2010, art. 3), à partir du jour de présentation. Arrêt flamand : confirmation écrite dans les cinq jours ouvrables, recours dans les 45 jours (décret du 14 juillet 2023, art. 67 et 102/2). Non vérifié par un juriste.',
  'visitsBy.repairs': 'À réparer après une inspection',
  'visitsBy.repairsHint':
    'Ajoutez une photo de la réparation, puis indiquez que c’est fait. Le bureau voit les deux.',
  'visitsBy.finish': 'Fait',
  'visitsBy.finishNamed': 'Fait : {text}',
  'visitsBy.addPhotoNamed': 'Ajouter une photo : {text}',
  'records.error.notLifted': 'Notez d’abord quand l’arrêt des travaux a été levé.',
  'officeReminder.inspection': 'Inspection : une échéance le {day}',
  'officeReminder.inspectionPassed': 'Inspection : une échéance est passée le {day}',
  'visitsBy.confirmOpen':
    'Un dernier jour est encore ouvert : {day}. Supprimer quand même la visite de {name} et ses photos ? C’est irréversible.',
  // On site without a signal (ADR 0175), and the technician's page (ADR 0176).
  'serviceJob.open': 'Ouvrir l’appareil ou la plainte',
  'serviceJob.title': 'Intervention sur place',
  'serviceJob.hint': 'Ce que le bureau sait de cette intervention, et ce que vous avez fait.',
  'serviceJob.off':
    'Rien à afficher ici : votre entreprise n’utilise pas cette page, ou le bon de travail est clôturé.',
  'serviceJob.visit': 'Enregistrer cette visite',
  'serviceJob.complaint': 'Le problème',
  'serviceJob.reported': 'Signalé le {date}',
  'serviceJob.nextStep': 'Étape suivante, selon le bureau : {step}',
  'serviceJob.repairs': 'Ce que les techniciens ont noté',
  'serviceJob.noRepairs': 'Rien de noté pour l’instant.',
  'serviceJob.repair': 'Qu’avez-vous fait ?',
  'serviceJob.day': 'Jour',
  'serviceJob.outcome': 'Dans quel état l’avez-vous laissé ?',
  'serviceJob.outcome.repaired': 'Réparé',
  'serviceJob.outcome.come-back': 'Quelqu’un doit revenir',
  'serviceJob.outcome.not-done': 'Pas réparé',
  'serviceJob.note': 'Ce que vous avez constaté et fait',
  'serviceJob.noteHint':
    'Uniquement des faits sur le travail, rien sur les personnes qui y habitent.',
  'serviceJob.office': 'Une erreur ? Le bureau peut la corriger ou la supprimer.',
  'diary.offline':
    'Pas de réseau. Vous pouvez écrire la météo et la note ; ce téléphone les enverra plus tard. Les heures, le travail et les photos reviennent avec le réseau.',
  'diary.offlineUnknown':
    'Ce téléphone n’a pas lu ce jour. Si quelqu’un a déjà écrit quelque chose, vous choisirez plus tard quel texte garder.',
  'diary.waiting': 'Gardé sur ce téléphone. Envoi dès qu’il y a du réseau.',
  'diary.otherDays': 'Notes d’autres jours pas encore envoyées :',
  'diary.notSent': 'Votre note n’a pas été enregistrée. {reason} Voici ce que vous avez écrit :',
  'diary.useMine': 'Mettre mon texte dans le formulaire',
  'diary.throwAway': 'Jeter mon texte',
  'mySheets.kept': 'sur ce téléphone',
  'mySheets.offline':
    'Pas de réseau. Les fiches « sur ce téléphone » s’ouvrent ; un lien demande du réseau.',
  'waste.waiting': 'Gardé sur ce téléphone. Envoi dès qu’il y a du réseau.',
  'waste.notSent': '{name} n’a pas été enregistré : {reason}',
  'waste.correct': 'Corriger',
  'sites.offline': 'Pas de réseau. Voici les chantiers que ce téléphone a lus en dernier.',
  'sites.offlineSite':
    'Pas de réseau. Voici ce que vous pouvez encore noter ; le reste de cette page demande du réseau.',
  'siteLog.onSite': 'Ce qui est noté sur ce chantier',
  'siteLog.offline':
    'Pas de réseau. Vous voyez ce que ce téléphone a gardé ; vos ajouts seront envoyés une seule fois plus tard.',
  'siteLog.refused': 'Non enregistré : {reason}',
  'siteLog.confirmRemove': 'Supprimer ceci ? C’est irréversible.',
  'siteLog.time': 'Heure, si connue',
  'siteLog.error.photos': 'Il n’y a plus de place pour une photo ici.',
  'pollution.title': 'Pollution sur le chantier',
  'pollution.hint':
    'Une fuite de carburant ou d’huile, ou un sol suspect en creusant : ce qui s’est passé et qui est prévenu. Arrêtez d’abord la fuite. Flie ne prévient personne à votre place.',
  'pollution.add': 'Noter une pollution',
  'pollution.change': 'Modifier ce qui est noté',
  'pollution.cause': 'Ce qui s’est passé',
  'pollution.cause.caused': 'Causée par notre travail',
  'pollution.cause.found': 'Trouvée dans le sol',
  'pollution.day': 'Jour',
  'pollution.place': 'Endroit sur le chantier',
  'pollution.placeHint': 'Par exemple : derrière le hangar, à côté de la pelleteuse.',
  'pollution.product': 'Produit, si connu',
  'pollution.litres': 'Environ combien de litres',
  'pollution.about': 'environ {litres} litres',
  'pollution.measures': 'Premières mesures',
  'pollution.decision': 'Décision de l’autorité reçue le',
  'pollution.decisionHint': 'En Flandre, l’assainissement dure alors 180 jours au maximum.',
  'pollution.told': 'Qui a été prévenu',
  'pollution.toldNobody': 'Personne n’est encore noté.',
  'pollution.tellAdd': 'Noter qui a été prévenu',
  'pollution.party': 'Qui',
  'pollution.party.authority': 'Autorité',
  'pollution.party.client': 'Client',
  'pollution.party.operator': 'Exploitant ou propriétaire du terrain',
  'pollution.party.insurer': 'Assureur',
  'pollution.party.soil-expert': 'Expert en sols',
  'pollution.party.other': 'Quelqu’un d’autre',
  'pollution.whom': 'Organisation',
  'pollution.whomHint': 'Par exemple la commune. Le nom d’une personne n’est pas nécessaire.',
  'pollution.toldOn': 'Prévenu le',
  'pollution.how': 'Comment',
  'pollution.how.phone': 'Par téléphone',
  'pollution.how.email': 'Par e-mail',
  'pollution.how.in-person': 'En personne',
  'pollution.how.form': 'Avec un formulaire officiel',
  'pollution.how.other': 'Autrement',
  'pollution.tell.flanders.caused':
    'Flandre : l’exploitant, l’utilisateur ou le propriétaire du terrain prévient tout de suite l’autorité. C’est le bourgmestre, ou l’OVAM pour un terrain communal, un établissement de classe 1 ou une étude de sol en cours. Convenez avec le client de qui fait la déclaration.',
  'pollution.tell.flanders.found':
    'Flandre : prévenez le client et convenez de qui demande à la commune ou à l’OVAM ce qu’il faut faire.',
  'pollution.tell.brussels.caused':
    'Bruxelles : la personne qui l’a causée prévient au plus vite trois parties : Bruxelles Environnement, l’exploitant, et le propriétaire ou autre titulaire d’un droit réel sur le terrain, s’il est connu.',
  'pollution.tell.brussels.found':
    'Bruxelles : prévenez au plus vite à la fois le propriétaire (ou autre titulaire d’un droit réel) et l’exploitant du terrain. Si vous ne pouvez pas les identifier, prévenez Bruxelles Environnement. Dès qu’ils le savent, ils doivent eux-mêmes le déclarer à Bruxelles Environnement.',
  'pollution.tell.wallonia.caused':
    'Wallonie : la personne qui exécute les travaux prévient le maître d’ouvrage, l’exploitant ou le gardien du terrain. Demandez qui appelle l’autorité. Si la pollution dépasse les valeurs légales, l’exploitant ou le gardien du terrain prévient aussitôt le fonctionnaire chargé de la surveillance et le collège communal (décret du 1er mars 2018, art. 6). Demandez à votre conseiller si vous êtes le gardien pendant les travaux.',
  'pollution.tell.wallonia.found':
    'Wallonie : la personne qui exécute les travaux prévient le maître d’ouvrage, l’exploitant ou le gardien du terrain. Si la pollution dépasse les valeurs légales, l’exploitant ou le gardien du terrain prévient aussitôt le fonctionnaire chargé de la surveillance et le collège communal (décret du 1er mars 2018, art. 6). Demandez à votre conseiller si vous êtes le gardien pendant les travaux.',
  'pollution.reportBy':
    'Flandre : déclarez tout de suite, n’attendez pas ce jour. Le {date} est le 30e jour, le dernier pour la procédure courte.',
  'pollution.askAuthority':
    'Flandre : le 30e jour était le {date} et aucune autorité n’est notée comme prévenue. Déclarez maintenant et demandez à l’autorité quelle procédure s’applique.',
  'pollution.cleanBy':
    'Flandre : le 180e jour après la décision, pour l’assainissement en procédure courte, est le {date}.',
  'pollution.paper': 'Faits sur une page',
  'pollution.paperTitle': 'Pollution sur le chantier : les faits',
  'pollution.none': 'Aucune pollution notée sur ce chantier.',
  'pollution.law':
    'Sources : décret flamand sur le sol du 27 octobre 2006 (cas de dommages), ordonnance bruxelloise du 5 mars 2009, art. 4, décret wallon sur les sols du 1er mars 2018, art. 6, et arrêté du 5 juillet 2018, art. 28. Flie ne décide pas s’il faut déclarer. Aucun spécialiste n’a vérifié cette lecture.',
  'signs.title': 'Signalisation autour de notre travail',
  'signs.hint':
    'Qui répond de la signalisation, les tournées de contrôle et les appels. Flie ne demande aucune localisation et ne dit jamais que la signalisation est conforme.',
  'signs.error.noPermit':
    'Ceci vaut pour un chantier avec une autorisation sur la voie publique. Notez-la d’abord sur la page du chantier.',
  'signs.round': 'Tournée',
  'signs.madeToday': 'Une tournée est notée aujourd’hui.',
  'signs.noneToday': 'Aucune tournée notée aujourd’hui.',
  'signs.noPermitToday': 'Aucune autorisation ne couvre ce jour : aucune tournée n’est demandée.',
  'signs.reason': 'Pourquoi',
  'signs.reason.daily': 'Tournée quotidienne',
  'signs.reason.weather': 'Après des intempéries',
  'signs.reason.weekend': 'Avant le week-end',
  'signs.remark': 'Remarque',
  'signs.remarkHint':
    'Dites ce qui n’était pas en ordre et ce que vous avez fait. Pas de noms de personnes.',
  'signs.inOrder': 'En ordre',
  'signs.notInOrder': 'Pas en ordre',
  'signs.law.daily':
    'Wallonie : la loi demande un contrôle quotidien de la signalisation, et après des intempéries (arrêté du 16 décembre 2020, art. 4). Elle ne demande pas de trace écrite.',
  'signs.law.decree':
    'Hors de la Wallonie : la signalisation reste propre et en place pendant toute la durée des travaux, et celle qui est inutile hors des heures est couverte ou enlevée (arrêté ministériel du 7 mai 1999). Flie n’a pas trouvé de règle sur un contrôle quotidien.',
  'signs.law.after-code':
    'Hors de la Wallonie : le code de la route derrière l’arrêté du 7 mai 1999 a pris fin le 1er juin 2027. Demandez au gestionnaire de la voirie quelles règles s’appliquent.',
  'signs.law.ghent':
    'À Gand, pour les travaux d’infrastructure : un nom et un numéro joignables jour et nuit, et une réparation dans l’heure si la sécurité est en jeu, sinon dans les 24 heures (règlement de 2021, art. 21). Lisez votre autorisation pour les autres communes.',
  'signs.contacts': 'Qui répond de la signalisation',
  'signs.noContact': 'Personne n’est encore noté.',
  'signs.worker': 'Un de nos travailleurs',
  'signs.outside': 'Une personne extérieure à l’entreprise',
  'signs.name': 'Nom',
  'signs.phone': 'Numéro de téléphone',
  'signs.phoneHint': 'Un numéro professionnel, joignable tant que la signalisation est en place.',
  'signs.firm': 'Entreprise de signalisation',
  'signs.addContact': 'Ajouter cette personne',
  'signs.rounds': 'Tournées',
  'signs.noRounds': 'Aucune tournée notée.',
  'signs.calls': 'Appels au sujet de la signalisation',
  'signs.noCalls': 'Aucun appel noté.',
  'signs.addCall': 'Noter cet appel',
  'signs.call.received': 'Appel reçu',
  'signs.call.onSite': 'Quelqu’un sur place',
  'signs.call.repaired': 'Réparé',
  'signs.caller': 'Qui a appelé',
  'signs.caller.police': 'Police',
  'signs.caller.city': 'Commune ou gestionnaire de voirie',
  'signs.caller.client': 'Client',
  'signs.caller.other': 'Quelqu’un d’autre',
  'signs.callRemark': 'De quoi il s’agissait',
  'signs.callRemarkHint': 'Pas de noms de personnes.',
  'signs.sheet': 'Feuille à imprimer',
  'signs.sheetHint':
    'Uniquement les jours couverts par une autorisation. Un jour sans tournée reste vide.',
  'signs.sheetTitle': 'Signalisation autour des travaux : tournées',
  'signs.day': 'Jour',
  'signs.keep': 'Durée de conservation',
  'signs.keepText':
    'Les noms, numéros, tournées et appels sont conservés chiffrés et effacés après {years} ans, ou plus tôt si quelqu’un les supprime. Les photos aussi ; n’y montrez pourtant personne.',
  'signs.removeAll': 'Supprimer tout ce qui concerne la signalisation de ce chantier',
  'pumping.title': 'Rabattement de nappe',
  'pumping.hint':
    'La notification, les pompes, la destination de l’eau et les relevés du compteur. Flie ne calcule aucune taxe et n’introduit rien.',
  'pumping.otherRegion':
    'Ce sont les règles flamandes. Flie n’a pas lu les règles bruxelloises et wallonnes : demandez à la Région.',
  'pumping.regionUnknown':
    'La région de ce chantier n’est pas notée. Les conseils ci-dessous concernent la Flandre.',
  'pumping.yearLink': 'Volumes par année sur tous les chantiers',
  'pumping.readings': 'Relevés du compteur',
  'pumping.noReadings': 'Aucun relevé.',
  'pumping.lower':
    'Ce relevé est plus bas que le précédent. Est-il correct, ou le compteur a-t-il été remplacé ? Donnez alors son propre numéro au nouveau compteur.',
  'pumping.meter': 'Numéro du compteur',
  'pumping.meterHint': 'Un nouveau compteur reçoit son propre numéro.',
  'pumping.readOn': 'Relevé le',
  'pumping.volume': 'Relevé en m³',
  'pumping.addReading': 'Ajouter un relevé',
  'pumping.none': 'Aucun pompage noté sur ce chantier.',
  'pumping.add': 'Noter un pompage',
  'pumping.change': 'Modifier le pompage',
  'pumping.formHint': 'Laissez vide ce que vous ne savez pas encore.',
  'pumping.label': 'Nom, comme la cave',
  'pumping.reference': 'Référence de la notification ou du permis',
  'pumping.holder': 'Titulaire',
  'pumping.driller': 'Entreprise de forage',
  'pumping.capacity': 'Capacité de toutes les pompes ensemble, m³ par heure',
  'pumping.capacityHint': 'La capacité maximale indiquée sur les plaques des pompes.',
  'pumping.perHour': '{volume} m³ par heure',
  'pumping.route': 'Destination de l’eau',
  'pumping.route.sewer-plant': 'Égout public vers une station d’épuration',
  'pumping.route.sewer': 'Égout public, autre ou inconnu',
  'pumping.route.surface': 'Fossé ou cours d’eau',
  'pumping.route.soil': 'Retour dans le sol',
  'pumping.route.reuse': 'Réutilisée',
  'pumping.route.other': 'Ailleurs',
  'pumping.consentReference': 'Référence de l’accord de déversement',
  'pumping.acknowledgedOn': 'Acte ou permis du',
  'pumping.startedOn': 'Pompage commencé le',
  'pumping.stoppedOn': 'Pompage arrêté le',
  'pumping.consentOn': 'Accord de déversement donné le',
  'pumping.asked.today':
    'Pas de relevé aujourd’hui. Il en faut un à chacun des cinq premiers jours ouvrables après le début.',
  'pumping.asked.week':
    'Pas de relevé cette semaine. Après les cinq premiers jours ouvrables, il en faut un chaque semaine.',
  'pumping.firstDays': 'Relevez le compteur les {days}, puis chaque semaine.',
  'pumping.outsideRhythm':
    'Acte d’avant le 1er juillet 2025 et début au plus tard le 31 décembre 2026 : ce rythme de relevés ne s’applique pas. Lisez les conditions de votre permis.',
  'pumping.consentMissing':
    'Plus de 10 m³ par heure dans un égout avec station d’épuration : uniquement avec l’accord exprès de l’exploitant de la station. Aucun n’est noté.',
  'pumping.consentOf': 'Accord de déversement du {date}, référence {reference}.',
  'pumping.return':
    'Plus de 10 m³ par heure dans l’égout public : une déclaration à la Vlaamse Milieumaatschappij peut être due avant le 15 mars de l’année suivante. Vérifiez qui l’introduit.',
  'pumping.capacityUnknown':
    'Le débit de la pompe n’est pas noté. Au-delà de 10 m³ par heure à l’égout public, l’exploitant de la station d’épuration doit donner son accord et une déclaration peut être due avant le 15 mars de l’année suivante. Notez le débit.',
  'pumping.law':
    'Sources : VLAREM II, art. 5.53.6.1.2 et 5.53.6.1.3, et le décret flamand sur la politique intégrée de l’eau, art. 4.2.1.1.6 et 4.2.4.1. Aucun spécialiste n’a vérifié cette lecture.',
  'pumping.error.number': 'Tapez un nombre en m³, comme 12,5.',
  'pumping.yearTitle': 'Eau pompée par année',
  'pumping.yearHint': 'Volume par pompage et destination de l’eau, calculés à partir des relevés.',
  'pumping.year': 'Année civile',
  'pumping.yearNone': 'Aucun pompage noté cette année.',
  'pumping.yearEndMissing':
    'Le relevé de fin d’année manque : le volume autour du Nouvel An ne peut être réparti et n’est pas compté.',
  'pumping.single':
    'Un compteur avec un seul relevé ne mesure encore rien. Ajoutez le relevé du début et de la fin.',
  'pumping.returnBefore':
    'Une déclaration peut être due avant le {date}. Vérifiez qui l’introduit.',
  'pumping.returnChecked': 'Quelqu’un a vérifié la déclaration pour cette année.',
  'pumping.markChecked': 'Déclaration vérifiée : {site}, {job}',
  'facilities.title': 'Toilettes, lavabos, réfectoire et premiers secours',
  'facilities.hint':
    'Ce que la convention du secteur demande pour les personnes planifiées ensemble, et qui le fournit. Planifier reste possible, quoi qu’il manque.',
  'facilities.numbers': 'Les nombres',
  'facilities.otherCommittee':
    'Vos ouvriers ne relèvent pas de la commission paritaire 124. L’arrêté royal du 25 janvier 2001 demande des toilettes, des lavabos et un endroit pour manger, sans nombres. Consultez la convention de votre secteur.',
  'facilities.committeeUnknown':
    'Ces nombres valent pour la commission paritaire 124. Votre commission n’est pas encore notée.',
  'facilities.notCounted':
    'Non compté : personne n’est planifié sur ce chantier à partir d’aujourd’hui.',
  'facilities.from': 'À partir du',
  'facilities.people': 'Personnes ensemble',
  'facilities.canteenArea': 'Surface du réfectoire',
  'facilities.othersMissing':
    'Les personnes d’autres entreprises ne sont pas encore comptées. Indiquez leur nombre ci-dessous.',
  'facilities.small':
    'Très exceptionnellement, un autre arrangement est possible pour des travaux très courts et de petits chantiers (5 ouvriers), si l’activité est brève et l’arrangement normal matériellement impossible. Demandez d’abord au médecin du travail (art. 30). D’ici là, les nombres restent.',
  'facilities.urinals': 'Des toilettes peuvent remplacer les urinoirs.',
  'facilities.washbasins': 'Un lavabo par 4 toilettes ou urinoirs (art. 27).',
  'facilities.chemical':
    'Toilettes chimiques : seulement en complément, pour des travaux routiers et de grands chantiers où des toilettes normales sont impossibles près du travail, une pour 10 personnes (art. 31).',
  'facilities.showersFor':
    'Les douches sont comptées parce que vous avez répondu que le travail les exige.',
  'facilities.showersUnknown':
    'Les douches ne sont exigées que pour les travaux cités à l’art. 24. Répondez ci-dessous.',
  'facilities.moving':
    'Exceptionnellement, sur des chantiers mobiles ou très étendus, une petite unité combinée avec vestiaire et réfectoire peut suffire, après avis du médecin du travail. Toilettes et douches restent obligatoires, à proximité ou à un endroit central (art. 30bis).',
  'facilities.changing':
    'Les vestiaires doivent être séparés pour hommes et femmes, avec des armoires (art. 2, 14 et 15).',
  'facilities.law':
    'Sources : CCT du 10 mars 2016 de la commission paritaire 124 (art. 2, 3, 14, 15, 17, 23, 24, 27, 30 et 31), modifiée le 9 novembre 2017, et arrêté royal du 25 janvier 2001. Aucun spécialiste n’a vérifié cette lecture.',
  'facilities.who': 'Qui fournit quoi',
  'facilities.copy': 'Reprendre de {site}',
  'facilities.others': 'Personnes d’autres entreprises présentes en même temps',
  'facilities.othersHint': 'Laissez vide tant que personne ne les a comptées.',
  'facilities.showerWork': 'Ce travail exige-t-il des douches ?',
  'facilities.showerWorkHint': 'L’art. 24 de la convention cite les types de travaux.',
  'facilities.item.toilets': 'Toilettes',
  'facilities.item.urinals': 'Urinoirs',
  'facilities.item.taps': 'Robinets',
  'facilities.item.showers': 'Douches',
  'facilities.item.canteen': 'Réfectoire',
  'facilities.item.changing': 'Vestiaires',
  'facilities.item.firstAid': 'Premiers secours',
  'facilities.by': 'Fourni par',
  'facilities.by.nobody': 'Pas encore convenu',
  'facilities.by.own': 'Notre entreprise',
  'facilities.by.main-contractor': 'Entrepreneur principal',
  'facilities.by.subcontractor': 'Sous-traitant',
  'facilities.by.client': 'Client',
  'facilities.by.other': 'Quelqu’un d’autre',
  'facilities.kept': 'Où l’accord écrit est conservé',
  'facilities.firstAidNote':
    'Si aucune personne planifiée n’a d’attestation de premiers secours valable, le contrôle avant démarrage demande qui les donne. Indiquer ici une autre entreprise y répond.',
  'facilities.paper': 'Accord avec un sous-traitant',
  'facilities.paperHint':
    'Imprimez-le et faites signer les deux parties. Flie ne garde pas le nom tapé ici.',
  'facilities.subcontractor': 'Nom du sous-traitant',
  'facilities.doc.title': 'Accord sur les installations du chantier',
  'facilities.doc.site': 'Chantier : {site}',
  'facilities.doc.main': 'Entrepreneur : {name}',
  'facilities.doc.sub': 'Sous-traitant : {name}',
  'facilities.doc.cleaning': '(nettoyé par : {name})',
  'facilities.doc.terms':
    'Les deux parties peuvent utiliser les installations, les gardent propres et en bon état, et se préviennent si quelque chose manque ou est cassé. Si le sous-traitant ne fournit pas ce qui est convenu, l’entrepreneur le fait aux frais du sous-traitant.',
  'facilities.doc.signMain': 'Date, nom et signature pour l’entrepreneur :',
  'facilities.doc.signSub': 'Date, nom et signature pour le sous-traitant :',
  'ready.code.first-aid-open':
    '{site} : qui donne les premiers secours ici ? Aucune personne planifiée n’a d’attestation encore valable ou, sans date de fin, datant de l’année écoulée (un recyclage est en principe demandé chaque année : Code du bien-être au travail, art. I.5-9). Si une autre entreprise s’en charge, notez-le sur la page des toilettes, du réfectoire et des premiers secours.',
  'ready.code.operator-before-placing':
    '{devices} à {site} : vous et le client devez informer ensemble le gestionnaire de réseau avant le placement (règlement technique électricité de Bruxelles, art. 3.25, § 7, et art. 3.71, § 3). Aucun jour n’est noté. Remplissez « Envoyé le » auprès des appareils placés dès que c’est fait.',
  'ready.code.operator-before-service':
    '{devices} à {site} : informez le gestionnaire de réseau, avec le client, avant la mise en service. Le règlement bruxellois cite aussi trente jours après (art. 2.5) ; le gestionnaire de réseau peut dire ce qui s’applique. Aucun jour n’est noté. Remplissez « Envoyé le » auprès des appareils placés dès que c’est fait.',
  'ready.code.operator-region-unknown':
    '{devices} à {site} : la région du chantier n’est pas notée, donc Flie ne sait pas s’il faut d’abord informer le gestionnaire de réseau.',
  'ready.openDevices': 'Ouvrir les appareils placés',
  'officeReminder.incident':
    'Incident de données : décidez avant le {at} si vous informez l’autorité',
  'officeReminder.incidentPassed':
    'Incident de données : le moment d’informer l’autorité était le {at}, et aucune décision n’est notée',
  'officeReminder.request': 'Demande sur les données : répondez au plus tard le {day}',
  'officeReminder.requestPassed':
    'Demande sur les données : le dernier jour pour répondre était le {day}',
  'officeReminder.privacyPapers':
    'Des paramètres ont changé depuis votre projet de documents de confidentialité',
  'officeReminder.term': '{count} délais donnés à un sous-traitant ou fournisseur sont dépassés',
  'officeReminder.term.one': '1 délai donné à un sous-traitant ou fournisseur est dépassé',
  'officeReminder.contract':
    '{count} contrats avec des clients particuliers ont un dernier jour à respecter',
  'officeReminder.contract.one':
    '1 contrat avec un client particulier a un dernier jour à respecter',
  'officeReminder.receipts': '{site} : {count} évacuations de déchets sans reçu enregistré',
  'officeReminder.training':
    '{count} travailleurs dont la formation aux diisocyanates se termine bientôt ou est expirée',
  'officeReminder.training.one':
    '1 travailleur dont la formation aux diisocyanates se termine bientôt ou est expirée',
  'officeReminder.products':
    '{count} produits dangereux utilisés sans fiche de données de sécurité, ou sans réponse sur les diisocyanates',
  'officeReminder.products.one':
    '1 produit dangereux utilisé sans fiche de données de sécurité, ou sans réponse sur les diisocyanates',
  'officeReminder.register':
    '{site} : {count} évacuations de déchets d’un mois précédent avec des colonnes vides dans le registre flamand',
  'officeReminder.register.one':
    '{site} : 1 évacuation de déchets d’un mois précédent avec des colonnes vides dans le registre flamand',
  'officeReminder.registerMore':
    'Évacuations de déchets avec des colonnes vides dans le registre, sur d’autres chantiers : {count}',
  'officeReminder.receipts.one': '{site} : 1 évacuation de déchets sans reçu enregistré',
  'officeReminder.receiptsMore':
    'Évacuations de déchets sans reçu enregistré sur d’autres chantiers : {count}',
  'officeReminder.pumping':
    '{count} pompages de l’année passée : vérifiez qui introduit la déclaration avant le 15 mars',
  'officeReminder.pumping.one':
    '1 pompage de l’année passée : vérifiez qui introduit la déclaration avant le 15 mars',
  'officeReminder.publicLetters':
    '{count} lettres pour des marchés publics doivent partir bientôt, ou sont en retard',
  'officeReminder.publicLetters.one':
    '1 lettre pour un marché public doit partir bientôt, ou est en retard',
  'safety.kind.road-signs': 'Pose de signalisation',
  'choices.pollutionLog.title': 'Pollution sur le chantier',
  'choices.pollutionLog.question': 'Notez-vous une fuite ou un sol pollué dans Flie ?',
  'choices.pollutionLog.on': 'Oui, le bureau et les chefs de chantier le notent par chantier.',
  'choices.pollutionLog.what':
    'Ce qui s’est passé, des photos, et qui a été prévenu et quand. Aucun nom de personne n’est nécessaire.',
  'choices.pollutionLog.law':
    'Chaque Région dit qui prévenir et dans quel délai. Aucune règle lue n’exige cette liste.',
  'choices.signRounds.title': 'Tournées de la signalisation',
  'choices.signRounds.question':
    'Notez-vous les tournées et appels sur la signalisation dans Flie ?',
  'choices.signRounds.on': 'Oui, sur les chantiers avec une autorisation sur la voie publique.',
  'choices.signRounds.years': 'Années de conservation',
  'choices.signRounds.yearsHint':
    'De 1 à 10. Flie efface les plus anciens la nuit, même si ceci est désactivé. Aucune loi lue ne donne de délai : demandez à votre assureur.',
  'choices.signRounds.what':
    'Le nom et le numéro de la personne responsable, qui a fait une tournée, et les appels. Conservés chiffrés. Aucune localisation.',
  'choices.signRounds.law':
    'Seules les règles wallonnes exigent un contrôle quotidien, sans demander de trace écrite.',
  'choices.pumpingLog.title': 'Rabattement de nappe',
  'choices.pumpingLog.question': 'Gardez-vous les relevés de pompage dans Flie ?',
  'choices.pumpingLog.on': 'Oui, par chantier, avec une liste par année.',
  'choices.pumpingLog.what':
    'La notification, les pompes, la destination de l’eau et les relevés. Aucune taxe n’est calculée.',
  'choices.pumpingLog.law':
    'VLAREM II demande en Flandre des relevés les cinq premiers jours ouvrables, puis chaque semaine. Les autres Régions n’ont pas été lues.',
  'extras.title': 'Travaux supplémentaires à approuver par le client',
  'extras.intro':
    'Marquez ce devis comme travaux supplémentaires pour demander au client d’approuver le prix et garder cette approbation avec son jour et sa version.',
  'extras.mark': 'Ce sont des travaux supplémentaires',
  'extras.unmark': 'Ce ne sont pas des travaux supplémentaires',
  'extras.customer': 'Client qui voit le prix et peut approuver',
  'extras.customerHint':
    'Uniquement les clients qui ont accès à ce projet. Une version envoyée apparaît dans leur espace, sans vos coûts. Choisissez la personne qui a signé le contrat.',
  'extras.nobody': 'Personne : approbation sur papier',
  'extras.noAccess': 'Un client sans accès à ce projet aujourd’hui',
  'extras.saved': 'Enregistré.',
  'extras.notShown':
    'Envoyé, mais aucun client ne le voit dans Flie. Notez l’approbation sur papier ci-dessous.',
  'extras.waiting': 'En attente de la réponse de {name}.',
  'extras.missing':
    'La version {version} est acceptée, mais aucune approbation du client n’est notée.',
  'extras.approved':
    '{name} a approuvé la version {version} pour {amount} taxes comprises, dans l’espace client le {day}.',
  'extras.refused': '{name} a refusé la version {version} dans l’espace client le {day}.',
  'extras.approvedOnPaper':
    'La version {version} a été approuvée sur papier le {day}, pour {amount} taxes comprises. Papier : {reference}.',
  'extras.noReference': 'emplacement non noté',
  'extras.formerCustomer': 'Un ancien client',
  'extras.paper': 'Approbation de la version {version} sur papier',
  'extras.day': 'Jour où le client a signé',
  'extras.reference': 'Où le papier signé est conservé',
  'extras.record': 'Noter l’approbation',
  'extras.correct': 'Corriger l’approbation',
  'extras.recorded': 'L’approbation est notée et la version est acceptée.',
  'extras.law':
    'Pour un bâtiment à prix fixe selon un plan convenu, la loi demande l’approbation écrite du propriétaire pour les travaux supplémentaires et leur prix (ancien Code civil, art. 1793, pour les contrats d’avant le 1er septembre 2027). Flie ne dit pas si une approbation dans l’espace client vaut écrit : demandez un papier signé si c’est important.',
  'extras.error.changed': 'Ceci a changé depuis l’affichage. Relisez ci-dessous.',
  'extras.error.answered': 'Le client a déjà répondu à cette version.',
  'customerExtras.title': 'Travaux supplémentaires',
  'customerExtras.name': '{title}, version {version}',
  'customerExtras.hint':
    '{company} demande votre approbation avant de faire ces travaux. Des questions ? Contactez d’abord le bureau.',
  'customerExtras.approve': 'Approuver…',
  'customerExtras.refuse': 'Refuser…',
  'customerExtras.askApprove':
    'Vous approuvez ces travaux supplémentaires, version {version}, pour {amount} taxes comprises. Vous ne pourrez plus modifier votre réponse ici.',
  'customerExtras.askRefuse':
    'Vous refusez ces travaux supplémentaires, version {version}. Vous ne pourrez plus modifier votre réponse ici.',
  'customerExtras.confirmApprove': 'Oui, j’approuve',
  'customerExtras.confirmRefuse': 'Oui, je refuse',
  'customerExtras.sent': 'Votre réponse est enregistrée.',
  'customerExtras.approved': 'Vous avez approuvé ceci le {day}.',
  'customerExtras.refused': 'Vous avez refusé ceci le {day}.',
  'handoverShare.title': 'Partager avec le client',
  'handoverShare.intro':
    'Chaque client ayant accès à ce projet lit les parties cochées, telles qu’elles figurent maintenant sur cette page. Une modification ultérieure ne lui parvient que si vous partagez une nouvelle version.',
  'handoverShare.parts': 'Parties à partager',
  'handoverShare.names':
    'Vérifiez d’abord les titres et les textes : quelqu’un peut y avoir tapé le nom d’une personne.',
  'handoverShare.share': 'Partager cette version',
  'handoverShare.shared':
    'Partagé. Prévenez le client que c’est prêt : Flie n’envoie pas de message.',
  'handoverShare.versions': 'Versions partagées',
  'handoverShare.version': 'Version {version}, partagée le {day}. Lignes: {count}',
  'handoverShare.notReceived': 'Aucun client n’a encore confirmé la réception.',
  'handoverShare.received': '{name} l’a reçu le {day}',
  'handoverShare.withdrawn': 'Retirée le {day}. Ses lignes sont supprimées.',
  'handoverShare.withdraw': 'Retirer et supprimer',
  'handoverShare.withdrawOne': 'Retirer et supprimer : version {version}',
  'handoverShare.error.size': 'C’est trop pour un seul fichier. Décochez une partie et réessayez.',
  'customerHandover.title': 'Dossier de réception, version {version} du {day}',
  'customerHandover.intro':
    'Ce que {company} a noté pour la réception de ce projet. Une partie marquée « Non enregistré » est encore ouverte ou conservée ailleurs.',
  'customerHandover.changes': 'Modifié depuis la version {version} : {count}',
  'customerHandover.receive': 'J’ai reçu ce dossier',
  'customerHandover.received': 'Vous avez confirmé le {day} avoir reçu cette version.',
  'customerHandover.receiveHint':
    'Cela dit seulement que vous avez reçu le dossier. Vous n’acceptez pas les travaux par là.',
  'invoices.extra': 'travaux supplémentaires',
  'invoices.extraApproved':
    'Travaux supplémentaires : le client a approuvé la version {version} le {day}.',
  'invoices.extraMissing':
    'Travaux supplémentaires : aucune approbation du client n’est notée pour la version {version}. Vous pouvez quand même facturer.',
  'invoices.addWhole': 'Ajouter les {count} lignes non facturées de « {title} »',
  'sitePermits.file.add': 'Ajouter l’autorisation en PDF (5 Mo maximum)',
  'sitePermits.file.replace': 'Remplacer le PDF',
  'sitePermits.file.of': 'PDF de « {name} »',
  'sitePermits.file.open': 'Télécharger l’autorisation (PDF)',
  'sitePermits.file.openOne': 'Télécharger « {name} » (PDF)',
  'sitePermits.file.saved': 'PDF enregistré et chiffré.',
  'sitePermits.file.remove': 'Supprimer le PDF',
  'sitePermits.file.removeOne': 'Supprimer le PDF de « {name} »',
  'sitePermits.file.confirmRemove':
    'Supprimer le PDF de « {name} » ? Les dates et les conditions de l’autorisation restent.',
  'sitePermits.file.removed': 'PDF supprimé.',
  'sitePermits.file.noStorage':
    'Cette installation n’a pas de stockage de fichiers : l’autorisation ne peut pas être conservée ici.',
  'sitePermits.file.stale':
    'Quelqu’un a modifié cette autorisation entre-temps. Rechargez la page et réessayez.',
  'sitePermits.file.copy':
    'Le PDF est une copie à lire. Pour une autorisation d’exécution bruxelloise de chantier en voirie, une version numérique ou une copie papier suffit sur demande, avec ses modifications, ses conditions particulières et l’avis de démarrage. Pour les autres autorisations, nous n’avons trouvé aucune règle disant qu’une version numérique suffit : gardez l’autorisation elle-même sur le lieu des travaux. Pour un permis d’urbanisme à Bruxelles ou en Wallonie, le permis avec son dossier, ou une copie certifiée conforme, doit s’y trouver. Flie ne vérifie pas si ce fichier est complet. Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'guiding.open': 'Liste de contrôle pour la personne qui règle la circulation',
  'guiding.title.until': 'Régler la circulation près de notre chantier (surveillant de chantier)',
  'guiding.title.from': 'Régler la circulation près de notre chantier (signaleur)',
  'guiding.law': 'règle',
  'guiding.advice': 'conseil',
  'guiding.named':
    'Seule la personne désignée par l’entreprise pour cette tâche règle la circulation. Un doute ? Demandez d’abord au bureau.',
  'guiding.task':
    'Vous réglez la circulation uniquement ici, pour la sécurité des personnes qui travaillent sur ce chantier. Vous n’êtes ni la police ni un surveillant habilité près d’une école.',
  'guiding.instructed': 'Commencez seulement quand quelqu’un vous a expliqué cette tâche.',
  'guiding.age18': 'Vous devez avoir au moins 18 ans.',
  'guiding.young': 'Moins de 18 ans ? Demandez d’abord au bureau.',
  'guiding.disc.until':
    'Arrêtez la circulation avec le disque portant le signal C3 sur les deux faces : au moins 15 cm de diamètre, réfléchissant ou éclairé.',
  'guiding.disc.from':
    'Utilisez le disque portant le signal C3, ou un feu rouge que vous balancez de gauche à droite. Demandez au bureau quel disque les nouvelles règles demandent.',
  'guiding.vest.until':
    'Portez votre veste de sécurité rétroréfléchissante. Toute personne qui travaille sur la route ou à côté en porte une aussi.',
  'guiding.vest.flanders':
    'Portez une veste de sécurité rétroréfléchissante avec « signaalgever » à l’avant et au dos.',
  'guiding.vest.brussels':
    'Portez une veste de sécurité rétroréfléchissante avec « signaalgever » ou « signaleur » à l’avant et au dos.',
  'guiding.vest.wallonia':
    'Portez une veste de sécurité rétroréfléchissante avec « signaleur » à l’avant et au dos.',
  'guiding.vest.unknown':
    'Portez une veste de sécurité rétroréfléchissante avec « signaalgever » (Flandre, Bruxelles) ou « signaleur » (Wallonie, Bruxelles) à l’avant et au dos.',
  'guiding.powers.until':
    'Vous pouvez arrêter la circulation avec le disque et donner des indications pour la sécurité des personnes qui travaillent sur le chantier. Vous ne contrôlez pas de papiers et ne faites pas déplacer de voitures garées : appelez la police pour cela.',
  'guiding.powers.from':
    'Vous pouvez arrêter ou dévier la circulation. Vous ne contrôlez pas de papiers et ne faites pas déplacer de voitures garées : appelez la police pour cela.',
  'guiding.police': 'Les ordres de la police passent toujours en premier.',
  'guiding.lights':
    'Ne réglez pas la circulation là où des feux fonctionnent, ni sur une autoroute, une route pour automobiles ou leurs accès et sorties.',
  'guiding.stand':
    'Ne vous tenez pas sur une bande ouverte à la circulation. Placez-vous là où les conducteurs vous voient à temps et où vous pouvez vous écarter.',
  'guiding.bothSides':
    'Des engins ou des charges gênent les usagers ? Alors des signaleurs se tiennent de part et d’autre de chaque endroit dangereux, sauf si l’autorisation prévoit autre chose.',
  'guiding.signsFirst': 'Le travail commence seulement quand la signalisation est en place.',
  'guiding.permitKept':
    'Si la signalisation demande une autorisation, celle-ci se trouve sur le lieu des travaux.',
  'guiding.permitShown':
    'Montrez cette autorisation quand la police ou le gestionnaire de la voirie la demande.',
  'guiding.check':
    'Vérifiez la signalisation chaque jour, et après une tempête ou de la neige. Réparez ce qui est tombé, sale ou manquant, ou appelez le bureau.',
  'guiding.endOfDay':
    'Quand vous partez : couvrez ou enlevez les panneaux inutiles. S’il y a des lampes, allumez-les pour la nuit. S’il y a un panneau avec un nom et un numéro de téléphone, laissez-le lisible.',
  'guiding.footer':
    'Une lecture des règles par IA, pas un avis juridique ; aucun juriste ne l’a vérifiée. Votre autorisation peut demander davantage. Flie ne garde aucune réponse.',
  'choices.signalChecklist.title': 'Liste de contrôle pour régler la circulation',
  'choices.signalChecklist.question':
    'Montrez-vous aux équipes une liste de contrôle pour la personne qui règle la circulation ?',
  'choices.signalChecklist.on':
    'Oui, à côté d’une autorisation pour la rue, et à imprimer sur la page du chantier.',
  'choices.signalChecklist.what': 'Rien. La liste est un texte à lire ; il n’y a rien à cocher.',
  'choices.signalChecklist.law':
    'Le code de la route permet au surveillant de chantier d’arrêter la circulation avec un disque. De nouvelles règles régionales commencent le 1er juin 2027 ; la liste suit la Région du chantier et la date. Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'attached.noKey':
    'Votre administrateur doit d’abord configurer la clé qui chiffre les fichiers. D’ici là, rien ne peut être ajouté ici.',
  'documents.none': 'Pas encore de documents.',
  'documents.hint':
    'Fiches techniques des produits, plans as-built et notices d’entretien. Seuls les administrateurs les voient, et un client seulement ceux que vous partagez.',
  'documents.kind': 'De quoi il s’agit',
  'documents.kind.product': 'Document de produit',
  'documents.kind.as-built': 'Document as-built',
  'documents.kind.manual': 'Document d’entretien',
  'documents.kind.other': 'Autre document',
  'documents.part': 'Pour quelle partie',
  'documents.noPart': 'Aucune partie précise',
  'documents.name': 'Nom du document',
  'documents.nameHint': 'Par exemple le produit, ou ce que montre le plan.',
  'documents.file': 'Fichier',
  'documents.fileHint': 'Un PDF ou une photo, 5 Mo au plus. Il est conservé chiffré.',
  'documents.photo': 'Photo',
  'documents.add': 'Ajouter un document',
  'documents.added': 'Document ajouté.',
  'documents.wrongType': 'Choisissez un PDF ou une photo.',
  'documents.confirmRemove':
    'Retirer « {name} » ? Le fichier est supprimé pour de bon, aussi pour un client avec qui vous l’avez partagé.',
  'documents.choose': 'Documents à partager',
  'documents.shareHint':
    'Le client peut ouvrir ces fichiers. Vérifiez d’abord s’ils contiennent des prix ou des noms de personnes.',
  'documents.gone': 'N’est plus disponible. Demandez-le à l’entreprise.',
  'energy.documents': 'Fiches techniques des produits',
  'energy.documentsHint':
    'Gardez la fiche technique de ce qui a été utilisé. Elles figurent aussi dans le dossier de réception.',
  'energy.dataSheet': 'Fiche technique : {name}',
  'fire.copy.title': 'Photo du document signé',
  'fire.copy.hint':
    'Pour le bureau et le responsable du chantier. Elle est conservée chiffrée et supprimée plus tard avec les anciennes données de l’entreprise, ou après cinq ans.',
  'fire.copy.saveFirst':
    'Enregistrez d’abord le permis de feu. Vous pourrez ensuite ajouter une photo.',
  'choices.signedPaperPhotos.title': 'Photos d’un permis de feu signé',
  'choices.signedPaperPhotos.question': 'Gardez-vous une photo du document signé dans Flie ?',
  'choices.signedPaperPhotos.on':
    'Oui, quatre au plus par bon de travail, pour le bureau et le responsable du chantier.',
  'choices.signedPaperPhotos.what':
    'Les photos, avec le nom et la signature du document. Elles sont conservées chiffrées, et supprimées avec vos anciennes données ou après cinq ans. Si vous désactivez ceci, personne ne peut plus les ouvrir et elles ne disparaissent qu’après ce délai. Retirez-les d’abord si elles doivent partir plus tôt.',
  'choices.signedPaperPhotos.law':
    'Le Code du bien-être au travail demande un permis de feu écrit, pas une photo de celui-ci. Gardez aussi le document. Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'choices.publicSiteEvents.title': 'Événements des marchés publics, notés sur le chantier',
  'choices.publicSiteEvents.question':
    'Les chefs d’équipe peuvent-ils noter sur place ce qui peut coûter du temps ou de l’argent dans un marché public ?',
  'choices.publicSiteEvents.off': 'Non. Seul le bureau le note, dans le projet.',
  'choices.publicSiteEvents.on':
    'Oui, sur la page d’un chantier dont le projet est un marché public. Aussi sans réseau.',
  'choices.publicSiteEvents.what':
    'Ce qui s’est passé, le jour, l’heure d’un ordre verbal, l’influence en bref et le chantier. Le bureau le voit dans le projet.',
  'choices.publicSiteEvents.law':
    'L’arrêté royal du 14 janvier 2013 fixe des délais courts : 48 heures pour confirmer un ordre verbal, 30 jours pour signaler une circonstance imprévue. Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'choices.recoveryYear.title': 'Année pour le repos compensatoire',
  'choices.recoveryYear.question':
    'Quand commence votre année pour accorder le repos compensatoire ?',
  'choices.recoveryYear.off': 'Le 1er avril',
  'choices.recoveryYear.on':
    'Le 1er juillet : nous installons du chauffage, de la ventilation, du conditionnement d’air ou du sanitaire.',
  'choices.recoveryYear.what':
    'Uniquement ce choix. La page Heures par an compte à partir de ce jour.',
  'choices.recoveryYear.law':
    'CCT de la CP 124 du 12 juin 2014, art. 6. Elle ne dit pas quelle année vaut pour une entreprise qui fait aussi d’autres travaux : demandez-le à votre secrétariat social. Lecture par IA ; aucun juriste ne l’a vérifiée.',
  'overtime.loading': 'Lecture de la période de récupération et des jours de repos…',
  'overtime.voluntary': 'Heures supplémentaires volontaires en {year}',
  'overtime.estimate':
    'Ceci est une estimation à partir du temps enregistré : le nombre réel d’heures volontaires peut être plus bas ou plus élevé. Le maximum est de 360 heures par année civile (loi sur le travail, art. 25bis).',
  'overtime.year2026':
    'Pour 2026, nous comptons à partir du 1er janvier. Le SPF Emploi dit que les heures de relance de janvier à mars comptent dans les 360. Pour les autres heures volontaires de ces mois, c’est notre lecture de « par année civile ».',
  'overtime.voluntaryHours':
    'Heures au-delà des limites pendant qu’un accord sur les heures volontaires courait : {hours}',
  'overtime.voluntaryCompanyWeek':
    'Compté à partir de la semaine normale plus courte de votre entreprise : {hours}. Ce compte vaut si une CCT fixe cette semaine.',
  'overtime.above':
    'Au-delà de 360 dans ce compte. Vérifiez lesquelles de ces heures étaient volontaires : les heures selon l’arrêté royal n° 213, un surcroît extraordinaire de travail, une nécessité imprévue ou un horaire variable ne comptent pas.',
  'overtime.older':
    'Cet accord a commencé avant le 1er juin 2026. S’il a été donné avant le 1er avril 2026, ou pour six mois, il s’est arrêté à sa date de fin et n’a pas été reconduit de lui-même : un nouvel accord écrit d’un an est nécessaire (loi du 18 mai 2026, art. 8). Un accord d’un an signé à partir du 1er avril 2026 reste valable.',
  'overtime.noneAgreed':
    'Aucun temps enregistré cette année pour un travailleur ayant un accord sur les heures volontaires.',
  'overtime.without':
    'Travailleurs avec des heures au-delà des limites et sans accord sur les heures volontaires renseigné cette année : {n}. Sans accord écrit préalable, aucune heure n’est une heure supplémentaire volontaire.',
  'overtime.noArrangements':
    'Les accords renseignés n’ont pas pu être lus : les heures volontaires ne sont pas comptées.',
  'overtime.recovery': 'Période de récupération du {from} au {to}',
  'overtime.recoveryAbout':
    'Pour les ouvriers de la CP 124 (CCT du 12 juin 2014, art. 6). Un administrateur choisit dans les Choix de l’entreprise si l’année commence le 1er avril ou le 1er juillet.',
  'overtime.due':
    'Cette période se termine le {to}. Travailleurs avec 8 heures ou plus au-delà des limites : {n}. Vérifiez s’ils doivent encore recevoir du repos.',
  'overtime.over': 'Heures au-delà des limites : {hours}',
  'overtime.overAgreed':
    'Heures au-delà des limites : {hours}, dont {agreed} pendant qu’un accord sur les heures volontaires courait',
  'overtime.rest': 'Jours de repos compensatoire : {given} accordés, {planned} prévus',
  'overtime.construction': 'Repos compensatoire de la construction, à part : {n} jours',
  'overtime.internal':
    'Les heures prestées ne peuvent à aucun moment de la période dépasser la moyenne de plus de 143 heures (loi sur le travail, art. 26bis § 1bis ; 280 pour certains travaux routiers). Flie ne le calcule pas : vérifiez-le avec votre secrétariat social.',
  'overtime.recoveryNone':
    'Aucune heure au-delà des limites et aucun repos compensatoire dans cette période.',
  'overtime.noSubtract':
    'Flie ne soustrait pas l’un de l’autre. Les heures volontaires ne demandent pas de repos. Pour certaines autres heures, le travailleur peut choisir de ne pas prendre de repos. Un jour de repos ici peut avoir été accordé pour du travail un dimanche ou un jour férié. Selon la loi, la moyenne sur l’année ne peut pas dépasser 40 heures par semaine, ou la semaine plus courte d’une CCT ; les heures volontaires ne comptent pas, et les jours fériés et les absences comptent comme prestés.',
  'overtime.restBy':
    'En règle générale, le repos pour cette période doit être accordé au plus tard le {to}. Dans certains cas, la loi laisse plus de temps (loi sur le travail, art. 26bis § 3). Le repos choisi selon l’arrêté royal n° 213 a son propre délai : douze mois après la période où les heures ont été prestées.',
  'overtime.late':
    'Pour un surcroît extraordinaire de travail (art. 25) ou un travail urgent pour un tiers (art. 26 § 2), 65 heures au plus peuvent encore être récupérées jusqu’au {until}, mais pas avec un horaire flexible (art. 20bis).',
  'overtime.source':
    'Conseil uniquement. Compté à partir du temps enregistré, approuvé ou non ; chaque heure compte à sa propre date, ces chiffres peuvent donc différer un peu des comptes ci-dessus. Flie ne sait pas sur quelle base légale une heure au-delà des limites a été prestée. Lecture des textes officiels par IA ; aucun juriste ne l’a vérifiée.',
  'teamWork.listed':
    'Coché d’après vos listes d’étudiants et d’apprentis. Décochez si ce n’est pas correct.',
  'teamWork.listsUnread':
    'Vos listes d’étudiants et d’apprentis n’ont pas pu être lues ; Flie n’a donc coché personne. Cochez-les vous-même.',
  'teamWork.notTicked':
    'Ce jour-là sur votre liste d’étudiants ou d’apprentis, mais pas cochés ici : {names}. Vérifiez si c’est correct.',
  'trainings.qualify': 'Noter les qualifications',
  'trainings.qualifyOne': 'Noter les qualifications de {title}',
  'trainings.qualifyHint':
    'Cochez uniquement les personnes qui ont obtenu l’attestation : suivre une formation ne veut pas dire la réussir. La date d’obtention est le dernier jour de la formation.',
  'trainings.qualifyWho': 'Qui l’a obtenue ?',
  'trainings.qualifyPerson': '{name}, {hours} heures le {date}',
  'trainings.qualifyRecorded': '{name}, {hours} heures le {date} (déjà noté)',
  'trainings.qualifySave': 'Enregistrer les qualifications',
  'trainings.qualifySaved': 'Qualifications enregistrées : {n}.',
  'trainings.needs': 'Qualifications qui demandent une formation',
  'trainings.needsHint':
    'Qualifications de sécurité des travailleurs actifs terminées depuis un an au plus, ou qui se terminent dans les {days} jours, sans qualification plus récente.',
  'trainings.needsShow': 'Afficher la liste',
  'trainings.needsPlan': 'Planifier une formation',
  'trainings.needsPlanOne': 'Planifier une formation : {title}',
  'trainings.needsNone': 'Aucune qualification ne demande de formation pour l’instant.',
  'trainings.needsEnded': '{name} : terminée le {date}',
  'trainings.needsEnds': '{name} : se termine le {date}',
  'welcome.mentorPicked':
    'Déjà choisi : le tuteur au travail de votre liste d’apprentis. Choisissez quelqu’un d’autre si nécessaire.',
  'welcome.mentorAway':
    'Le tuteur au travail de votre liste d’apprentis ne figure pas dans cette liste. Choisissez un autre collègue.',
  'contracts.visitMonths': 'Une visite tous les … mois',
  'contracts.visitMonthsHint':
    'Ce que le contrat promet au client. Laissez vide s’il ne prévoit pas de visites.',
  'contracts.visits': 'Visites',
  'contracts.visits.none': 'Aucune visite encore planifiée à partir de ce contrat.',
  'contracts.visits.planned': 'La visite est dans le projet de planning.',
  'contracts.visits.next':
    'Une visite tous les {months} mois. La prochaine est planifiée le {date}.',
  'contracts.visits.due':
    'Une visite tous les {months} mois. La prochaine tombe le {date} et n’est pas encore planifiée.',
  'contracts.visits.unknown':
    'Une visite tous les {months} mois. Aucune visite n’a été planifiée ici ; Flie ne sait donc pas quand a eu lieu la dernière.',
  'contracts.visits.plan': 'Planifier une visite',
  'contracts.visits.add': 'Mettre la visite au planning',
  'contracts.visits.crewHint': 'Le travailleur doit être affecté à ce chantier ce jour-là.',
  'contracts.visits.hint':
    'Les travailleurs voient une visite dès que vous publiez le planning. Vous la déplacez ou la supprimez là. Flie sait ce qui était planifié, pas si la visite a eu lieu.',
  'contracts.visits.ended':
    'Ce contrat est arrêté ; aucune visite ne peut plus être planifiée à partir de celui-ci.',
  'contracts.next.visit': 'Visite à planifier pour le {date}',
  'worksheet.title': 'Feuille de calcul pour le repos compensatoire',
  'worksheet.about':
    'Flie remplit ce qui est enregistré ; vous tapez ce que Flie ne peut pas savoir. Rien sur cette feuille n’est conservé.',
  'worksheet.rest': 'Heures sans repos en regard',
  'worksheet.above': 'Heures au-delà des limites',
  'worksheet.aboveHint':
    'Comptées dans cette période. Le repos encore dû de la période précédente n’est pas compris. Vous pouvez taper 12:30 ou 12,5.',
  'worksheet.noRest': 'Dont heures qui ne demandent pas de repos ici',
  'worksheet.noRestHint':
    'Heures supplémentaires volontaires (art. 25bis), travaux après un accident ou réparations urgentes à vos propres machines (art. 26 § 1er, 1° et 2°), heures payées à la demande du travailleur (art. 26bis § 2bis) et heures selon l’arrêté royal n° 213, qui a ses propres règles. Heures au-delà des limites pendant un accord d’heures supplémentaires volontaires : {agreed}.',
  'worksheet.days': 'Jours de repos complets déjà accordés pour ces heures',
  'worksheet.daysHint':
    'Jours de repos compensatoire dans Flie : {given} accordés, {planned} planifiés. Ne comptez pas le repos pour un travail le dimanche ou un jour férié, ni les jours de repos selon l’arrêté royal n° 213.',
  'worksheet.left':
    'Encore sans repos : {hours}. Cela fait {days} jours complets de 8 heures et {remainder} en plus.',
  'worksheet.restNote':
    'Ceci est une addition, pas ce que la loi exige. Le nombre réel peut être plus élevé ou plus bas, car la loi regarde la semaine de travail moyenne sur toute la période, où les jours fériés et les absences comptent comme durée du travail. À chaque tranche de 8 heures correspond un jour de repos complet (loi sur le travail, art. 26bis § 3) ; la loi ne dit pas ce que devient un reste plus petit.',
  'worksheet.limit': 'La limite de 143 heures',
  'worksheet.start': 'Compter à partir du',
  'worksheet.startHint':
    'Le premier jour de la période, ou le premier jour d’occupation s’il est plus tardif. Premier jour avec du temps enregistré : {date}. Si du travail d’avant ce jour manque dans Flie, ce chiffre est trop bas.',
  'worksheet.startNone': 'Flie n’a pas de temps enregistré pour ce travailleur dans cette période.',
  'worksheet.recorded': 'Enregistré du {from} au {to} : {hours}',
  'worksheet.leftOut': 'Heures enregistrées qui ne comptent pas pour la limite',
  'worksheet.leftOutHint':
    'Heures payées à la demande du travailleur (art. 26bis § 2bis) et, selon le SPF Emploi, les heures supplémentaires volontaires.',
  'worksheet.average': 'Moyenne d’heures par semaine',
  'worksheet.averageHint':
    '40, ou la semaine plus courte d’une convention collective. Jamais les heures du contrat d’un travailleur à temps partiel.',
  'worksheet.limitHours': 'Limite en heures',
  'worksheet.limitHint':
    '143 ; 280 uniquement pour les ouvriers occupés à certains travaux routiers (CCT du 30 septembre 2019 en CP 124).',
  'worksheet.absent': 'Heures de jours fériés et d’absences',
  'worksheet.absentHint':
    'On ne sait pas avec certitude si elles comptent pour cette limite. Tapez-les pour voir un deuxième chiffre, plus strict. N’ajoutez jamais de jours de repos compensatoire.',
  'worksheet.higher': 'Au {date} : {hours} au-dessus de la moyenne, pour une limite de {limit}.',
  'worksheet.lower':
    'Au {date} : pas au-dessus de la moyenne ({hours} en dessous), pour une limite de {limit}.',
  'worksheet.strict': 'En comptant les jours fériés et les absences : {result}',
  'worksheet.reached':
    'Selon ces chiffres, la limite est atteinte. Les heures qui comptent pour elle ne peuvent pas la dépasser. Selon le SPF Emploi, de nouvelles heures de ce type ne sont possibles qu’après l’octroi d’un repos compensatoire. Vérifiez avec votre secrétariat social.',
  'worksheet.limitNote':
    'Ce chiffre vaut uniquement pour le {date}. La loi fixe la limite pour chaque moment de la période (loi sur le travail, art. 26bis § 1bis), et il a pu être plus élevé un autre jour. Une partie de semaine compte selon ses jours ; c’est un choix de Flie.',
  'worksheet.tooEarly':
    'Aucune semaine complète n’est passée depuis ce jour, ou il tombe hors de la période.',
  'worksheet.unreadable': 'Remplissez chaque champ avec un nombre d’heures, comme 12:30 ou 12,5.',
  'worksheet.source':
    'Conseil uniquement : rien n’est refusé, déclaré ou payé sur cette base. Lecture par IA des textes officiels tels que conservés jusqu’au 1er juin 2026 ; aucun juriste ne l’a vérifiée.',
  'letterMail.title': 'Envoyer par e-mail',
  'letterMail.notConfigured':
    'Cette installation n’a pas de service d’e-mail : Flie ne peut pas envoyer cette lettre.',
  'letterMail.write': 'Envoyer par e-mail',
  'letterMail.from': 'Part de {address}.',
  'letterMail.to': 'Adresse e-mail',
  'letterMail.subject': 'Objet',
  'letterMail.text': 'Texte',
  'letterMail.openPlaces': 'Complétez ou retirez d’abord les endroits en pointillés.',
  'letterMail.send': 'Envoyer…',
  'letterMail.confirm': 'Envoyer cette lettre à {address} ? Un e-mail ne peut pas être repris.',
  'letterMail.yes': 'Oui, envoyer',
  'letterMail.back': 'Pas encore',
  'letterMail.close': 'Fermer',
  'letterMail.earlier': 'Déjà envoyés par e-mail',
  'letterMail.retry': 'Réessayer',
  'letterMail.remove': 'Supprimer',
  'letterMail.removeNamed': 'Supprimer l’e-mail : {mail}',
  'letterMail.confirmRemove':
    'Supprimer cet e-mail de Flie ? Il reste dans la boîte de la personne qui l’a reçu : {mail}',
  'letterMail.removed': 'Supprimé de Flie.',
  'letterMail.state.unconfirmed':
    'Pas de réponse du service d’e-mail. La lettre est peut-être partie, peut-être pas.',
  'letterMail.state.sent': 'Envoyé.',
  'letterMail.failed.unauthorized':
    'Non envoyé : le service d’e-mail n’accepte pas la clé de cette installation.',
  'letterMail.failed.rejected': 'Non envoyé : le service d’e-mail l’a refusé. Vérifiez l’adresse.',
  'letterMail.failed.rate-limited':
    'Non envoyé : le service d’e-mail demande d’attendre. Réessayez plus tard.',
  'letterMail.failed.unavailable': 'Non envoyé : le service d’e-mail n’a pas répondu.',
  'letterMail.error.unread': 'Flie n’a pas pu lire quels e-mails ont été envoyés.',
  'letterMail.error.general': 'Cela n’a pas fonctionné. Réessayez.',
  'letterMail.error.recipient': 'Indiquez une seule adresse e-mail valable.',
  'letterMail.error.switched-off': 'L’entreprise a désactivé ceci dans les Choix de l’entreprise.',
  'letterMail.error.mail-not-configured': 'Cette installation n’a pas de service d’e-mail.',
  'letterMail.error.site-archived': 'Ce chantier est archivé.',
  'letterMail.error.not-waiting': 'Cette version du devis n’attend plus de réponse.',
  'letterMail.error.not-renewing':
    'Ce contrat n’est plus reconduit tacitement, ou le dernier jour pour s’y opposer est passé.',
  'letterMail.error.disputed': 'Le client conteste cette facture : aucun rappel ne part.',
  'letterMail.error.nothing-open': 'Il n’y a plus rien d’ouvert sur cette facture.',
  'letterMail.error.too-many-records': 'Cette facture n’a plus de place pour une note.',
  'letterMail.error.too-many-mails': 'La limite de 50 lettres en 24 heures est atteinte.',
  'letterMail.error.other-day':
    'Cette lettre date d’un autre jour. Rechargez la page et écrivez-la à la date d’aujourd’hui.',
  'letterMail.error.other-provider':
    'L’installation utilise maintenant un autre service d’e-mail. Écrivez la lettre à nouveau.',
  'customerDefects.title': 'Signaler un défaut',
  'customerDefects.received': 'reçu',
  'customerDefects.inProgress': '{company} s’en occupe',
  'customerDefects.done': 'terminé',
  'customerDefects.notTakenOn': 'non accepté ; demandez pourquoi à {company}',
  'customerDefects.where': 'Où',
  'customerDefects.choose': 'Choisissez un lieu',
  'customerDefects.note': 'Quel est le problème ?',
  'customerDefects.hint':
    'Décrivez ce que vous voyez et dans quelle pièce. {company} le lit et vous contacte. En cas de danger, comme une odeur de gaz, appelez tout de suite les secours.',
  'customerDefects.send': 'Envoyer au bureau',
  'customerDefects.sent': 'Le bureau a votre signalement.',
  'customerDefects.tooMany':
    'Dix de vos signalements sont encore ouverts, ou la liste est pleine. Contactez le bureau.',
  'afterSales.byCustomer': 'signalé par le client {name}',
  'choices.customerDefects.title': 'Défauts signalés par les clients',
  'choices.customerDefects.question':
    'Les clients peuvent-ils signaler un défaut depuis leur espace ?',
  'choices.customerDefects.off': 'Non : ils appellent ou écrivent',
  'choices.customerDefects.on': 'Oui : chaque signalement ouvre un dossier de plainte',
  'choices.customerDefects.what':
    'Un client qui a accès à un projet décrit le problème. Cela ouvre un dossier sous Plaintes et réparations ; ce choix doit donc aussi être sur Oui. Le client voit ses propres mots et l’avancement, jamais vos notes ni la raison d’un refus. Flie ne lui dit rien sur une garantie et n’envoie aucun message. Ses mots disparaissent avec le dossier, ou quand vous effacez le client ; le dossier reste alors, donc corrigez-le ou supprimez-le s’il le nomme encore.',
  'choices.customerDefects.law':
    'Aucune loi ne le demande. Un signalement ici peut valoir notification d’un défaut : regardez souvent la liste. Lu par une IA ; aucun juriste ne l’a vérifié.',
  'choices.customerDefects.link': 'Ouvrir les plaintes et réparations',
  'choices.letterMails.title': 'Lettres par e-mail',
  'choices.letterMails.question':
    'Les administrateurs peuvent-ils envoyer des lettres par e-mail depuis Flie ?',
  'choices.letterMails.off': 'Non : le bureau les imprime ou les copie',
  'choices.letterMails.on': 'Oui : un administrateur relit chaque lettre et l’envoie',
  'choices.letterMails.what':
    'L’invitation à regarder la rue, les documents sur une plainte, le rappel d’une facture, la question sur un devis et le rappel qu’un contrat d’entretien sera reconduit. Par lettre, Flie garde l’adresse, le texte, le jour et si elle est partie. Seuls les administrateurs le voient. Elle disparaît avec le dossier dont elle parle, les rappels et invitations aussi après les années choisies pour les paiements et pour les photos de la rue. Rien ne part tout seul, et seulement si cette installation peut envoyer des e-mails. Si vous choisissez Non plus tard, les lettres sont cachées, pas effacées.',
  'choices.letterMails.law':
    'Aucune loi ne le demande. Le premier rappel à un consommateur peut partir par e-mail : les quatorze jours commencent alors le lendemain de l’envoi (art. XIX.2 CDE). Lu par une IA ; aucun juriste ne l’a vérifié.',
  'choices.letterMails.link': 'Ouvrir les devis sans réponse',
  'followUps.mailSubject': 'Notre devis : {title}',
};
